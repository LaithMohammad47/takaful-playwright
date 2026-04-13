import { Page, test, Browser } from "@playwright/test";
import path from "path";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";
import fs from "fs";

test.describe
  .serial("@TC04 @Regression Guest User : Create a Property All Risks Insurance  policy -Partially-", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      CR: string;
      NationalIdIqamaNumber: string;
      emailAddress: string;
      mobileNumber: string;
      VAT: string;
      sequenceNumber: string;
    }>
  >("test-data/SmeData.json");
  const user = users[3];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager(page);
    });
  });

  test("Navigate to Contract Plant Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
    await test.step("Click business Button from the middle of the page", async () => {
      await pm.ARTHomePage().clickOnBusinessButtonInTheMiddleOfThePage();
    });
    await test.step("Click on property all risks button", async () => {
      await pm.ARTHomePage().clickOnPropertyAllRisks();
    });
  });

  test("Handling the Get a call form", async () => {
    await test.step("filling the form", async () => {
      await pm
        .ARTHomePage()
        .fillingPropPertyAllRisksFileds(user.CR, user.NationalIdIqamaNumber, user.mobileNumber);
    });
    await test.step("filling the email field", async () => {
      await pm.ARTHomePage().fillTheEmailField(user.emailAddress);
    });
    await test.step("click on accept and proceed button", async () => {
      await pm.ARTHomePage().clickOnAcceptAndProceedButton();
    });
  });

  test("Handling the otp's", async () => {
    await test.step("filling otps in the verification page", async () => {
      await pm.InMyAllriskPropertyFlow().waitForSeconds(0.2);
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });
  test("Handling the the property all rsiks flow", async () => {
    await test.step("handling the first step", async () => {
      await pm.InMyAllriskPropertyFlow().handlinTheCompanyDetails();
    });
    await test.step("clicking on proceed button", async () => {
      await pm.InMyAllriskPropertyFlow().clickOnProceedButton();
    });
  });

  test.afterAll(async () => {
    await pm.page.context().close();

    const video = pm.page.video();
    if (video) {
      const videoPath = await video.path();
      const safeName = "Guest User : Create a Property All Risks Insurance  policy".replace(
        /[^a-zA-Z0-9]/g,
        "_",
      );
      const newPath = path.join("test-videos", `${safeName}.webm`);
      fs.renameSync(videoPath, newPath);
      console.log("Video saved as:", newPath);
    }
    await browser.close();
  });
});

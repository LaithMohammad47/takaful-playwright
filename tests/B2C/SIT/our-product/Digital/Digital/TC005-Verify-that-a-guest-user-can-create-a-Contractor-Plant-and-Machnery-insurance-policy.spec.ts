import { Page, test, Browser } from "@playwright/test";
import path from "path";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";
import fs from "fs";

test.describe
  .serial("@TC05 @Regression @Digital Guest User : Create a Contractor Plant and Machnery insurance policy", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      nationalID_IqamaID: string;
      customerDOB: string;
      mobileNumber: string;
      emailAddress: string;
      sequenceNumber: string;
      AddDriverDOB: string;
    }>
  >("test-data/MotorData.json");
  const user = users[1];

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
    await test.step("Click on explore all products button", async () => {
      await pm.ARTHomePage().clickOnAllProductsButtonFromTheHomePage();
    });
    await test.step("Click on Contract Plant Insurance button", async () => {
      await pm.ARTHomePage().clickOnContractorPlantAndMachineryOption();
    });
  });

  test("Handling the Get a call form", async () => {
    await test.step("filling the form", async () => {
      await pm
        .InContractorPlantANdMachineFlow()
        .fillingTheGetYouPolicyNow(user.mobileNumber, user.emailAddress);
    });
    await test.step("check the thanks message before the calling", async () => {
      await pm.InContractorPlantANdMachineFlow().getTheThankYouMessage();
    });
  });

  test.afterAll(async () => {
    await pm.page.context().close();

    const video = pm.page.video();
    if (video) {
      const videoPath = await video.path();
      const safeName =
        "Guest User : Create a Contractor Plant and Machnery insurance policy".replace(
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

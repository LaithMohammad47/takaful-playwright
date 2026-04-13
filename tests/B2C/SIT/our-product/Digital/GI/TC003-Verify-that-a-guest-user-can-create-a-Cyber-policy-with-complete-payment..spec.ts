import { Page, test, Browser } from "@playwright/test";
import path from "path";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";
import fs from "fs";
test.describe.serial("@TC03 @Regression @GI Guest User : Create a Cyber policy", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const cardDetails = JsonReader.getData<
    Array<{
      CARDNUM: string;
      EXPIRYDATE: string;
      CVV: string;
      CardHolderName: string;
      Iban: string;
    }>
  >("test-data/cardPaymentData.json");
  const cardInfo = cardDetails[1];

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

  test("Navigate to Cyber Security Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
    await test.step("Click Explore All Button", async () => {
      await pm.ARTHomePage().clickOnAllProductsButtonFromTheHomePage();
    });
    await test.step("Click on cyber security insurance Button", async () => {
      await pm.ARTHomePage().clickOnCyberSecurtiyInsurance();
    });
  });
  test("Handling the Get Your Policy Now Form", async () => {
    await test.step("Click Allow Button", async () => {
      await pm
        .Incybersecurityflow()
        .handlingTheGetYourPolicyNow(user.nationalID_IqamaID, user.customerDOB, user.mobileNumber);
    });
  });

  test("Handling the 3 sections till the end of the flow", async () => {
    await test.step("handling the quotation part", async () => {
      await pm.Incybersecurityflow().handlingTheQuotationPage(user.emailAddress);
    });
    await test.step("click on proceed button", async () => {
      await pm.Incybersecurityflow().clickOnProceedButton();
    });
    await test.step("handling the the otp part", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
    await test.step("click on proceed button - in the premium calculation page", async () => {
      await pm.Incybersecurityflow().waitForSeconds(3);
      await pm.Incybersecurityflow().proceedButton.waitFor({ state: "visible" });
      // await expect(pm.Incybersecurityflow().proceedButton).toBeEnabled();
      await pm.Incybersecurityflow().clickOnProceedButton();
    });
    await test.step("handling the review and payment page", async () => {
      await pm.Incybersecurityflow().handlingThePayAction();
    });

    await test.step("wait action", async () => {
      await pm.InVisitVisaFlowPages().waitForSeconds(0.1);
    });

    await test.step("Enter card details", async () => {
      await pm
        .InPaymentConfirmationPage()
        .enterCardDetails(cardInfo.CARDNUM, cardInfo.EXPIRYDATE, cardInfo.CVV);
    });

    await test.step("Fill the card holder name", async () => {
      await pm.InPaymentConfirmationPage().fillTheCardHolderName(cardInfo.CardHolderName);
    });

    await test.step("Click on Proceed To Payment button", async () => {
      await pm.InPaymentConfirmationPage().clickOnPayNowButton();
    });

    await test.step("Click on ACS Pay button", async () => {
      await pm.InPaymentConfirmationPage().ACS_clickOnSubmitButton();
    });
  });

  test.afterAll(async () => {
    await pm.page.context().close();

    const video = pm.page.video();
    if (video) {
      const videoPath = await video.path();
      const safeName = "Guest User : Create a Cyber policy".replace(/[^a-zA-Z0-9]/g, "_");
      const newPath = path.join("test-videos", `${safeName}.webm`);
      fs.renameSync(videoPath, newPath);
      console.log("Video saved as:", newPath);
    }
    await browser.close();
  });
});

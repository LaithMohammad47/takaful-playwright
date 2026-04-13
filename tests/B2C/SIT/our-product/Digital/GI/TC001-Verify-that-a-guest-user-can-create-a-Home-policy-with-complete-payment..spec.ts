import { Page, test, Browser } from "@playwright/test";
import path from "path";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";
import fs from "fs";

test.describe.serial("@TC01 @Regression @GI Guest User : Create a Home policy", () => {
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
  const user = users[6];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager(page);
    });
  });

  test("Navigate to Home Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
    await test.step("Click Explore All Button", async () => {
      await pm.ARTHomePage().clickOnAllProductsButtonFromTheHomePage();
    });
    await test.step("Click Home And Content Insurance Button", async () => {
      await pm.ARTHomePage().clickOnHomeAndContentsInsuranceContainer();
    });
  });

  test("Handling The Get Your Policy Form", async () => {
    await test.step("filling the 3 fields", async () => {
      await pm
        .InMyPoliciesPage()
        .fillingTheGetYourPolicyForHome(
          user.nationalID_IqamaID,
          user.customerDOB,
          user.mobileNumber,
        );
    });
    await test.step("Click On Accept And Proceed Button", async () => {
      await pm.InMyPoliciesPage().clickOnAcceptAndProceedButton();
    });
  });
  test("Handling The Create Policy Cretion Flows", async () => {
    await test.step("Filling The Policy Holder Details", async () => {
      await pm.InHomePolicyCreationFlow().fillThePolicyHolderDetails(user.emailAddress);
    });
    await test.step("click on proceed button", async () => {
      await pm.InHomePolicyCreationFlow().clickOnProceedButton();
    });
    await test.step("Handling the verification Code", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
      await pm.InVerificationCodePage().waitForSeconds(2);
    });
  });
  test("Clicking proceed till the payment", async () => {
    await test.step("Handling the premium Calculation - Clicking Proceed", async () => {
      await pm.InHomePolicyCreationFlow().clickOnProceedButton();
      await pm.InHomePolicyCreationFlow().clickOnSkipAndInsuranceButton();
      await pm.InVisitVisaFlowPages().waitForSeconds(0.1);
    });
    await test.step("Handling the Address And Building Details - Clicking Proceed", async () => {
      await pm.InHomePolicyCreationFlow().clickOnProceedButton();
    });
    await test.step("Handling the Review & Payment Confirmation - Clicking Proceed", async () => {
      await pm.InVisitVisaFlowPages().waitForSeconds(0.1);
      await pm.InHomePolicyCreationFlow().handlingThePayAction();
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
      const safeName = "Guest User : Create a Home policy".replace(/[^a-zA-Z0-9]/g, "_");
      const newPath = path.join("test-videos", `${safeName}.webm`);
      fs.renameSync(videoPath, newPath);
      console.log("Video saved as:", newPath);
    }
    await browser.close();
  });
});

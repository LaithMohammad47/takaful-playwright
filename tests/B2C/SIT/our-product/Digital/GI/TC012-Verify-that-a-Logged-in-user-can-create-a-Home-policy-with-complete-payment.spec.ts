import { Page, test, Browser } from "@playwright/test";
import path from "path";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { fetchOtpFlow } from "tests/otpHelper.js";
import { JsonReader } from "utils/JsonReader.js";
import fs from "fs";
test.describe.serial("@TC012 @Regression @GI Logged in User : Create a Home policy", () => {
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
  test("Handling the Home Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
  });
  test("Handling The Individual Login", async () => {
    await test.step("Click on My Account Button", async () => {
      await pm.InMyAccountPage().clickOnMyAccountButton();
    });
    await test.step("Click on Individual Button", async () => {
      await pm.InMyAccountPage().clickOnIndividualButton();
    });
    await test.step("Fill Individual Login Form", async () => {
      await pm
        .InMyAccountPage()
        .handlingTheLoginIndividualForm(user.nationalID_IqamaID, user.mobileNumber);
    });
    await test.step("Click on Proceed Button", async () => {
      await pm.InMyAccountPage().clickOnTheProceedButton();
    });
  });

  test("Fill OTP Code", async ({ request }) => {
    await test.step("Fill first OTP container", async () => {
      const otp = await fetchOtpFlow(request);
      await pm.InVerificationCodePage().fillTheOTPsAfterAnyLogin(otp);
    });
  });

  test("Handling the Creating Home Policy Flow", async () => {
    await test.step("click on Buy Policy", async () => {
      await pm.InMyPoliciesPage().clickOnBuyApolicyButton();
    });
    await test.step("click on Home and Content Insurance Policy", async () => {
      await pm.ARTHomePage().clickOnHomeAndContentsInsuranceContainer();
    });
    await test.step("click on accept and proceed button", async () => {
      await pm.InHomePolicyCreationFlow().clickOnAcceptAndProceedButton();
    });
    await test.step("filling policy holder details", async () => {
      await pm.InHomePolicyCreationFlow().fillThePolicyHolderDetails(user.emailAddress);
    });
    await test.step("clicking on proceed button", async () => {
      await pm.InHomePolicyCreationFlow().clickOnProceedButton();
    });
    await test.step("clicking on proceed button", async () => {
      await pm.InHomePolicyCreationFlow().clickOnProceedButton();
      await pm.InHomePolicyCreationFlow().waitForSeconds(0.5);
    });
    await test.step("clicking on skip and insure button", async () => {
      await pm.InHomePolicyCreationFlow().clickOnSkipAndInsuranceButton();
      await pm.InHomePolicyCreationFlow().waitForSeconds(0.5);
    });
    await test.step("clicking on proceed button", async () => {
      await pm.InHomePolicyCreationFlow().clickOnProceedButton();
    });
    await test.step("handling the payment page (4)", async () => {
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
      const safeName = "Logged in User : Create a Home policy".replace(/[^a-zA-Z0-9]/g, "_");
      const newPath = path.join("test-videos", `${safeName}.webm`);
      fs.renameSync(videoPath, newPath);
      console.log("Video saved as:", newPath);
    }
    await browser.close();
  });
});

import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { fetchOtpFlow } from "tests/otpHelper.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe.serial("@TC16 @Regression @Digital Logged in User : Create a VVE policy", () => {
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

  const usersVisa = JsonReader.getData<
    Array<{
      visitvisa: string;
      dob: string;
      mobileNumber: string;
      emailAddress: string;
    }>
  >("test-data/visitvidausers.json");
  const user3 = usersVisa[0];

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
      pm = PageManager.getInstance(page);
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

  test("Handling the VVE Insurance Flow", async () => {
    await test.step("click on Buy Policy", async () => {
      await pm.InMyPoliciesPage().clickOnBuyApolicyButton();
    });

    await test.step("click on visit visa option Policy", async () => {
      await pm.ARTHomePage().clickOnVisitVisaOption();
    });

    await test.step("click on get your policy now button for visit visa option Policy", async () => {
      await pm.InMyPoliciesPage().clickOnGetYourPolicyNowButton();
    });
    await test.step("Fill the first form", async () => {
      await pm
        .ARTHomePage()
        .fillPolicyVisitVisaStartForm(user3.visitvisa, user3.dob, user3.mobileNumber);
    });
    await test.step("handling the visit visa form", async () => {
      await pm.InMyPoliciesPage().fillVisitVisaExtensionInsurance(user.emailAddress);
    });

    await test.step("click on accept and proceed button", async () => {
      await pm.InMyPoliciesPage().clickOnAcceptAndProceedButton();
    });
    /*
    await test.step("Handling The verification code", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
      await page.waitForTimeout(5000);
    });
*/
    await test.step("Handling Quotation with MDF", async () => {
      await pm.InVisitVisaFlowPages().handlingTheCheckBoxes();
      await pm.InVisitVisaFlowPages().clickOnProceedButton();
    });

    await test.step("Handling the payment method", async () => {
      await pm.InVisitVisaFlowPages().clickOnPayementMethod();
    });

    await test.step("click on confirm and pay", async () => {
      await pm.InVisitVisaFlowPages().clickOnConfirmAndPay();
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
    await browser.close();
  });
});

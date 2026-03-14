import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC01 @Regression @Health The customer can go to create a policy with valid data", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      visitvisa: string;
      dob: string;
      mobileNumber: string;
      emailAddress: string;
    }>
  >("test-data/visitvidausers.json");
  const user = users[0];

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
  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = PageManager.getInstance(page);
    });
  });

  test("Navigate to Visit Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
  });

  test("Handling the visit visa first form", async () => {
    await test.step("Click On Visit Visa", async () => {
      await pm.ARTHomePage().clickOnVisitVisaOption();
    });
    await test.step("Fill the first form", async () => {
      await pm.ARTHomePage().fillVisitVisaStartForm(user.visitvisa, user.dob, user.mobileNumber);
    });
    await test.step("Click On Get Your policy now button", async () => {
      await pm.ARTHomePage().clickOnGetYourPolicyButton();
    });
  });

  test("handling the visit visa form", async () => {
    await test.step("fill the visit visa form", async () => {
      await pm.InMyPoliciesPage().fillVisitVisaExtensionInsurance(user.emailAddress);
    });
    await test.step("click on accept and proceed button", async () => {
      await pm.InMyPoliciesPage().clickOnAcceptAndProceedButton();
    });
  });

  test("Handling The verification code", async () => {
    await test.step("filling the otps", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
      await page.waitForTimeout(5000);
    });
  });
  test("Handling Quotation with MDF", async () => {
    await test.step("Handling the CheckBoxes with No answers", async () => {
      await pm.InVisitVisaFlowPages().handlingTheCheckBoxes();
    });
    await test.step("click on proceed button", async () => {
      await pm.InVisitVisaFlowPages().clickOnProceedButton();
    });
  });
  test("Handling the payment method", async () => {
    await test.step("select the payment method", async () => {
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

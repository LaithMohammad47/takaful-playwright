import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe.serial("@TC02 @Regression @Health AR:Create a policy for VVE web", () => {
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
      const result = await openBrowser("edge", JsonReader.getEnv("uat1AR").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = PageManager.getInstance(page);
    });
  });

  test("Navigate to Visit Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnِArabic_AllowButtonForAccess();
    });
  });

  test("Handling the visit visa first form", async () => {
    await test.step("Click On Visit Visa", async () => {
      await pm.ARTHomePage().clickOnArabic_VisitVisaOption();
    });
    await test.step("Fill the first form", async () => {
      await pm
        .ARTHomePage()
        .fillArabic_isitVisaStartForm(user.visitvisa, user.dob, user.mobileNumber);
    });
    await test.step("Click On Get Your policy now button", async () => {
      await pm.ARTHomePage().clickOnGetYourPolicyButtonInArabic();
    });
  });

  test("handling the visit visa form", async () => {
    await test.step("fill the visit visa form", async () => {
      await pm.InMyPoliciesPage().fillVisitVisaExtensionInsurance(user.emailAddress);
    });
    await test.step("click on accept and proceed button", async () => {
      await pm.InMyPoliciesPage().clickOnAcceptAndProceedButtonInArabic();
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
      await pm.InVisitVisaFlowPages().handlingTheCheckBoxesInArabic();
    });
    await test.step("click on proceed button", async () => {
      await pm.InVisitVisaFlowPages().clickOnProceedButtonInArabic();
    });
  });
  test("Handling the payment method", async () => {
    await test.step("select the payment method", async () => {
      await pm.InVisitVisaFlowPages().clickOnPayementMethodIOnArabic();
    });
    await test.step("click on confirm and pay", async () => {
      await pm.InVisitVisaFlowPages().clickOnConfirmAndPayInArabic();
    });
    await test.step("click on confirm and pay", async () => {
      await pm.InVisitVisaFlowPages().waitForSeconds(0.1);
    });

    await test.step("Enter card details", async () => {
      await pm
        .InPaymentConfirmationPage()
        .enterArabicCardDetails(cardInfo.CARDNUM, cardInfo.EXPIRYDATE, cardInfo.CVV);
    });

    await test.step("Fill the card holder name", async () => {
      await pm.InPaymentConfirmationPage().fillTheCardHolderName(cardInfo.CardHolderName);
    });

    await test.step("Click on Proceed To Payment button", async () => {
      await pm.InPaymentConfirmationPage().clickOnArabicPayNowButton();
    });

    await test.step("Click on ACS Pay button", async () => {
      await pm.InPaymentConfirmationPage().ACS_clickOnSubmitButton();
    });
  });
  test.afterAll(async () => {
    await browser.close();
  });
});

import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe
  .serial("@TC008 @Regression @Health User navigates to portal and creates the policy successfully", () => {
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
      driverNationalID: string;
      driverDOB: string;
      manufactureYEAR: string;
      CustomNumber: string;
      memberID1: string;
      memberID2: string;
      dateOfbirthMember: string;
    }>
  >("test-data/SmeData.json");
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

  test("Handling the Home Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
    await test.step("Click On business option", async () => {
      await pm.ARTHomePage().clickOnBusinessButtonInTheMiddleOfThePage();
    });
  });
  test("Clicking on health", async () => {
    await test.step("ClickOn Health option", async () => {
      await pm.ARTHomePage().clickOnHealthSection();
    });
  });

  test("Handling health form", async () => {
    await test.step("filling the health form", async () => {
      await pm
        .ARTHomePage()
        .handlingGetYourPolicyNowForHealth(user.CR, user.NationalIdIqamaNumber, user.mobileNumber);
    });
    await test.step("clicking on get your policy", async () => {
      await pm.ARTHomePage().clickOnGetYourPolicyButton();
    });
    await test.step("handling the rest of the form", async () => {
      await pm.ARTHomePage().handlingTheRestOfTheForm(user.emailAddress, user.VAT);
    });
  });

  test("Fill OTP Code", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("handling the health flow", async () => {
    await test.step("click on the adding members", async () => {
      await pm.InHealthFlows().clickOnAddMemberManually();
    });
    await test.step("handling the adding members", async () => {
      await pm
        .InHealthFlows()
        .fillingTheMemberDetails(user.memberID1, user.dateOfbirthMember, user.mobileNumber);
    });
    await test.step("click on the adding members", async () => {
      await pm.InHealthFlows().clickOnAddToListButton();
      await pm.InHealthFlows().waitForSeconds(0.5);
    });
    await test.step("handling the adding the second members", async () => {
      await pm
        .InHealthFlows()
        .fillingTheMemberDetails(user.memberID2, user.dateOfbirthMember, user.mobileNumber);
    });
    await test.step("click on the adding members", async () => {
      await pm.InHealthFlows().clickOnAddToListButton();
    });
    await test.step("click on proceed button", async () => {
      await pm.InHealthFlows().clickOnProceedButton();
    });

    await test.step("click on proceed button", async () => {
      await pm.InHealthFlows().clickOnProceedButton();
    });

    await test.step("click on select plan and proceed", async () => {
      await pm.InHealthFlows().clickOnSelectPlanAndProceed();
    });
    await test.step("click on proceed button", async () => {
      await pm.InHealthFlows().clickOnProceedButton();
    });
    await test.step("Handlinf the medical popup", async () => {
      await pm.InHealthFlows().handlingThePopUpInMedicalDeclarationPage();
    });
    await test.step("handling the OTPS", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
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

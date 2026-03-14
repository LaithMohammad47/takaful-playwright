import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC05 @Regression @Health Health || DH || Verify user can complete payment", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      nationalID_IqamaID: string;
      mobileNumber: string;
      customerDOB: string;
      AddDriverDOB: string;
      emailAddress: string;
      sequenceNumber: string;
      domesticHelperId: string;
      dateOfBirthDomesticHelper: string;
    }>
  >("test-data/MotorData.json");
  const user = users[4];
  /*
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
  */
  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = PageManager.getInstance(page);
    });
  });

  test("Navigate to Domestic Helper Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
    await test.step("Click On Individual Button", async () => {
      await pm.ARTHomePage().clickOnIndividualButtonInTheMiddleOfTHePage();
    });
    await test.step("Click On Domestic Helper", async () => {
      await pm.ARTHomePage().clickOnDomesticHelperInsuranceButton();
    });
  });

  test("Handling The Domestic Helper Policy Form", async () => {
    await test.step("Click Allow Button", async () => {
      await pm
        .ARTHomePage()
        .fillDomesticHelperForm(user.nationalID_IqamaID, user.customerDOB, user.mobileNumber);
    });
    await test.step("click on get your policy now button", async () => {
      await pm.ARTHomePage().clickOnGetYourPolicyButton();
    });
    await test.step("Filling The Email Field", async () => {
      await pm.InDomestciHelperFlow().fillTheEmailAddress(user.emailAddress);
    });
    await test.step("clicking on accept and proceed", async () => {
      await pm.InDomestciHelperFlow().clickOnAcceptAndProceedButton();
    });
    await test.step("handling the otps", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("Handling The Domestic Helper Policy Flow", async () => {
    await test.step("click on got it button", async () => {
      await pm.InDomestciHelperFlow().clickOnGotItButton();
    });

    await test.step("Filling the domestic Helper form", async () => {
      await pm
        .InDomestciHelperFlow()
        .handlingTheDomesticHelperForm(
          user.domesticHelperId,
          user.dateOfBirthDomesticHelper,
          user.mobileNumber,
        );
    });
    await test.step("click on add domistic helper button", async () => {
      await pm.InDomestciHelperFlow().clickOnAddDomesticHelperButton();
    });
    await test.step("click on proceed button", async () => {
      await pm.InDomestciHelperFlow().clickOnProceedButton();
    });
  });
  test("Handling The Medical Declaritcation", async () => {
    await test.step("click on proceed button", async () => {
      await pm.InDomestciHelperFlow().clickOnProceedButton();
    });
  });
  test("Handling The Review and Payment Confirmation", async () => {
    await test.step("click on proceed button", async () => {
      await pm.InDomestciHelperFlow().clickOnProceedButton();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

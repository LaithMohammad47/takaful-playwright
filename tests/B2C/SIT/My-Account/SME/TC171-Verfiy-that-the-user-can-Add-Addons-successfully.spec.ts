import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe.serial("@TC171 @Regression  Verfiy that the user can Add Addons successfully", () => {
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
      CR: string;
      NationalIdIqamaNumber: string;
      emailAddress: string;
      mobileNumber: string;
      sequenceNumber: string;
      VAT: string;
      driverNationalID: string;
      driverDOB: string;
      manufactureYEAR: string;
    }>
  >("test-data/SmeData.json");
  const user = users[1];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = PageManager.getInstance(page);
    });
  });

  test("Navigate to Motor Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
  });
  test("Handling The SME Login", async () => {
    await test.step("Click on My Account Button", async () => {
      await pm.InMyAccountPage().clickOnMyAccountButton();
    });
    await test.step("Click on SME Button", async () => {
      await pm.InMyAccountPage().clickOnSMEButton();
    });
    await test.step("Fill SME Login Form", async () => {
      await pm.InMyAccountPage().handlingTheFirsStepLoginSMEForm(user.CR);
    });
    await test.step("Click on Proceed Button", async () => {
      await pm.InMyAccountPage().clickOnTheProceedButton();
      await pm.InMyAccountPage().selectRandomPersonFromDropdown();
    });
    await test.step("Proceed with the SME Login Form", async () => {
      await pm.InMyAccountPage().handlingTheSecondStepLoginSMEForm(user.mobileNumber);
    });
    await test.step("Click on Proceed Button", async () => {
      await pm.InMyAccountPage().clickOnTheProceedButton();
    });
  });
  test("Fill OTP Code", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });
  test("Click On My Policis From The Side Menu", async () => {
    await test.step("Wait for My SME Policies page to load", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });
    await test.step("Click On My Policies", async () => {
      await pm.InMySMEPoliciesPage().clickOnMyPoliciesOptionFromTheSideMenu();
    });
  });

  test("Handling the Add ons flow", async () => {
    await test.step("Open policy details", async () => {
      await pm.InMySMEPoliciesPage().clickOnPolicyDetailsButton();
    });

    await test.step("Wait briefly before adding add-ons", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });

    await test.step("Click on Add Add-Ons button", async () => {
      await pm.InMySMEPoliciesPage().clickOnAddAddOnsButton();
    });

    await test.step("Wait briefly before clicking add-ons", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });

    await test.step("Click all available add-ons", async () => {
      await pm.InMySMEPoliciesPage().clickAddOns();
    });
    await test.step("Click on check box button", async () => {
      await pm.InMySMEPoliciesPage().clickOnCheckBox();
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });
    await test.step("Click on proceed button", async () => {
      await pm.InMySMEPoliciesPage().clickOnProceedButton();
    });
    await test.step("Click on proceed button", async () => {
      await pm.InMySMEPoliciesPage().clickOnProceedButton();
    });

    await test.step("Handling the first payment action", async () => {
      await pm.InMyPoliciesPage().handlinTheFirstPaymentAction();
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
    await test.step("Wait briefly After clicking add-ons", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

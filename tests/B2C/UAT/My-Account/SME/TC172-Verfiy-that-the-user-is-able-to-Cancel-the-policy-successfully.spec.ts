import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC172 @Regression  Verfiy that the user is able to Cancel the policy successfully", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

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
  const user = users[0];

  const refundDetails = JsonReader.getData<
    Array<{
      Iban: string;
    }>
  >("test-data/cardPaymentData.json");
  const refund = refundDetails[0];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat1").baseUrl);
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
  test("Handling The Cancel Policy Flow", async () => {
    await test.step("Wait briefly before proceeding", async () => {
      await pm.InMySMEPoliciesPage().waitForPageToStabilize();
    });
    await test.step("Wait briefly before proceeding", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.6);
    });
    await test.step("Click on My Policies from side menu", async () => {
      await pm.InMySMEPoliciesPage().clickOnMyPoliciesOptionFromTheSideMenu();
    });

    await test.step("Open policy details", async () => {
      await pm.InMySMEPoliciesPage().clickOnPolicyDetailsButton();
    });

    await test.step("Click on Cancel Policy button", async () => {
      await pm.InMySMEPoliciesPage().clickOnCancelPolicyButton();
    });

    await test.step("Open Reason of Cancellation list", async () => {
      await pm.InMySMEPoliciesPage().clickOnReasonOfCancellationList();
    });

    await test.step("Select Reason of Cancellation option", async () => {
      await pm.InMySMEPoliciesPage().clickOnRandomReasonOfCancellationOption();
    });

    await test.step("Handle refund details", async () => {
      await pm.InMySMEPoliciesPage().handlingTheRefundDetails(refund.Iban);
    });

    await test.step("Wait briefly before proceeding", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.6);
    });

    await test.step("Click on Yes, Cancel the Policy button", async () => {
      await pm.InMySMEPoliciesPage().clickOnYesCancelThePolicyButton();
    });

    await test.step("Verify the thank-you message appeared", async () => {
      await pm.InMySMEPoliciesPage().verifyTheThankMessageAppeard();
    });
    await test.step("Wait briefly After everything", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.6);
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC169 @Regression  Verfiy that the Actions endorsenement buttons are shown and clickable", () => {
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
  test("Click On My Policis From The Side Menu", async () => {
    await test.step("Wait for My SME Policies page to load", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });
    await test.step("Click On My Policies", async () => {
      await pm.InMySMEPoliciesPage().clickOnMyPoliciesOptionFromTheSideMenu();
    });
  });

  test("Handling the Buttons are clickable", async () => {
    await test.step("Open policy details", async () => {
      await pm.InMySMEPoliciesPage().clickOnPolicyDetailsButton();
    });

    await test.step("Wait briefly before adding add-ons", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });

    await test.step("Click on Add Add-Ons button", async () => {
      await pm.InMySMEPoliciesPage().clickOnAddAddOnsButton();
    });

    await test.step("Go back after Add Add-Ons", async () => {
      await pm.InMySMEPoliciesPage().goBack();
    });

    await test.step("Click on Cancel Policy button", async () => {
      await pm.InMySMEPoliciesPage().clickOnCancelPolicyButton();
    });

    await test.step("Go back after Cancel Policy", async () => {
      await pm.InMySMEPoliciesPage().goBack();
    });

    await test.step("Click on Add Driver button", async () => {
      await pm.InMySMEPoliciesPage().clickOnAddDriverButton();
    });

    await test.step("Go back after Add Driver", async () => {
      await pm.InMySMEPoliciesPage().goBack();
    });

    await test.step("Click on Download button", async () => {
      await pm.InMySMEPoliciesPage().clickOnDownloadButton();
    });

    await test.step("Wait briefly after Download", async () => {
      await pm.InMySMEPoliciesPage().waitForSeconds(0.5);
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

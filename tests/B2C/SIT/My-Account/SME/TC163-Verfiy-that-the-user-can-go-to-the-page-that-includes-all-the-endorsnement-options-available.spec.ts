import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC163 @Regression  Verfiy that the user can go to the page that includes all the endorsnement options available", () => {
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
      await pm.InMySMEPoliciesPage().waitForSeconds(3);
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

    await test.step("Validate Add Add-Ons button is visible", async () => {
      await expect(pm.InMySMEPoliciesPage().addAddOnsButton).toBeVisible();
    });

    await test.step("Validate Cancel Policy button is visible", async () => {
      await expect(pm.InMySMEPoliciesPage().cancelPolicyButton).toBeVisible();
    });

    await test.step("Validate Add Driver button is visible", async () => {
      await expect(pm.InMySMEPoliciesPage().addDriverButton).toBeVisible();
    });

    await test.step("Validate Download button is visible", async () => {
      await expect(pm.InMySMEPoliciesPage().downloadButton).toBeVisible();
    });
  });
  test.afterAll(async () => {
    await browser.close();
  });
});

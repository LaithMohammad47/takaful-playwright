import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC03 @Regression  Verify correct plan types are displayed for Individual product", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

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

  test("Fill Motor Insurance Form", async () => {
    await test.step("Fill policy holder details", async () => {
      await pm.InMotorInsurancePage().fillingThePolicyHolderDetails(
        user.nationalID_IqamaID,
        user.mobileNumber,
        user.customerDOB,
        //user.emailAddress,
      );
    });
    await test.step("Adding the new vehicle - Filling the sequence Number", async () => {
      await pm.InMotorInsurancePage().fillTheNewVehicleForm(user.sequenceNumber, user.emailAddress);
    });
  });

  test("Fill OTP Code", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("Doing Actions in Premium Calculations Page", async () => {
    await test.step("ًWait until the page is completely loaded", async () => {
      await pm.InPremiumCalculationPage().waitForSeconds(3);
    });
    await test.step("Verify if the smart container is exist", async () => {
      await expect(pm.InPremiumCalculationPage().smartInsuranceContainer).toBeVisible();
    });
    await test.step("Verify if the comprehensive container is exist", async () => {
      await expect(pm.InPremiumCalculationPage().comprehensiveInsuranceContainer).toBeVisible();
    });
    await test.step("Verify if the Tpl container is exist", async () => {
      await expect(pm.InPremiumCalculationPage().thirdPartyInsurance).toBeVisible();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

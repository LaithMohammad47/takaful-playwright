import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";
import { allure } from "allure-playwright";
test.describe
  .serial("@TC06 @Regression  @Motor Verify user is able to create policy for 'Comprehensive' for Individual product type", () => {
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
    await test.step("Click on comprehensive insurance container", async () => {
      // await page.waitForTimeout(50000);
      await pm.InPremiumCalculationPage().ClickOnComprehensiveInsurance();
    });

    await test.step("Add Add-Ons", async () => {
      await pm.InPremiumCalculationPage().Add_AddOns();
    });

    await test.step("Click on Add New Driver", async () => {
      await pm.InPremiumCalculationPage().seclectAndclickOnAddNewDriver();
    });

    await test.step("Fill Driver Info", async () => {
      await pm.InPremiumCalculationPage().fillDriverInfo("1023392317", "12-08-1961");
    });

    await test.step("Click on Add Driver Button", async () => {
      await pm.InPremiumCalculationPage().clickOnAddDriverButton();
    });

    await test.step("Click on Proceed Button", async () => {
      await pm.InPremiumCalculationPage().clickOnProceedButton();
    });
  });
  test("Fill OTP Code Again", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test.afterAll(async () => {
    // Close context/browser to finalize video
    const videoPath = await page.video()?.path();
    await page.context().close();
    await browser.close();

    if (videoPath) {
      allure.attachment("Test Video", videoPath, "video/mp4");
    }
  });
});

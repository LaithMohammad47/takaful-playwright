import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC27 @Regression Verify the user is allowed to add up to 5 cars only for the Individual Product", () => {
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

  test("Access The Business types Of Insurance", async () => {
    await test.step("Click Business option from top menu", async () => {
      await pm.ARTHomePage().clickOnTheBusinessOptionFromTheTop();
    });

    await test.step("Select Motor option for Business", async () => {
      await pm.ARTHomePage().clickOnMotorOptionForTheBusiness();
    });

    await test.step("Click Get Your Policy Now on Motor Insurance page", async () => {
      await pm.InMotorInsurancePage().clickOnGetYourPolicyNowAfterClickingOnMotorInsuranceOption();
    });

    await test.step("Fill Business Motor Insurance form", async () => {
      await pm
        .InBusinessMotorInsurancePage()
        .fillingMotorInsuranceFormForBusiness(
          user.CR,
          user.NationalIdIqamaNumber,
          user.mobileNumber,
          user.emailAddress,
          user.VAT,
        );
    });

    await test.step("Enter Policy Start Date dynamically", async () => {
      await pm.InBusinessMotorInsurancePage().handlingThePolicyHolderField();
    });

    await test.step("Accept terms and proceed", async () => {
      await pm.InBusinessMotorInsurancePage().clickOnAcceptAndProceedButton();
    });
  });

  test("Fill OTP Code", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("Handling Adding Vehicles Sections", async () => {
    await test.step("Click on Proceed Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnProceedButton();
    });

    await test.step("Click on Add Vehicle Manually", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnAddVehicleManually();
    });

    await test.step("Select Multiple Cars Sequence Number from Motor Details", async () => {
      await pm.InBusinessMotorInsuranceFlow().selectMultipleCarsVehicle();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

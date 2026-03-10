import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC159 @Regression Verify that a user can add a new vehicle during policy renewal.", () => {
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

  test("Access The Individual Flow", async () => {
    await test.step("Navigate to Individual products page", async () => {
      await pm
        .ARTHomePage()
        .navigateToPage("https://dcp-uat-oci.alrajhitakaful.com/en/products/personal");
    });
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });

    await test.step("Select Motor insurance for Individual", async () => {
      await pm.ARTHomePage().clickOnMotorOptionForTheBusiness();
    });

    await test.step("Click on Policy Renewal button", async () => {
      await pm.InMotorInsurancePage().clickOnPolicyRenewalButton();
    });

    await test.step("Verify National ID / Iqama field is visible", async () => {
      await expect(
        pm.InMotorInsurancePage().nationalID_IqamaNumberInRenewPolicyPopUp,
      ).toBeVisible();
    });

    await test.step("Verify Date of Birth field is visible", async () => {
      await expect(pm.InMotorInsurancePage().dateOfBirthFieldInRenewalPop).toBeVisible();
    });

    await test.step("Enter National ID and Date of Birth in renewal popup", async () => {
      await pm
        .InMotorInsurancePage()
        .handlingThePolicyRenewalPopUp(user.nationalID_IqamaID, user.customerDOB);
    });

    await test.step("Handling the OTPs", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });

    await test.step("Click On Renew policy button", async () => {
      await pm.InMyYourPoliciesFLow().clickOnMyReNewPolicyButton();
      await pm.InMyYourPoliciesFLow().waitForPageToLoad();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});

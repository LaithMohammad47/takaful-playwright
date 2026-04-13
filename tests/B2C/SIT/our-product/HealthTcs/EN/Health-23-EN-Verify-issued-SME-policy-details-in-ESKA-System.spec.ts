import { Browser, Page, test } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";
test.describe
  .serial("@TC023 @Regression @Health User should be able to view SME Policy Details -created from B2B- in ESKA System", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;
  const users = JsonReader.getData<Array<{ username: string; password: string }>>(
    "test-data/eskaUsers.json",
  );
  const user = users[0];
  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("eskaLife").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager(page);
    });
  });
  test("Handling the login Eska Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.InEskaLifeLoginPage().fillTheLoginEskaForm(user.username, user.password);
    });
    await test.step("Click on sign in button", async () => {
      await pm.InEskaLifeLoginPage().clickOnSignInButton();
    });
    await test.step("select branch from the branch list", async () => {
      await pm.InEskaLifeLoginPage().selectValueFromBranchDDL();
    });
    await test.step("Click on sign in button", async () => {
      await pm.InEskaLifeLoginPage().clickOnLoginButton();
    });
    await test.step("wait the left side menu to visible", async () => {
      await pm.InEskaHomePage().theHomeIconInTheSideMenus.waitFor({ state: "visible" });
    });
  });
  test("Accessing the medical policies page", async () => {
    await test.step("open the left side menu", async () => {
      await pm.InEskaHomePage().waitForSeconds(0.5);
      await pm.InEskaHomePage().openTheSideMenu();
    });
    await test.step("click on medical production option", async () => {
      await pm.InEskaHomePage().clickOnMedicalProductions();
    });
    await test.step("click on medical policies option", async () => {
      await pm.InEskaHomePage().clickOnMedicalPoliciesFromTheSideMenu();
    });
    await test.step("Accessing medical policies option", async () => {
      await pm.InEskaHomePage().clickOnMedicalPoliciesOptionFromTheSideMenu();
      await pm.InMedicialPoliciesFlow().searchIconsButton.waitFor({ state: "visible" });
    });
  });
  test("starting the flow of medicial policies", async () => {
    await test.step("click on search icon", async () => {
      await pm.InMedicialPoliciesFlow().clickOnSearchIcon();
    });
    await test.step("fill the policy number", async () => {
      await pm.InMedicialPoliciesFlow().fillThePolicyNumberWithValue("1060021781");
    });
    await test.step("click on policy number option", async () => {
      await pm.InMedicialPoliciesFlow().clickOnPolicyNumberOption();
    });
    await test.step("click on search button", async () => {
      await pm.InMedicialPoliciesFlow().clickOnSearchButton();
    });
    await test.step("click on check box button", async () => {
      await pm.InMedicialPoliciesFlow().clickOnPolicyListOption();
    });
    await test.step("click on financial and installments", async () => {
      await pm.InMedicialPoliciesFlow().clickOnFinancialAndInstallments();
    });
    await test.step("click on view vouchers", async () => {
      await pm.InEskaHomePage().waitForSeconds(0.5);
      await pm.InMedicialPoliciesFlow().verifyPremPlusVatEqualsTotal();
    });
    await test.step("click on view vouchers", async () => {
      await pm.InMedicialPoliciesFlow().clickOnViewVouchers();
    });
    await test.step("click on voucher record row details", async () => {
      await pm.InEskaHomePage().waitForSeconds(0.5);
      await pm.InMedicialPoliciesFlow().clickOnVoucherRecordRowDetails();
    });
  });
  test.afterAll(async () => {
    await browser.close();
  });
});

import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager2 } from "src/Page-Manager/PageManager2.js";
import { API_SetCitizenDateOfBirth } from "tests/apis-folder/set-citizen-dob.js";
import { API_SetIQAMADatOfBirth } from "tests/apis-folder/set-IQAMA-dob.js";
import { delay, openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe
  .serial("TC022 @Regression @Health User should be able to create policy for DH PARTIALLY", () => {
  let page: Page;
  let pm: PageManager2;
  let browser: Browser;
  let nationalID: string;
  const HitOnTHeSetCitizenDateOfBirthAPI = new API_SetCitizenDateOfBirth();
  const HitOnTHeIQAMADOBAPI = new API_SetIQAMADatOfBirth();

  const users = JsonReader.getData<
    Array<{
      username: string;
      password: string;
    }>
  >("test-data/AgentUserUAT.json");
  const user = users[1];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("chromium", JsonReader.getEnv("uat").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager2(page);
    });
  });
  test("Login Actions", async () => {
    await test.step("Click on Agent Login button", async () => {
      await pm.inOnboardingPage().clickOnAgentLoginButton();
    });

    await test.step("Enter username", async () => {
      await pm.inOnboardingPage().fillUserNameField(user.username);
    });

    await test.step("Enter password", async () => {
      await pm.inOnboardingPage().fillPasswordField(user.password);
    });

    await test.step("Click on Sign In button", async () => {
      await pm.inOnboardingPage().clickOnSignInButton();
    });
  });
  test("Verify the visibility of the Create button", async () => {
    await test.step("Click on Quotations button", async () => {
      await pm.inHomePage().clickOnQuotationsTextButton();
    });

    await test.step("Verify Create button is visible", async () => {
      await expect(pm.inHomePage().createButton).toBeVisible({ timeout: 10000 });
    });

    await test.step("Click on Create button", async () => {
      await pm.inHomePage().clickOnCreatButton();
    });
  });

  test("Verify Selecting Individual > DH Option", async () => {
    await test.step("Verify Individual option is visible", async () => {
      await expect(pm.inQuotationsPage().individualOption).toBeVisible({ timeout: 10000 });
    });

    await test.step("Click on Individual option", async () => {
      await pm.inQuotationsPage().clickOnIndividual();
    });

    await test.step("Click on DH option", async () => {
      await pm.inQuotationsPage().clickOnDH_Option();
    });
  });

  test("Handling the sponsor details section", async ({ request }) => {
    HitOnTHeSetCitizenDateOfBirthAPI.setRequest(request);
    const ValuesFromTheApi = await HitOnTHeSetCitizenDateOfBirthAPI.setCitizenInfo();
    nationalID = ValuesFromTheApi.nationalId;
    await test.step("filling the sponsor details section", async () => {
      await pm.inQuotationsPage().handlingTheSponsorDetailsSection(nationalID);
      await pm.inQuotationsPage().waitForSeconds(0.5);
    });
    await test.step("clicking on next button", async () => {
      await pm.inQuotationsPage().clickOnNextButton();
    });
  });
  test("Handling adding helper section", async ({ request }) => {
    HitOnTHeIQAMADOBAPI.setRequest(request);
    const ValuesFromTheApi = await HitOnTHeIQAMADOBAPI.setIqamaInfo(nationalID);

    await test.step("clicking on add helper button", async () => {
      await pm.inQuotationsPage().clickOnAddHelperButton();
    });
    await test.step("filling the helper details", async () => {
      await pm.inQuotationsPage().fillHelperDetails(ValuesFromTheApi.Iqama_ID);
      await pm.inQuotationsPage().waitForSeconds(0.5);
    });
  });
  test.afterAll(async () => {
    if (browser) {
      await browser.close();
    }
    await delay(5000);
  });
});

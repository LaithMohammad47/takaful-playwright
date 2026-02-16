import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class MyAccounts extends PageBase {
  public readonly myAccountButton: Locator;
  public readonly individualButton: Locator;
  public readonly smeButton: Locator;

  public readonly nationalIDFieldForTheIndividual: Locator;
  public readonly mobileNumberFieldForTheIndividual: Locator;

  public readonly cr_UnifiedNumber: Locator;
  public readonly smeMobileNumberField: Locator;

  public readonly proceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.myAccountButton = this.page.locator("//span[text()='My Account']");
    this.individualButton = this.page.locator("//div[text()='Individual' and @class='mt-3']");
    this.smeButton = this.page.locator("//div[text()='SME' and @class='mt-3']");

    this.nationalIDFieldForTheIndividual = this.page.getByPlaceholder("National ID");
    this.mobileNumberFieldForTheIndividual = this.page.getByPlaceholder("5XXXXXXXX");

    this.cr_UnifiedNumber = this.page.getByPlaceholder("CR / Unified Number");
    this.smeMobileNumberField = this.page.getByPlaceholder("5XXXXXXXX");

    this.proceedButton = this.page.locator("//button[@type='submit']");
  }

  async clickOnMyAccountButton() {
    await this.clearAllCookies();
    await this.clickButton(this.myAccountButton);
  }
  async clickOnIndividualButton() {
    await this.clickButton(this.individualButton);
  }
  async clickOnSMEButton() {
    await this.clickButton(this.smeButton);
  }

  async handlingTheLoginIndividualForm(nationalID_IqamaID: string, mobileNumber: string) {
    await this.waitUntilVisibilityOfElement(this.nationalIDFieldForTheIndividual);
    await this.waitUntilVisibilityOfElement(this.mobileNumberFieldForTheIndividual);

    await this.setText(this.nationalIDFieldForTheIndividual, nationalID_IqamaID);
    await this.setText(this.mobileNumberFieldForTheIndividual, mobileNumber);
  }

  async handlingTheFirsStepLoginSMEForm(CR: string) {
    await this.waitUntilVisibilityOfElement(this.cr_UnifiedNumber);
    await this.setText(this.cr_UnifiedNumber, CR);
  }

  async handlingTheSecondStepLoginSMEForm(mobileNumber: string) {
    await this.waitUntilVisibilityOfElement(this.smeMobileNumberField);
    await this.setText(this.smeMobileNumberField, mobileNumber);
  }
  async clickOnTheProceedButton() {
    await this.clickButton(this.proceedButton);
  }
  async selectRandomPersonFromDropdown(): Promise<void> {
    const toggle = this.page.locator("#dropdown_selectedIndividualId");

    console.log("Clicking dropdown toggle...");
    await toggle.click();

    // Target ONLY the correct dropdown using aria-labelledby
    const dropdownMenu = this.page.locator(
      '[ngbdropdownmenu][aria-labelledby="dropdown_selectedIndividualId"]',
    );

    console.log("Waiting for correct dropdown menu to appear...");
    await expect(dropdownMenu).toBeVisible();

    const options = dropdownMenu.locator(".dropdown-item");
    await expect(options.first()).toBeVisible();

    const count = await options.count();
    console.log(`Found ${count} options`);

    if (count === 0) {
      throw new Error("No dropdown options found");
    }

    const randomIndex = Math.floor(Math.random() * count);
    console.log(`Selecting random index: ${randomIndex}`);

    const selectedOption = options.nth(randomIndex);
    const text = await selectedOption.textContent();

    console.log(`Selected option text: "${text?.trim()}"`);

    await selectedOption.click();

    console.log("Option clicked successfully.");
  }
}

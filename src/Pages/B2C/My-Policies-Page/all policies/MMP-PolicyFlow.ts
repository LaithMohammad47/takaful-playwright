import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class mmpFlow extends PageBase {
  public readonly emailAddressField: Locator;
  public readonly professionDropDownList: Locator;
  public readonly RadiantionOncologuOptionFromprofessionDropDownList: Locator;
  public readonly policyDurationDropDownList: Locator;
  public readonly oneYearOptionFromPolicyDurationDropDownList: Locator;
  public readonly noClaimsButton: Locator;
  public readonly noCircumstancesButton: Locator;
  public readonly noMedicalMalpracticeButton: Locator;
  public readonly policyStartDateField: Locator;
  public readonly calculatePremiumButton: Locator;
  public readonly editOnIbanButton: Locator;
  public readonly saveButton: Locator;
  public readonly visaOptionInPaymentMethod: Locator;
  public readonly confirmAndPayButton: Locator;
  public readonly finalCheckBox: Locator;
  public readonly limitOfIndemnityDropDownList: Locator;
  public readonly OptionFromlimitOfIndemnityDropDownList: Locator;
  public readonly proceedButton: Locator;
  public readonly acceptAndProceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.proceedButton = this.page.locator("//button[.//span[text()='Proceed']]");
    this.acceptAndProceedButton = this.page.getByRole("button", { name: "Accept and Proceed" });
    this.OptionFromlimitOfIndemnityDropDownList = this.page.locator(
      "(//input[@class='dropdown-search-input w-100 border-1px-text-light-gray ps-3 py-2a transition ng-untouched ng-pristine ng-valid ng-star-inserted']//following::div[1])[2]",
    );
    this.limitOfIndemnityDropDownList = this.page.locator(
      "(//label[text()=' Limit of indemnity ']//following::div[1])[1]",
    );
    this.finalCheckBox = this.page.locator("#confirm");
    this.visaOptionInPaymentMethod = this.page.locator(
      "(//p[text()=' Cards ']//following::art-custom-icon)[2]",
    );
    this.confirmAndPayButton = this.page.locator("//span[text()='Confirm & Pay']");
    this.emailAddressField = this.page.getByPlaceholder("Example@email.com");
    this.professionDropDownList = this.page.locator(
      "(//label[text()= ' Profession ']//following::div)[1]",
    );
    this.RadiantionOncologuOptionFromprofessionDropDownList = this.page.locator(
      "//div[text()=' Radiation Oncology ']",
    );
    this.policyDurationDropDownList = this.page.locator(
      "(//label[text()=' Policy Duration ']//following::div)[1]",
    );
    this.oneYearOptionFromPolicyDurationDropDownList = this.page.locator(
      "//div[text()=' 1 Year ']",
    );
    this.noClaimsButton = this.page.locator("//label[@for='previous_claims1']");
    this.noCircumstancesButton = this.page.locator("//label[@for='circumstance_awareness1']");
    this.noMedicalMalpracticeButton = this.page.locator("//label[@for='prev_policy1']");
    this.policyStartDateField = this.page.getByPlaceholder("DD-MM-YYYY");
    this.calculatePremiumButton = this.page.locator("//button//span[text()='Calculate Premium']");
    this.editOnIbanButton = this.page.locator(
      "//button[@class='IconButtonComponent rounded rounded-10 border-1px-main-light-blue']",
    );
    this.saveButton = this.page.locator("//span[text()='Save']");
  }

  async handlingThePolicyDetailsSection(emailAddress: string) {
    await this.setText(this.emailAddressField, emailAddress);
    await this.clickButton(this.professionDropDownList);
    await this.waitForSeconds(1);
    await this.clickButton(this.RadiantionOncologuOptionFromprofessionDropDownList);
    await this.waitForSeconds(0.2);
    await this.clickButton(this.limitOfIndemnityDropDownList);
    await this.waitForSeconds(0.2);
    await this.clickButton(this.OptionFromlimitOfIndemnityDropDownList);
    await this.waitForSeconds(0.2);
    await this.clickButton(this.policyDurationDropDownList);
    await this.waitForSeconds(0.2);
    await this.clickButton(this.oneYearOptionFromPolicyDurationDropDownList);
  }
  async handlingTheClaimsHistory() {
    await this.clickButton(this.noClaimsButton);
    await this.clickButton(this.noCircumstancesButton);
  }
  async handlingTheOtherInformation() {
    await this.clickButton(this.noMedicalMalpracticeButton);
  }
  async fillThePolicyHolderDetails() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    const futureDate = `${day}-${month}-${year}`;
    await this.setText(this.policyStartDateField, futureDate);
    await this.clickButton(this.finalCheckBox);
  }
  async clickOnCalculatePremiumButtonAndProceedButton() {
    await this.clickButton(this.calculatePremiumButton);
    await this.waitForSeconds(0.5);
    await this.clickButton(this.proceedButton);
  }
  async handlingThePayAction() {
    await this.clickButton(this.editOnIbanButton);
    await this.clickButton(this.saveButton);
    await this.clickButton(this.visaOptionInPaymentMethod);
    await this.clickButton(this.confirmAndPayButton);
  }
  async clickOnAcceptAndProceedButton() {
    const popup = this.page.locator("//section[@class='art-close-circle']");
    try {
      await popup.waitFor({ state: "visible", timeout: 2000 });
      await popup.click();
      await popup.waitFor({ state: "hidden", timeout: 2000 }).catch(() => {});
    } catch {
      console.warn("Popup did not appear, continuing...");
    }
    await this.clickButton(this.acceptAndProceedButton);
  }
}

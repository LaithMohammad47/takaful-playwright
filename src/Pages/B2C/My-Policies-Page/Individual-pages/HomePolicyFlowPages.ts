import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class homePolicyCreationFlow extends PageBase {
  public readonly emailAddressField: Locator;
  public readonly no_PreviousClaims: Locator;
  public readonly no_proposalWasRejected: Locator;
  public readonly dateOfPolicyStartDate: Locator;
  public readonly proceedButton: Locator;
  public readonly skipAndInsuranceButton: Locator;
  public readonly visaOptionInPaymentMethod: Locator;
  public readonly confirmAndPayButton: Locator;
  public readonly editOnIbanButton: Locator;
  public readonly saveButton: Locator;
  public readonly acceptAndProceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailAddressField = this.page.getByPlaceholder("Example@email.com");
    this.no_PreviousClaims = this.page.locator("//label[@for='previousClaims1']");
    this.no_proposalWasRejected = this.page.locator("//label[@for='previousRejectedProposals1']");
    this.dateOfPolicyStartDate = this.page.getByPlaceholder("DD-MM-YYYY");
    this.proceedButton = this.page.locator("//button[.//span[text()='Proceed']]");
    this.skipAndInsuranceButton = this.page.locator("//span[text()='Skip and Insure']");
    this.visaOptionInPaymentMethod = this.page.locator(
      "(//p[text()=' Cards ']//following::art-custom-icon)[2]",
    );
    this.confirmAndPayButton = this.page.locator("//span[text()='Confirm & Pay']");
    this.editOnIbanButton = this.page.locator(
      "//button[@class='IconButtonComponent rounded rounded-10 border-1px-main-light-blue']",
    );
    this.saveButton = this.page.locator("//span[text()='Save']");
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
  }
  async fillThePolicyHolderDetails(emailAddress: string) {
    await this.setText(this.emailAddressField, emailAddress);
    await this.clickButton(this.no_PreviousClaims);
    await this.clickButton(this.no_proposalWasRejected);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();

    const futureDate = `${day}-${month}-${year}`;
    await this.setText(this.dateOfPolicyStartDate, futureDate);
  }
  async clickOnProceedButton() {
    //await expect(this.proceedButton).toBeEnabled();
    await this.clickButton(this.proceedButton);
  }
  async clickOnSkipAndInsuranceButton() {
    await this.clickButton(this.skipAndInsuranceButton);
  }
  async handlingThePayAction() {
    await this.clickButton(this.editOnIbanButton);
    await this.clickButton(this.saveButton);
    await this.clickButton(this.visaOptionInPaymentMethod);
    await this.clickButton(this.confirmAndPayButton);
  }
  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProceedButton);
  }
}

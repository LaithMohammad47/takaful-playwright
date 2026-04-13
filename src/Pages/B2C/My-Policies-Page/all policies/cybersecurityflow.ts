import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class cyberinsurance extends PageBase {
  public readonly policyDetailsForTheFirstPolicyExist: Locator;
  public readonly nationalIDIqamaID: Locator;
  public readonly dateOfBirth: Locator;
  public readonly mobileNoField: Locator;
  public readonly acceptAndProceedButton: Locator;
  public readonly emailAddressField: Locator;
  public readonly no_holdingcyberinsurancePolicy: Locator;
  public readonly no_previousinsuranceclaims: Locator;
  public readonly policyStartDate: Locator;
  public readonly proceedButton: Locator;
  public readonly editOnIbanButton: Locator;
  public readonly saveButton: Locator;
  public readonly visaOptionInPaymentMethod: Locator;
  public readonly confirmAndPayButton: Locator;

  constructor(page: Page) {
    super(page);
    this.policyDetailsForTheFirstPolicyExist = this.page.locator(
      "//span[text()='Accept and Proceed']",
    );
    this.nationalIDIqamaID = this.page.getByPlaceholder("National ID / Iqama ID");
    this.dateOfBirth = this.page.locator("//input[@name='dateOfBirth']");
    this.mobileNoField = this.page.getByPlaceholder("5XXXXXXXX");
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.emailAddressField = this.page.getByPlaceholder("Example@email.com");
    this.no_holdingcyberinsurancePolicy = this.page.locator("//label[@for='holdCyberInsurance1']");
    this.no_previousinsuranceclaims = this.page.locator("//label[@for='hadCyberInsuranceClaims1']");
    this.policyStartDate = this.page.getByPlaceholder("DD - MM - YYYY");
    this.visaOptionInPaymentMethod = this.page.locator(
      "(//p[text()=' Cards ']//following::art-custom-icon)[2]",
    );
    this.confirmAndPayButton = this.page.locator("//span[text()='Confirm & Pay']");
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
    this.editOnIbanButton = this.page.locator(
      "//button[@class='IconButtonComponent rounded rounded-10 border-1px-main-light-blue']",
    );
    this.saveButton = this.page.locator("//span[text()='Save']");
  }

  async handlingTheGetYourPolicyNow(
    nationalID_IqamaID: string,
    customerDOB: string,
    mobileNumber: string,
  ) {
    await this.setText(this.nationalIDIqamaID, nationalID_IqamaID);
    await this.setText(this.dateOfBirth, customerDOB);
    await this.setText(this.mobileNoField, mobileNumber);
    await this.clickButton(this.acceptAndProceedButton);
  }
  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
  async handlingTheQuotationPage(emailAddress: string) {
    await this.setText(this.emailAddressField, emailAddress);
    await this.clickButton(this.no_holdingcyberinsurancePolicy);
    await this.clickButton(this.no_previousinsuranceclaims);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    const futureDate = `${day}-${month}-${year}`;
    await this.setText(this.policyStartDate, futureDate);
  }

  async handlingThePayAction() {
    await this.clickButton(this.editOnIbanButton);
    await this.clickButton(this.saveButton);
    await this.clickButton(this.visaOptionInPaymentMethod);
    await this.clickButton(this.confirmAndPayButton);
  }
}

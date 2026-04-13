import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "../../../Base-Methods/PageBase.js";

export class MotorInsurancePage extends PageBase {
  public readonly getYourPolicyNow: Locator;
  public readonly nationalID_IqamaIDField: Locator;
  public readonly dateOfBirthField: Locator;
  public readonly dateOfBirthFieldInRenewalPop: Locator;

  public readonly dateOfBirthIcon: Locator;
  public readonly dateOfBirthYear: Locator;
  public readonly dateOfBirthMonth: Locator;
  public readonly mobileNumberField: Locator;
  public readonly emailAddressField: Locator;
  public readonly sequenceNumberSection: Locator;
  public readonly ownerShipTransfer: Locator;
  public readonly customNumberSection: Locator;
  public readonly sequenceNumberFieldFromTheSequenceNumberSection: Locator;
  public readonly acceptAndProceedButton: Locator;
  public readonly policyStartDate: Locator;
  public readonly checkBoxForAgreement: Locator;
  public readonly policyStartDateErrorMessage: Locator;
  public readonly emailAddressFieldInVechicleSection: Locator;
  public readonly proceedButton: Locator;
  public readonly policyRenewalButton: Locator;
  public readonly crFieldInRenewPolicyPopUp: Locator;
  public readonly nationalID_IqamaNumberInRenewPolicyPopUp: Locator;
  public readonly proceedButtonInRenewPolicyPopUp: Locator;
  public readonly sellerNationalID_IQAMAID: Locator;
  public readonly sequenceNumberFieldOwnerShipTransfer: Locator;
  public readonly emailAddressOwnerShipTransfer: Locator;
  public readonly proceedButtonInTheRnewalPopUp: Locator;
  public readonly customNumberFiled: Locator;
  public readonly manufactureYear: Locator;
  public readonly searchField: Locator;
  public readonly unifiedNumber: Locator;
  public readonly vatField: Locator;

  constructor(page: Page) {
    super(page);

    this.unifiedNumber = this.page.locator("//input[@placeholder='Unified Number']");

    this.vatField = this.page.getByPlaceholder("3XXXXXXXXXXXXX3");
    this.searchField = this.page.locator(
      "//input[@class='dropdown-search-input w-100 border-1px-text-light-gray ps-3 py-2a transition ng-valid ng-star-inserted ng-dirty ng-touched']",
    );
    this.manufactureYear = this.page.locator(
      "(//label[text()=' Manufacture Year ']//following::div[1])[2]",
    );
    this.customNumberFiled = this.page.locator(
      "(//label[text()=' Custom Number ']//following::input[1])[2]",
    );
    this.dateOfBirthFieldInRenewalPop = this.page.locator(
      "//label[contains(text(),'Date')]//following::input[1]",
    );
    this.emailAddressOwnerShipTransfer = this.page.locator(
      '((//label[contains(text()," Email Address ")])[1]//following::input[1])[1]',
    );
    this.sellerNationalID_IQAMAID = this.page.locator(
      '((//label[contains(text(),"Seller\'s National ID/Iqama Number")])[2]//following::input[1])[1]',
    );
    this.sequenceNumberFieldOwnerShipTransfer = this.page.locator(
      '((//label[contains(text()," Sequence Number ")])[2]//following::input[1])[1]',
    );
    this.proceedButtonInRenewPolicyPopUp = this.page.locator("//button[@type='submit']");
    this.crFieldInRenewPolicyPopUp = this.page.locator(
      "(//label[text()=' CR Number ']//following::input[1])[1]",
    );
    this.nationalID_IqamaNumberInRenewPolicyPopUp = this.page.locator(
      "//label[contains(text(),'National ID')]//following::input[1]",
    );

    this.proceedButton = this.page.locator("//button[@type='submit']");
    this.policyStartDateErrorMessage = this.page.locator(
      "//small[@class='text-danger font-size-14 font-weight-400 ms-3 line-height-normal ng-star-inserted']",
    );
    this.getYourPolicyNow = this.page.locator("//span[text()='Get Your Policy Now']");
    this.nationalID_IqamaIDField = this.page.getByPlaceholder("National ID / Iqama ID");
    this.dateOfBirthField = this.page.locator("//input[@name='dateOfBirth']");
    this.mobileNumberField = this.page.getByPlaceholder("5XXXXXXXX");
    this.sequenceNumberSection = this.page.locator("//*[@id='SEQUENCE_NUMBER']");
    this.sequenceNumberFieldFromTheSequenceNumberSection = this.page
      .locator("input[placeholder='Sequence Number']")
      .nth(1);
    this.ownerShipTransfer = this.page.locator("//*[@id='OWNERSHIP_TRANSFER']");
    this.customNumberSection = this.page.locator("//*[@id='CUSTOM_NUMBER']");
    this.dateOfBirthIcon = this.page.locator("(//span[@class='mat-mdc-button-touch-target'])[1]");
    this.dateOfBirthYear = this.page.locator("//span[text()=' 2025 ']");
    this.dateOfBirthMonth = this.page.locator("//span[text()=' JAN ']");
    this.emailAddressField = this.page.getByPlaceholder("Example@email.com");
    this.emailAddressFieldInVechicleSection = this.page.getByPlaceholder("Example@domain.com");
    this.proceedButtonInTheRnewalPopUp = this.page.locator("//span[text()='Proceed']");
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.policyStartDate = this.page.getByPlaceholder("DD-MM-YYYY");
    this.checkBoxForAgreement = this.page.locator("#policyMarketingConsentFlag");

    this.policyRenewalButton = this.page.locator("//span[text()='Policy Renewal']");
  }

  async clickOnPolicyRenewalButton() {
    await this.scrollToElement(this.policyRenewalButton);
    await this.clickButton(this.policyRenewalButton);
  }

  async handlingTheRenewPolicyPopUp(CR: string, NationalIdIqamaNumber: string) {
    await expect(this.crFieldInRenewPolicyPopUp).toBeVisible();
    await expect(this.nationalID_IqamaNumberInRenewPolicyPopUp).toBeVisible();
    await expect(this.proceedButtonInRenewPolicyPopUp).toBeVisible();

    await this.setText(this.crFieldInRenewPolicyPopUp, CR);
    await this.setText(this.nationalID_IqamaNumberInRenewPolicyPopUp, NationalIdIqamaNumber);
    await this.clickButton(this.proceedButtonInRenewPolicyPopUp);
  }

  async clickOnGetYourPolicyNowAfterClickingOnMotorInsuranceOption() {
    await this.scrollToElement(this.getYourPolicyNow);
    await this.clickButton(this.getYourPolicyNow);
  }

  async fillingThePolicyHolderDetails(
    nationalID_IqamaID: string,
    mobileNumber: string,
    customerDOB: string,
    // emailAddress: string,
  ) {
    await this.setText(this.nationalID_IqamaIDField, nationalID_IqamaID);
    await this.setText(this.dateOfBirthField, customerDOB);
    await this.setText(this.mobileNumberField, mobileNumber);
    // await this.setText(this.emailAddressField, emailAddress);
    //await this.page.keyboard.press("Tab");
    //  await this.clickButton(this.getYourPolicyNow);
    await this.clickButton(this.acceptAndProceedButton);
  }

  async fillingTheHealhPolicyForm(
    CR: string,
    // VAT: string,
    nationalID_IqamaID: string,
    mobileNumber: string,
    //  customerDOB: string,
    //emailAddress: string,
  ) {
    await this.setText(this.unifiedNumber, CR);

    await this.setText(this.nationalID_IqamaIDField, nationalID_IqamaID);
    // await this.setText(this.dateOfBirthField, customerDOB);
    await this.setText(this.mobileNumberField, mobileNumber);
    // await this.setText(this.emailAddressField, emailAddress);
    await this.page.keyboard.press("Tab");
    await this.clickButton(this.getYourPolicyNow);

    //  await this.setText(this.vatField, VAT);

    await this.clickButton(this.acceptAndProceedButton);
  }

  async checkIfPolicyStartDateCantTakePastDays(): Promise<string> {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const day = String(yesterday.getDate()).padStart(2, "0");
    const month = String(yesterday.getMonth() + 1).padStart(2, "0");
    const year = yesterday.getFullYear();

    return `${day}-${month}-${year}`;
  }
  async getErrorMessageForThePolicyStartDate(): Promise<string> {
    const pastDate = this.checkIfPolicyStartDateCantTakePastDays();
    await this.setText(this.policyStartDate, await pastDate);
    await this.page.keyboard.press("Tab");
    await expect(this.policyStartDateErrorMessage).toBeVisible({
      timeout: 5000,
    });
    const errorMessage = await this.getText(this.policyStartDateErrorMessage);
    console.log(`Policy Start Date Error Message: ${errorMessage}`);
    return errorMessage;
  }

  async fillTheNewVehicleForm(sequenceNumber: string, emailAddress: string) {
    await this.setText(this.sequenceNumberFieldFromTheSequenceNumberSection, sequenceNumber);
    await this.setText(this.emailAddressFieldInVechicleSection, emailAddress);
    await this.waitForSeconds(0.6);
    await this.clickButton(this.proceedButton);
  }

  async fillTheOwnerShipTransferSection(
    nationalID_IqamaID: string,
    sequenceNumber: string,
    emailAddress: string,
  ) {
    await this.clickButton(this.ownerShipTransfer);
    await this.setText(this.sellerNationalID_IQAMAID, nationalID_IqamaID);
    await this.setText(this.sequenceNumberFieldOwnerShipTransfer, sequenceNumber);
    await this.setText(this.emailAddressOwnerShipTransfer, emailAddress);
    await this.page.waitForTimeout(2500);
    await this.clickButton(this.proceedButton);
  }

  async handlingThePolicyRenewalPopUp(nationalID_IqamaID: string, customerDOB: string) {
    await this.setText(this.nationalID_IqamaNumberInRenewPolicyPopUp, nationalID_IqamaID);
    await this.setText(this.dateOfBirthFieldInRenewalPop, customerDOB);
    await this.clickButton(this.proceedButtonInTheRnewalPopUp);
    await this.waitForSeconds(2);
  }

  async fillTheCustomNumberDetails(emailAddress: string) {
    const customNumbers = [
      { customNumber: "1020364518", year: "2021" },
      { customNumber: "1023328002", year: "2024" },
    ];
    await this.clickButton(this.customNumberSection);
    await this.setText(this.customNumberFiled, customNumbers[0].customNumber);
    await this.clickButton(this.manufactureYear);
    await this.page
      .locator(".dropdown-menu.show")
      .locator(".dropdown-item", { hasText: customNumbers[0].year })
      .click();

    await this.setText(this.emailAddressFieldInVechicleSection, emailAddress);
    await this.clickButton(this.proceedButton);
  }
}

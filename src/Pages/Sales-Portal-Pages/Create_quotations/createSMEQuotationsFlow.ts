import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class healthSMEquotationsFlow extends PageBase {
  public readonly addCompanyButton: Locator;
  public readonly unifiedNumberField: Locator;
  public readonly sponsorMobileNumberField: Locator;
  public readonly sponsorEmailIDField: Locator;
  public readonly vatNumberField: Locator;
  public readonly saveButton: Locator;
  public readonly nextButton: Locator;
  public readonly lowestPrice: Locator;
  public readonly addMembersManually: Locator;
  public readonly nationalID_IQAMANumber_BorderNumberField: Locator;
  public readonly DateOFbirthField: Locator;
  public readonly mobileNumberField: Locator;
  public readonly verifyButton: Locator;
  public readonly companyID: Locator;
  public readonly companyID_Option: Locator;
  public readonly shareMDFButton: Locator;
  public readonly iqama_NationalID_inUpdateSponsorDetailsPopUp: Locator;
  public readonly iqama_NationalID_Option_inUpdateSponsorDetailsPopUp: Locator;
  public readonly customerRadioButton: Locator;
  public readonly firstCheckBox: Locator;
  public readonly secondCheckBox: Locator;
  public readonly confirmButton: Locator;
  public readonly LastCheckBox: Locator;
  public readonly payButton: Locator;
  public readonly TheLastPayButton: Locator;
  public readonly paymentVisaMethod: Locator;

  constructor(page: Page) {
    super(page);
    this.payButton = this.page.locator("//span[text()='Pay']");
    this.TheLastPayButton = this.page.locator("//button[@id='pay']");
    this.paymentVisaMethod = this.page.locator("//div[contains(@data-type,'VISA')]");
    this.confirmButton = this.page.locator("//span[text()='Confirm']");
    this.LastCheckBox = this.page.locator(
      "//div[contains(text(),' By clicking checkbox to agree, you confirm that the data and information on the application form are correct and complete. check our ')]/preceding::label[1]",
    );
    this.firstCheckBox = this.page.locator("//mat-checkbox[@id='mat-checkbox-2']");
    this.secondCheckBox = this.page.locator("//mat-checkbox[@id='mat-checkbox-1']");
    this.nationalID_IQAMANumber_BorderNumberField = this.page.getByRole("textbox", {
      name: "National Id/ Iqama Number/ Border Number",
    });
    this.iqama_NationalID_inUpdateSponsorDetailsPopUp = this.page.locator(
      "//span[text()='Iqama/National ID']",
    );
    this.customerRadioButton = this.page.locator("//span[text()='Customer']");
    this.iqama_NationalID_Option_inUpdateSponsorDetailsPopUp = this.page.locator(
      "(//mat-option[@role='option'])[1]",
    );
    this.DateOFbirthField = this.page.getByRole("textbox", {
      name: "Date Of Birth",
    });
    this.mobileNumberField = this.page.getByRole("textbox", {
      name: "Mobile Number",
    });
    this.addCompanyButton = this.page.getByRole("button", { name: "Add  Company" });
    this.companyID = this.page.locator("//span[text()='Company ID']");
    this.shareMDFButton = this.page.locator("//span[text()='Share MDF link']");
    this.companyID_Option = this.page.locator("//mat-option[contains(@id,'mat-option')]");
    this.unifiedNumberField = this.page.getByRole("textbox", { name: "Unified Number" });
    this.sponsorMobileNumberField = this.page.getByRole("textbox", {
      name: "Sponsor Mobile Number",
    });
    this.sponsorEmailIDField = this.page.getByRole("textbox", { name: "Sponsor Email ID" }).nth(0);
    this.vatNumberField = this.page.getByRole("textbox", { name: "VAT Number" });
    this.saveButton = this.page.getByRole("button", { name: "Save" });
    this.verifyButton = this.page.getByRole("button", { name: "Verify" });
    this.nextButton = this.page.locator("//span[text()='Next']");
    this.lowestPrice = this.page.locator("//div[text()=' Lowest Price ']");
    this.addMembersManually = this.page.getByRole("button", { name: "Add Members Manually" });
  }
  async handlingThe2CheckBOxes() {
    await this.clickButton(this.firstCheckBox);
    await this.clickButton(this.secondCheckBox);
  }
  async handlingThelastCheckBox() {
    await this.clickButton(this.LastCheckBox);
  }
  async handlingTheLastPaymentMethod() {
    await this.clickButton(this.paymentVisaMethod);
  }
  async clickOnMDFbutton() {
    await this.clickButton(this.shareMDFButton);
  }
  async clickOnPayButton() {
    await this.clickButton(this.payButton);
  }
  async clickOnLastPayButton() {
    await this.clickButton(this.TheLastPayButton);
  }
  async clickOnConfirmButton() {
    await this.clickButton(this.confirmButton);
  }
  async clickOnCustomerRadioButton() {
    await this.clickButton(this.customerRadioButton);
  }
  async clickOnNationalIqamaIdOptionbutton() {
    await this.clickButton(this.iqama_NationalID_Option_inUpdateSponsorDetailsPopUp);
  }
  async clickOnCompanyIDField() {
    await this.clickButton(this.companyID);
  }
  async clickOnCompanyID_Option() {
    await this.clickButton(this.companyID_Option);
  }
  async clickOnCompanyButton() {
    await this.clickButton(this.addCompanyButton);
  }
  async clickOnVerifyButton() {
    await this.clickButton(this.verifyButton);
  }

  async clickOnAddMembersManually() {
    await this.clickButton(this.addMembersManually);
  }
  async clickOnLowestPriceButton() {
    await this.clickButton(this.lowestPrice);
  }
  async clickOnNextButton() {
    await this.clickButton(this.nextButton);
  }
  async fillTheNewCompanyDetails(
    unifiedNO: string,
    sponsorMobileNO: string,
    sponsorEmailID: string,
    vatValue: string,
  ) {
    await this.setText(this.unifiedNumberField, unifiedNO);
    await this.setText(this.sponsorMobileNumberField, sponsorMobileNO);
    await this.setText(this.sponsorEmailIDField, sponsorEmailID);
    await this.setText(this.vatNumberField, vatValue);
  }
  async fillTheNewMembersDetails(
    nationalIDValue: string,
    dateOfBirthValue: string,
    mobileNumberValue: string,
  ) {
    await this.setText(this.nationalID_IQAMANumber_BorderNumberField, nationalIDValue);
    await this.page.keyboard.press("Tab");
    await this.DateOFbirthField.pressSequentially(dateOfBirthValue, { delay: 100 });
    await this.page.mouse.click(10, 10);
    await this.setText(this.mobileNumberField, mobileNumberValue);
  }

  async clickOnSaveButton() {
    await this.clickButton(this.saveButton);
  }
  async clickOnIqamaNationalIDField() {
    await this.clickButton(this.iqama_NationalID_inUpdateSponsorDetailsPopUp);
  }
}

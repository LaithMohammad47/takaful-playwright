import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class healthflowpages extends PageBase {
  public readonly addMemberManually: Locator;
  public readonly memberIdField: Locator;
  public readonly dateOfBirthField: Locator;
  public readonly mobileNoField: Locator;
  public readonly addToListButton: Locator;
  public readonly proceedButton: Locator;
  public readonly selectPlanAndProceedButton: Locator;
  public readonly selectHealtDeclarationCheckBox: Locator;
  public readonly confirmAndProceedButton: Locator;
  constructor(page: Page) {
    super(page);
    this.addMemberManually = this.page.locator("//span[text()='add member manually']");
    this.memberIdField = this.page.getByPlaceholder("XXXXXXXXXX");
    this.dateOfBirthField = this.page.getByPlaceholder("DD - MM - YYYY");
    this.mobileNoField = this.page.getByPlaceholder("5XXXXXXXX");
    this.addToListButton = this.page.locator("//span[text()='Add to list']");
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
    this.selectPlanAndProceedButton = this.page.locator("//span[text()='Select Plan & Proceed']");
    this.selectHealtDeclarationCheckBox = this.page.locator(
      "//input[@class='CheckboxInputComponent__input']",
    );
    this.confirmAndProceedButton = this.page.locator("//span[text()='Confirm & Proceed']");
  }

  async clickOnAddMemberManually() {
    await this.clickButton(this.addMemberManually);
  }
  async fillingTheMemberDetails(memberID: string, dateOfbirthMember: string, mobileNumber: string) {
    await this.setText(this.memberIdField, memberID);
    await this.setText(this.dateOfBirthField, dateOfbirthMember);
    await this.setText(this.mobileNoField, mobileNumber);
  }
  async clickOnAddToListButton() {
    await this.clickButton(this.addToListButton);
  }
  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
  async clickOnSelectPlanAndProceed() {
    await this.clickButton(this.selectPlanAndProceedButton);
  }
  async handlingThePopUpInMedicalDeclarationPage() {
    await this.clickButton(this.selectHealtDeclarationCheckBox);
    await this.clickButton(this.confirmAndProceedButton);
  }
}

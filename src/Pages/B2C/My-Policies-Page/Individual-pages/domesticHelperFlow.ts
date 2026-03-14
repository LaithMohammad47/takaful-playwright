import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class domesticHelperflow extends PageBase {
  public readonly emailAdress: Locator;
  public readonly acceptAndProceedButton: Locator;
  public readonly gotitButton: Locator;
  public readonly domesticHelperIdField: Locator;
  public readonly dateOfBirthField: Locator;
  public readonly mobileNumberField: Locator;
  public readonly addButton: Locator;
  public readonly proceedButton: Locator;
  constructor(page: Page) {
    super(page);
    this.emailAdress = this.page.getByPlaceholder("Example@domain.com");
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.gotitButton = this.page.locator('//button//span[text()="Got it"]');
    this.domesticHelperIdField = this.page.getByPlaceholder("XXXXXXXXXXX");
    this.dateOfBirthField = this.page.locator("//input[@name='dateOfBirth']");
    this.mobileNumberField = this.page.getByPlaceholder("5XXXXXXXX");
    this.addButton = this.page.locator("//span[text()='Add']");
    this.proceedButton = this.page.locator("//button//span[text()='Proceed']");
  }

  async fillTheEmailAddress(emailAddress: string) {
    await this.setText(this.emailAdress, emailAddress);
  }
  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProceedButton);
  }
  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
  async clickOnGotItButton() {
    await this.page.keyboard.press("Escape");
    //await this.clickButton(this.gotitButton);
  }
  async clickOnAddDomesticHelperButton() {
    await this.clickButton(this.addButton);
  }
  async handlingTheDomesticHelperForm(
    domesticHelperId: string,
    dateOfBirthDomesticHelper: string,
    mobileNumber: string,
  ) {
    await this.setText(this.domesticHelperIdField, domesticHelperId);
    await this.setText(this.dateOfBirthField, dateOfBirthDomesticHelper);
    await this.setText(this.mobileNumberField, mobileNumber);
  }
}

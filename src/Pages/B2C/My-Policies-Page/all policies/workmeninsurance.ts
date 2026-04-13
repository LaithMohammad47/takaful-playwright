import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class workmeninsurancelflow extends PageBase {
  public readonly name: Locator;
  public readonly mobileNumber: Locator;
  public readonly email: Locator;
  public readonly timePreferences: Locator;
  public readonly proceedButton: Locator;
  public readonly thanksforreachingoutmessage: Locator;

  constructor(page: Page) {
    super(page);
    this.name = this.page.getByPlaceholder("Full Name");
    this.mobileNumber = this.page.getByPlaceholder("5XXXXXXXX");
    this.email = this.page.getByPlaceholder("Example@domain.com");
    this.timePreferences = this.page.locator("//label[@for='timePreference1']");
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
    this.thanksforreachingoutmessage = this.page.locator(
      "//p[text()='Your request has been submitted successfully. Our team will contact you soon.']",
    );
  }

  generateRandomName(length: number = 6): string {
    const letters = "abcdefghijklmnopqrstuvwxyz";
    let result = "";

    for (let i = 0; i < length; i++) {
      result += letters.charAt(Math.floor(Math.random() * letters.length));
    }

    return result;
  }
  async handlingTheGroupContactDetails(mobileNumber: string, emailAddress: string) {
    const randomName = this.generateRandomName();

    await this.setText(this.name, randomName);
    await this.setText(this.mobileNumber, mobileNumber);
    await this.setText(this.email, emailAddress);
    await this.clickButton(this.timePreferences);
    await this.waitForSeconds(0.2);

    await this.clickButton(this.proceedButton);
  }

  async getTheThankYouMessage() {
    const thanks_message = this.getText(this.thanksforreachingoutmessage);
    await expect((await thanks_message).trim()).toBe(
      "Your request has been submitted successfully. Our team will contact you soon.",
    );
    await this.waitForSeconds(0.2);
  }
}

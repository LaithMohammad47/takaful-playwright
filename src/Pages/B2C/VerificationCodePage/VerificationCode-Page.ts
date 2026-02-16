import { Locator, Page } from "@playwright/test";
import { PageBase } from "../../../Base-Methods/PageBase.js";

export class VerificationCodePage extends PageBase {
  public readonly OTPContainer: Locator;

  constructor(page: Page) {
    super(page);
    this.OTPContainer = this.page.locator("//input[@autocomplete='one-time-code']");
  }
  async fillTheFirstOTPContainer() {
    await this.OTPContainer.first().waitFor({ state: "visible" });
    await this.OTPContainer.first().click();
    for (let i = 0; i < 6; i++) {
      await this.OTPContainer.nth(i).type((i + 1).toString());
      await this.page.waitForTimeout(1000);
    }
    await this.page.keyboard.press("Enter");
    //await this.page.waitForURL(/quotation|summary|details/, { timeout: 30_000 });
  }

  async fillTheOTPsAfterAnyLogin(otpValue: any) {
    //const otp = "0078";
    await this.OTPContainer.first().waitFor({ state: "visible" });
    await this.OTPContainer.first().click();

    for (let i = 0; i < otpValue.length; i++) {
      await this.OTPContainer.nth(i).type(otpValue[i]);
      await this.page.waitForTimeout(500);

      await this.page.keyboard.press("Enter");
    }
  }
}

import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class yourpolicies extends PageBase {
  public readonly renewPolicyButton: Locator;

  constructor(page: Page) {
    super(page);
    this.renewPolicyButton = this.page.locator("(//span[text()='Renew Policy'])[1]");
  }

  async clickOnMyReNewPolicyButton() {
    await this.clickButton(this.renewPolicyButton);
  }

  async waitForPageToLoad() {
    console.log("Waiting for page to load...");

    await this.page.waitForLoadState("load");

    console.log("Page fully loaded.");
  }
}

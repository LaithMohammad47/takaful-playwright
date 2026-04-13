import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class mypolicyallriskflow extends PageBase {
  public readonly startDate: Locator;
  public readonly proceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.startDate = this.page.getByRole("textbox", {
      name: "DD - MM - YYYY",
    });
    this.proceedButton = this.page.locator("span", { hasText: "Proceed" });
  }

  async handlinTheCompanyDetails() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    const futureDate = `${day}-${month}-${year}`;

    await this.setText(this.startDate, futureDate);
  }

  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
}

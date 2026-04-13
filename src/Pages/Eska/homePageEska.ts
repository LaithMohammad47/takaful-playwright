import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class homeEskapage extends PageBase {
  public readonly theHomeIconInTheSideMenus: Locator;
  public readonly medicalProduction: Locator;
  public readonly medicalPoliciesFirst: Locator;
  public readonly medicalPoliciesSecond: Locator;

  constructor(page: Page) {
    super(page);
    this.theHomeIconInTheSideMenus = this.page.locator("(//i[@class='fa fa-home'])[1]");
    this.medicalProduction = this.page.locator("//span[text()='Medical Production']");
    this.medicalPoliciesFirst = this.page.locator("//span[text()='Medical Policies']").nth(0);
    this.medicalPoliciesSecond = this.page.locator("//span[text()='Medical Policies']").nth(1);
  }

  async openTheSideMenu() {
    await this.moveToElement(this.theHomeIconInTheSideMenus);
  }
  async clickOnMedicalProductions() {
    await this.clickButton(this.medicalProduction);
  }
  async clickOnMedicalPoliciesFromTheSideMenu() {
    await this.clickButton(this.medicalPoliciesFirst);
  }
  async clickOnMedicalPoliciesOptionFromTheSideMenu() {
    await this.clickButton(this.medicalPoliciesSecond);
  }
}

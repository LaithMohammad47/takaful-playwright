import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class loginEskapage extends PageBase {
  public readonly username: Locator;
  public readonly password: Locator;
  public readonly signInButton: Locator;
  public readonly branchListDDL: Locator;
  public readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.username = this.page.locator("#userName");
    this.password = this.page.locator("#password");
    this.signInButton = this.page.locator("//button[text()=' Sign in ']");
    this.branchListDDL = this.page.locator("#branchesList");
    this.loginButton = this.page.locator("//button[text()=' login ']");
  }

  async fillTheLoginEskaForm(usernameValue: string, passwordValue: string) {
    await this.setText(this.username, usernameValue);
    await this.setText(this.password, passwordValue);
  }
  async clickOnSignInButton() {
    await this.clickButton(this.signInButton);
  }
  async selectValueFromBranchDDL() {
    await this.selectOptionFromDDL(this.branchListDDL, "1 - Head Office");
  }
  async clickOnLoginButton() {
    await this.clickButton(this.loginButton);
  }
}

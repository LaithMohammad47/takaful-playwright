import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class MyPoliciesPageForIndividual extends PageBase {
  public readonly policyDetailsForTheFirstPolicyExist: Locator;
  public readonly policyDetailsLabel: Locator;
  public readonly policyNumber: Locator;
  public readonly policyPlan: Locator;
  public readonly startDate: Locator;
  public readonly expiryDate: Locator;
  public readonly visaExpiryDate: Locator;
  public readonly male_gender: Locator;
  public readonly single_martialStatus: Locator;
  public readonly email: Locator;
  public readonly acceptAndProceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.visaExpiryDate = this.page.locator("//input[@name='visaExpiryDate']");
    this.male_gender = this.page.locator("//label[@for='gender0']");
    this.single_martialStatus = this.page.locator("//label[@for='maritalStatus0']");
    this.email = this.page.getByPlaceholder("Example@example.com");
    this.policyDetailsForTheFirstPolicyExist = this.page.locator(
      "(//span[@class='rounded-16 d-flex icon-padding background-tint-blue']//following::span[text()='Policy Details'])[1]",
    );
    this.policyDetailsLabel = this.page.locator("//h2[text()=' Policy Details ']");
    this.policyNumber = this.page.locator(
      "(//span[text()='Policy Number']//following::span[1])[1]",
    );
    this.policyPlan = this.page.locator("(//span[text()='Policy plan']//following::span[1])[1]");
    this.startDate = this.page.locator("(//span[text()='Start Date']//following::span[1])[1]");
    this.expiryDate = this.page.locator("(//span[text()='Start Date']//following::span[1])[1]");
  }

  async fillVisitVisaExtensionInsurance(email: string) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    const futureDate = `${day}-${month}-${year}`;

    await this.setText(this.visaExpiryDate, futureDate);
    await this.clickButton(this.male_gender);
    await this.clickButton(this.single_martialStatus);
    await this.setText(this.email, email);
  }
  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProceedButton);
  }
  async clickOnTheFirstPolicyDetailsButton() {
    await this.clickButton(this.policyDetailsForTheFirstPolicyExist);
  }

  async handlingThePolicyDetailsSectionVisibilty() {
    await expect(this.policyDetailsLabel).toBeVisible();
    await expect(this.policyNumber).toBeVisible();
    await expect(this.policyPlan).toBeVisible();
    await expect(this.startDate).toBeVisible();
    await expect(this.expiryDate).toBeVisible();
  }
}

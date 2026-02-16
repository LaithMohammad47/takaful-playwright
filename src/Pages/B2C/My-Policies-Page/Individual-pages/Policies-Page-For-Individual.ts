import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class MyPoliciesPageForIndividual extends PageBase {
  public readonly policyDetailsForTheFirstPolicyExist: Locator;
  public readonly policyDetailsLabel: Locator;
  public readonly policyNumber: Locator;
  public readonly policyPlan: Locator;
  public readonly startDate: Locator;
  public readonly expiryDate: Locator;

  constructor(page: Page) {
    super(page);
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

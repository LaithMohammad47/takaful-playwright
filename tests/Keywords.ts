import { chromium, firefox, webkit, Browser, Page } from "@playwright/test";
import fs from "fs";

/**
 * Open a browser and navigate to the given URL.
 * Supports: chromium, firefox, webkit, edge.
 * Returns both the browser instance and the first page.
 */
export async function openBrowser(
  browserName: string,
  url: string,
): Promise<{ browser: Browser; page: Page }> {
  let browser: Browser;

  switch (browserName.toLowerCase()) {
    case "chrome":
    case "chromium":
      browser = await chromium.launch({ headless: false });
      break;

    case "firefox":
      browser = await firefox.launch({ headless: false });
      break;

    case "safari":
    case "webkit":
      browser = await webkit.launch({ headless: false });
      break;

    case "edge":
      browser = await chromium.launch({
        headless: false,
        channel: "msedge",
      });
      break;

    default:
      throw new Error(`Browser "${browserName}" not supported`);
  }

  if (!fs.existsSync("test-videos")) {
    fs.mkdirSync("test-videos");
  }
  // Create a new context with viewport and video recording
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: "test-videos/", size: { width: 1280, height: 720 } },
  });

  // Open a new page in the context
  const page = await context.newPage();

  // Navigate to the URL
  await page.goto(url);

  return { browser, page };
}

/**
 * Simple delay utility
 */
export async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

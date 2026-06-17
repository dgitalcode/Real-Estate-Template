/**
 * Screenshot capture script for Real Estate Template
 * Captures website content only — no browser UI
 *
 * Usage:
 *   npm install playwright
 *   node scripts/screenshot.js
 *
 * Copyright © 2026 D-GITALCODE
 */

const { chromium } = require("playwright");
const path = require("path");

const BASE_URL = "http://localhost:3456";
const OUTPUT_DIR = path.join(__dirname, "..", "screenshots");

const captures = [
  { name: "hero-section", selector: "#hero", fullPage: false },
  { name: "properties-section", selector: "#properties", fullPage: false },
  { name: "about-section", selector: "#about", fullPage: false },
  { name: "categories-section", selector: "#categories", fullPage: false },
  { name: "showcase-section", selector: "#showcase", fullPage: false },
  { name: "statistics-section", selector: "#statistics", fullPage: false },
  { name: "agents-section", selector: "#agents", fullPage: false },
  { name: "testimonials-section", selector: "#testimonials", fullPage: false },
  { name: "gallery-section", selector: "#gallery", fullPage: false },
  { name: "contact-section", selector: "#contact", fullPage: false },
  { name: "full-page", selector: null, fullPage: true },
];

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  for (const capture of captures) {
    const filePath = path.join(OUTPUT_DIR, `${capture.name}.png`);

    if (capture.fullPage) {
      await page.screenshot({ path: filePath, fullPage: true });
    } else {
      const element = await page.$(capture.selector);
      if (element) {
        await element.screenshot({ path: filePath });
      }
    }

    console.log(`Captured: ${capture.name}.png`);
  }

  // Mobile screenshot
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({
    path: path.join(OUTPUT_DIR, "mobile-hero.png"),
    fullPage: false,
  });
  console.log("Captured: mobile-hero.png");

  await browser.close();
  console.log("All screenshots captured successfully.");
}

main().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});

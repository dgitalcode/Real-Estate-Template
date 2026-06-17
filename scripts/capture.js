const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const OUT = path.resolve(__dirname, "..", "screenshots");
const BASE = "http://localhost:3456";

const sections = [
  "hero",
  "properties",
  "about",
  "categories",
  "showcase",
  "statistics",
  "agents",
  "testimonials",
  "gallery",
  "contact",
];

async function run() {
  fs.mkdirSync(OUT, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  await page.goto(BASE, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(3000);

  for (const id of sections) {
    const el = await page.$("#" + id);
    if (el) {
      const file = path.join(OUT, id + "-section.png");
      await el.screenshot({ path: file });
      console.log("OK:", file);
    }
  }

  await page.screenshot({
    path: path.join(OUT, "full-page.png"),
    fullPage: true,
  });
  console.log("OK: full-page.png");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: path.join(OUT, "mobile-hero.png"),
    clip: { x: 0, y: 0, width: 390, height: 844 },
  });
  console.log("OK: mobile-hero.png");

  await browser.close();
  console.log("Files:", fs.readdirSync(OUT));
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

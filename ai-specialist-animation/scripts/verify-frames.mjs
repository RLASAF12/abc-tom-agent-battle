import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const OUT = "/opt/cursor/artifacts/screenshots";
fs.mkdirSync(OUT, { recursive: true });

const frames = [0, 45, 90, 140, 179];
const base = "http://localhost:3030/ai-specialist/scene-1";

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM || undefined,
});
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });

for (const frame of frames) {
  const url = `${base}?frame=${frame}&paused=1`;
  await page.goto(url, { waitUntil: "networkidle" });
  // Wait for canvaskit / skottie to paint
  await page.waitForSelector("#main-canvas", { timeout: 30000 });
  await page.waitForTimeout(2500);
  const canvas = page.locator("#main-canvas");
  const file = path.join(OUT, `ai-specialist-frame-${frame}.png`);
  await canvas.screenshot({ path: file });
  console.log("saved", file);
}

await page.screenshot({
  path: path.join(OUT, "ai-specialist-player-full.png"),
  fullPage: true,
});
console.log("saved full player screenshot");

await browser.close();

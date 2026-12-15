import { chromium } from "@playwright/test";
import { workflows } from "../lib/workflows.ts";

const origin = process.argv[2] ?? "http://127.0.0.1:3000/";
const scenes = [
  ["desktop", "/", 1280, 900, "light"],
  ["mobile", "/", 390, 844, "light"],
  ["night", "/", 390, 844, "dark"],
  ["short", "/", 320, 568, "light"],
  ["workflows", workflows.path, 390, 844, "light"],
  ["workflows-night", workflows.path, 390, 844, "dark"],
] as const;

const browser = await chromium.launch();
try {
  for (const [name, path, width, height, colorScheme] of scenes) {
    const page = await browser.newPage({
      viewport: { width, height },
      colorScheme,
      reducedMotion: "reduce",
    });
    const response = await page.goto(new URL(path, origin).href);
    if (!response?.ok() || !(await page.title()).includes("Andrew Fulton")) {
      throw new Error(`Expected the production build at ${origin}`);
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `design/previews/${name}.png`, fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}

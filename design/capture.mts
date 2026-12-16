import { chromium } from "@playwright/test";
import { profile } from "../lib/profile.ts";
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

  const share = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  await share.goto(new URL("/", origin).href);
  await share.addStyleTag({
    content: `
      main { width: 100%; padding: 0; }
      main > :not(header) { display: none; }
      .field-card {
        height: 630px; border-radius: 0; padding: 0;
        align-content: space-between; column-gap: 38px;
      }
      .field-card img { width: 170px; padding: 5px; border-width: 2px; }
      .field-card img, .field-card div { margin-top: 62px; }
      .field-card h1 { font-size: 92px; }
      .field-card p { font-size: 37px; }
      .field-card div::after {
        content: "${profile.business}   ·   ${profile.city}";
        display: block; margin-top: 8px; color: var(--subtle);
        font-size: 26px; white-space: pre;
      }
      .panorama { margin-top: 0; }
    `,
  });
  await share.evaluate(() => document.fonts.ready);
  await share.screenshot({ path: "public/share.png" });
} finally {
  await browser.close();
}

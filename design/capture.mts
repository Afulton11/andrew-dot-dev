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
      main { width: 1040px; padding-block: 0; }
      main > :not(header) { display: none; }
      header { height: 630px; display: grid; grid-template-columns: 1fr 400px; }
      header img { width: 128px; position: absolute; top: 76px; }
      header h1 { font-size: 94px; }
      header p { font-size: 37px; }
      header .fields { width: 370px; justify-self: end; transform: translateY(-24px); }
      header::after { content: "${profile.business}   ·   ${profile.city}";
        position: absolute; bottom: 72px; width: 1040px; padding-top: 24px;
        border-top: 1px solid var(--rule); font-size: 28px; white-space: pre; }
    `,
  });
  await share.evaluate(() => document.fonts.ready);
  await share.screenshot({ path: "public/share.png" });
} finally {
  await browser.close();
}

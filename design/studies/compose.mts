import { execFileSync } from "node:child_process";
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { type Browser, chromium } from "@playwright/test";

// Produce layered EffectCraft proofs using the same local pages as the interactive review.
const gallery = resolve("out/copper");
const paper = "#e8e5de";

async function compose(browser: Browser, device: "Phone" | "Desktop") {
  const phone = device === "Phone";
  const columns = phone ? 3 : 2;
  const scale = phone ? 2 : 1;
  const width = phone ? 390 : 1040;
  const pad = phone ? 36 : 54;
  const gap = phone ? 26 : 42;
  const label = phone ? 51 : 82;
  const totalWidth = 2 * pad + columns * width + (columns - 1) * gap;
  const folder = resolve("out/proofs", device);
  const assets = resolve(folder, "Sources");
  await mkdir(assets, { recursive: true });
  const page = await browser.newPage({
    viewport: { width, height: phone ? 844 : 880 },
    deviceScaleFactor: scale,
    reducedMotion: "reduce",
  });
  const layers = [];
  let y = pad - 10;
  let bottom = 0;
  let labels = "";
  await page.goto(pathToFileURL(`${gallery}/index.html`).href);
  const captions = await page.locator(".caption").allTextContents();
  if (!captions.length) throw new Error("Run npm run studies first.");
  for (const [i, caption] of captions.entries()) {
    const id = caption.slice(0, 2);
    const name = caption.slice(2).trim();
    const theme = ["01", "05", "06"].includes(id) === phone ? "dark" : "light";
    await page.goto(pathToFileURL(`${gallery}/${id}/${theme}.html`).href);
    await page.evaluate(() => document.fonts.ready);
    const height = await page.evaluate((phone) => {
      if (!phone) return document.documentElement.scrollHeight;
      const bridge = document.querySelector(".crossing");
      if (bridge) return Math.ceil(bridge.getBoundingClientRect().bottom);
      const link = document.querySelector(".guide-link");
      if (!link) throw new Error("The example workflow link is missing.");
      return Math.ceil(link.getBoundingClientRect().bottom + 14);
    }, phone);
    const file = `${assets}/${id}-${name}.png`;
    await page.screenshot({
      path: file,
      fullPage: !phone,
      clip: { x: 0, y: 0, width, height },
    });
    const x = pad + (i % columns) * (width + gap);
    const top = y + label;
    layers.push({
      file,
      position: [(x + width / 2) * scale, (top + height / 2) * scale],
    });
    labels += `<div style="left:${x}px;top:${y}px;width:${width}px;height:${label}px"><b>${id}</b>${name}</div>
      <span style="left:${x}px;top:${top}px;width:${width}px;height:${height}px"></span>`;
    bottom = Math.max(bottom, top + height);
    if ((i + 1) % columns === 0) y = bottom + gap - 6;
  }
  const totalHeight = bottom + pad;
  await page.setViewportSize({ width: totalWidth, height: totalHeight });
  const base = `${assets}/Labels.png`;
  await page.setContent(`<style>
    @font-face{font-family:Manrope;src:url("../Assets/Manrope.woff2");font-weight:200 800}
    body{margin:0;background:${paper};font:720 ${phone ? 19 : 31}px Manrope,sans-serif;color:#141d1b}
    div,span{position:absolute;display:flex;gap:.8em;align-items:center;letter-spacing:-.035em}
    b{color:#784321;letter-spacing:.06em;font-size:.72em;font-weight:630}
    span{box-shadow:0 1px 2px #241c1420,0 5px 16px #241c1415}
    </style>${labels}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: base });
  await page.close();
  layers.unshift({
    file: base,
    position: [(totalWidth * scale) / 2, (totalHeight * scale) / 2],
  });
  const steps: { command: string; params: object }[] = [
    {
      command: "comp.new",
      params: {
        name: `Copper · ${device}`,
        width: totalWidth * scale,
        height: totalHeight * scale,
        duration: 1,
        frameRate: 24,
        background: paper,
      },
    },
  ];
  for (const { file, position } of layers) {
    steps.push(
      {
        command: "file.import",
        params: { paths: [file], addToComp: false, sequence: false },
      },
      { command: "layer.addItem", params: { item: basename(file), position } },
    );
  }
  const project = resolve(folder, `${device}.ecproj`);
  const run = (args: string[], input?: string) =>
    execFileSync("effectcraft-cli", args, { input, stdio: ["pipe", "pipe", "inherit"] });
  run(["--empty", "run", "--commands", "-", "--save-as", project], JSON.stringify(steps));
  const data = await readFile(project, "utf8");
  await writeFile(project, data.replaceAll(`${await realpath(assets)}/`, "Sources/"));
  run(["--project", project, "render-frame", "--out", resolve(folder, `${device}.png`)]);
}

const browser = await chromium.launch();
try {
  await compose(browser, "Phone");
  await compose(browser, "Desktop");
} finally {
  await browser.close();
}

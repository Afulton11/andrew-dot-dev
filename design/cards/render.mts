import { readFile, mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { renderSVG } from "uqr";
import { fullName, profile } from "../../lib/profile.ts";

// All measurements below are pixels at 600 dpi, including 75 px of bleed per edge.
const name = fullName(profile);
const domain = new URL(profile.site).hostname;
const output = "design/cards";
const trim = { x: 75, y: 75, width: 2100, height: 1200 };
const viewport = { width: 2250, height: 1350 };
const qr = renderSVG(profile.site, { ecc: "Q", border: 4 })
  .replace('fill="black"', 'fill="#142f29"')
  .replace('fill="white"', 'fill="#faf9f2"');
const asset = async (file: string, type = "image/svg+xml") =>
  `data:${type};base64,${(await readFile(file)).toString("base64")}`;
const serif = await asset(
  "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
  "font/woff2",
);
const sans = await asset(
  "node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  "font/woff2",
);
const hills = await asset("public/morning.svg");
const mark = await asset("design/artwork/pasture.svg");

const styles = `
  @font-face { font-family: Geist; src: url("${sans}"); font-weight: 100 900; }
  @font-face { font-family: Newsreader; src: url("${serif}"); font-weight: 200 800; }
  body { margin: 0; background: #faf9f2; color: #162f28; font: 450 76px/1.28 Geist; letter-spacing: -1.65px }
  .front {
    height: 100vh;
    background:
      url("${hills}") center bottom / 114% auto no-repeat,
      radial-gradient(ellipse 45% 70% at 80% 78%, #ffdf9e69, transparent),
      linear-gradient(#fcfbf5, #f6f3e6);
  }
  .brand { position: absolute; top: 193px; left: 208px; display: flex; gap: 27px; align-items: center; font-weight: 560; color: #116248 }
  .brand img { width: 84px; }
  h1 { margin: 0; position: absolute; left: 200px; top: 450px; font: 520 205px/1 Newsreader; letter-spacing: -7px; }
  .role { position: absolute; top: 670px; left: 210px; color: #374940; }
  .back { position: absolute; inset: 75px; display: flex; align-items: center; justify-content: space-between; padding: 0 115px 0 135px; }
  .info { display: flex; flex-direction: column; gap: 40px; }
  .question { max-width: 1110px; font: 490 97px/1.12 Newsreader; letter-spacing: -2.6px; text-wrap: balance; }
  .identity { font: 510 118px/1.15 Newsreader; letter-spacing: -4px; }
  .contact { font-size: 71px; line-height: 1.5; margin-top: 65px; }
  .domain { font-weight: 580; color: #116248; }
  .code { width: 592px; text-align: center; }
  svg { display: block; width: 100%; }
  .label { font-size: 67px; letter-spacing: -1px; }
`;

const front = `<div class="front">
  <div class="brand"><img alt="" src="${mark}">${profile.business}</div>
  <h1>${name}</h1>
  <div class="role">${profile.cardRole}</div>
</div>`;
const back = (prompt: boolean) => `<div class="back">
  <div class="info">
    ${prompt ? `<div class="question">${profile.question}</div>` : `<div class="identity">${name}</div>`}
    <div class="contact"><div class="domain">${domain}</div>${profile.email}</div>
  </div>
  <div class="code">${qr}<div class="label">Contact details</div></div>
</div>`;

await mkdir(`${output}/bleed`, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport });
  for (const [side, face] of Object.entries({
    front,
    back: back(true),
    simple: back(false),
  })) {
    await page.setContent(
      `<!doctype html><html lang="en"><style>${styles}</style><body>${face}</body></html>`,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${output}/bleed/${side}.png` });
    await page.screenshot({ path: `${output}/${side}.png`, clip: trim });
  }
  // Share the same artwork at the aspect ratio used by link previews.
  const share = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await share.setContent(`<!doctype html><style>${styles}
    .front { width: 2100px; height: 1102.5px; transform: scale(0.57142857); transform-origin: top left }
    .brand { left: 130px; top: 120px }
    h1 { left: 122px; top: 334px }
    .role { left: 130px; top: 558px }
  </style>${front}`);
  await share.evaluate(() => document.fonts.ready);
  await share.screenshot({ path: "public/share.png" });

  if (process.argv.includes("--motion")) {
    const { animate } = await import("../motion/compose.mts");
    await animate(share);
  }
} finally {
  await browser.close();
}

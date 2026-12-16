// Export the two server-rendered pages with six styles for private design review.
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, type Browser, type Page } from "@playwright/test";
import { contactPath, markdownPath, profile } from "../../lib/profile.ts";
import { workflows } from "../../lib/workflows.ts";

const origin = process.argv[2] ?? "http://127.0.0.1:3000/";
const source = "design/studies";
const output = resolve("out/copper");
const assets = `${output}/Assets`;
const studies = ["01", "02", "03", "04", "05", "06"];
const fonts = "node_modules/@fontsource-variable";

async function copyMedia(page: Page) {
  await mkdir(assets, { recursive: true });
  for (const path of [contactPath, markdownPath, workflows.markdownPath]) {
    const response = await page.request.get(new URL(path, origin).href);
    if (!response.ok()) throw new Error(`Missing ${path}`);
    await writeFile(assets + path, await response.body());
  }
  const files = {
    "andrew.jpg": "public/andrew.jpg",
    "rise-day.svg": "public/rise-day.svg",
    "rise-night.svg": "public/rise-night.svg",
    "bridge.svg": `${source}/bridge.svg`,
    "Newsreader.woff2": `${fonts}/newsreader/files/newsreader-latin-wght-normal.woff2`,
    "Italic.woff2": `${fonts}/newsreader/files/newsreader-latin-wght-italic.woff2`,
    "Manrope.woff2": `${fonts}/manrope/files/manrope-latin-wght-normal.woff2`,
    "Newsreader.txt": `${fonts}/newsreader/LICENSE`,
    "Manrope.txt": `${fonts}/manrope/LICENSE`,
  };
  for (const [name, file] of Object.entries(files))
    await copyFile(file, `${assets}/${name}`);
}

async function styleSheet() {
  const site = await readFile("app/globals.css", "utf8");
  let styles = await readFile(`${source}/studies.css`, "utf8");
  // Browsers block separate SVG masks when the gallery opens from disk.
  for (const file of ["wheat.svg", "initials.svg"]) {
    const data = await readFile(`${source}/${file}`, "base64");
    styles = styles.replace(`url("${file}")`, `url("data:image/svg+xml;base64,${data}")`);
  }
  return `${site.replaceAll('url("/rise-', 'url("rise-')}\n${styles}`;
}

async function capture(page: Page, path: string, firstLight = "") {
  const response = await page.goto(new URL(path, origin).href);
  if (!response?.ok() || !(await page.title()).includes("Andrew Fulton"))
    throw new Error(`Expected Andrew’s production preview at ${origin}`);
  // External SVG fragments are blocked by some browsers when opening a local file.
  const fields = (await readFile("public/iowa-fields.svg", "utf8"))
    .replace(/<\?xml[^>]*>/, "")
    .replace("<svg ", '<svg aria-hidden="true" class="panorama" ');
  return page.locator("main").evaluate(
    (main, { studies, fields, firstLight }) => {
      const variants: Record<string, string> = {};
      for (const id of studies) {
        const root = main.cloneNode(true) as HTMLElement;
        for (const script of root.querySelectorAll("script")) script.remove();
        if (root.classList.contains("profile")) {
          const header = root.querySelector("header");
          const section = root.querySelector("section");
          const address = root.querySelector("address");
          if (!header || !section || !address)
            throw new Error("Expected a profile with a header, contact and experience.");
          const panorama = header.querySelector(".panorama");
          if (!panorama) throw new Error("Missing Field card landscape.");
          if (id === "02") {
            panorama.outerHTML = fields;
          } else {
            header.removeAttribute("class");
            panorama.remove();
            if (id === "01") header.insertAdjacentHTML("beforeend", firstLight);
          }
          if (id === "04") {
            const panel = document.createElement("div");
            panel.className = "portrait";
            panel.append(header, address);
            const copy = document.createElement("div");
            copy.append(...root.childNodes);
            root.replaceChildren(panel, copy);
          }
          if (id === "05") {
            for (const entry of section.querySelectorAll("p")) {
              const summary = document.createElement("summary");
              const name = entry.querySelector("strong");
              if (!name) throw new Error("Experience entry has no employer.");
              summary.textContent = name.textContent;
              name.remove();
              entry.innerHTML = entry.innerHTML.replace(/^(?:<!-- -->)*\.\s*/, "");
              const details = document.createElement("details");
              entry.replaceWith(details);
              details.append(summary, entry);
            }
          }
          if (id === "06")
            section.insertAdjacentHTML(
              "beforebegin",
              '<div aria-hidden="true" class="crossing"></div>',
            );
        }
        variants[id] = root.outerHTML.replaceAll("<!-- -->", "");
      }
      return variants;
    },
    { studies, fields, firstLight },
  );
}

async function exportStudies(page: Page) {
  const styles = await styleSheet();
  const workflow = await capture(page, workflows.path);
  const engraving = await page.locator("header .fields").evaluate((svg) => svg.outerHTML);
  const pages = [await capture(page, "/", engraving), workflow];
  for (const mode of ["auto", "light", "dark"]) {
    const media = mode === "light" ? "not all" : "all";
    const theme =
      mode === "auto"
        ? styles
        : styles
            .replaceAll("(prefers-color-scheme: dark)", media)
            .replace("color-scheme: light dark;", `color-scheme: ${mode};`);
    await writeFile(`${assets}/${mode}.css`, theme);
    const home = `${mode === "auto" ? "index" : mode}.html`;
    const guide = `workflow-${mode}.html`;
    for (const id of studies) {
      const dir = `${output}/${id}`;
      await mkdir(dir, { recursive: true });
      for (const [index, variants] of pages.entries()) {
        const body = variants[id]
          .replaceAll('href="/"', `href="${home}"`)
          .replaceAll(`href="${workflows.path}"`, `href="${guide}"`)
          .replaceAll('href="/', 'href="../Assets/')
          .replaceAll('src="/andrew.jpg"', 'src="../Assets/andrew.jpg"');
        const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Andrew Fulton · ${id}</title>
<link rel="stylesheet" href="../Assets/${mode}.css">
</head><body class="v${id}">${body}</body></html>`;
        await writeFile(`${dir}/${index === 0 ? home : guide}`, html);
      }
    }
  }
}

async function thumbnails(browser: Browser) {
  await mkdir(`${output}/thumbs`, { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
    deviceScaleFactor: 1.5,
  });
  for (const id of studies) {
    for (const mode of ["light", "dark"]) {
      const file = pathToFileURL(`${output}/${id}/${mode}.html`);
      await page.goto(file.href);
      await page.evaluate(() => document.fonts.ready);
      const link = page.getByRole("link", { name: profile.business, exact: true });
      if ((await link.getAttribute("href")) !== profile.businessSite)
        throw new Error(`Incorrect business link on ${id}`);
      await page.screenshot({ path: `${output}/thumbs/${id}-${mode}.png` });
    }
  }
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await copyMedia(page);
  await exportStudies(page);
  await thumbnails(browser);
  await copyFile(`${source}/index.html`, `${output}/index.html`);
} finally {
  await browser.close();
}

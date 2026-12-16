import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Page } from "@playwright/test";

// Replace the five still silhouettes with a transparent AniCraft sequence.
export async function animate(page: Page) {
  const sky = await readFile("public/morning.svg", "utf8");
  const empty = sky.replace(/<g id="Birds">[\s\S]*?<\/g>/, "");
  if (empty === sky) throw new Error("The morning illustration needs a Birds group.");
  const layer = `url("data:image/svg+xml;base64,${Buffer.from(empty).toString("base64")}")`;
  await page.locator(".front").evaluate((element, image) => {
    const backgrounds = getComputedStyle(element).backgroundImage;
    element.style.backgroundImage = backgrounds.replace(/^url\("[^"]+"\)/, image);
  }, layer);
  const dir = await mkdtemp(join(tmpdir(), "pasture-"));
  try {
    const artwork = join(dir, "art.png");
    const project = join(dir, "morning.ecproj");
    await page.screenshot({ path: artwork });
    execFileSync("anicraft-cli", [
      "render-seq",
      "design/motion/birds.anicraft",
      "--out-dir",
      dir,
    ]);
    const frameRate = 24;
    const commands = [
      {
        command: "comp.new",
        params: { name: "Pasture", width: 1200, height: 630, duration: 3, frameRate },
      },
      { command: "file.import", params: { paths: [artwork], addToComp: true } },
      {
        command: "file.import",
        params: {
          paths: [join(dir, "frame_00001.png")],
          sequence: true,
          addToComp: true,
          frameRate,
        },
      },
    ];
    execFileSync(
      "effectcraft-cli",
      ["--empty", "run", "--commands", "-", "--save-as", project],
      {
        input: JSON.stringify(commands),
      },
    );
    execFileSync(
      "effectcraft-cli",
      [
        "--project",
        project,
        "render",
        "--out",
        "design/motion/pasture.mp4",
        "--format",
        "h264",
        "--fps",
        String(frameRate),
        "--audio",
        "off",
      ],
      { stdio: "inherit" },
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

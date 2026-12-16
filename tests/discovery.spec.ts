import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { profile } from "../lib/profile";

const home = "https://andrewfulton.dev/";
const workflows = `${home}workflows`;

test("the public sitemap lists only the two canonical HTML pages", async ({
  request,
}) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  const rules = await robots.text();
  expect(rules).toMatch(/User-agent: \*\s+Allow: \//i);
  expect(rules).not.toContain("Disallow: /");
  expect(rules).toContain(`Sitemap: ${home}sitemap.xml`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect((await sitemap.text()).match(/<loc>.+?<\/loc>/g)).toEqual([
    `<loc>${home}</loc>`,
    `<loc>${workflows}</loc>`,
  ]);
});

test("each HTML page and its Markdown expose the same identity and location", async ({
  browser,
  request,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  for (const [path, alternate, canonical] of [
    ["/", "/index.md", home],
    ["/workflows", "/workflows.md", workflows],
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const preferred = await page.locator('link[rel="canonical"]').getAttribute("href");
    const social = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(preferred ?? "").href).toBe(canonical);
    expect(new URL(social ?? "").href).toBe(canonical);
    await expect(page.locator('link[type="text/markdown"]')).toHaveAttribute(
      "href",
      new URL(alternate, home).href,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /Des Moines/,
    );
    await expect(page).toHaveTitle(/Andrew Fulton/);
    await expect(page.locator("main")).toContainText("Ankeny, Iowa");
    const business = page.getByRole("link", { name: "Pasture LLC", exact: true });
    await expect(business).toBeVisible();
    await expect(business).toHaveAttribute("href", profile.businessSite);
    const schema = JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    );
    expect(schema.url).toBe(canonical);
    const company = path === "/" ? schema.mainEntity.affiliation : schema.provider;
    expect(company).toMatchObject({
      "@type": "Organization",
      name: "Pasture LLC",
      url: profile.businessSite,
    });
    if (path === "/") {
      expect(schema["@type"]).toBe("ProfilePage");
      expect(schema.mainEntity.name).toBe("Andrew Fulton");
      expect(schema.mainEntity.worksFor.name).toBe("Yahoo");
      expect(schema.mainEntity.jobTitle).toBe("Senior full-stack software engineer");
      expect(schema.mainEntity.hasOccupation.name).toBe("Applied AI Engineer");
      expect(schema.mainEntity.sameAs).toEqual([profile.linkedin, profile.github]);
    } else {
      expect(schema["@type"]).toBe("Service");
      expect(schema.areaServed).toContain("Des Moines");
    }
    const md = await request.get(alternate);
    expect(md.headers().link).toContain(`<${canonical}>; rel="canonical"`);
    expect(md.headers()["content-type"]).toContain("text/markdown");
    const text = await md.text();
    expect(text).toContain(`[Pasture LLC](${profile.businessSite})`);
    for (const match of ["Ankeny, Iowa", "Des Moines", "Pasture LLC", profile.email]) {
      expect(text).toContain(match);
    }
    for (const paragraph of await page.locator("main p").allTextContents()) {
      expect(text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replaceAll("**", "")).toContain(
        paragraph,
      );
    }
    await page.getByRole("link", { name: "Markdown", exact: true }).click();
    await expect(page).toHaveURL(alternate);
    expect((await page.locator("body").innerText()).trim()).toBe(text.trim());
  }
  await page.close();
});

test("a local owner can explore a specific workflow, reach Andrew and return", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('a[href="/workflows"]').click({ timeout: 2000 });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI");
  await expect(page.locator("main")).toContainText("quote");
  await expect(page.getByRole("link", { name: profile.email })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  await expect(page.getByRole("link", { name: "Markdown" })).toHaveAttribute(
    "href",
    "/workflows.md",
  );
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole("link", { name: "Andrew Fulton", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Andrew Fulton");
});

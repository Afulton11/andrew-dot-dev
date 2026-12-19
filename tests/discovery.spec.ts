import { expect, test } from "@playwright/test";
import { profile } from "../lib/profile";

const home = "https://andrewfulton.dev/";

test("the sitemap lists only the canonical profile", async ({ request }) => {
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
  ]);
});

test("the retired page and its Markdown are absent", async ({ request }) => {
  for (const path of ["/workflows", "/workflows.md"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect.soft(response.status(), path).toBe(404);
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the AI invitation links directly to Pasture LLC", async ({ page }) => {
    await page.goto("/");
    const business = page.getByRole("link", { name: "Visit Pasture LLC", exact: true });
    await expect(business).toBeVisible();
    await expect(business).toHaveAttribute("href", "https://www.builtbypasture.com/");
    await expect(page.locator(`a[href="${profile.businessSite}"]`)).toHaveCount(1);
    await expect(page.locator('a[href*="/workflows"]')).toHaveCount(0);
    await expect(page.getByText(/How I look for bottlenecks/)).toHaveCount(0);
  });

  test("the site and profile identify Andrew, his job and Pasture’s service area", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const name = await page.getByRole("heading", { level: 1 }).innerText();
    expect(name).toBe("Andrew Fulton");
    await expect(page).toHaveTitle(/Andrew Fulton/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    const social = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(canonical ?? "").href).toBe(home);
    expect(new URL(social ?? "").href).toBe(home);
    const summary = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(summary).toContain("Des Moines");
    const index = await request.get("/llms.txt");
    expect(await index.text()).toContain(`# ${name}\n\n> ${summary}`);
    await expect(page.locator("main")).toContainText("Ankeny, Iowa");
    const schema = JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    );
    expect(schema).toMatchObject({
      "@type": "ProfilePage",
      url: home,
      isPartOf: { "@type": "WebSite", name, url: home },
      mainEntity: {
        "@type": "Person",
        name,
        description: summary,
        worksFor: { name: "Yahoo" },
        jobTitle: "Senior full-stack software engineer",
        hasOccupation: { name: "Applied AI Engineer" },
        sameAs: [profile.linkedin, profile.github],
        affiliation: {
          "@type": "Organization",
          name: "Pasture LLC",
          url: profile.businessSite,
          areaServed: expect.stringContaining("Des Moines"),
        },
      },
    });
    for (const [property, value] of [
      ["og:site_name", name],
      ["profile:first_name", profile.givenName],
      ["profile:last_name", profile.familyName],
    ]) {
      await expect(page.locator(`meta[property="${property}"]`)).toHaveAttribute(
        "content",
        value,
      );
    }
  });

  test("the Markdown version matches the visible profile and links", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const md = await request.get("/index.md");
    for (const response of [md, await request.get("/.md")]) {
      expect(response.headers().link).toContain(`<${home}>; rel="canonical"`);
    }
    expect(md.headers()["content-type"]).toContain("text/markdown");
    const text = await md.text();
    expect(text).toContain(`[Visit Pasture LLC](${profile.businessSite})`);
    const plainText = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replaceAll("**", "");
    for (const paragraph of await page.locator("main p").allTextContents()) {
      expect(plainText).toContain(paragraph);
    }
    await page.getByRole("link", { name: "Markdown", exact: true }).click();
    await expect(page).toHaveURL("/index.md");
    expect((await page.locator("body").innerText()).trim()).toBe(text.trim());
  });
});

import { expect, test } from "@playwright/test";
import { markdownPath, profile } from "../lib/profile";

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

  test("readers can reach all four footer links by keyboard", async ({
    page,
    browserName,
  }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toHaveCount(1);
    await page.getByRole("main").getByRole("link").last().focus();
    const nextLink =
      browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
    for (const [name, href] of [
      ["Email me", `mailto:${profile.email}`],
      ["LinkedIn", profile.linkedin],
      ["GitHub", profile.github],
      ["Profile in Markdown", markdownPath],
    ]) {
      const link = footer.getByRole("link", { name, exact: true });
      await expect(link).toHaveAttribute("href", href);
      await page.keyboard.press(nextLink);
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 1 });
      const box = await link.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
      expect(box?.width).toBeGreaterThanOrEqual(44);
    }
  });

  test("the AI invitation links directly to Pasture LLC", async ({ page }) => {
    await page.goto("/");
    const business = page.getByRole("link", { name: "Visit Pasture LLC", exact: true });
    await expect(business).toBeVisible();
    await expect(business).toHaveAttribute("href", "https://carewithpasture.com/");
    await expect(page.locator(`a[href="${profile.businessSite}"]`)).toHaveCount(1);
    await expect(page.locator('a[href*="/workflows"]')).toHaveCount(0);
    await expect(page.getByText(/How I look for bottlenecks/)).toHaveCount(0);
  });

  test("the profile identifies Andrew, his current job and Pasture’s service area", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Andrew Fulton/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    const social = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(canonical ?? "").href).toBe(home);
    expect(new URL(social ?? "").href).toBe(home);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /Des Moines/,
    );
    await expect(page.locator("main")).toContainText("Ankeny, Iowa");
    const schema = JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    );
    expect(schema).toMatchObject({
      "@type": "ProfilePage",
      url: home,
      mainEntity: {
        "@type": "Person",
        name: "Andrew Fulton",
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
  });

  test("the Markdown version matches the visible profile and links", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const md = await request.get("/index.md");
    expect(md.headers().link).toContain(`<${home}>; rel="canonical"`);
    expect(md.headers()["content-type"]).toContain("text/markdown");
    const text = await md.text();
    expect(text).toContain(`[Visit Pasture LLC](${profile.businessSite})`);
    const plainText = text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replaceAll("**", "");
    for (const paragraph of await page.locator("main p").allTextContents()) {
      expect(plainText).toContain(paragraph);
    }
    await page.getByRole("link", { name: "Profile in Markdown", exact: true }).click();
    await expect(page).toHaveURL("/index.md");
    expect((await page.locator("body").innerText()).trim()).toBe(text.trim());
  });
});

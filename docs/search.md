# Local search and AI answers

A Des Moines business owner looking for help with AI should be able to find [Andrew’s profile](../lib/profile.ts), see where he works and decide whether to contact him or visit [Pasture LLC](https://www.builtbypasture.com/).

## What to maintain

- Keep the introduction and business link in server-rendered HTML. Name Ankeny as Andrew’s home city and Des Moines as the area he serves. Keep one regional profile. [Google identifies near-identical city pages as a risk](https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse).
- Use Andrew Fulton as the [site name](https://developers.google.com/search/docs/appearance/site-names) in the heading, `WebSite` record and `og:site_name`. The page title adds the role and city. Link the [profile page](https://developers.google.com/search/docs/appearance/structured-data/profile-page) to the site with [`isPartOf`](https://schema.org/isPartOf) and use the canonical homepage URL for both.
- Keep Andrew as the subject of [the structured data](../app/search.tsx). His description should agree with the visible introduction and match the page description and agent index. Use `worksFor` for the current employer and `affiliation` for Pasture LLC. Set the [area served](https://schema.org/areaServed) on the business. Avoid home addresses, ratings, estimates of demand and invented results.
- Link the [Markdown alternative and agent index](https://llmstxt.org/#proposal). Serve a [canonical Link header](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) on each Markdown response. These files help readers and agents that request them. [Google’s AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says Google ignores `llms.txt` for ranking. There is no special AI markup that guarantees a citation.
- Keep the profile accessible to crawlers through the wildcard rule in [robots.txt](../app/robots.ts). Check for hosting or firewall blocks separately. [OAI-SearchBot handles ChatGPT search](https://developers.openai.com/api/docs/bots), separately from model training controls. Avoid changing a training policy as a side effect of a search request.

Use [builtbypasture.com](https://www.builtbypasture.com/) for the Visit Pasture LLC link below the question. Check that the Markdown, agent index and organization record point to the same address. Keep the canonical profile and vCard on Andrew’s domain. Before release, open the business link and read the destination. A successful HTTP status alone cannot tell you whether it describes the current business.

## Check a release

1. Run `npm run check`. The [discovery tests](../tests/discovery.spec.ts) compare the heading, structured data, [Open Graph profile](https://ogp.me/#type_profile) and agent summary without JavaScript. They also check the Markdown alternatives, sitemap and crawler rules. Read `/llms.txt` and follow its Save contact link. It should download the same vCard as the homepage.
2. On a branch preview, expect [Vercel’s noindex protection](https://vercel.com/docs/headers/response-headers#x-robots-tag). Keep it in place. A protected preview may also require sign-in.
3. Only after an authorized release, check [andrewfulton.dev](https://andrewfulton.dev/) and its public files at `/index.md`, `/.md`, `/llms.txt`, `/andrew-fulton.vcf`, `/robots.txt` and `/sitemap.xml`. Verify 200 responses, real content, correct media types, no sign-in, no indexing or snippet block on HTML and no unexpected redirects. The sitemap should list only the homepage. Confirm retired pages and their Markdown versions [return 404](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) when there is no replacement.
4. Test the `www` variant separately for a single permanent redirect preserving HTTPS, path and query. Domain forwarding may be outside this repo.

## Measure the outcome

With authorized access after release, inspect the homepage and sitemap in [Google Search Console](https://support.google.com/webmasters/answer/9012289). Check Google’s chosen canonical, index status and what queries led to impressions and visits. Where available, compare [generative search reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) with [Bing’s AI citation report](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/). A citation, a visit and an inquiry measure different things.

The useful outcome is an owner bringing a specific problem. Privately note how they found Andrew, where work stalled, how often it happens and whether other businesses describe the same difficulty. Use those patterns to choose the next example or small test. Keep customer records out of this repository. If a question keeps coming up, test whether anyone will pay for a solution.

# Andrew Fulton

[andrewfulton.dev](https://andrewfulton.dev/) is the destination on Andrew’s [Pasture LLC](https://carewithpasture.com/) business cards. A visitor can recognize Andrew, find out what he does and save his contact details without signing in. The second page walks through a business problem with an example a reader can try.

[Field card on a phone](design/previews/mobile.png) · [Night](design/previews/night.png) · [Desktop](design/previews/desktop.png) · [Workflow example](design/previews/workflows.png) · [Copper business card](design/cards/copper/studio.jpg) · [Six layouts](design/previews/options.jpg)

## Run locally

Use Node 26 or 24 and npm. The Next.js app serves static pages and uses local fonts.

```sh
npm ci
npm run dev
```

Open [the local homepage](http://localhost:3000/). For a production build and the test suite, stop the development server and run the following commands.

```sh
npx playwright install chromium webkit
npm run check
```

## Compare designs

The site uses 02 Field card. It keeps the original single column and adds a wide Iowa sunrise in the colors of the Copper business card. The [review gallery](design/studies/README.md) lets you compare all six layouts on a phone or desktop with the same profile, workflow example and contact download. The comparison tools stay outside the public build.

## Find the source

| Public URL | Purpose | Source |
| --- | --- | --- |
| `/`, `/index.md`, `/.md` | Personal profile | [Profile](lib/profile.ts) |
| `/workflows`, `/workflows.md` | Help for local business owners | [Workflow example](lib/workflows.ts) |
| `/andrew-fulton.vcf`, `/llms.txt` | Contact card and agent index | [Text formats](lib/formats.ts) |
| `/sitemap.xml`, `/robots.txt` | Canonical pages and crawler access | [Sitemap](app/sitemap.ts) and [robots](app/robots.ts) |
| `/share.png` | Social preview | [Browser capture](design/capture.mts) |

## Make a change

Begin with [AGENTS.md](AGENTS.md) and the [change process](docs/changes.md). Dot and other agents can use [maintain-brand](.agents/skills/maintain-brand/SKILL.md) for reviews. [UB Mode and its four companion tools](docs/agent-tools.md) cover implementation.

- [Brand and design](docs/design.md) covers the voice, colors, artwork, editable [FigCraft file](design/Andrew-Fulton.figcraft) and [card proof](output/pdf/pasture-card.pdf).
- [Search and AI discovery](docs/search.md) covers local search, agent access and how to measure visits and citations once a release is live.

The repository is public. Use a branch for review. Vercel publishes changes merged to `main`.

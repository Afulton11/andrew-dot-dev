import { strict as assert } from "node:assert";
import { test } from "node:test";
import { contactCard, llmsIndex, markdown, workflowMarkdown } from "../lib/formats.ts";
import { profile } from "../lib/profile.ts";

test("the full profile has the same introduction, work and contact links as the page", () => {
  const text = markdown(profile);
  assert.ok(text.startsWith("# Andrew Fulton\n"));
  assert.ok(text.includes(profile.introduction));
  assert.ok(text.includes(profile.invitation));
  assert.ok(
    text.includes("[PellaPro](https://apps.apple.com/us/app/pellapro/id1632482375)"),
  );
  assert.ok(text.includes("[Avanti](https://www.avantiwindow.com/)"));
  assert.ok(text.includes("delivery options"));
  assert.ok(text.includes(`[${profile.email}](mailto:${profile.email})`));
  assert.ok(text.includes(profile.linkedin));
  assert.ok(text.includes(profile.github));
  assert.ok(text.includes("https://andrewfulton.dev/andrew-fulton.vcf"));
  assert.doesNotMatch(text, /<html|<script|medium\.com|Articles/i);
});

test("llms.txt identifies Andrew and links to the canonical site and full text", () => {
  const text = llmsIndex(profile);
  assert.match(text, /^# Andrew Fulton\n\n> .+Pasture LLC/);
  assert.match(text, /\n## .+\n\n- \[.+\]\(https:\/\/andrewfulton\.dev\/index\.md\)/);
  assert.ok(text.includes("(https://andrewfulton.dev/)"));
  assert.ok(text.includes(profile.email));
});

test("the contact imports as an individual with only the published business details", () => {
  assert.equal(
    contactCard(profile),
    [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Fulton;Andrew;;;",
      "FN:Andrew Fulton",
      "ORG:Pasture LLC",
      "TITLE:Applied AI Engineer",
      `EMAIL;TYPE=INTERNET,WORK:${profile.email}`,
      "URL:https://andrewfulton.dev/",
      "END:VCARD",
      "",
    ].join("\r\n"),
  );
});

test("the current Yahoo role and both Scout listings come before previous jobs", () => {
  const text = markdown(profile);
  const [introduction, work] = text.split("## Experience");
  assert.match(introduction, /Applied AI Engineer/);
  assert.match(introduction, /I work on Yahoo Scout/);
  assert.doesNotMatch(introduction, /Pella|Amazon/);
  assert.match(work, /Yahoo.*senior full-stack software engineer/);
  assert.ok(
    work.includes(
      "[App Store](https://apps.apple.com/us/app/yahoo-scout-ask-ai-search/id361071600)",
    ),
  );
  assert.ok(
    work.includes(
      "[Google Play](https://play.google.com/store/apps/details?id=com.yahoo.mobile.client.android.search)",
    ),
  );
  assert.match(work, /I teach .*AI .*software/);
  assert.match(work, /helped .*Yahoo Weather .*from scratch/);
  assert.match(work, /Pella.*I led full-stack development/);
  assert.ok(work.includes("Amazon Shipping Engine"));
  assert.ok(work.indexOf("Yahoo") < work.indexOf("Pella"));
  assert.ok(llmsIndex(profile).includes("Yahoo Scout"));
  assert.ok(
    llmsIndex(profile).includes("Senior full-stack software engineer on Yahoo Scout"),
  );
});

test("both Markdown pages and llms.txt link to the Pasture website", () => {
  for (const text of [markdown(profile), workflowMarkdown(profile), llmsIndex(profile)]) {
    assert.ok(text.includes("[Pasture LLC](https://carewithpasture.com/)"));
    assert.doesNotMatch(text, /prototype|business owners/i);
  }
});

test("Andrew invites local businesses to make time for customers", () => {
  for (const text of [markdown(profile), llmsIndex(profile)]) {
    assert.ok(text.includes("Des Moines"));
    assert.ok(text.includes("businesses"));
    assert.ok(text.includes(profile.question));
    assert.ok(text.includes("use AI to cut busywork and offer new services"));
  }
});

test("the agent index describes local workflow problems and links both formats", () => {
  const index = llmsIndex(profile);
  assert.match(index, /Ankeny, Iowa/);
  assert.match(index, /[Dd]es Moines/);
  assert.match(index, /bottleneck/);
  assert.match(index, /quote/);
  assert.ok(index.includes("(https://andrewfulton.dev/workflows.md)"));
  assert.ok(index.includes("(https://andrewfulton.dev/workflows)"));
});

test("the workflow example gives a reader a test to try and a way to follow up", () => {
  const guide = workflowMarkdown(profile);
  assert.match(guide, /^# Where could AI help your business\?/);
  assert.match(guide, /20-minute quote/);
  assert.match(guide, /estimator/);
  assert.ok(guide.includes(profile.email));
  assert.ok(guide.includes(profile.site));
  assert.doesNotMatch(guide, /<html|<script/i);
});

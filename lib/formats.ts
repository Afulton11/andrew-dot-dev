import { workflows } from "./workflows.ts";
import { contactPath, fullName, markdownPath, type Profile } from "./profile.ts";

function linkBusiness(text: string, { business, businessSite }: Profile) {
  return text.replace(business, `[${business}](${businessSite})`);
}

export function markdown(person: Profile) {
  const work = person.work.map(({ name, details }) => {
    const content = details.map((part) =>
      typeof part === "string" ? part : `[${part.label}](${part.url})`,
    );
    return `- **${name}**. ${content.join("")}`;
  });
  return `# ${fullName(person)}

${person.role}

${person.introduction}

${linkBusiness(person.focus, person)}

${person.invitation}

[${workflows.label}](${new URL(workflows.path, person.site)})

## Contact

- [${person.email}](mailto:${person.email})
- [Save contact](${new URL(contactPath, person.site)})
- [LinkedIn](${person.linkedin})
- [GitHub](${person.github})

## Experience

${work.join("\n")}
`;
}

export function llmsIndex(person: Profile) {
  return `# ${fullName(person)}

> ${linkBusiness(person.description, person)}

${person.invitation}

## Help for businesses

- [${workflows.heading}](${new URL(workflows.path, person.site)}): How to find the bottleneck in a slow quote.
- [Workflow example in Markdown](${new URL(workflows.markdownPath, person.site)}): How to test a change on a few past jobs.

## Profile

- [Full profile in Markdown](${new URL(markdownPath, person.site)}): ${person.jobTitle} on Yahoo Scout. Previously at Pella and Amazon Shipping Engine.
- [Personal website](${person.site}): The same information in HTML.

## Contact

- [${person.email}](mailto:${person.email})
- [LinkedIn](${person.linkedin})
- [GitHub](${person.github})
`;
}

export function workflowMarkdown(person: Profile) {
  const examples = workflows.scenarios.map(
    ({ cause, action }) => `**${cause}** ${action}`,
  );
  return `# ${workflows.heading}

${linkBusiness(workflows.introduction, person)}

${workflows.firstStep}

## ${workflows.example}

${examples.join("\n\n")}

## ${workflows.next}

${workflows.trial}

${workflows.invitation}

- [${person.email}](mailto:${person.email})
- [Save contact](${new URL(contactPath, person.site)})
- [${fullName(person)}](${person.site})
`;
}

export function contactCard(person: Profile) {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${person.familyName};${person.givenName};;;`,
    `FN:${fullName(person)}`,
    `ORG:${person.business}`,
    `TITLE:${person.role}`,
    `EMAIL;TYPE=INTERNET,WORK:${person.email}`,
    `URL:${person.site}`,
    "END:VCARD",
    "",
  ].join("\r\n");
}

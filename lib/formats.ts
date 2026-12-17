import { contactPath, fullName, markdownPath, type Profile } from "./profile.ts";

function businessLink({ businessLinkLabel, businessSite }: Profile) {
  return `[${businessLinkLabel}](${businessSite})`;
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

${person.focus}

${person.invitation}

${businessLink(person)}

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
  const previousEmployers = person.work.slice(1).map(({ name }) => name);
  return `# ${fullName(person)}

> ${person.description}

${person.invitation}

## Profile

- [Full profile in Markdown](${new URL(markdownPath, person.site)}): ${person.jobTitle} on Yahoo Scout. Previously at ${new Intl.ListFormat("en").format(previousEmployers)}.
- [Personal website](${person.site}): The same information in HTML.

## Contact

- ${businessLink(person)}
- [${person.email}](mailto:${person.email})
- [LinkedIn](${person.linkedin})
- [GitHub](${person.github})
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

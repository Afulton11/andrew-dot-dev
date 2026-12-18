// Public copy only. Check docs/changes.md before adding a claim or contact detail.
const business = "Pasture LLC";
const role = "Applied AI Engineer";
const jobTitle = "Senior full-stack software engineer";
const city = "Ankeny, Iowa";
const metro = "Des Moines";
const focus = `Through ${business}, I help ${metro} businesses use AI to cut busywork and offer new services.`;
const question = "What would you do for every customer if you had the time?";

export const profile = {
  givenName: "Andrew",
  familyName: "Fulton",
  role,
  jobTitle,
  business,
  businessLinkLabel: `Visit ${business}`,
  businessSite: "https://www.builtbypasture.com/",
  cardRole: `${role} in central Iowa`,
  question,
  city,
  metro,
  description: `I’m an applied AI engineer in ${city}. ${focus}`,
  email: "andrew@builtbypasture.com",
  site: "https://andrewfulton.dev/",
  linkedin: "https://www.linkedin.com/in/andrewisaacfulton",
  github: "https://github.com/Afulton11",
  introduction: `I’m a husband and dad in ${city}. I work on Yahoo Scout.`,
  focus,
  invitation: question,
  work: [
    {
      name: "Yahoo",
      details: [
        `I’m a ${jobTitle.toLowerCase()} on the Scout mobile team (`,
        {
          label: "App Store",
          url: "https://apps.apple.com/us/app/yahoo-scout-ask-ai-search/id361071600",
        },
        ", ",
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.yahoo.mobile.client.android.search",
        },
        "). I teach other engineers how to use AI to build software. I also helped the Yahoo Weather team start their new app from scratch.",
      ],
    },
    {
      name: "Pella",
      details: [
        "I briefly led full-stack development on ",
        { label: "PellaPro", url: "https://apps.apple.com/us/app/pellapro/id1632482375" },
        ", an app builders use to track orders and request service. I also helped ",
        { label: "Avanti", url: "https://www.avantiwindow.com/" },
        " track window and door installations.",
      ],
    },
    {
      name: "Amazon",
      details: [
        "I worked on Shipping Engine, which shows you delivery options in search results, on product detail pages and at checkout.",
      ],
    },
  ],
};

export type Profile = typeof profile;
export const fullName = ({ givenName, familyName }: Profile) =>
  `${givenName} ${familyName}`;
export const contactPath = "/andrew-fulton.vcf";
export const markdownPath = "/index.md";

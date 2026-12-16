import type { Metadata } from "next";
import { fullName, markdownPath, profile } from "../lib/profile";
import { workflows } from "../lib/workflows";

const name = fullName(profile);
const company = {
  "@type": "Organization",
  "@id": new URL("#pasture", profile.site).href,
  name: profile.business,
  email: profile.email,
  url: profile.businessSite,
};

export const identity = {
  "@type": "ProfilePage",
  url: profile.site,
  mainEntity: {
    "@type": "Person",
    "@id": new URL("#andrew-fulton", profile.site).href,
    name,
    url: profile.site,
    email: profile.email,
    jobTitle: profile.jobTitle,
    hasOccupation: { "@type": "Occupation", name: profile.role },
    image: new URL("/andrew.jpg", profile.site).href,
    sameAs: [profile.linkedin, profile.github],
    affiliation: company,
    worksFor: { "@type": "Organization", name: "Yahoo" },
    homeLocation: { "@type": "City", name: profile.city },
  },
};

export const service = {
  "@type": "Service",
  url: new URL(workflows.path, profile.site).href,
  name: workflows.heading,
  description: workflows.description,
  serviceType: "Business workflow review and AI automation",
  areaServed: `${profile.metro} metro, including ${profile.city}`,
  provider: company,
};

export function StructuredData({ data }: { data: typeof identity | typeof service }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c",
  );
  return <script type="application/ld+json">{json}</script>;
}

export function pageMetadata({
  title,
  description,
  path,
  markdownPath,
}: {
  title: string;
  description: string;
  path: string;
  markdownPath: string;
}): Metadata {
  return {
    metadataBase: new URL(profile.site),
    title,
    description,
    alternates: { canonical: path, types: { "text/markdown": markdownPath } },
    openGraph: {
      type: path === "/" ? "profile" : "website",
      title,
      description,
      url: path,
      images: [
        {
          url: "/share.png",
          width: 1200,
          height: 630,
          alt: `${name}, ${profile.business}. ${profile.cardRole}.`,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const profileMetadata = pageMetadata({
  title: `${name} | ${profile.role} in ${profile.city}`,
  description: profile.description,
  path: "/",
  markdownPath,
});

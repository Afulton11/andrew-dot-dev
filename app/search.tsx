import type { Metadata } from "next";
import { fullName, markdownPath, profile } from "../lib/profile";

const name = fullName(profile);
const company = {
  "@type": "Organization",
  "@id": new URL("#pasture", profile.site).href,
  name: profile.business,
  email: profile.email,
  url: profile.businessSite,
  areaServed: `${profile.metro} metro, including ${profile.city}`,
};

const identity = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: profile.site,
  isPartOf: { "@type": "WebSite", name, url: profile.site },
  mainEntity: {
    "@type": "Person",
    "@id": new URL("#andrew-fulton", profile.site).href,
    name,
    url: profile.site,
    description: profile.description,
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

export function StructuredData() {
  const json = JSON.stringify(identity).replace(/</g, "\\u003c");
  return <script type="application/ld+json">{json}</script>;
}

const title = `${name} | ${profile.role} in ${profile.city}`;

export const profileMetadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description: profile.description,
  alternates: { canonical: "/", types: { "text/markdown": markdownPath } },
  openGraph: {
    type: "profile",
    siteName: name,
    firstName: profile.givenName,
    lastName: profile.familyName,
    title,
    description: profile.description,
    url: profile.site,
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

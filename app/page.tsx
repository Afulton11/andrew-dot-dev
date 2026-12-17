import { ArrowUpRight } from "lucide-react";
import { profile } from "../lib/profile";
import { Contact, Footer } from "./contact";
import { FieldCard } from "./field-card";
import { profileMetadata, StructuredData } from "./search";

export const metadata = profileMetadata;

export default function Home() {
  return (
    <div className="profile">
      <main>
        <StructuredData />
        <FieldCard />

        <Contact />

        <div className="introduction">
          <p>{profile.introduction}</p>
          <p>{profile.focus}</p>
          <p className="invitation">{profile.invitation}</p>
          <a href={profile.businessSite} className="business-link">
            {profile.businessLinkLabel} <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>

        <section aria-labelledby="experience">
          <h2 id="experience">Experience</h2>
          {profile.work.map(({ name, details }) => (
            <p key={name}>
              <strong>{name}</strong>.{" "}
              {details.map((part) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <a key={part.url} href={part.url}>
                    {part.label}
                  </a>
                ),
              )}
            </p>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

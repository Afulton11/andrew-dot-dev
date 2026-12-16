import { ArrowRight } from "lucide-react";
import { markdownPath, profile } from "../lib/profile";
import { workflows } from "../lib/workflows";
import { Contact, Footer, WithPasture } from "./contact";
import { FieldCard } from "./field-card";
import { identity, profileMetadata, StructuredData } from "./search";

export const metadata = profileMetadata;

export default function Home() {
  return (
    <main className="profile">
      <StructuredData data={identity} />
      <FieldCard />

      <Contact />

      <div className="introduction">
        <p>{profile.introduction}</p>
        <WithPasture text={profile.focus} />
        <p className="invitation">{profile.invitation}</p>
        <a href={workflows.path} className="guide-link">
          {workflows.label} <ArrowRight aria-hidden="true" size={18} />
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

      <Footer markdownPath={markdownPath} />
    </main>
  );
}

import { ArrowUpRight, ContactRound, Mail } from "lucide-react";
import { contactPath, profile } from "../lib/profile";

export function WithPasture({ text }: { text: string }) {
  const [before, after] = text.split(profile.business);
  return (
    <p>
      {before}
      <a href={profile.businessSite}>{profile.business}</a>
      {after}
    </p>
  );
}

export function Contact() {
  return (
    <address>
      <a href={`mailto:${profile.email}`}>
        <Mail aria-hidden="true" size={18} />
        {profile.email}
      </a>
      <a className="save" href={contactPath} download>
        <ContactRound aria-hidden="true" size={18} />
        Save contact
      </a>
    </address>
  );
}

export function Footer({ markdownPath }: { markdownPath: string }) {
  return (
    <footer>
      <a href={profile.linkedin}>
        LinkedIn <ArrowUpRight aria-hidden="true" />
      </a>
      <a href={profile.github}>
        GitHub <ArrowUpRight aria-hidden="true" />
      </a>
      <a href={markdownPath}>
        Markdown <ArrowUpRight aria-hidden="true" />
      </a>
    </footer>
  );
}

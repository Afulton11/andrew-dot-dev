import { ArrowUpRight, ContactRound, Mail } from "lucide-react";
import { contactPath, markdownPath, profile } from "../lib/profile";

function EmailLink({ children }: { children: string }) {
  return (
    <a href={`mailto:${profile.email}`}>
      <Mail aria-hidden="true" size={18} />
      {children}
    </a>
  );
}

export function Contact() {
  return (
    <address>
      <EmailLink>{profile.email}</EmailLink>
      <a className="save" href={contactPath} download>
        <ContactRound aria-hidden="true" size={18} />
        Save contact
      </a>
    </address>
  );
}

export function Footer() {
  return (
    <footer>
      <EmailLink>Email me</EmailLink>
      <a href={profile.linkedin}>
        LinkedIn <ArrowUpRight aria-hidden="true" />
      </a>
      <a href={profile.github}>
        GitHub <ArrowUpRight aria-hidden="true" />
      </a>
      <a href={markdownPath}>Profile in Markdown</a>
    </footer>
  );
}

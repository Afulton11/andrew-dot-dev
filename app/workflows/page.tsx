import { ArrowLeft } from "lucide-react";
import { fullName, profile } from "../../lib/profile";
import { workflows } from "../../lib/workflows";
import { Contact, Footer, WithPasture } from "../contact";
import { FirstLight } from "../first-light";
import { pageMetadata, service, StructuredData } from "../search";

export const metadata = pageMetadata(workflows);

export default function Workflows() {
  return (
    <main className="guide">
      <StructuredData data={service} />
      <nav aria-label="Home">
        <a href="/">
          <ArrowLeft aria-hidden="true" size={18} /> {fullName(profile)}
        </a>
      </nav>
      <header>
        <h1>{workflows.heading}</h1>
        <FirstLight />
      </header>
      <WithPasture text={workflows.introduction} />
      <p>{workflows.firstStep}</p>
      <section>
        <h2>{workflows.example}</h2>
        {workflows.scenarios.map(({ cause, action }) => (
          <p key={cause}>
            <strong>{cause}</strong> {action}
          </p>
        ))}
      </section>
      <section>
        <h2>{workflows.next}</h2>
        <p>{workflows.trial}</p>
        <p>{workflows.invitation}</p>
        <Contact />
      </section>
      <Footer markdownPath={workflows.markdownPath} />
    </main>
  );
}

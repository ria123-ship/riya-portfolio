import { ExternalLink } from "lucide-react";
import Section from "./Section";
import { certificates } from "@/content/site";

export default function Certificates() {
  return (
    <Section id="certifications" title="Certifications" lead="Job simulations and courses completed. Each link opens the credential.">
      <div className="grid gap-4 md:grid-cols-3">
        {certificates.map((c) => (
          <div key={c.name} className="card flex flex-col">
            <h3 className="font-bold leading-snug">{c.name}</h3>
            <p className="mt-1 text-sm text-mu">{c.issuer} · Issued {c.date}</p>
            {c.id && <p className="mt-1 break-all text-xs text-mu">Credential ID: {c.id}</p>}
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-bold text-a">
                View certificate <ExternalLink size={14} />
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

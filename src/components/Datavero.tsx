import Section from "./Section";
import { datavero } from "@/content/site";

export default function Datavero() {
  return (
    <Section id="services" title={datavero.heading} lead={datavero.intro}>
      <div className="grid gap-4 md:grid-cols-3">
        {datavero.services.map(([t, d]) => (
          <div key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-mu">{d}</p></div>
        ))}
      </div>
      <a href="#contact" className="btn btn-p mt-7">Discuss Your Business Requirements</a>
    </Section>
  );
}

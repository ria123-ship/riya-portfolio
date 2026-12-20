import Section from "./Section";
import { experience } from "@/content/site";

export default function Experience() {
  return (
    <Section id="experience" title="Experience" lead="Roles and the work I have supported.">
      <ol className="ml-1.5 border-l-2 border-line pl-7">
        {experience.map((e) => (
          <li key={e.org + e.period} className="relative mb-9 last:mb-0">
            <span className="absolute -left-[37px] top-2 h-3.5 w-3.5 rounded-full border-[3px] border-bg bg-a" />
            <h3 className="text-lg font-bold">{e.role}</h3>
            <p className="mb-2 text-sm text-mu">{e.org} · {e.period}</p>
            <ul className="list-disc space-y-1 pl-5 text-mu">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

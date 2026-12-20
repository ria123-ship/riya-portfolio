import Section from "./Section";
import { skills } from "@/content/site";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" lead="Tools I use and am learning. No percentages, just what I work with.">
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="card">
            <h3 className="mb-3 font-bold">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {list.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

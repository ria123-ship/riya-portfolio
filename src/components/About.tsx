import Section from "./Section";
import { about } from "@/content/site";

export default function About() {
  return (
    <Section id="about" title="About me" lead="Turning data into insights, and processes into automated workflows.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-4 text-mu">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="card space-y-4 text-mu">
          <div>
            <h3 className="mb-1 font-bold text-tx">Education</h3>
            {about.education.map((e) => <p key={e}>{e}</p>)}
          </div>
          <div>
            <h3 className="mb-1 font-bold text-tx">Career focus</h3>
            <p>{about.focus}</p>
          </div>
          <div>
            <h3 className="mb-1 font-bold text-tx">Achievements</h3>
            {about.achievements.map((a) => <p key={a}>{a}</p>)}
          </div>
        </div>
      </div>
    </Section>
  );
}

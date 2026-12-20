export default function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
        {lead && <p className="mb-9 mt-2 max-w-2xl text-mu">{lead}</p>}
        {!lead && <div className="mb-9" />}
        {children}
      </div>
    </section>
  );
}

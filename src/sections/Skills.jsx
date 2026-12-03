import SectionHead from "../components/SectionHead";

export default function Skills({ t }) {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.groups.map(([name, items]) => (
            <div key={name}>
              <h3 className="sub">{name}</h3>
              <ul className="space-y-2 text-muted">{items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
        <h3 className="sub mt-14">{t.educationTitle}</h3>
        <ul className="grid gap-2 text-muted sm:grid-cols-2">{t.education.map((e) => <li key={e}>{e}</li>)}</ul>
      </div>
    </section>
  );
}

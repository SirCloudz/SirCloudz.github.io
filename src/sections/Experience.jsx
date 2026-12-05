import SectionHead from "../components/SectionHead";
import { links } from "../content/shared";

export default function Experience({ t, visit }) {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        {t.items.map((item) => (
          <article key={item.org} className="grid gap-3 border-t border-hair py-8 md:grid-cols-[1fr_3fr]">
            <p className="text-sm text-muted">{item.date}</p>
            <div>
              <h3 className="font-display text-xl font-semibold">{item.role}</h3>
              <p className="mt-1 mb-3 text-text-2">{item.org}</p>
              <ul className="list">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {item.link && <a href={links[item.link]} target="_blank" rel="noreferrer" aria-label={`${visit}: ${item.org}`} className="mt-3 inline-block py-1 text-text underline underline-offset-4">{visit}</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

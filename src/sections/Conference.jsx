import SectionHead from "../components/SectionHead";
import Stats from "../components/Stats";
import { asset } from "../lib/asset";
import { links } from "../content/shared";

export default function Conference({ t, visit }) {
  return (
    <section id="conference" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <Stats items={t.stats} />
        <div className="mt-12 grid gap-4 md:grid-cols-[2fr_1fr]">
          <img src={asset("csh/conference.webp")} alt={t.alts[0]} loading="lazy" className="photo md:row-span-2" />
          <img src={asset("csh/team.webp")} alt={t.alts[1]} loading="lazy" className="photo" />
          <img src={asset("csh/workshop.webp")} alt={t.alts[2]} loading="lazy" className="photo" />
        </div>
        <ul className="list mt-10">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <a href={links.conference} target="_blank" rel="noreferrer" className="btn mt-8">{visit}</a>
      </div>
    </section>
  );
}

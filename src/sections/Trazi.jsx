import { useState } from "react";
import SectionHead from "../components/SectionHead";
import { asset } from "../lib/asset";
import { shots } from "../content/shots";

function Gallery({ t, label }) {
  const [current, setCurrent] = useState(shots[0].id);
  const shot = shots.find((s) => s.id === current);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={label}>
        {shots.map(({ id }) => (
          <button key={id} type="button" className="chip-btn" aria-pressed={id === current} onClick={() => setCurrent(id)}>{t.shots[id]}</button>
        ))}
      </div>
      <img src={asset(`trazi/${shot.id}.webp`)} alt={`Trazi — ${t.shots[shot.id]}`} width={shot.width} height={shot.height} className="w-full rounded-xl border border-hair-strong" />
      <p className="mt-3 text-sm text-muted">{t.shotsNote}</p>
    </div>
  );
}

export default function Trazi({ t, label }) {
  return (
    <section id="trazi" className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <Gallery t={t} label={label} />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {t.blocks.map(([title, body]) => (
            <div key={title}>
              <h3 className="sub">{title}</h3>
              <p className="leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <h3 className="sub mt-20">{t.surfacesTitle}</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {t.surfaces.map(([name, body]) => (
            <li key={name} className="panel p-5">
              <p className="font-display font-semibold">{name}</p>
              <p className="mt-2 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <div className="mx-auto h-8 w-px bg-hair-strong" aria-hidden="true" />
        <div className="panel mx-auto flex w-fit items-center gap-4 px-6 py-4">
          <img src={asset("trazi/face/neutral.svg")} alt="" width="48" height="48" loading="lazy" />
          <div>
            <p className="font-display font-semibold text-cyan">{t.core}</p>
            <p className="text-sm text-muted">{t.coreSub}</p>
          </div>
        </div>

        <h3 className="sub mt-20">{t.integrationsTitle}</h3>
        <ul className="grid gap-3 md:grid-cols-3">
          {t.integrations.map(([name, body]) => (
            <li key={name} className="panel p-6">
              <p className="font-display text-lg font-semibold text-cyan">{name}</p>
              <p className="mt-2 text-muted">{body}</p>
            </li>
          ))}
        </ul>

        <h3 className="sub mt-20">{t.decisionsTitle}</h3>
        <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {t.decisions.map(([title, body]) => (
            <div key={title} className="border-l-2 border-violet pl-5">
              <p className="font-display text-lg font-semibold">{title}</p>
              <p className="mt-1 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

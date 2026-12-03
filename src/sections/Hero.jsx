import Stats from "../components/Stats";
import { asset } from "../lib/asset";

export default function Hero({ t }) {
  return (
    <section>
      <div className="wrap pt-16 pb-14 md:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-[1.6fr_1fr]">
          <div>
            <h1 className="font-display text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
              {t.hero.title} <span className="text-cyan">{t.hero.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#trazi" className="btn btn-primary">{t.hero.primary}</a>
              <a href="#contact" className="btn">{t.hero.secondary}</a>
            </div>
          </div>
          <img src={asset("trazi/face/neutral.svg")} alt="" width="320" height="320" className="face mx-auto w-40 md:w-full md:max-w-80" />
        </div>
        <div className="mt-16 border-t border-hair pt-10"><Stats items={t.stats} /></div>
      </div>
    </section>
  );
}

import Stats from "../components/Stats";
import TraziFace from "../components/TraziFace";

export default function Hero({ t }) {
  return (
    <section>
      <div className="wrap pt-16 pb-14 md:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-[1.6fr_1fr]">
          <div>
            <h1 className="power text-5xl leading-[1.3] sm:text-6xl sm:leading-[1.3] lg:text-7xl lg:leading-[1.3]">
              {t.hero.title} <span className="mark">{t.hero.accent.replace(/\.$/, "")}</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#trazi" className="btn btn-primary">{t.hero.primary}</a>
              <a href="#contact" className="btn">{t.hero.secondary}</a>
            </div>
          </div>
          <TraziFace className="face mx-auto w-40 md:w-full md:max-w-80" />
        </div>
        <div className="mt-16 border-t border-hair pt-10"><Stats items={t.stats} /></div>
      </div>
    </section>
  );
}

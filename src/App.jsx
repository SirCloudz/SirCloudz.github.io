import SignalGrid from "./components/SignalGrid";
import Header from "./components/Header";
import { useLanguage } from "./lib/useLanguage";
import Hero from "./sections/Hero";
import Trazi from "./sections/Trazi";
import Conference from "./sections/Conference";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

export default function App() {
  const { lang, t, toggle } = useLanguage();
  return (
    <div id="top">
      <SignalGrid />
      <a href="#main" className="skip">{t.ui.skip}</a>
      <Header t={t} lang={lang} onToggle={toggle} />
      <main id="main">
        <Hero t={t} />
        <Trazi t={t.trazi} label={t.ui.nextShot} />
        <Conference t={t.conference} visit={t.ui.visit} />
        <Experience t={t.experience} visit={t.ui.visit} />
        <Skills t={t.skills} />
        <Contact t={t.contact} />
      </main>
      <footer className="wrap py-8 text-sm text-muted">© 2026 Diego Godoy · Lima</footer>
    </div>
  );
}

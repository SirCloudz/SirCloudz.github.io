import { useState } from "react";

export default function Header({ t, lang, onToggle }) {
  const [open, setOpen] = useState(false);
  const items = t.nav.map(([id, label]) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-2 text-muted hover:text-cyan">{label}</a>
  ));
  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-bg/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg font-semibold">diego<span className="text-cyan">.</span>godoy</a>
        <nav className="hidden gap-7 text-sm md:flex">{items}</nav>
        <div className="flex gap-2">
          <button type="button" className="chip-btn" onClick={onToggle} aria-label={t.ui.switchLang}>{lang === "en" ? "ES" : "EN"}</button>
          <button type="button" className="chip-btn md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t.ui.close : t.ui.menu}</button>
        </div>
      </div>
      {open && <nav className="wrap flex flex-col pb-4 md:hidden">{items}</nav>}
    </header>
  );
}

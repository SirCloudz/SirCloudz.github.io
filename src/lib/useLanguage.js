import { useEffect, useState } from "react";
import en from "../content/en";
import es from "../content/es";

const content = { en, es };

function initialLang() {
  try {
    return localStorage.getItem("lang") === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

export function useLanguage() {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  function toggle() {
    const next = lang === "en" ? "es" : "en";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // Sin almacenamiento, el idioma dura solo esta visita.
    }
  }

  return { lang, t, toggle };
}

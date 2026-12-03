# Portafolio

Sitio personal hecho con **React + Vite + Tailwind CSS v4**. Inglés por defecto, con cambio a español.

## Desarrollo

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
```

Los textos están en `src/content/en.js` y `src/content/es.js`; ambos deben tener la misma estructura.

## CI/CD

Cada pull request revisa el código y compila. Cada push a `main` hace lo mismo y, si todo pasa, publica en GitHub Pages.

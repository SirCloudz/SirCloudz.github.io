import { links } from "../content/shared";

export default function Contact({ t }) {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <h2 className="font-display text-4xl font-semibold md:text-6xl">{t.title}</h2>
        <p className="mt-5 text-lg text-muted">{t.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={`mailto:${links.email}`}>{t.email}</a>
          <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p className="mt-5 text-muted">{links.email}</p>
      </div>
    </section>
  );
}

export default function SectionHead({ eyebrow, title, lead }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-3 font-mono text-sm text-violet">{eyebrow}</p>
      <h2 className="power text-3xl md:text-4xl">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

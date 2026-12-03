export default function Stats({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
      {items.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-muted">{label}</dt>
          <dd className="font-display text-3xl font-semibold text-cyan md:text-4xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

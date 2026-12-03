export default function Stats({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
      {items.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-muted">{label}</dt>
          <dd className="power text-5xl lg:text-6xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

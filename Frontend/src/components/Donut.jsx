export default function Donut({ title, rows }) {
  const total = rows.reduce((sum, [, value]) => sum + value, 0);
  let end = 0;
  const slices = rows.map(([, value, color]) => {
    const start = end;
    end += total ? (value / total) * 100 : 0;
    return `${color} ${start}% ${end}%`;
  });

  return (
    <section className="rounded-2xl bg-white p-5 shadow">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-8">
        <div className="grid h-40 w-40 place-items-center rounded-full"
          style={{ background: total ? `conic-gradient(${slices.join(",")})` : "#d8d9da" }}>
          <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-3xl font-bold">{total}</div>
        </div>
        <ul className="space-y-2 text-sm">
          {rows.map(([label, value, color]) => (
            <li key={label} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: color }} />
              {label}: <b>{value}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
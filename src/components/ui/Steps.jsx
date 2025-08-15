export default function Steps({ items = [] }) {
  return (
    <ol className="relative border-l border-alabaster pl-6 space-y-6">
      {items.map((it, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo/90"></span>
          <h4 className="font-semibold text-ink">{it.title}</h4>
          <p className="text-sm text-ink/70 mt-1">{it.desc}</p>
        </li>
      ))}
    </ol>
  );
}

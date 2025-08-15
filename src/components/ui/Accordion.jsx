import { useState } from "react";

export default function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={i} className="card">
          <button
            className="w-full text-left px-4 py-3 flex items-center justify-between"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-medium">{it.title}</span>
            <span className="text-ink/60">{open === i ? "—" : "+"}</span>
          </button>
          {open === i && (
            <div className="px-4 pb-4 text-sm text-ink/70">{it.content}</div>
          )}
        </div>
      ))}
    </div>
  );
}

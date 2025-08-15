export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-extrabold text-ink">{title}</h2>
      {subtitle && <p className="mt-2 text-ink/80">{subtitle}</p>}
    </div>
  );
}

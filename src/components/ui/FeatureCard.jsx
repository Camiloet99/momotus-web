export default function FeatureCard({ icon, title, children }) {
  return (
    <div className="card card-hover group">
      <div className="flex items-start gap-4">
        <div className="icon-pill icon-pill-hover">{icon}</div>
        <div>
          <h4 className="font-semibold text-indigo">{title}</h4>
          <p className="text-sm text-ink/70 mt-1">{children}</p>
        </div>
      </div>
    </div>
  );
}

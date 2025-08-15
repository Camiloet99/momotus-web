import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";

function CaseCard({ c }) {
  return (
    <article className="card card-hover">
      <div className="flex items-center gap-2 text-sm text-ink/70">
        <span className="inline-block rounded-full px-2 py-0.5 bg-alabaster text-ink/70">
          {c.sector}
        </span>
      </div>
      <h3 className="mt-3 font-semibold text-indigo">{c.title}</h3>
      <div className="mt-3 grid gap-2 text-sm text-ink/80">
        <p>
          <span className="font-medium">Reto: </span>
          {c.challenge}
        </p>
        <p>
          <span className="font-medium">Enfoque: </span>
          {c.approach}
        </p>
        <p>
          <span className="font-medium">Impacto: </span>
          {c.impact}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {c.kpis?.map((k) => (
          <span key={k} className="chip">
            {k}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function SuccessCases({ cases }) {
  return (
    <div className="bg-alabaster">
      <Section className="py-12">
        <SectionTitle
          title="Casos de éxito"
          subtitle="Resultados medibles con enfoque en valor."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c) => (
            <CaseCard key={c.title} c={c} />
          ))}
        </div>
      </Section>
    </div>
  );
}

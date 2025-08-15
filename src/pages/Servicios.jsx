import Section from "../components/ui/Section";
import SectionTitle from "../components/ui/SectionTitle";
import FeatureCard from "../components/ui/FeatureCard";
import Steps from "../components/ui/Steps";
import { COMPANY } from "../data";

export default function Servicios() {
  return (
    <main>
      <div className="bg-alabaster">
        <Section className="py-12">
          <SectionTitle title="Qué hacemos" subtitle="Estrategia que ejecuta" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY.services.map((s, i) => (
              <div key={i} className="card card-hover">
                <h3 className="font-semibold text-indigo">{s.t}</h3>
                <p className="text-sm text-ink/70 mt-2">{s.d}</p>
                <a href="/agenda" className="btn btn-ghost mt-4">
                  Solicitar propuesta
                </a>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section className="py-12">
        <SectionTitle
          title="Nuestro proceso"
          subtitle="De diagnóstico a resultados medibles"
        />
        <Steps
          items={[
            {
              title: "1. Descubrimiento",
              desc: "Entendimiento del reto, contexto y objetivos.",
            },
            {
              title: "2. Hoja de ruta",
              desc: "Priorización, KPIs y dependencias.",
            },
            {
              title: "3. Ejecución",
              desc: "Implementación con tableros y responsables.",
            },
            {
              title: "4. Medición",
              desc: "Seguimiento y reporting ejecutivo.",
            },
          ]}
        />
      </Section>
    </main>
  );
}

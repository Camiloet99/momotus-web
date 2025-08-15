import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import { IconTarget, IconTemplates, IconChart } from "../ui/Icons";

export default function WhyUs({ whyText }) {
  return (
    <Section className="py-14">
      <SectionTitle title="Por qué nosotros" subtitle={whyText} />
      <div className="grid sm:grid-cols-3 gap-6">
        <FeatureCard icon={<IconTarget />} title="Ejecución con estrategia">
          Del diagnóstico a la hoja de ruta priorizada y accionable.
        </FeatureCard>
        <FeatureCard
          icon={<IconTemplates />}
          title="Transferencia y plantillas"
        >
          Toolkit listo para aplicar: formatos, tableros y guías.
        </FeatureCard>
        <FeatureCard icon={<IconChart />} title="Medición y resultados">
          KPIs claros, trazabilidad y reporting ejecutivo.
        </FeatureCard>
      </div>
    </Section>
  );
}

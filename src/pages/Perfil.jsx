import Section from "../components/ui/Section";
import SectionTitle from "../components/ui/SectionTitle";
import { DAVID } from "../data";

export default function Perfil() {
  return (
    <main>
      {/* Hero perfil */}
      <div className="bg-gradient-to-r from-indigo to-sky text-white">
        <Section className="py-16 grid md:grid-cols-[2fr_1fr] gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">
              Perfil profesional
            </h1>
            <p className="mt-2 font-medium">
              {DAVID.name} — {DAVID.role}
            </p>
            <p className="mt-4 text-white/90 max-w-3xl">{DAVID.bio[0]}</p>
          </div>
          <div className="justify-self-center bg-white/10 rounded-2xl p-6 backdrop-blur shadow-2xl">
            <img src="/logo.png" alt="Momotus" className="w-36 h-36" />
          </div>
        </Section>
      </div>

      {/* Texto + highlights */}
      <Section className="py-12 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          <SectionTitle title="Sobre David" />
          <p className="text-ink/80">{DAVID.bio[1]}</p>
        </div>
        <aside className="card">
          <div className="p-5">
            <h3 className="font-semibold text-indigo mb-2">Fortalezas</h3>
            <ul className="text-sm space-y-1 text-ink/80">
              <li>Dirección y formulación de proyectos CTi+E</li>
              <li>Metodologías predictivas y ágiles</li>
              <li>Diseño de KPIs y trazabilidad</li>
              <li>Innovación social y territorial</li>
            </ul>
          </div>
        </aside>
      </Section>
    </main>
  );
}

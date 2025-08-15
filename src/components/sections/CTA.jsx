import { Link } from "react-router-dom";
import Section from "../ui/Section";

export default function CTA() {
  return (
    <Section className="py-12">
      <div
        className="w-full rounded-2xl bg-gradient-to-r from-indigo to-sky text-white p-8 md:p-10
                      flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg"
      >
        <div>
          <h3 className="text-2xl font-extrabold">
            ¿Listos para convertir retos en proyectos financiables?
          </h3>
          <p className="text-white/90 mt-1">
            Hablemos 20 minutos para mapear el caso y proponer el camino más
            corto a resultados.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/agenda" className="btn btn-accent">
            Agendar ahora
          </Link>
          <a href="mailto:hola@momotus.co" className="btn btn-light">
            Escribir por correo
          </a>
        </div>
      </div>
    </Section>
  );
}

import { Link } from "react-router-dom";
import Section from "../ui/Section";

export default function Hero({ summary }) {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-[40rem] h-[40rem] bg-indigo/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[40rem] h-[40rem] bg-sky/20 rounded-full blur-3xl" />
      </div>
      <div className="bg-indigo bg-gradient-to-r from-indigo via-sky to-sky text-white">
        <Section className="py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              De la idea al impacto, con KPIs claros.
            </h1>
            <p className="mt-4 text-white/90 max-w-2xl">{summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/agenda" className="btn btn-accent">
                Agenda con nosotros
              </Link>
              <Link to="/servicios" className="btn btn-ghost-light">
                Ver servicios
              </Link>
            </div>
          </div>
          <div className="justify-self-center">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur shadow-2xl">
              <img
                src="/logo.png"
                alt="Momotus"
                className="w-44 h-44 md:w-56 md:h-56"
              />
            </div>
            <p className="text-sm text-white/80 mt-4 text-center">
              Estrategia, innovación social y transformación digital.
            </p>
          </div>
        </Section>
      </div>
    </div>
  );
}

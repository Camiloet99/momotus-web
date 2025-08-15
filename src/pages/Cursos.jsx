import Section from "../components/ui/Section";
import SectionTitle from "../components/ui/SectionTitle";
import Accordion from "../components/ui/Accordion";
import { COURSES, SYLLABUS } from "../data";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Cursos() {
  const { user, enrollments, enroll } = useAuth();
  const enrolled = (id) => enrollments.includes(id);

  return (
    <main>
      <Section className="py-12">
        <SectionTitle
          title="Cursos y Academia"
          subtitle="Metodologías, talleres y plantillas listas para aplicar."
        />
        <div className="grid lg:grid-cols-[2fr_1fr] gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            {COURSES.map((c) => (
              <article key={c.id} className="card card-hover p-5">
                <h3 className="font-semibold text-lg text-indigo">{c.title}</h3>
                <p className="text-sm text-ink/70 mt-2">{c.desc}</p>
                <ul className="mt-3 text-sm text-ink/80 list-disc pl-5">
                  {c.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-3">
                  {!user && (
                    <>
                      <Link
                        to="/login?next=/cursos"
                        className="btn btn-primary"
                      >
                        Iniciar sesión
                      </Link>
                      <Link
                        to="/registro?next=/cursos"
                        className="btn btn-ghost"
                      >
                        Registrarme
                      </Link>
                    </>
                  )}
                  {user && !enrolled(c.id) && (
                    <button
                      onClick={() => enroll(c.id)}
                      className="btn btn-accent"
                    >
                      Inscribirme
                    </button>
                  )}
                  {user && enrolled(c.id) && (
                    <Link to="/dashboard-cursos" className="btn btn-light">
                      Ver mi progreso
                    </Link>
                  )}
                </div>
              </article>
            ))}

            <div className="card p-5">
              <h4 className="font-semibold text-indigo mb-2">Syllabus</h4>
              <Accordion items={SYLLABUS} />
            </div>
          </div>

          {/* Aside Callout */}
          <aside className="card p-5">
            <h4 className="font-semibold text-indigo">¿Cómo funciona?</h4>
            <p className="text-sm text-ink/70 mt-1">
              Crea tu cuenta (mock), inscríbete al curso y accede al dashboard
              para ver tu avance y recursos.
            </p>
            <div className="mt-4 flex gap-3">
              {!user ? (
                <>
                  <Link to="/registro?next=/cursos" className="btn btn-accent">
                    Registrarme
                  </Link>
                  <Link to="/login?next=/cursos" className="btn btn-ghost">
                    Entrar
                  </Link>
                </>
              ) : (
                <Link to="/dashboard-cursos" className="btn btn-primary">
                  Ir a mi dashboard
                </Link>
              )}
            </div>
          </aside>
        </div>
      </Section>
    </main>
  );
}

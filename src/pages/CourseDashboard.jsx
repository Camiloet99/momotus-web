import Section from "../components/ui/Section";
import { useAuth } from "../context/AuthContext";
import { COURSES } from "../data";

export default function CourseDashboard() {
  const { user, enrollments } = useAuth();
  const myCourses = COURSES.filter((c) => enrollments.includes(c.id));

  return (
    <main>
      <div className="bg-alabaster">
        <Section className="py-10">
          <h1 className="text-3xl font-extrabold">Mis cursos</h1>
          <p className="text-ink/80 mt-1">
            Hola {user.name}, aquí verás tu progreso y recursos.
          </p>
        </Section>
      </div>
      <Section className="py-10 grid md:grid-cols-2 gap-6">
        {myCourses.length === 0 && (
          <div className="card p-6">
            <p className="text-ink/70">
              Aún no estás inscrito. Ve a la sección de cursos y elige uno.
            </p>
          </div>
        )}
        {myCourses.map((c) => (
          <div key={c.id} className="card p-6">
            <h3 className="font-semibold text-indigo">{c.title}</h3>
            <p className="text-sm text-ink/70 mt-1">
              Progreso (mock): 20% · Próxima sesión: Martes 6pm
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="btn btn-primary" href="#">
                Ver recursos
              </a>
              <a className="btn btn-ghost" href="#">
                Foro (mock)
              </a>
            </div>
          </div>
        ))}
      </Section>
    </main>
  );
}

import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import Section from "../components/ui/Section";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const { login } = useAuth();

  const submit = (e) => {
    e.preventDefault();
    login(email, pwd); // mock
    nav(sp.get("next") || "/cursos");
  };

  return (
    <main>
      <div className="bg-gradient-to-r from-indigo to-sky text-white">
        <Section className="py-12">
          <h1 className="text-3xl font-extrabold">Inicia sesión</h1>
          <p className="text-white/90 mt-2">
            Accede para inscribirte y ver tu progreso.
          </p>
        </Section>
      </div>
      <Section className="py-10">
        <form onSubmit={submit} className="card p-6 max-w-lg mx-auto space-y-4">
          <div className="field">
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label className="label">Contraseña</label>
            <input
              className="input"
              type="password"
              required
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
            />
          </div>
          <button className="btn btn-primary w-full">Entrar</button>
          <p className="text-sm text-ink/70 text-center">
            ¿No tienes cuenta?{" "}
            <Link className="text-indigo underline" to="/registro">
              Regístrate
            </Link>
          </p>
        </form>
      </Section>
    </main>
  );
}

import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import Section from "../components/ui/Section";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const { register } = useAuth();

  const submit = (e) => {
    e.preventDefault();
    register(name, email, pwd); // mock
    nav(sp.get("next") || "/cursos");
  };

  return (
    <main>
      <div className="bg-gradient-to-r from-indigo to-sky text-white">
        <Section className="py-12">
          <h1 className="text-3xl font-extrabold">Crear cuenta</h1>
          <p className="text-white/90 mt-2">En menos de un minuto.</p>
        </Section>
      </div>
      <Section className="py-10">
        <form onSubmit={submit} className="card p-6 max-w-lg mx-auto space-y-4">
          <div className="field">
            <label className="label">Nombre</label>
            <input
              className="input"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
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
          <button className="btn btn-accent w-full">Crear cuenta</button>
          <p className="text-sm text-ink/70 text-center">
            ¿Ya tienes cuenta?{" "}
            <Link className="text-indigo underline" to="/login">
              Inicia sesión
            </Link>
          </p>
        </form>
      </Section>
    </main>
  );
}

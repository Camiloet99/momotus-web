import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  isActive ? "nav-link nav-link-active" : "nav-link";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-alabaster">
      <nav className="container-pro h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Momotus" className="w-8 h-8" />
          <span className="font-extrabold text-lg text-indigo">Momotus</span>
        </Link>

        <div className="flex flex-wrap gap-1">
          <NavLink to="/" className={linkClass} end>
            Inicio
          </NavLink>
          <NavLink to="/perfil" className={linkClass}>
            Perfil
          </NavLink>
          <NavLink to="/servicios" className={linkClass}>
            Qué hacemos
          </NavLink>
          <NavLink to="/cursos" className={linkClass}>
            Cursos
          </NavLink>
          <NavLink to="/agenda" className={linkClass}>
            Agenda
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link to="/login" className="btn btn-ghost">
                Entrar
              </Link>
              <Link to="/registro" className="btn btn-accent">
                Registrarme
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard-cursos" className="btn btn-light">
                Mis cursos
              </Link>
              <button onClick={logout} className="btn btn-ghost">
                Salir
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

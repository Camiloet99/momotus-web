import { COMPANY } from "../data";

export default function Footer() {
  return (
    <footer className="mt-16 bg-alabaster">
      <div className="container-pro py-10 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <img src="/logo.png" alt="Momotus" className="w-7 h-7" />
            <h4 className="font-extrabold text-indigo">Momotus</h4>
          </div>
          <p className="text-sm">{COMPANY.summary}</p>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Empresa</h5>
          <ul className="text-sm space-y-1">
            <li>Sector: {COMPANY.sector}</li>
            <li>Tamaño: {COMPANY.size}</li>
            <li>Fundación: {COMPANY.founded}</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Contacto</h5>
          <ul className="text-sm space-y-1">
            <li>
              Tel:{" "}
              <a
                className="text-indigo underline"
                href={`https://wa.me/57${COMPANY.phone}`}
              >
                +57 {COMPANY.phone}
              </a>
            </li>
            <li>
              Email:{" "}
              <a
                className="text-indigo underline"
                href="mailto:hola@momotus.co"
              >
                hola@momotus.co
              </a>
            </li>
            <li>
              LinkedIn:{" "}
              <a
                className="text-indigo underline"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                /momotus
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-ink/60 py-4 border-t border-white">
        © {new Date().getFullYear()} Momotus — De la idea al impacto.
      </div>
    </footer>
  );
}

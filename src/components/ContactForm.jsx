import { useState } from "react";
import { COMPANY } from "../data";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [via, setVia] = useState("email");

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("Agenda con Momotus");
    const body = encodeURIComponent(
      `Hola Momotus,\n\nSoy ${form.name} (${form.email}).\n\n${form.msg}\n\n— Enviado desde el sitio web.`
    );
    if (via === "email") {
      window.location.href = `mailto:hola@momotus.co?subject=${subject}&body=${body}`;
    } else {
      const text = encodeURIComponent(`Hola, soy ${form.name}. ${form.msg}`);
      window.open(`https://wa.me/57${COMPANY.phone}?text=${text}`, "_blank");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="field">
          <label className="label">Nombre</label>
          <input
            className="input"
            required
            placeholder="Tu nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="field">
          <label className="label">Email</label>
          <input
            className="input"
            type="email"
            required
            placeholder="tu@correo.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
      </div>
      <div className="field">
        <label className="label">Mensaje</label>
        <textarea
          className="textarea"
          required
          placeholder="Cuéntanos brevemente tu reto o proyecto…"
          value={form.msg}
          onChange={(e) => setForm({ ...form, msg: e.target.value })}
        />
      </div>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="via"
            value="email"
            checked={via === "email"}
            onChange={() => setVia("email")}
          />
          <span>Email</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="via"
            value="whatsapp"
            checked={via === "whatsapp"}
            onChange={() => setVia("whatsapp")}
          />
          <span>WhatsApp</span>
        </label>
        <button type="submit" className="ml-auto btn btn-primary">
          Enviar
        </button>
      </div>
    </form>
  );
}

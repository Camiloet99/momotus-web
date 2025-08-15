import Section from "../components/ui/Section";
import ContactForm from "../components/ContactForm";

export default function Agenda() {
  return (
    <main>
      <div className="bg-gradient-to-r from-indigo to-sky text-white">
        <Section className="py-12">
          <h1 className="text-3xl font-extrabold">Agenda con nosotros</h1>
          <p className="text-white/90 mt-2">
            Cuéntanos tu reto y te contactamos para una llamada exploratoria.
          </p>
        </Section>
      </div>
      <Section className="py-10">
        <div className="card">
          <div className="p-6">
            <ContactForm />
          </div>
        </div>
        <p className="text-xs text-ink/60 mt-3">
          Abriremos tu cliente de correo o WhatsApp con el mensaje prellenado.
        </p>
      </Section>
    </main>
  );
}

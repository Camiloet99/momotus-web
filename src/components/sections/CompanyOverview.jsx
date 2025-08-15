import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import Chip from "../ui/Chip";

export default function CompanyOverview({ company }) {
  return (
    <div className="bg-alabaster">
      <Section className="py-12 grid md:grid-cols-2 gap-8">
        <div>
          <SectionTitle title="Datos de la empresa" />
          <ul className="grid grid-cols-2 gap-3 text-sm">
            <li>
              <span className="font-semibold">Sector:</span> {company.sector}
            </li>
            <li>
              <span className="font-semibold">Tamaño:</span> {company.size}
            </li>
            <li>
              <span className="font-semibold">Fundación:</span>{" "}
              {company.founded}
            </li>
            <li>
              <span className="font-semibold">Tel:</span>{" "}
              <a
                className="text-indigo underline"
                href={`https://wa.me/57${company.phone}`}
                target="_blank"
                rel="noreferrer"
              >
                +57 {company.phone}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <SectionTitle title="Especialidades" />
          <div className="flex flex-wrap gap-2">
            {company.specialties.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}

import { COMPANY, CASES } from "../data";
import Hero from "../components/sections/Hero";
import WhyUs from "../components/sections/WhyUs";
import CompanyOverview from "../components/sections/CompanyOverview";
import SuccessCases from "../components/sections/SuccessCases";
import CTA from "../components/sections/CTA";

export default function Home() {
  return (
    <main>
      <Hero summary={COMPANY.summary} />
      <WhyUs whyText={COMPANY.why} />
      <SuccessCases cases={CASES} />
      <CompanyOverview company={COMPANY} />
      <CTA />
    </main>
  );
}

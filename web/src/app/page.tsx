import DataSection from "@/components/sections/DataSection";
import EvidenceSection from "@/components/sections/EvidenceSection";
import HeroOverview from "@/components/sections/HeroOverview";
import PolicySection from "@/components/sections/PolicySection";
import ReferencesSection from "@/components/sections/ReferencesSection";

/**
 * Editorial single-page scroll: Overview → Evidence → Red Line Data → Policy → References.
 * Dedicated routes (/evidence, /explorer, /policy, /references) remain available.
 */
export default function HomePage() {
  return (
    <div className="space-y-0">
      <section
        id="overview"
        aria-label="Overview"
        className="scroll-mt-[7.5rem] border-b border-slate-200/80 pb-16 sm:scroll-mt-[8.5rem] sm:pb-20"
      >
        <HeroOverview scrollMode />
      </section>

      <section
        id="evidence"
        aria-label="Evidence"
        className="scroll-mt-[7.5rem] border-b border-slate-200/80 py-16 sm:scroll-mt-[8.5rem] sm:py-20"
      >
        <EvidenceSection />
      </section>

      <section
        id="data"
        aria-label="Red Line Data"
        className="scroll-mt-[7.5rem] border-b border-slate-200/80 py-16 sm:scroll-mt-[8.5rem] sm:py-20"
      >
        <DataSection />
      </section>

      <section
        id="policy"
        aria-label="Policy Brief"
        className="scroll-mt-[7.5rem] border-b border-slate-200/80 py-16 sm:scroll-mt-[8.5rem] sm:py-20"
      >
        <PolicySection />
      </section>

      <section
        id="references"
        aria-label="References"
        className="scroll-mt-[7.5rem] pt-16 sm:scroll-mt-[8.5rem] sm:pt-20"
      >
        <ReferencesSection />
      </section>
    </div>
  );
}

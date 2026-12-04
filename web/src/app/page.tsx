import DataSection from "@/components/sections/DataSection";
import EvidenceSection from "@/components/sections/EvidenceSection";
import HeroOverview from "@/components/sections/HeroOverview";
import PolicySection from "@/components/sections/PolicySection";
import ReferencesSection from "@/components/sections/ReferencesSection";

/**
 * Editorial single-page scroll inspired by Maglr longform reports:
 * chapter rhythm, sticky section nav, light civic palette.
 */
export default function HomePage() {
  return (
    <div>
      <section
        id="overview"
        aria-label="Overview"
        className="scroll-mt-[6.75rem] border-b border-slate-200/70 bg-[linear-gradient(180deg,#FFFFFF_0%,#FAFAFA_55%,#F8FAFC_100%)] sm:scroll-mt-[7.25rem]"
      >
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
          <HeroOverview scrollMode chapter="01" />
        </div>
      </section>

      <section
        id="evidence"
        aria-label="Evidence"
        className="scroll-mt-[6.75rem] border-b border-slate-200/70 bg-white sm:scroll-mt-[7.25rem]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <EvidenceSection chapter="02" />
        </div>
      </section>

      <section
        id="data"
        aria-label="Red Line Data"
        className="scroll-mt-[6.75rem] border-b border-slate-200/70 bg-[#F8FAFC] sm:scroll-mt-[7.25rem]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <DataSection chapter="03" />
        </div>
      </section>

      <section
        id="policy"
        aria-label="Policy Brief"
        className="scroll-mt-[6.75rem] border-b border-slate-200/70 bg-white sm:scroll-mt-[7.25rem]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <PolicySection chapter="04" />
        </div>
      </section>

      <section
        id="references"
        aria-label="References"
        className="scroll-mt-[6.75rem] bg-[#FAFAFA] sm:scroll-mt-[7.25rem]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <ReferencesSection chapter="05" />
        </div>
      </section>
    </div>
  );
}

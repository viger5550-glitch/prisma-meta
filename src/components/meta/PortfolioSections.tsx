import { StudioLandingIntro, landingContainer } from "@/components/meta/StudioLandingIntro";
import { StudioCaseFlows } from "@/components/meta/StudioCaseFlows";
import { StudioPortfolio } from "@/components/meta/StudioPortfolio";
import { getStudioCaseBySlug } from "@/components/meta/studioCases";
import { shell } from "@/components/meta/studioUi";

const SHOW_APPROACH_FLOWS = false;

export function PortfolioSections({ embedded = false }: { embedded?: boolean } = {}) {
  const sectionContainer = embedded ? shell : landingContainer;
  const flows = getStudioCaseBySlug("collaborative-care")?.flows ?? [];

  return (
    <>
      <StudioLandingIntro
        title="Мои проекты"
        subtitle="Портфолио"
        compact={embedded}
        containerClassName={sectionContainer}
      >
        <p className="mt-5 max-w-[760px] text-[17px] leading-[1.8] text-zinc-800">
          Проектирую цифровые продукты на стыке поведенческой науки, UX-дизайна и продуктового менеджмента — от исследования задачи до работающего пилота.
        </p>
        {SHOW_APPROACH_FLOWS && <StudioCaseFlows flows={flows} />}
      </StudioLandingIntro>
      <StudioPortfolio
        only="health"
        compact={embedded}
        containerClassName={sectionContainer}
      />
    </>
  );
}

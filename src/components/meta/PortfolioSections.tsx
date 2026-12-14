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
        <p className="mt-5 text-[17px] leading-[1.8] text-zinc-800">
          Дизайн изменения поведения (Behavioral Change Design) — это
          междисциплинарный подход на стыке поведенческой науки, UX-дизайна и
          продуктового менеджмента. Он изучает, как с
          помощью проектирования цифровой среды и
          пользовательских сценариев помогать людям менять привычки, принимать
          более выгодные для них решения и совершать целевые действия без
          жёсткого принуждения.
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

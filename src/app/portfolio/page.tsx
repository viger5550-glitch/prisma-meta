import type { Metadata } from "next";
import { ManifestFontVars } from "@/components/meta/ManifestFontVars";
import { MetaSiteFooter, SUPPORT_TG_URL } from "@/components/meta/MetaSiteFooter";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { StudioPortfolio } from "@/components/meta/StudioPortfolio";
import { StudioLandingIntro, landingContainer } from "@/components/meta/StudioLandingIntro";
import { StudioCaseFlows } from "@/components/meta/StudioCaseFlows";
import { getStudioCaseBySlug } from "@/components/meta/studioCases";
import { studioFontVars } from "@/components/meta/studioFonts";
import { sans } from "@/components/meta/studioUi";

const SHOW_APPROACH_FLOWS = false;

export const metadata: Metadata = {
  title: "Портфолио | PRISMA",
  description: "Цифровые продукты и кейсы PRISMA.",
};

export default function PortfolioPage() {
  const flows = getStudioCaseBySlug("collaborative-care")?.flows ?? [];

  return (
    <ManifestFontVars>
      <div className="flex min-h-screen flex-col bg-white text-[#0a0a0a]">
        <MetaSiteHeader />
        <main aria-label="Портфолио" className={`flex-1 ${studioFontVars} ${sans}`}>
          <StudioLandingIntro id="approach" title="Behavioral Change Design" subtitle="Мой подход">
              <p className="mt-5 text-[17px] leading-[1.8] text-zinc-800">
                Дизайн изменения поведения (Behavioral Change Design) — это
                междисциплинарный подход на стыке поведенческой науки, UX-дизайна и
                продуктового менеджмента. Он изучает, как с помощью проектирования
                цифровой среды и пользовательских сценариев помогать людям менять
                привычки, принимать более выгодные для них решения и совершать
                целевые действия без жёсткого принуждения.
              </p>
            {SHOW_APPROACH_FLOWS && <StudioCaseFlows flows={flows} />}
          </StudioLandingIntro>
          <StudioPortfolio only="health" containerClassName={landingContainer} />
          <div className={`flex justify-end pb-16 md:pb-24 ${landingContainer}`}>
            <a
              href={SUPPORT_TG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#0a0a0a] px-8 py-4 text-[10px] font-bold uppercase tracking-[.24em] text-white hover:bg-zinc-800"
            >
              Обсудить сотрудничество
            </a>
          </div>
        </main>
        <MetaSiteFooter />
      </div>
    </ManifestFontVars>
  );
}

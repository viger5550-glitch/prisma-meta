import { StudioLandingIntro, landingContainer } from "@/components/meta/StudioLandingIntro";
import { StudioCaseFlows } from "@/components/meta/StudioCaseFlows";
import { StudioPortfolio } from "@/components/meta/StudioPortfolio";
import { getStudioCaseBySlug } from "@/components/meta/studioCases";
import { GREEN, SectionTitle, VIOLET, serif, shell } from "@/components/meta/studioUi";

const SHOW_APPROACH_FLOWS = false;
const SHOW_CHANGE_SUPPORT = false;

export function PortfolioSections({ embedded = false }: { embedded?: boolean } = {}) {
  const sectionContainer = embedded ? shell : landingContainer;
  const sectionSpacing = embedded ? "py-10 md:py-12" : "py-16 md:py-24";
  const flows = getStudioCaseBySlug("collaborative-care")?.flows ?? [];

  return (
    <>
      {!embedded && (
        <StudioLandingIntro
          title="Мои продукты"
          subtitle="Портфолио"
          band
          containerClassName={sectionContainer}
          backgroundClassName="bg-[#F2F2F2]"
        >
          <p className="mt-5 text-[17px] leading-[1.8] text-zinc-800">
            В проектировании продуктов использую подход дизайн изменения
            поведения (Behavioral Change Design) — это междисциплинарный подход
            на стыке поведенческой науки, UX-дизайна и продуктового менеджмента.
            Он помогает проектировать цифровые среды и пользовательские сценарии,
            которые помогают людям менять привычки, органично обучаться и
            развиваться.
          </p>
          <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
            {["HealthTech", "EdTech", "Wellness", "Mental Health"].map((label) => (
              <li
                key={label}
                className="rounded-full border border-black/20 bg-[#0a0a0a] px-3 py-1 text-[11px] text-white"
              >
                {label}
              </li>
            ))}
          </ul>
          {SHOW_APPROACH_FLOWS && <StudioCaseFlows flows={flows} />}
        </StudioLandingIntro>
      )}
      {SHOW_CHANGE_SUPPORT && <section className="bg-[#F2F2F2]">
        <div className={`${sectionSpacing} ${sectionContainer}`}>
          <SectionTitle
            eyebrow="Продукты"
            title="Сопровождают в изменениях"
          />
          <div className="mt-8 max-w-[760px] space-y-4 text-[17px] leading-[1.8] text-zinc-800">
            <p className="m-0">
              Любое изменение — это путь, который не всегда просто пройти. Я создаю продукты, которые сопровождают человека на пути изменений.
            </p>
            <p className="m-0">
              Это команда AI-агентов — компаньон и копилот, которые работают в связке.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="border-t-[3px] bg-white px-6 py-6" style={{ borderColor: GREEN }}>
              <h3 className={`m-0 text-[18px] leading-[1.2] tracking-[-0.01em] ${serif}`}>Компаньон</h3>
              <p className="mb-0 mt-3 text-[12px] leading-[1.65] text-[#4a4a4a]">
                Сопровождает пользователя на пути изменений и помогает сохранять регулярность действий.
              </p>
            </article>
            <article className="border-t-[3px] bg-white px-6 py-6" style={{ borderColor: VIOLET }}>
              <h3 className={`m-0 text-[18px] leading-[1.2] tracking-[-0.01em] ${serif}`}>Копилот</h3>
              <p className="mb-0 mt-3 text-[12px] leading-[1.65] text-[#4a4a4a]">
                Помогает специалисту видеть, как пользователь проходит путь, и вовремя подключаться.
              </p>
            </article>
          </div>
        </div>
      </section>}
      <StudioPortfolio
        only="health"
        compact={embedded}
        containerClassName={sectionContainer}
        backgroundClassName={embedded ? "bg-transparent" : "bg-white"}
      />
    </>
  );
}

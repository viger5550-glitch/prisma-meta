import type { ReactNode } from "react";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { MetaSiteFooter } from "@/components/meta/MetaSiteFooter";
import { landingContainer } from "@/components/meta/StudioLandingIntro";
import { studioFontVars } from "@/components/meta/studioFonts";
import { SectionTitle, GREEN, sans } from "@/components/meta/studioUi";

/** Страница кейса Apps: плашка «Проблема» (серая) и «Решение» (чёрная с зелёным акцентом). */
export function PortfolioCaseSummary({ title, audience, problem, solution }: {
  title: string;
  /** Блок «Для кого» — серым текстом под заголовком страницы. */
  audience?: string;
  problem: ReactNode;
  solution: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0a0a0a]">
      <MetaSiteHeader />
      <main className={`flex-1 py-12 md:py-20 ${landingContainer} ${studioFontVars} ${sans}`}>
        <header>
          <SectionTitle title={title} back={{ href: "/portfolio", label: "Всё портфолио" }} />
        </header>
        {audience ? (
          <p className="mt-6 max-w-[760px] text-[14px] leading-[1.8] text-[#6a6a6a]">
            <strong className="font-semibold text-[#0a0a0a]">Для кого:</strong> {audience}
          </p>
        ) : null}
        <div className="mt-8 flex max-w-[760px] flex-col gap-5 text-[14px] leading-[1.8]">
          <section className="flex flex-col gap-4 bg-[#F2F2F2] px-7 py-8 md:px-9">
            <h2 className="m-0 text-[10px] font-bold uppercase leading-none tracking-[.24em] text-[#0a0a0a]">
              Проблема
            </h2>
            <div className="space-y-4 text-[#3a3a3a] [&_strong]:text-[#0a0a0a]">{problem}</div>
          </section>
          <section className="flex flex-col gap-4 bg-[#0a0a0a] px-7 py-8 text-white md:px-9">
            <h2 className="m-0 text-[10px] font-bold uppercase leading-none tracking-[.24em]" style={{ color: GREEN }}>
              Решение
            </h2>
            <div className="space-y-4 text-[#d4d4d4] [&_strong]:text-white">{solution}</div>
          </section>
        </div>
      </main>
      <MetaSiteFooter />
    </div>
  );
}

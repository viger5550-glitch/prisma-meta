import type { ReactNode } from "react";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { MetaSiteFooter } from "@/components/meta/MetaSiteFooter";
import { landingContainer } from "@/components/meta/StudioLandingIntro";
import { studioFontVars } from "@/components/meta/studioFonts";
import { SectionTitle, sans, serif } from "@/components/meta/studioUi";

export function PortfolioCaseSummary({ title, problem, solution }: {
  title: string;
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
        <div className="mt-10 max-w-[760px] space-y-9 text-[14px] leading-[1.8]">
          <section className="space-y-4">
            <h2 className={`text-2xl ${serif}`}>Проблема и почему старое решение не работает</h2>
            {problem}
          </section>
          <section className="space-y-4 border-t border-black/15 pt-8">
            <h2 className={`text-2xl ${serif}`}>Новое решение и почему оно работает</h2>
            {solution}
          </section>
        </div>
      </main>
      <MetaSiteFooter />
    </div>
  );
}

import type { Metadata } from "next";

import { ManifestFontVars } from "@/components/meta/ManifestFontVars";
import { MetaSiteFooter } from "@/components/meta/MetaSiteFooter";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { PortfolioSections } from "@/components/meta/PortfolioSections";
import { ProductTabs } from "@/components/meta/ProductTabs";
import { CheckupContact } from "@/components/meta/StudioBusinessPage";
import { studioFontVars } from "@/components/meta/studioFonts";
import { sans, shell } from "@/components/meta/studioUi";

export const metadata: Metadata = {
  title: "Мои продукты | PRISMA",
  description: "Цифровые продукты и кейсы PRISMA.",
};

export default function PortfolioPage() {
  return (
    <ManifestFontVars>
      <div className="flex min-h-screen flex-col bg-white text-[#0a0a0a]">
        <MetaSiteHeader />
        <main aria-label="Мои продукты" className={`flex-1 ${studioFontVars} ${sans}`}>
          <div className={`bg-white pt-12 ${shell}`}>
            <ProductTabs active="projects" />
          </div>
          <PortfolioSections />
          <CheckupContact />
        </main>
        <MetaSiteFooter />
      </div>
    </ManifestFontVars>
  );
}

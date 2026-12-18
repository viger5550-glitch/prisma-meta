import type { Metadata } from "next";

import { ManifestFontVars } from "@/components/meta/ManifestFontVars";
import { MetaSiteFooter } from "@/components/meta/MetaSiteFooter";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { ProductConsultingSections } from "@/components/meta/ProductConsultingSections";
import { ProductTabs } from "@/components/meta/ProductTabs";
import { CheckupContact } from "@/components/meta/StudioBusinessPage";
import { studioFontVars } from "@/components/meta/studioFonts";
import { sans, shell } from "@/components/meta/studioUi";

export const metadata: Metadata = {
  title: "Продуктовый консалтинг | PRISMA",
  description: "Продуктовый консалтинг для команд и основателей цифровых продуктов с длительным пользовательским опытом.",
};

export default function ProductConsultingPage() {
  return (
    <ManifestFontVars>
      <div className="flex min-h-screen flex-col bg-white text-[#0a0a0a]">
        <MetaSiteHeader />
        <main className={`flex-1 ${studioFontVars} ${sans}`}>
          <div className={`bg-white pt-12 ${shell}`}>
            <ProductTabs active="consulting" />
          </div>
          <ProductConsultingSections />
          <CheckupContact />
        </main>
        <MetaSiteFooter />
      </div>
    </ManifestFontVars>
  );
}

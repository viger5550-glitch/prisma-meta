import type { ReactNode } from "react";

import { FounderSection } from "@/components/meta/FounderPage";
import { ProductTabs } from "@/components/meta/ProductTabs";

/**
 * Главная: профиль + вкладки-папки (ссылки на /consulting и /portfolio),
 * под ними — раздел консалтинга. Смена раздела = переход на его адрес.
 */
export function HomeProductTabs({ consulting }: { consulting: ReactNode }) {
  return (
    <>
      <FounderSection footer={<ProductTabs active="consulting" />} />
      <div id="home-panel-consulting" className="scroll-mt-24">
        {consulting}
      </div>
    </>
  );
}

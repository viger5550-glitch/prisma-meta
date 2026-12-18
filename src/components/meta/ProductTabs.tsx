import Link from "next/link";

const tabs = [
  { id: "consulting", label: "Продуктовый консалтинг", href: "/consulting" },
  { id: "projects", label: "Мои продукты", href: "/portfolio" },
] as const;

export type ProductTabId = (typeof tabs)[number]["id"];

const tabClass =
  "-mb-px px-[22px] pt-[13px] pb-[14px] text-[8.5px] font-bold uppercase leading-none tracking-[.22em] transition-colors duration-[250ms]";

/**
 * Вкладки-папки над серой лентой раздела: «Продуктовый консалтинг» → /consulting,
 * «Мои продукты» → /portfolio. Активная — чёрная некликабельная, соседняя — ссылка.
 */
export function ProductTabs({ active }: { active: ProductTabId }) {
  return (
    <div className="flex flex-wrap gap-[10px]" aria-label="Разделы Виктории Герман">
      {tabs.map((tab) =>
        active === tab.id ? (
          <span
            key={tab.id}
            aria-current="page"
            className={`${tabClass} bg-[#0a0a0a] text-white`}
          >
            {tab.label}
          </span>
        ) : (
          <Link
            key={tab.id}
            href={tab.href}
            className={`${tabClass} bg-[#F2F2F2] text-[#0a0a0a] hover:bg-[#e6e6e6]`}
          >
            {tab.label}
          </Link>
        ),
      )}
    </div>
  );
}

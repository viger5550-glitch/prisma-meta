"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { FounderSection } from "@/components/meta/FounderPage";

type HomeProductTab = "consulting" | "projects";

const tabs: { id: HomeProductTab; label: string }[] = [
  { id: "consulting", label: "Продуктовый консалтинг" },
  { id: "projects", label: "Мои проекты" },
];

function isHomeProductTab(value: string | null): value is HomeProductTab {
  return value === "consulting" || value === "projects";
}

export function HomeProductTabs({
  consulting,
  projects,
}: {
  consulting: ReactNode;
  projects: ReactNode;
}) {
  const [active, setActive] = useState<HomeProductTab>("consulting");

  // Прямая ссылка вида /?tab=projects открывает нужный раздел и проматывает к профилю.
  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (!isHomeProductTab(tab)) return;
    setActive(tab);
    document.getElementById("founder")?.scrollIntoView({ block: "start" });
  }, []);

  // Адрес меняется вместе с табом — на открытый раздел можно дать ссылку.
  const select = (tab: HomeProductTab) => {
    setActive(tab);
    window.history.replaceState(null, "", `/?tab=${tab}`);
  };

  const tabList = (
    <div
      className="flex flex-wrap gap-[10px]"
      role="tablist"
      aria-label="Разделы Виктории Герман"
    >
      {tabs.map((tab) => {
        const selected = active === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`home-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`home-panel-${tab.id}`}
            onClick={() => select(tab.id)}
            className={`-mb-px cursor-pointer px-[22px] pt-[13px] pb-[14px] text-[8.5px] font-bold uppercase leading-none tracking-[.22em] transition-colors duration-[250ms] ${
              selected
                ? "bg-[#0a0a0a] text-white"
                : "bg-[#F2F2F2] text-[#0a0a0a] hover:bg-[#e6e6e6]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <FounderSection footer={tabList} />
      <div
        id={`home-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`home-tab-${active}`}
        className="scroll-mt-24"
      >
        {active === "consulting" ? consulting : projects}
      </div>
    </>
  );
}

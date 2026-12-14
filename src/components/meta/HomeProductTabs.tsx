"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { FounderSection } from "@/components/meta/FounderPage";
import { shell } from "@/components/meta/studioUi";

type HomeProductTab = "consulting" | "projects";

const tabs: { id: HomeProductTab; label: string }[] = [
  { id: "consulting", label: "Продуктовый консалтинг" },
  { id: "projects", label: "Мои проекты" },
];

export function HomeProductTabs({
  consulting,
  projects,
}: {
  consulting: ReactNode;
  projects: ReactNode;
}) {
  const [active, setActive] = useState<HomeProductTab>("consulting");

  return (
    <>
      <FounderSection />
      <div className="bg-[#F2F2F2]">
        <div
          className={`${shell} flex flex-wrap gap-[10px] pb-2 pt-10 md:pt-12`}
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
                onClick={() => setActive(tab.id)}
                className={`cursor-pointer px-[22px] py-[13px] text-[8.5px] font-bold uppercase leading-none tracking-[.22em] transition-colors duration-[250ms] ${
                  selected
                    ? "bg-[#0a0a0a] text-white"
                    : "bg-[#e6e6e6] text-[#0a0a0a] hover:bg-[#dadada]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
      <div
        id={`home-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`home-tab-${active}`}
      >
        {active === "consulting" ? consulting : projects}
      </div>
    </>
  );
}

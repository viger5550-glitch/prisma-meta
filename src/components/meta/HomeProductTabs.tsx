"use client";

import { useEffect, useState } from "react";

import { FounderSection } from "@/components/meta/FounderPage";

import { AudienceBoard } from "./AudienceBoard";
import { shell } from "./studioUi";

const tabs = [
  { id: "projects", label: "Портфолио" },
  { id: "consulting", label: "Продуктовый консалтинг" },
] as const;

export type HomeProductTab = (typeof tabs)[number]["id"];

export function HomeProductTabs({ preview = false }: { preview?: boolean } = {}) {
  const [active, setActive] = useState<HomeProductTab>(tabs[0].id);

  // Прямая ссылка вида /?tab=projects открывает нужный раздел; страницу не скроллим — она открывается с верха, с хиро.
  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    const match = tabs.find(({ id }) => id === (tab === "practitioners" ? "projects" : tab));
    if (match) queueMicrotask(() => setActive(match.id));
  }, []);

  // При переключении таба адрес остаётся чистым «/» — параметр ?tab= в URL не появляется.
  const select = (tab: HomeProductTab) => {
    setActive(tab);
    if (!preview) window.history.replaceState(null, "", "/");
  };

  const tabList = (
    <div
      className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-semibold md:text-[18px]"
      role="group"
      aria-label="Разделы Виктории Герман"
    >
      {tabs.map((tab) => {
        const selected = active === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={selected}
            aria-controls="audience-content"
            onClick={() => select(tab.id)}
            className="cursor-pointer border-b-[3px] border-transparent py-2 transition-colors hover:border-black/25 aria-pressed:border-black"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {preview ? <div className={shell}>{tabList}</div> : <FounderSection footer={tabList} />}
      <div id="audience-content" className={`pt-7 pb-12 ${shell}`}>
        <AudienceBoard key={active} audience={active} />
      </div>
    </>
  );
}

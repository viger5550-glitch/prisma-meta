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

  // Старые ссылки открывают нужный раздел, сохраняя UTM-метки и якорь.
  useEffect(() => {
    const url = new URL(window.location.href);
    const tab = url.searchParams.get("tab");
    if (tab === null) return;

    const match = tabs.find(({ id }) => id === (tab === "practitioners" ? "projects" : tab));
    if (match) queueMicrotask(() => setActive(match.id));

    url.searchParams.delete("tab");
    window.history.replaceState(window.history.state, "", url.href);
  }, []);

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
            onClick={() => setActive(tab.id)}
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
        <p className="mb-7 max-w-[760px] text-[16px] leading-relaxed text-black">
          {active === "projects"
            ? "Вы можете заказать у меня похожий продукт для своей аудитории. В каждой карточке указана ориентировочная стоимость разработки. Выберите близкий пример и нажмите «Обсудить проект», чтобы рассказать мне о своей задаче."
            : "Вы можете заказать аудит пользовательского пути, проектирование или разработку MVP. Откройте карточку, чтобы посмотреть этапы работы и стоимость."}
        </p>
        <AudienceBoard key={active} audience={active} />
      </div>
    </>
  );
}

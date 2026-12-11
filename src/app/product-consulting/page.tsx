import type { Metadata } from "next";
import Link from "next/link";
import { ManifestFontVars } from "@/components/meta/ManifestFontVars";
import { MetaSiteFooter, SUPPORT_TG_URL } from "@/components/meta/MetaSiteFooter";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { StudioLandingIntro, landingContainer as container } from "@/components/meta/StudioLandingIntro";
import { studioFontVars } from "@/components/meta/studioFonts";
import { GREEN, VIOLET, SectionTitle, linkedCardDetails, linkedCardInteraction, sans, serif } from "@/components/meta/studioUi";

export const metadata: Metadata = {
  title: "Продуктовый консалтинг | PRISMA",
  description: "Продуктовый консалтинг для команд и основателей цифровых продуктов с длительным пользовательским опытом.",
};

const industries = [
  { label: "HealthTech", background: "#0a0a0a", color: "#fff" },
  { label: "EdTech", background: VIOLET, color: "#fff" },
  { label: "Wellness", background: GREEN, color: "#0a0a0a" },
  { label: "Mental Health", background: "transparent", color: "#0a0a0a" },
];

const tasks = [
  {
    title: "Удержание и вовлечение",
    description: "Исследование причин оттока, потери интереса и снижения регулярности использования продукта.",
  },
  {
    title: "Доходимость до результата",
    description: "Диагностика барьеров и проектирование длительных пользовательских сценариев.",
  },
  {
    title: "Поведенческий дизайн",
    description: "Проектирование механизмов изменения поведения, мотивации и формирования привычек.",
  },
  {
    title: "Адаптивный опыт и AI",
    description: "Проектирование персонализированных сценариев, цифровых помощников и многоагентных систем.",
  },
];

const projectFormats = [
  {
    title: "Продуктовое проектирование",
    description: "Проектирование новых цифровых продуктов и пересборка существующего пользовательского опыта на стыке продуктового и поведенческого дизайна и AI.",
  },
  {
    title: "Создание MVP",
    description: "Реализация продуктовой концепции в виде работающего цифрового продукта для проверки ключевых гипотез на реальных пользователях.",
  },
];

function FormatCover({ title, number, label, caption, violet = false }: {
  title: string;
  number: string;
  label: string;
  caption: string;
  violet?: boolean;
}) {
  return (
    <div
      className="flex aspect-[16/10] min-h-48 flex-col justify-between gap-4 px-6 py-[22px] text-white"
      style={{ background: violet ? VIOLET : "#0a0a0a" }}
    >
      <div className="flex items-center justify-between gap-2">
        <span aria-hidden className="font-mono text-[10px] leading-none text-white/65">{number}</span>
        <span className="rounded-full px-[10px] py-1 text-[7.5px] font-bold uppercase leading-none tracking-[.16em] text-[#0a0a0a]" style={{ background: GREEN }}>
          {label}
        </span>
      </div>
      <h3 className={`m-0 min-w-0 text-[clamp(26px,3.1vw,40px)] italic leading-none ${serif}`}>
        {title}<span aria-hidden style={{ color: GREEN }}>.</span>
      </h3>
      <span className="text-[8.5px] font-semibold uppercase leading-[1.4] tracking-[.24em]" style={{ color: violet ? "#fff" : "#a8a8a8" }}>
        {caption}
      </span>
    </div>
  );
}

export default function ProductConsultingPage() {
  return (
    <ManifestFontVars>
      <div className="flex min-h-screen flex-col bg-white text-[#0a0a0a]">
        <MetaSiteHeader />
        <main className={`flex-1 ${studioFontVars} ${sans}`}>
          <StudioLandingIntro title="Продуктовый консалтинг" subtitle="Специализация">
                <p className="mt-5 text-[17px] leading-[1.8] text-zinc-800">
                  Работаю с основателями и командами цифровых продуктов с длительным пользовательским опытом, в которых ценность продукта зависит от регулярных действий пользователя.
                </p>
                <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
                  {industries.map(({ label, background, color }) => (
                    <li
                      key={label}
                      className="rounded-full border border-black/20 px-3 py-1 text-[11px]"
                      style={{ background, color }}
                    >
                      {label}
                    </li>
                  ))}
                </ul>
          </StudioLandingIntro>

          <section className={`py-16 md:py-24 ${container}`}>
            <SectionTitle title="С какими задачами работаю" />
            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {tasks.map(({ title, description }) => (
                <div key={title} className="border-t border-black/15 pt-5">
                  <h3 className={`m-0 text-2xl ${serif}`}>{title}</h3>
                  <p className="mb-0 mt-3 max-w-[62ch] text-[14px] leading-[1.8] text-zinc-800">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-black/10 bg-white">
            <div className={`py-16 md:py-24 ${container}`}>
              <SectionTitle title="Форматы сотрудничества" />
              <p className="mt-6 max-w-[760px] text-[17px] leading-[1.8] text-zinc-800">
                Три самостоятельных формата с разной глубиной погружения в продуктовую задачу.
              </p>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                <Link href="/product-consulting/consultations" className={`flex flex-col bg-[#F2F2F2] ${linkedCardInteraction}`}>
                  <FormatCover title="Консультации" number="01" label="Сессии" caption="Диагностика · гипотезы" />
                  <div className="flex flex-1 flex-col gap-[10px] px-6 pb-[26px] pt-6">
                    <p className="m-0 text-[12px] font-medium leading-[1.6]" style={{ color: VIOLET }}>Исследование и решение продуктовых задач на стыке продуктового и поведенческого дизайна.</p>
                    <span className={linkedCardDetails}>Подробнее →</span>
                  </div>
                </Link>

                {projectFormats.map(({ title, description }, index) => (
                  <Link
                    key={title}
                    href={index === 0 ? "/product-consulting/design" : "/product-consulting/mvp"}
                    className={`flex flex-col bg-[#F2F2F2] ${linkedCardInteraction}`}
                  >
                    <FormatCover
                      title={title}
                      number={index === 0 ? "02" : "03"}
                      label="Проектная работа"
                      caption={index === 0 ? "Архитектура · прототипирование" : "AI · пилот"}
                      violet={index === 0}
                    />
                    <div className="flex flex-1 flex-col gap-[10px] px-6 pb-[26px] pt-6">
                      <p className="m-0 text-[12px] font-medium leading-[1.6]" style={{ color: VIOLET }}>{description}</p>
                      <span className={linkedCardDetails}>Подробнее →</span>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-10 flex justify-end">
                <a
                  href={SUPPORT_TG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#0a0a0a] px-8 py-4 text-[10px] font-bold uppercase tracking-[.24em] text-white hover:bg-zinc-800"
                >
                  Обсудить сотрудничество
                </a>
              </div>
            </div>
          </section>
        </main>
        <MetaSiteFooter />
      </div>
    </ManifestFontVars>
  );
}

import { StudioLandingIntro, BAND_INSETS, landingContainer as container } from "@/components/meta/StudioLandingIntro";
import { GREEN, VIOLET, SectionTitle, serif, shell } from "@/components/meta/studioUi";

/** Блок «Проблемы / Как мы с ними работаем» скрыт (см. docs/hidden-blocks.md). */
const SHOW_PROBLEMS = false;

const industries = [
  { label: "HealthTech", background: "#0a0a0a", color: "#fff" },
  { label: "EdTech", background: "#0a0a0a", color: "#fff" },
  { label: "Wellness", background: "#0a0a0a", color: "#fff" },
  { label: "Mental Health", background: "#0a0a0a", color: "#fff" },
];

const tasks = [
  {
    title: "Падает удержание после старта",
    description: "Находим, почему пользователи теряют интерес в первые дни, и возвращаем регулярность использования.",
  },
  {
    title: "Низкая доходимость до результата",
    description: "Убираем скрытые барьеры в длинных сценариях, чтобы больше людей проходили программу или путь до конца.",
  },
  {
    title: "Не формируется привычка",
    description: "Заменяем навязчивые напоминания на поведенческие механики, которые поддерживают регулярное действие.",
  },
  {
    title: "Одинаковый путь не работает",
    description: "Настраиваем адаптивные сценарии и AI-помощников под темп, контекст и прогресс каждого пользователя.",
  },
];

const projectFormats = [
  {
    title: "Продуктовое проектирование",
    description: "Пересобираю пользовательский путь с опорой на поведенческий дизайн и AI",
    result: "Готовая архитектура сценариев, механики привычек и кликабельные прототипы под разработку",
    features: [
      { lead: "Исследование", text: " проблемы" },
      { lead: "Карта гипотез решений" },
      { text: "Проектирование нового сценария" },
    ],
    price: "от 50 000 руб.",
  },
  {
    title: "Создание MVP",
    description: "Собираю первую рабочую версию для пилота",
    result: "Работающий пилот, готовый к тесту на реальных пользователях и сбору первых метрик",
    features: [
      { lead: "Исследование", text: " проблемы" },
      { lead: "Карта гипотез решений" },
      { text: "Проектирование нового сценария" },
      { text: "Разработка нового сценария" },
      { text: "Пилотирование и сбор метрик" },
    ],
    price: "от 100 000 руб.",
  },
];

const consultationFeatures = [
  { lead: "Исследование", text: " проблемы" },
  { lead: "Карта гипотез решений" },
];

function FormatFeatures({ features }: {
  features: { lead?: string; text?: string }[];
}) {
  return (
    <ul className="m-0 mt-2 flex list-none flex-col gap-2 border-t border-black/10 p-0 pt-4 text-[12px] font-normal leading-[1.65] text-[#4a4a4a]">
      {features.map(({ lead, text }, index) => (
        <li key={`${lead ?? ""}${text ?? ""}-${index}`} className="flex gap-2.5">
          <span aria-hidden className="mt-[0.55em] size-1.5 flex-none rounded-full bg-[#0a0a0a]" />
          <span>{lead}{text}</span>
        </li>
      ))}
    </ul>
  );
}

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

export function ProductConsultingSections({ embedded = false }: { embedded?: boolean } = {}) {
  const sectionContainer = embedded ? shell : container;
  const sectionSpacing = embedded ? "py-10 md:py-12" : "py-16 md:py-24";

  return (
    <>
      <StudioLandingIntro
        title="Продуктовый консалтинг"
        subtitle="Специализация"
        compact={embedded}
        band
        containerClassName={sectionContainer}
        backgroundClassName="bg-[#F2F2F2]"
      >
        <p className="mt-5 text-[17px] leading-[1.8] text-zinc-800">
          Работаю с основателями и командами цифровых продуктов с длительным пользовательским опытом, в которых ценность продукта зависит от регулярных действий пользователя.
        </p>
        <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
          {industries.map(({ label, background, color }) => (
            <li key={label} className="rounded-full border border-black/20 px-3 py-1 text-[11px]" style={{ background, color }}>
              {label}
            </li>
          ))}
        </ul>
      </StudioLandingIntro>

      {SHOW_PROBLEMS && <section className="bg-[#F2F2F2]">
        <div className={`${sectionSpacing} ${sectionContainer}`}>
          <SectionTitle eyebrow="Проблемы" title="Как мы с ними работаем" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {tasks.map(({ title, description }, index) => (
              <article
                key={title}
                className="h-full border-t-[3px] bg-white px-6 py-6"
                style={{ borderColor: index % 2 === 0 ? GREEN : VIOLET }}
              >
                <h3 className={`m-0 flex items-start gap-3 text-[18px] leading-[1.2] tracking-[-0.01em] ${serif}`}>
                  <span aria-hidden className="mt-[0.4em] size-[6px] shrink-0 rounded-full bg-[#0a0a0a]" />
                  {title}
                </h3>
                <p className="mb-0 mt-3 max-w-[62ch] text-[12px] font-normal leading-[1.65] text-[#4a4a4a]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>}

      <div className={BAND_INSETS}>
        <section className="border-t border-black/10 bg-white">
          <div className={`${sectionSpacing} ${sectionContainer}`}>
            <SectionTitle eyebrow="Форматы" title="Форматы сотрудничества" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="flex flex-col bg-[#F2F2F2]">
              <FormatCover title="Консультации" number="01" label="Сессии" caption="Диагностика · гипотезы" />
              <div className="flex flex-1 flex-col gap-[10px] px-6 pb-[26px] pt-6">
                <p className="m-0 text-[12px] font-normal leading-[1.65] md:min-h-[60px]" style={{ color: VIOLET }}>
                  Провожу аудит текущих пользовательских сценариев и ищу, где ломается регулярность
                </p>
                <p className="m-0 text-[12px] font-normal leading-[1.65] text-[#4a4a4a] md:min-h-[80px]">
                  Что получаете: Карта барьеров и точек отвала + приоритизированный список гипотез для вашей команды
                </p>
                <FormatFeatures features={consultationFeatures} />
                <p className="m-0 pt-1 text-[12px] font-normal leading-[1.65] text-[#0a0a0a]">Стоимость: 7000 руб./сессию</p>
              </div>
            </div>

            {projectFormats.map(({ title, description, result, features, price }, index) => (
              <div key={title} className="flex flex-col bg-[#F2F2F2]">
                <FormatCover
                  title={title}
                  number={index === 0 ? "02" : "03"}
                  label="Проектная работа"
                  caption={index === 0 ? "Архитектура · прототипирование" : "AI · пилот"}
                  violet={index === 0}
                />
                <div className="flex flex-1 flex-col gap-[10px] px-6 pb-[26px] pt-6">
                  <p className="m-0 text-[12px] font-normal leading-[1.65] md:min-h-[60px]" style={{ color: VIOLET }}>{description}</p>
                  <p className="m-0 text-[12px] font-normal leading-[1.65] text-[#4a4a4a] md:min-h-[80px]">Что получаете: {result}</p>
                  <FormatFeatures features={features} />
                  <p className="m-0 pt-1 text-[12px] font-normal leading-[1.65] text-[#0a0a0a]">Стоимость: {price}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>
      </div>
    </>
  );
}

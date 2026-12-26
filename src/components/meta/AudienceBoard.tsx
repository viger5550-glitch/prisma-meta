import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GREEN } from "./studioUi";
import type { HomeProductTab } from "./HomeProductTabs";
import { HEALTH_CASES } from "./healthTech";
import { consultationFeatures, projectFormats } from "./ProductConsultingSections";

type Story = {
  discussionUrl?: string;
  projectUrl?: string;
  audience: string;
  problem: string;
  solution: string;
  benefit: string;
};

type Pin = Story & {
  title: string;
  description: string;
  src: string;
  productPath?: string;
  status?: string;
  price?: string;
  steps?: string[];
};

const services = [
  {
    title: "Исследование текущего пользовательского опыта",
    description: "Провожу исследование пользовательских сценариев и ищу, где пользователи бросают и уходят из приложения.",
    result: "После сессии у команды есть карта барьеров и список гипотез в порядке приоритета.",
    features: consultationFeatures,
    price: "7 000 ₽ за сессию",
    audience: "Для фаундеров и команд, которые хотят понять причины оттока.",
    problem: "В аналитике видно, когда люди уходят, но непонятно, что мешает им вернуться.",
    solution: "На сессии разбираем путь пользователя, находим трудные шаги и формулируем гипотезы для проверки.",
    src: "audit",
  },
  {
    ...projectFormats[0],
    title: "Дизайн пользовательского опыта",
    audience: "Для продуктовых команд, которые меняют сценарий регулярного использования.",
    problem: "Пользователи пробуют продукт, но им трудно встроить его в свой день.",
    solution: "Разбираю поведение пользователей, проектирую последовательность действий и собираю кликабельный прототип.",
    src: "design",
  },
  {
    ...projectFormats[1],
    title: "Разработка MVP",
    audience: "Для основателей, которые хотят проверить идею с первыми пользователями.",
    problem: "Пока неизвестно, будут ли люди пользоваться продуктом регулярно. Разрабатывать все функции сразу дорого.",
    solution: "Выбираем один ключевой сценарий, собираем рабочую версию и запускаем пилот.",
    src: "dev",
  },
];

const servicePins: Pin[] = services.map(({ features, result, ...service }) => ({
  ...service,
  benefit: result,
  steps: features.map((feature) =>
    [ "lead" in feature && feature.lead, "text" in feature && feature.text ].filter(Boolean).join(""),
  ),
}));

const stories: Record<string, Story> = {
  "/cases/collaborative-care": {
    audience: "Для авторов программ, коучей и терапевтов.",
    problem: "Между встречами участник остаётся без подсказок, а специалисту трудно заметить, когда нужна поддержка.",
    solution: "Один помощник подсказывает участнику следующий шаг, второй показывает специалисту изменения в ходе программы.",
    benefit: "К встрече у специалиста уже есть история действий участника и вопросы для обсуждения.",
  },
  "/foody": {
    discussionUrl: "https://t.me/m/FNfzJYxNMGQy",
    projectUrl: "/foody",
    audience: "Для тех, кто хочет наладить отношения с едой без диет и срывов.",
    problem: "В момент сильной тяги к еде сложно вспомнить, как действовать. Подсчёт калорий добавляет нагрузку.",
    solution: "В приложении можно выбрать одно небольшое действие на день и получить подсказку в трудный момент.",
    benefit: "Пользователь может практиковать новые привычки без ежедневного взвешивания и подсчёта калорий.",
  },
  "/cases/solo-tracker": {
    discussionUrl: "https://t.me/m/HKw3IuzQZTg6",
    audience: "Для авторов курсов и программ, ведущих групп и сообществ.",
    problem: "В общем чате теряются отчёты. Участники идут с разной скоростью, и ведущему трудно уследить за каждым.",
    solution: "Бот собирает отчёты группы, а личный трекер помогает участнику продолжить с того места, где он остановился.",
    benefit: "Ведущий видит ритм группы, а участник может вернуться к программе после перерыва.",
  },
  "/cases/triz": {
    discussionUrl: "https://t.me/m/q4sIzD5XNGMy",
    projectUrl: "https://aitriz.figma.site/",
    audience: "Для авторов методик и специалистов, которые применяют ТРИЗ к рабочим задачам.",
    problem: "После чтения книги трудно самостоятельно пройти все этапы алгоритма решения изобретательских задач.",
    solution: "Симулятор ведёт пользователя по шагам АРИЗ на примере его собственной задачи.",
    benefit: "Пользователь осваивает метод на практике и может проследить ход решения.",
  },
};

const productCovers: Record<string, string> = {
  "/cases/collaborative-care": "/board/care-emerald.webp",
  "/foody": "/board/foody-plush.webp",
  "/cases/solo-tracker": "/board/copilot.webp",
  "/cases/triz": "/board/sava-plush.webp",
};

const productPrices: Record<string, string> = {
  "/foody": "200 000 ₽",
  "/cases/collaborative-care": "150 000 ₽",
  "/cases/solo-tracker": "30 000 ₽",
  "/cases/triz": "100 000 ₽",
};

function casePins(items: typeof HEALTH_CASES): Pin[] {
  return items.flatMap(({ href, title, text, status }) => {
    if (!href || !stories[href]) return [];
    return [{
      ...stories[href],
      title,
      description: text,
      status,
      productPath: href,
      price: productPrices[href],
      src: productCovers[href] ?? `${href}/01.png`,
    }];
  });
}

const challengeTracker: Pin = {
  price: "50 000 ₽",
  discussionUrl: "https://t.me/m/QFdo82pOMmZi",
  projectUrl: "https://t.me/zzzzzzz5550bot",
  title: "AI трекер по образовательной программе",
  src: "/board/challenge-tracker.webp",
  description: "AI-ассистентка помогает участникам пройти программу. Каждую неделю она присылает статью и задание, а в конце недели подводит итоги по отчётам.",
  audience: "Для авторов челленджей и образовательных программ, которые хотят поддерживать участников между занятиями и предлагать им продолжение после курса.",
  problem: "Если участник застрял на задании, ему трудно понять, как двигаться дальше. Чтобы дать каждому подсказку, автору приходится перечитывать отчёты всей группы.",
  solution: "Ассистентка собирает отчёты и наблюдения участников. В конце недели она с помощью ИИ составляет для каждого краткую сводку. Если участник застрял, ассистентка подбирает рекомендацию из базы знаний, составленной по моей авторской методике.",
  benefit: "За каждый отчёт участник получает баллы. Их можно потратить на следующий челлендж или консультацию со мной. Так у участника появляется стимул регулярно сдавать отчёты, а у меня — возможность предложить ему другие продукты.",
};

const products = [...casePins(HEALTH_CASES), challengeTracker];
const boards = {
  consulting: servicePins,
  projects: products,
};

function PinCover({ pin, sizes }: { pin: Pin; sizes: string }) {
  const frame = "absolute inset-0 flex items-center justify-center [container-type:inline-size]";
  if (pin.src === "audit") {
    return (
      <span aria-hidden="true" className={`${frame} bg-[linear-gradient(135deg,#deddf7,#faf8f2)]`}>
        <span className="flex h-[78%] w-[78%] flex-col">
          <span className="flex justify-between text-[5.4cqw] font-bold leading-none">
            {"RESEARCH".split("").map((letter, i) => <span key={i}>{letter}</span>)}
          </span>
          <span className="mt-[5cqw] flex flex-1 justify-between">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className={i === 8 ? "w-[1.2cqw] origin-bottom -skew-x-[4deg]" : "w-[1.2cqw] bg-[#191919]"} style={i === 8 ? { backgroundColor: GREEN } : undefined} />
            ))}
          </span>
        </span>
      </span>
    );
  }
  if (pin.src === "design") {
    return (
      <span aria-hidden="true" className={`${frame} bg-[linear-gradient(135deg,#deddf7,#faf8f2)]`}>
        <svg viewBox="0 0 252 100" className="w-[78%] max-h-[80%]" fill="none" stroke="black" strokeWidth="7">
          <title>disign</title>
          <ellipse cx="23" cy="51" rx="16" ry="18" />
          <path d="M39 11V69 M56 33V69 M99 39C89 27 69 35 76 45C80 51 100 50 98 61C96 72 79 72 72 62 M115 33V69" />
          <g fill="black" stroke="none">
            <circle cx="56" cy="18" r="5" />
            <circle cx="115" cy="18" r="5" />
          </g>
          <ellipse cx="148" cy="51" rx="16" ry="18" />
          <path d="M164 33V69C164 95 137 97 131 81 M181 69C181 5 229 5 229 69" />
        </svg>
      </span>
    );
  }
  if (pin.src === "dev") {
    return (
      <span aria-hidden="true" className={`${frame} overflow-hidden bg-black leading-none font-light tracking-[-0.07em] text-white`}>
        <span className="whitespace-nowrap text-[21cqw]">&lt;.<span style={{ color: GREEN }}>dev</span>/&gt;</span>
      </span>
    );
  }
  return <Image src={pin.src} alt="" fill sizes={sizes} className={coverStyle(pin)} />;
}

function coverStyle(pin: Pin) {
  if (pin.productPath === "/cases/collaborative-care") return "object-cover object-bottom";
  return "object-cover";
}

function PinDialog({ pin, onClose }: { pin: Pin; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="pin-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[94vw] max-w-[1080px] overflow-auto overscroll-contain rounded-[28px] bg-white p-0 text-black shadow-2xl backdrop:bg-black/45"
    >
      <div className="grid md:grid-cols-[46%_1fr]">
        <div className="relative h-[32dvh] bg-[#f4f3fa] md:sticky md:top-0 md:h-[min(78dvh,680px)] md:min-h-full">
          <PinCover pin={pin} sizes="(min-width: 768px) 46vw, 94vw" />
        </div>
        <div className="px-6 pt-7 pb-9 md:p-10">
          <button
            type="button"
            aria-label="Закрыть и вернуться к карточкам"
            onClick={() => ref.current?.close()}
            className="absolute top-4 left-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-2xl shadow-sm hover:bg-zinc-100"
          >
            ←
          </button>
          <h2 id="pin-title" className="text-[clamp(26px,3vw,38px)] leading-tight font-semibold tracking-tight">{pin.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed">{pin.description}</p>
          {pin.status && <p className="mt-2 text-sm">{pin.status}</p>}
          {!pin.steps && pin.price && (
            <p className="mt-3 text-sm font-semibold">Разработка похожего продукта · {pin.price}</p>
          )}
          <a
            href={pin.discussionUrl ?? "https://t.me/m/zLlqdzVpNWZi"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-full bg-[#00e37a] px-4 py-3 text-center text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
          >
            Обсудить проект ↗
          </a>
          <dl className="mt-6 space-y-5">
            {[
              ["Для кого", pin.audience],
              ["Проблема", pin.problem],
              ["Решение", pin.solution],
              ["Преимущество", pin.benefit],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-700">{value}</dd>
              </div>
            ))}
          </dl>
          {pin.steps && (
            <details className="mt-6 border-t border-zinc-200 pt-4 text-sm">
              <summary className="cursor-pointer font-semibold">Этапы работы · {pin.price}</summary>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                {pin.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </details>
          )}
          {pin.projectUrl && (
            <Link href={pin.projectUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-medium underline underline-offset-4 hover:opacity-70">
              Посмотреть проект ↗
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function AudienceBoard({ audience }: { audience: HomeProductTab }) {
  const [selected, setSelected] = useState<Pin | null>(null);

  return (
    <>
      <div id="portfolio" className="grid grid-cols-2 items-start gap-x-4 gap-y-7 sm:grid-cols-[repeat(auto-fill,250px)]">
        {boards[audience].map((pin) => (
          <button
            type="button"
            key={pin.title}
            aria-haspopup="dialog"
            aria-label={pin.title}
            onClick={() => setSelected(pin)}
            className="group flex w-full min-w-0 flex-col cursor-pointer rounded-[22px] text-left text-black"
          >
            <span className="relative block w-full aspect-[4/5] group-[&:nth-child(4n+2)]:aspect-square group-[&:nth-child(4n+3)]:aspect-[3/4] group-[&:nth-child(4n+4)]:aspect-[5/6] overflow-hidden rounded-[22px] bg-[#f4f3fa]">
              <PinCover pin={pin} sizes="(min-width: 640px) 250px, 46vw" />
            </span>
            <span className="mt-3 block text-[15px] leading-tight font-semibold md:text-[17px]">{pin.title}</span>
            {pin.status && <span className="mt-2 block text-xs">{pin.status}</span>}
            <span className="mt-2 block text-[13px] leading-relaxed text-zinc-700">{pin.description}</span>
            {pin.price && <span className="mt-3 block text-[13px] font-semibold">{pin.price}</span>}
          </button>
        ))}
      </div>
      {selected && <PinDialog pin={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

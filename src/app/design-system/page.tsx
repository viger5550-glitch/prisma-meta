import { notFound } from "next/navigation";
import { HomeProductTabs } from "@/components/meta/HomeProductTabs";
import { studioFontVars } from "@/components/meta/studioFonts";
import { SectionTitle, heroHeading, sans, serif, shell } from "@/components/meta/studioUi";
import { palette, board } from "@/design/tokens";
import { primaryAction, actionArrow, dialogAction, projectLink, pinBody, pinHeading } from "@/design/styles";

export const metadata = {
  title: "Дизайн-система · PRISMA",
  robots: { index: false, follow: false },
};

const roles: Record<keyof typeof palette, string> = {
  green: "Действие и выделение",
  violet: "Графика и акценты",
  lilac: "Начало градиента",
  milk: "Конец градиента",
  ink: "Заголовки и текст",
  white: "Основной фон",
  paper: "Фон секции",
  cover: "Подложка обложки",
};

const sections = [
  ["palette", "Палитра"],
  ["type", "Типографика"],
  ["actions", "Действия"],
  ["cards", "Карточки"],
  ["edit", "Где править"],
];

export default function DesignSystem() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className={`${studioFontVars} ${sans} bg-white text-ink`}>
      <header className={`bg-prisma py-12 md:py-16 ${shell}`}>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <span className={`border-l-[3px] pl-4 text-4xl ${serif}`}>PRISMA</span>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            {sections.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:underline">{label}</a>)}
          </nav>
        </div>
        <h1 className={`mt-14 text-[clamp(38px,6vw,88px)] leading-tight ${serif}`}>Дизайн-<span className="prisma-highlight">система</span></h1>
        <p className="mt-5 max-w-[62ch] text-sm leading-relaxed">Справочник PRISMA · Главная, портфолио и страницы студии</p>
      </header>

      <section id="palette" className={`py-14 ${shell}`}>
        <SectionTitle title="Палитра" />
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4">
          {Object.entries(roles).map(([key, role]) => {
            const color = palette[key as keyof typeof palette];
            return (
              <div key={key}>
                <div className="h-24 rounded-2xl border border-black/10 md:h-32" style={{ backgroundColor: color }} />
                <div className="mt-3 flex flex-wrap justify-between gap-1 text-sm">
                  <strong>{key}</strong><code className="select-all">{color.toUpperCase()}</code>
                </div>
                <p className="mt-1 text-xs text-zinc-700">{role}</p>
                <code className="mt-1 block select-all text-[11px] text-zinc-600">--prisma-{key}</code>
              </div>
            );
          })}
        </div>
        <div className="bg-prisma mt-10 rounded-2xl px-6 py-10 text-sm">Градиент первого экрана · 135° · lilac → milk</div>
      </section>

      <section id="type" className={`bg-paper py-14 ${shell}`}>
        <SectionTitle title="Типографика" />
        <div className="mt-9 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-5 font-mono text-xs">Playfair Display · 400 · 38–68 px</p>
            <p className={heroHeading}>Создаю продукты, которые помогают людям <span className="prisma-highlight">пройти путь изменений</span></p>
          </div>
          <div className="space-y-6">
            <p className="font-mono text-xs">Montserrat · 400 / 500 / 600 / 700</p>
            <SectionTitle eyebrow="Портфолио" title="Заголовок раздела" />
            <p className="max-w-[46ch] text-base leading-[1.8]">Основной текст рассказывает, для кого создан продукт, какую задачу он решает и как им пользоваться.</p>
            <div className="border-t border-black/15">
              <span className={pinHeading}>Заголовок карточки</span>
              <span className={pinBody}>Краткое описание · 13 px. Заголовок — 15 px на телефоне и 17 px на большом экране.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="actions" className={`py-14 ${shell}`}>
        <SectionTitle title="Действия" />
        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          <div>
            <p className="mb-5 text-sm">Основная кнопка страницы</p>
            <a href="#cards" className={primaryAction}>К карточкам<span aria-hidden="true" className={actionArrow}>↓</span></a>
          </div>
          <div className="max-w-[420px]">
            <p className="text-sm">Действия в карточке</p>
            <a href="#cards" className={dialogAction}>Обсудить проект ↗</a>
            <a href="#cards" className={projectLink}>Посмотреть проект ↗</a>
          </div>
        </div>
        <p className="mt-8 max-w-[70ch] text-sm leading-relaxed">Здесь примеры ведут к сетке ниже. Наведите курсор или нажмите Tab для проверки состояний. В раскрытых карточках работают реальные ссылки.</p>
      </section>

      <section id="cards" className="border-t border-black/10 pt-12">
        <div className={`mb-6 ${shell}`}>
          <SectionTitle title="Карточки и вкладки" />
          <p className="mt-5 max-w-[72ch] text-sm leading-relaxed">
            Откройте карточку, затем нажмите Esc. Проверьте переключение вкладок.
            При ширине экрана от 640 px — {board.width} px на карточку, на телефоне две колонки.

          </p>
        </div>
        <div className={`mb-9 ${shell}`}>
          <div className="flex flex-wrap gap-6 text-xs">
            {[
              ["Между колонками", board.columnGap],
              ["Между рядами", board.rowGap],
              ["Радиус обложки", board.radius],
              ["Радиус окна", board.dialogRadius],
            ].map(([label, size]) => (
              <div key={label} className="flex items-center gap-2">
                <span className="block bg-violet-brand" style={{ width: size, height: size }} />
                {label} · {size} px
              </div>
            ))}
          </div>
        </div>
        <HomeProductTabs preview />
      </section>

      <section id="edit" className={`bg-paper py-14 ${shell}`}>
        <SectionTitle title="Где править" />
        <dl className="mt-8 divide-y divide-black/15 text-sm">
          {[
            ["Палитра, ширина, радиусы, интервалы сетки", "src/design/tokens.ts"],
            ["Кнопки, стрелка, ссылка и подписи карточек", "src/design/styles.ts"],
            ["Градиент, подчёркивание и классы Tailwind", "src/app/globals.css"],
            ["Заголовки, отступы и шрифты студии", "src/components/meta/studioUi.tsx"],
            ["Цены, обложки, описания и ссылки", "src/components/meta/AudienceBoard.tsx"],
            ["Правила и проверка перед выпуском", "docs/design-system.md"],
          ].map(([label, path]) => (
            <div key={path} className="grid gap-2 py-4 md:grid-cols-2">
              <dt>{label}</dt><dd className="font-mono text-xs break-all">{path}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

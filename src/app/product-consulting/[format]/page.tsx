import { notFound } from "next/navigation";
import { ManifestFontVars } from "@/components/meta/ManifestFontVars";
import { MetaSiteHeader } from "@/components/meta/MetaSiteHeader";
import { MetaSiteFooter, SUPPORT_TG_URL } from "@/components/meta/MetaSiteFooter";
import { landingContainer } from "@/components/meta/StudioLandingIntro";
import { studioFontVars } from "@/components/meta/studioFonts";
import { SectionTitle, sans, serif } from "@/components/meta/studioUi";

const formats = {
  consultations: {
    title: "Продуктовые консультации",
    items: [
      "Пользователи начинают взаимодействовать с продуктом, но бросают его.",
      "Пользователи не доходят до результата, ради которого пришли.",
      "Не формируется регулярность использования продукта.",
      "Механики вовлечения не дают ожидаемого эффекта.",
      "Необходимо пересобрать длительный пользовательский сценарий.",
      "Вы создаёте новый продукт и хотите заложить в его архитектуру поведенческий слой.",
      "Хотите понять, где и как AI может изменить пользовательский опыт.",
    ],
  },
  design: {
    title: "Продуктовое проектирование",
    items: [
      "Есть продуктовая идея, но нет целостной концепции решения.",
      "Необходимо пересобрать существующий пользовательский опыт.",
      "Нужно спроектировать длительный пользовательский маршрут.",
      "Есть авторская методология, которую необходимо трансформировать в цифровой продукт.",
      "Требуется интегрировать поведенческие механизмы в существующий продукт.",
      "Необходимо спроектировать адаптивный пользовательский опыт.",
      "Есть задача интеграции AI в продуктовую архитектуру.",
    ],
  },
  mvp: {
    title: "Создание MVP",
    items: [
      "Есть продуктовая концепция, которую необходимо реализовать.",
      "Нужно проверить продуктовую гипотезу до инвестиций в полноценную разработку.",
      "Необходимо протестировать новый пользовательский сценарий.",
      "Нужно создать экспериментальную версию цифрового помощника или компаньона.",
      "Необходимо проверить, какую ценность AI может привнести в продукт.",
      "Нужно запустить пилот на ограниченной группе пользователей.",
    ],
  },
};

const steps = [
  ["Диагностика", "Исследуем текущую ситуацию, пользовательский путь, продуктовую логику и поведенческие барьеры."],
  ["Поиск решений", "Формулируем возможные причины проблемы, рассматриваем альтернативные подходы и проектируем гипотезы решений."],
  ["Проектирование эксперимента", "Определяем, как проверить гипотезы, какие изменения внести в продукт и какие сигналы отслеживать."],
];

const projectDetails = {
  design: {
    steps: [
      ["Исследование", "Изучаем предметную область, потребности пользователей, контекст взаимодействия, существующие решения и ограничения."],
      ["Продуктовая концепция", "Определяем ценность продукта, принципы его работы и механизмы взаимодействия с пользователем."],
      ["Проектирование", "Прорабатываем продуктовую архитектуру, пользовательские сценарии, поведенческие механизмы, логику персонализации и роль AI."],
      ["Прототипирование", "Визуализируем решение, определяем границы первой версии и гипотезы для дальнейшей проверки."],
    ],
    results: ["Продуктовая концепция", "Архитектура продукта", "Карта пользовательских сценариев", "Модель поведенческого слоя", "Прототип решения", "Требования к реализации MVP"],
    terms: "Объём работ, состав проектных материалов, сроки и стоимость определяются в зависимости от задачи.",
    action: "Обсудить проектирование",
  },
  mvp: {
    steps: [
      ["Проектирование эксперимента", "Определяем ключевые гипотезы, формат проверки и необходимую функциональность первой версии продукта."],
      ["Архитектура решения", "Определяем технологический стек, структуру продукта, логику взаимодействия компонентов и необходимые интеграции."],
      ["Реализация", "Собираем работающую версию продукта с использованием инструментов AI-разработки, подключаем необходимые сервисы и аналитику."],
      ["Пилот и исследование", "Запускаем продукт на ограниченной группе пользователей, исследуем их поведение, собираем обратную связь и формулируем выводы."],
    ],
    results: ["Работающая версия цифрового продукта", "Настроенный сбор данных для проверки гипотез", "Результаты пилотного исследования", "Выводы и рекомендации по дальнейшему развитию продукта"],
    terms: "Функциональность, сроки и стоимость определяются исходя из целей эксперимента и сложности реализации.",
    action: "Обсудить создание MVP",
  },
};

const plans = [
  {
    title: "Разовая консультация",
    price: "7 000 ₽",
    duration: "60 минут",
    description: "Для разбора конкретной продуктовой задачи, получения альтернативного взгляда или поиска возможных решений.",
    action: "Записаться",
  },
  {
    title: "Исследовательский цикл",
    price: "15 000 ₽",
    duration: "3 рабочие сессии",
    description: "Для системной проработки задачи: от диагностики проблемы до проектирования решения и плана проверки гипотез.",
    action: "Обсудить задачу",
  },
];

const buttonStyle = "mt-4 inline-block w-fit bg-[#0a0a0a] px-6 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#00e37a] hover:text-[#0a0a0a]";
const sectionHeading = `relative pl-[16px] text-2xl before:absolute before:left-0 before:top-[0.55em] before:size-[6px] before:rounded-full before:bg-[#00e37a] ${serif}`;
const formatCardStyle = "border border-black/15 border-b-[3px] bg-transparent p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-b-[#00e37a] hover:shadow-[0_12px_30px_rgba(0,0,0,.08)] focus-within:border-b-[#00e37a] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function generateStaticParams() {
  return Object.keys(formats).map((format) => ({ format }));
}

export default async function ConsultingFormatPage({ params }: { params: Promise<{ format: string }> }) {
  const { format } = await params;
  if (!Object.hasOwn(formats, format)) notFound();
  const { title, items } = formats[format as keyof typeof formats];
  const project = format === "design" || format === "mvp" ? projectDetails[format] : null;

  return (
    <ManifestFontVars>
      <div className="flex min-h-screen flex-col bg-white text-[#0a0a0a]">
        <MetaSiteHeader />
        <main className={`flex-1 py-12 md:py-20 ${landingContainer} ${studioFontVars} ${sans}`}>
          <header className="flex flex-col items-start gap-6">
            <SectionTitle title={title} back={{ href: "/product-consulting", label: "Все форматы" }} />
          </header>
          <div className="mt-10 max-w-[760px] space-y-9 text-[14px] leading-[1.8]">
            <section>
              <h2 className={sectionHeading}>С какими запросами работаю</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
                <section>
                  <h2 className={sectionHeading}>Как работаем</h2>
                  <ol className="mt-4 divide-y divide-black/15">
                    {(project?.steps ?? steps).map(([name, text], index) => (
                      <li key={name} className="flex gap-3 py-3">
                        <span aria-hidden className="font-mono text-[#5a5ad6]">0{index + 1}</span>
                        <div><h3 className="font-semibold">{name}</h3><p>{text}</p></div>
                      </li>
                    ))}
                  </ol>
                </section>
            {project ? (
              <>
                <section>
                  <h2 className={sectionHeading}>Результат</h2>
                  {format === "design" && <p className="mt-3">В зависимости от задачи:</p>}
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    {project.results.map((result) => <li key={result}>{result}.</li>)}
                  </ul>
                </section>
                <section>
                  <h2 className={sectionHeading}>Формат</h2>
                  <article className={`mt-4 ${formatCardStyle}`}>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-zinc-600">Индивидуальная проектная работа</p>
                    <p className="mt-4 border-t border-black/15 pt-4">{project.terms}</p>
                    <a href={SUPPORT_TG_URL} target="_blank" rel="noopener noreferrer" className={buttonStyle}>{project.action}</a>
                  </article>
                </section>
              </>
            ) : (
                <section>
                  <h2 className={sectionHeading}>Форматы</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {plans.map((plan) => (
                      <article key={plan.title} className={`flex flex-col ${formatCardStyle}`}>
                        <h3 className="font-semibold">{plan.title}</h3>
                        <p className={`mt-2 text-2xl ${serif}`}>{plan.price}</p>
                        <p className="text-zinc-600">{plan.duration}</p>
                        <p className="my-4 flex-1 border-t border-black/15 pt-4">{plan.description}</p>
                        <a href={SUPPORT_TG_URL} target="_blank" rel="noopener noreferrer" className={buttonStyle}>{plan.action}</a>
                      </article>
                    ))}
                  </div>
                </section>
            )}
          </div>
        </main>
        <MetaSiteFooter />
      </div>
    </ManifestFontVars>
  );
}

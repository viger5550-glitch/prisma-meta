<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Навигация: хедер и «← Всё портфолио» в кейсах

Пункты `MetaSiteHeader` заданы списком `NAV_ITEMS` в самом компоненте: «Портфолио» → `/portfolio`, «Продуктовый консалтинг» → `/consulting`. Раздел консалтинга живёт на `/consulting` (страницы форматов — `/consulting/[format]`); `/product-consulting` и ссылки `/?tab=...` редиректят на канонические адреса (см. `redirects` в `next.config.ts`). Над заголовком каждой страницы `/cases/*` и `/foody` — ссылка «← Всё портфолио» (Apps → `/portfolio`, агенты → `/agents#portfolio`). На профиль основателя `/founder` ведёт кликабельная ава в hero главной. На всех страницах в шапке слева логотип **PRISMA** (ведёт на главную `/`), справа меню. Главная `/` использует `StudioBusinessPage` с `variant="home"`. Кейсы Apps вынесены на `/portfolio`. `/agents` — лендинг агентов (`variant="agents"`) со страницами `/cases/*`. `/business` и `/health-tech` редиректят на `/agents` и `/`.

## Стиль страниц-лендингов

Все лендинги (`/`, `/about`, `/challenge`, `/mentorship`, `/triz`, `/agents`, `/meta/manifesto`, новые) должны попадать в единый стилевой контракт: контейнер `max-w-[1280px]` с `lg:px-[96px]`, текстовая колонка `max-w-[760px]`, серифный заголовок страницы с фирменной вертикальной палкой `|`, опциональные тег (eyebrow) и подзаголовок, чередование фонов `bg-white` ↔ `bg-[#F2F2F2]`. Полный контракт и готовый шаблон hero: [docs/page-style-guide.md](docs/page-style-guide.md).

## Скрытые блоки

Блоки, временно убранные со страниц (флаги `SHOW_*`), не удалять — список и как вернуть: [docs/hidden-blocks.md](docs/hidden-blocks.md). Скрывая новый блок, добавить его туда.

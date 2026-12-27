import { palette } from "@/design/tokens";
/** Общие токены и мелкие элементы студии. */
import Link from "next/link";

export const serif = "font-[family-name:var(--font-studio-playfair),Georgia,serif] font-normal";
export const sans = "font-[family-name:var(--font-studio-montserrat),Helvetica,Arial,sans-serif]";

export const GREEN = palette.green;
export const VIOLET = palette.violet;
export const shell = "px-[6vw]";
export const heroHeading = `m-0 max-w-[20ch] text-[clamp(38px,4.6vw,68px)] leading-[1.08] text-balance ${serif}`;
export const lift =
  "transition-[transform,box-shadow,border-color] duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)]";
export const linkedCardInteraction =
  `border-b-[3px] border-transparent ${lift} hover:-translate-y-2 hover:border-brand hover:shadow-[0_24px_48px_rgba(0,0,0,.10)] focus-visible:border-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0`;
export const linkedCardDetails = "mt-auto pt-2 text-[9px] font-bold uppercase leading-none tracking-[.24em]";

export function Dot({ size = 6 }: { size?: number }) {
  return (
    <span
      className="inline-block shrink-0 rounded-full"
      style={{ width: size, height: size, background: GREEN }}
    />
  );
}

/** Заголовок секции с фирменной зелёной точкой слева (продуктовый консалтинг, кейсы портфолио). */
export const dottedHeading = `relative pl-[16px] text-2xl before:absolute before:left-0 before:top-[0.55em] before:size-[6px] before:rounded-full before:bg-brand ${serif}`;

const eyebrowStyle = "m-0 flex items-center gap-[10px] text-[8.5px] font-medium uppercase leading-[1.4] tracking-[.32em]";

export function Eyebrow({ children, color = "#a8a8a8" }: { children: React.ReactNode; color?: string }) {
  return (
    <p
      className={eyebrowStyle}
      style={{ color }}
    >
      <Dot />
      {children}
    </p>
  );
}

export function SectionTitle({ eyebrow, title, back }: {
  eyebrow?: string;
  title: string;
  back?: { href: string; label: string };
}) {
  const Heading = back ? "h1" : "h2";
  return (
    <div className="flex flex-col gap-4">
      {back ? (
        <Link href={back.href} className={`group ${eyebrowStyle} w-fit text-[#666] underline-offset-4`}>
          <span aria-hidden className="text-[14px] leading-none tracking-normal" style={{ color: GREEN }}>←</span>
          <span className="group-hover:underline">{back.label}</span>
        </Link>
      ) : eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <div className="flex items-center gap-[18px]">
        <span className="block h-[34px] w-[3px] flex-none bg-ink" />
        <Heading className={`m-0 text-[30px] leading-[1.2] text-pretty ${serif}`}>{title}</Heading>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import { serif } from "@/components/meta/studioUi";

export const landingContainer = "mx-auto w-full max-w-[1280px] px-6 md:px-12 lg:px-[96px]";
export const landingBandInsets = "px-6 md:px-12 lg:px-[max(96px,calc((100%_-_1088px)/2))]";

/** Боковые поля серой секции-«ленты» на главной: совпадают с краями карточек. */
export const BAND_INSETS = "mx-6 md:mx-[6vw]";

export function StudioLandingIntro({
  title,
  subtitle,
  children,
  id,
  compact = false,
  containerClassName = landingContainer,
  backgroundClassName = "bg-[#F2F2F2]",
  /** band — серая секция-«лента»: на десктопе не тянется на всю ширину, а несётся с боковыми полями. */
  band = false,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  id?: string;
  compact?: boolean;
  containerClassName?: string;
  backgroundClassName?: string;
  band?: boolean;
}) {
  const bandFrame = band
    ? compact
      ? BAND_INSETS
      : "mx-auto w-full max-w-[1280px]"
    : "";
  const contentContainer = band && compact ? "px-6 md:px-10" : containerClassName;
  return (
    <section id={id} className={band ? "bg-white" : backgroundClassName}>
      <div className={`${bandFrame} ${band ? backgroundClassName : ""}`}>
        <div className={`${compact ? "py-10 md:py-12" : "py-14 md:py-20 lg:py-24"} ${contentContainer}`}>
          <div className={`max-w-[760px] ${compact ? "min-h-[240px]" : ""}`}>
            <h1 className={`m-0 flex items-start gap-4 text-[clamp(32px,5vw,62px)] leading-[1.05] tracking-[-0.03em] ${serif}`}>
              <span aria-hidden className="mt-[0.1em] h-[0.9em] w-[3px] shrink-0 bg-[#0a0a0a]" />
              {title}
            </h1>
            <h2 className="mb-0 mt-6 text-[11px] uppercase leading-[1.4] tracking-[.36em] text-[#666]">
              {subtitle}
            </h2>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import {
  FOODY_AUDIENCE,
  FOODY_DONATE_URL,
  FOODY_HERO,
  FOODY_PHASES,
  FOODY_SCREENS,
  FOODY_STATUS,
  FOODY_THREADS_URL,
} from "@/components/meta/foodyLanding";
import { PortfolioCaseSummary } from "@/components/meta/PortfolioCaseSummary";

const SHOW_BACKSTAGE = false;

export function FoodyPage() {
  return (
    <PortfolioCaseSummary
      title={FOODY_HERO.title}
      problem={<p>{FOODY_AUDIENCE.text[0]}</p>}
      solution={
        <>
          <p>{FOODY_AUDIENCE.text[1]}</p>
          <ul className="list-disc space-y-2 pl-5">
            {FOODY_PHASES.map(({ title, goal }) => (
              <li key={title}><strong>{title}.</strong> {goal}</li>
            ))}
          </ul>
          <p className="text-zinc-600">{FOODY_AUDIENCE.note}</p>
          <details className="border-t border-black/15 pt-4">
            <summary className="cursor-pointer font-semibold">Статус и экраны продукта</summary>
            <p className="mt-3">{FOODY_STATUS.text}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {FOODY_SCREENS.map((src, index) => (
                <div key={src} className="relative aspect-[9/16]">
                  <Image src={src} alt={`Экран Foody ${index + 1}`} fill className="object-contain" />
                </div>
              ))}
            </div>
            {SHOW_BACKSTAGE && (
              <div className="mt-4 flex flex-wrap gap-4">
                <a href={FOODY_THREADS_URL} target="_blank" rel="noopener noreferrer" className="underline">Backstage продукта</a>
                <a href={FOODY_DONATE_URL} target="_blank" rel="noopener noreferrer" className="underline">Задонатить</a>
              </div>
            )}
          </details>
        </>
      }
    />
  );
}

import type { Metadata } from "next";
import { homeHero } from "@/components/meta/homeHero";
import { ManifestFontVars } from "@/components/meta/ManifestFontVars";
import { StudioBusinessPage } from "@/components/meta/StudioBusinessPage";

const title = `PRISMA — ${homeHero.eyebrow}`;
const description = [homeHero.lead, homeHero.accent, homeHero.tail]
  .filter(Boolean)
  .join(" ");

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function Home() {
  return (
    <ManifestFontVars>
      <StudioBusinessPage />
    </ManifestFontVars>
  );
}

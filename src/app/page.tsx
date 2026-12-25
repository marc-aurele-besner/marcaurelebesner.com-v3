import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import ExperienceList from "@/components/ExperienceList";
import HomeNotes from "@/components/HomeNotes";
import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import { experiences } from "@/config/experience";
import { getSelectedWork } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { toRoleView } from "@/utils/experienceListing";
import { JsonLdScript, workHistoryJsonLd } from "@/utils/jsonld";

/** "2024 to 2025": the span of years covered by the selected work. */
function yearRange(years: string[]): string {
  const all = years.flatMap((y) => y.match(/\d{4}/g) ?? []).map(Number);
  if (all.length === 0) return "";
  const [min, max] = [Math.min(...all), Math.max(...all)];
  return min === max ? String(min) : `${min} to ${max}`;
}

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "text/markdown": [{ url: "/llms-full.txt", title: "Portfolio in Markdown" }] },
  },
};

export default function HomePage() {
  const work = getSelectedWork();
  return (
    <>
      <JsonLdScript data={workHistoryJsonLd(experiences)} data-testid="json-ld" />
      <Hero />
      <div className="wrap">
        <WorkGrid projects={work} range={yearRange(work.map((p) => p.card?.year ?? ""))} />
        <ExperienceList
          roles={experiences.map(toRoleView)}
          lead={siteConfig.about.lead}
          leadMuted={siteConfig.about.leadMuted}
          capabilities={siteConfig.about.capabilities}
        />
        <HomeNotes />
        <ContactSection />
      </div>
    </>
  );
}

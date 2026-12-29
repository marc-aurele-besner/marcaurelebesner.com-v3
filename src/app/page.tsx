import CareerTimeline from "@/components/CareerTimeline";
import Chapter from "@/components/Chapter";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import ResourceShelf from "@/components/ResourceShelf";
import SettleField, { FieldSlot } from "@/components/SettleField";
import TopicList from "@/components/TopicList";
import WorkGrid from "@/components/WorkGrid";
import { experiences } from "@/config/experience";
import { getOpenSourceGroups } from "@/config/open-source";
import { getSelectedWork } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { countEvidence, topics } from "@/config/topics";
import { careerTimeline } from "@/utils/experienceListing";
import { JsonLdScript, workHistoryJsonLd } from "@/utils/jsonld";
import type { Metadata } from "next";
import Link from "next/link";

/** "2022 to 2026": the span of years covered by the projects. */
function yearRange(years: string[]): string {
  const all = years.flatMap((y) => y.match(/\d{4}/g) ?? []).map(Number);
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
  const timeline = careerTimeline(experiences);
  const packages = getOpenSourceGroups().flatMap((group) => group.items).length;
  return (
    <>
      <JsonLdScript data={workHistoryJsonLd(experiences)} data-testid="json-ld" />
      <div className="home">
        <SettleField
          data={{ projects: work.length, roles: timeline.bars, topics: topics.map(countEvidence), packages }}
        />
        <div className="wrap">
          <Hero />
          <Chapter
            id="work"
            title="Work"
            lead={`All ${work.length} projects, ${yearRange(work.map((p) => p.card?.year ?? ""))}.`}
            slot={<FieldSlot kind="work" label={`${work.length} squares, one per project`} />}
          >
            <WorkGrid projects={work} />
            <Link className="btn alt" href="/projects">
              Search and filter projects <i aria-hidden="true">→</i>
            </Link>
          </Chapter>
          <Chapter
            id="experience"
            title="Experience"
            lead={
              <>
                <b>{siteConfig.about.lead}</b> {siteConfig.about.leadMuted}
              </>
            }
          >
            <CareerTimeline roles={experiences} timeline={timeline} />
            <Link className="btn alt" href="/experience">
              Full experience <i aria-hidden="true">→</i>
            </Link>
          </Chapter>
          <Chapter
            id="expertise"
            title="Expertise"
            lead="The bigger the cluster, the more projects, roles and notes back it."
            slot={<FieldSlot kind="topics" label={`${topics.length} clusters, sized by the projects, roles and notes behind each area`} />}
          >
            <TopicList topics={topics} text="description" heading="h3" />
          </Chapter>
          <Chapter
            id="resources"
            title="Take something with you"
            lead="Notes to read, packages to install and a free code report."
            slot={<FieldSlot kind="code" label={`${packages} squares, one per package or repository`} />}
          >
            <ResourceShelf />
          </Chapter>
          <ContactSection aside={<FieldSlot kind="block" label="One solid block" />} />
        </div>
      </div>
    </>
  );
}

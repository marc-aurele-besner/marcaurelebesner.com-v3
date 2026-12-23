import { experiences, getExperienceBySlug, getAdjacentExperiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import Badge from "@/components/Badge";
import Breadcrumbs from "@/components/Breadcrumbs";
import DateRange from "@/components/DateRange";
import ExperiencePositions from "@/components/ExperiencePositions";
import GlassCard from "@/components/GlassCard";
import RelatedReading from "@/components/RelatedReading";
import { getTopicsForRole } from "@/config/topics";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locationRepeatsType, workTypeLabel } from "@/utils/location";
import { Metadata } from "next";
import {
  JsonLdScript,
  breadcrumbListJsonLd,
  organizationRoleJsonLd,
  experiencePageJsonLd,
} from "@/utils/jsonld";

interface ExperiencePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return experiences.map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    return {
      title: "Experience Not Found",
    };
  }

  const title = `${experience.title} at ${experience.company}`;
  // Keep the <title> within 70 characters: drop the site-name suffix when it would overflow.
  const pageTitle =
    `${title} | ${siteConfig.name}`.length > 70 ? { absolute: title } : title;
  const description = experience.summary;
  const url = `/experience/${slug}`;

  return {
    title: pageTitle,
    description,
    keywords: [
      experience.title,
      experience.company,
      ...experience.skills.slice(0, 5),
      "Web3",
      "Blockchain",
      "Software Engineer",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      type: "article",
      url,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      creator: siteConfig.twitterHandle,
    },
  };
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params;
  const experience = getExperienceBySlug(slug);

  if (!experience) {
    notFound();
    return null; // Explicitly return null after notFound()
  }

  const { prev: prevExperience, next: nextExperience } = getAdjacentExperiences(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      experiencePageJsonLd(experience),
      organizationRoleJsonLd(experience),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Experience", item: `${siteConfig.url}/experience` },
        {
          name: `${experience.title} at ${experience.company}`,
          item: `${siteConfig.url}/experience/${slug}`,
        },
      ]),
    ],
  };

  return (
    <div className="wrap py-8">
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <Breadcrumbs
        className="mb-6"
        items={[
          { label: "Home", href: "/" },
          { label: "Experience", href: "/experience" },
          { label: `${experience.title} at ${experience.company}` },
        ]}
      />
      <Link
        href="/experience"
        className="inline-flex items-center gap-2 text-[var(--accent)] link-sweep py-1 font-medium text-sm mb-8"
      >
        <span className="transition-transform">&larr;</span>
        Back to Experience
      </Link>

      <GlassCard className="p-8 lg:p-12">
        <header className="mb-8 pb-8 border-b border-slate-200 dark:border-white/10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white/95 mb-2">
            {experience.title}
          </h1>
          <p className="text-xl text-slate-700 dark:text-gray-200/90">
            {experience.companyUrl ? (
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-sweep inline-block py-0.5 hover:text-[var(--accent)]"
              >
                {experience.company}
              </a>
            ) : (
              experience.company
            )}
          </p>
          {experience.positions && experience.positions.length > 1 && (
            <ExperiencePositions
              positions={experience.positions}
              className="mt-4"
            />
          )}
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-500 dark:text-grayTone">
            <span>
              <DateRange
                startDate={experience.startDate}
                endDate={experience.endDate}
              />
            </span>
            {!locationRepeatsType(experience.location, experience.type) && (
              <span>{experience.location}</span>
            )}
            <span className="px-2 py-0.5 rounded-full border border-slate-300 dark:border-white/10">
              {workTypeLabel(experience.type)}
            </span>
          </div>
        </header>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg text-slate-700 dark:text-gray-200/90 leading-relaxed mb-8">
            {experience.description}
          </p>

          {experience.highlights.length > 0 && (
            <>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white/95 mb-4">
                Key Achievements
              </h2>
              <ul className="space-y-3 mb-8">
                {experience.highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-slate-700 dark:text-gray-200/90"
                  >
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="text-xl font-bold text-slate-900 dark:text-white/95 mb-4">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill) => (
              <Badge key={skill} text={skill} />
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="mt-10">
        <RelatedReading topics={getTopicsForRole(slug)} />
      </div>

      <nav className="flex justify-between mt-8 gap-4" aria-label="Experience navigation">
        {prevExperience ? (
          <Link
            href={`/experience/${prevExperience.slug}`}
            className="group flex-1 text-left"
          >
            <GlassCard className="p-4 hover:scale-[1.01] transition-transform duration-300">
              <span className="text-sm text-slate-500 dark:text-grayTone">
                &larr; Previous
              </span>
              <p className="font-medium text-slate-900 dark:text-white/95 group-hover:text-[var(--accent)] transition-colors">
                {prevExperience.title}
              </p>
              <p className="text-sm text-slate-600 dark:text-grayTone">
                {prevExperience.company}
              </p>
            </GlassCard>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {nextExperience ? (
          <Link
            href={`/experience/${nextExperience.slug}`}
            className="group flex-1 text-right"
          >
            <GlassCard className="p-4 hover:scale-[1.01] transition-transform duration-300">
              <span className="text-sm text-slate-500 dark:text-grayTone">
                Next &rarr;
              </span>
              <p className="font-medium text-slate-900 dark:text-white/95 group-hover:text-[var(--accent)] transition-colors">
                {nextExperience.title}
              </p>
              <p className="text-sm text-slate-600 dark:text-grayTone">
                {nextExperience.company}
              </p>
            </GlassCard>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </nav>
    </div>
  );
}

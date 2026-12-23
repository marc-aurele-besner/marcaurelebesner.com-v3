import {
  projects,
  displayName,
  getProjectBySlug,
  getProjectStory,
  getAdjacentProjects,
  isProjectIndexable,
  selectedWorkSlugs,
  type ProjectData,
} from "@/config/projects";
import { getProjectDetail } from "@/config/project-details";
import ProjectDetails from "@/components/ProjectDetails";
import ProjectGallery from "@/components/ProjectGallery";
import RelatedReading from "@/components/RelatedReading";
import { getNotesForProject } from "@/config/notes";
import { getTopicsForProject } from "@/config/topics";
import { getProjectShots } from "@/config/project-shots";
import { siteConfig } from "@/config/site";
import { BackToWork, CaseStudyPlate, NextCaseLink } from "@/components/CaseStudyPlate";
import { formatProjectType } from "@/utils/project-type";
import {
  JsonLdScript,
  breadcrumbListJsonLd,
  caseStudyJsonLd,
} from "@/utils/jsonld";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const title = project.seoTitle ?? project.title;
  // Keep the <title> within 70 characters: drop the site-name suffix when it would overflow.
  const pageTitle =
    `${title} | ${siteConfig.name}`.length > 70 ? { absolute: title } : title;
  const description = `${project.summary} A case study by ${siteConfig.name}.`;
  const url = `/projects/${slug}`;

  return {
    title: pageTitle,
    description,
    keywords: [
      project.title,
      ...project.badges.slice(0, 5),
      "Web3",
      "Blockchain",
      "Project",
      formatProjectType(project.projectType),
    ],
    alternates: {
      canonical: url,
      ...(isProjectIndexable(project) && {
        types: { "text/markdown": [{ url: `${url}/markdown`, title: `${project.title} case study` }] },
      }),
    },
    ...(isProjectIndexable(project)
      ? {}
      : { robots: { index: false, follow: true } }),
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

/** The project after this one: around the selected-work loop, else in the full list. */
function nextProjectFor(slug: string): ProjectData | null {
  const order = selectedWorkSlugs as readonly string[];
  const i = order.indexOf(slug);
  if (i !== -1) return getProjectBySlug(order[(i + 1) % order.length]) ?? null;
  return getAdjacentProjects(slug).next ?? getProjectBySlug(order[0]) ?? null;
}

const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
    return null;
  }

  const name = displayName(project);
  const next = nextProjectFor(slug);
  const card = project.card;
  const year = card?.year ?? project.updatedAt.slice(0, 4);
  const role = card?.role ?? formatProjectType(project.projectType);
  const stack = card?.stack ?? project.badges.slice(0, 3).join(", ");
  const subtitle = card?.tagline ?? project.summary.replace(/\.$/, "");
  const link = project.link ?? project.repoLink;

  const caseStudySections = getProjectStory(project);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      caseStudyJsonLd(project),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Projects", item: `${siteConfig.url}/projects` },
        {
          name: project.title,
          item: `${siteConfig.url}/projects/${slug}`,
        },
      ]),
    ],
  };

  return (
    <div className="wrap case">
      <BackToWork slug={slug} className="case-back u fade-in">
        ← All work
      </BackToWork>
      <h1 className="fade-in" style={{ animationDelay: ".08s" }}>
        {name}
      </h1>
      <p className="sub fade-in" style={{ animationDelay: ".14s" }}>
        {subtitle}.
      </p>
      <dl className="cmeta fade-in" style={{ animationDelay: ".2s" }}>
        <div>
          <dt>Year</dt>
          <dd>{year}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{role}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{stack}</dd>
        </div>
        {link && (
          <div>
            <dt>Link</dt>
            <dd>
              <a className="u" href={link} target="_blank" rel="noopener noreferrer">
                {hostOf(link)} ↗
              </a>
            </dd>
          </div>
        )}
        {project.repoLink && project.repoLink !== link && (
          <div>
            <dt>Source</dt>
            <dd>
              <a className="u" href={project.repoLink} target="_blank" rel="noopener noreferrer">
                Source repository ↗
              </a>
            </dd>
          </div>
        )}
      </dl>
      <CaseStudyPlate project={project} alt={project.imageAlt} />
      <div className="story fade-in" style={{ animationDelay: ".3s" }}>
        {caseStudySections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
      <ProjectDetails detail={getProjectDetail(slug)} />
      <ProjectGallery shots={getProjectShots(slug)} name={name} />
      <RelatedReading topics={getTopicsForProject(slug)} notes={getNotesForProject(slug)} />
      {next && (
        <NextCaseLink slug={next.slug} className="case-next">
          <small>Next project</small>
          <br />
          <span className="big">
            <span className="u">{displayName(next)}</span> <i aria-hidden="true">→</i>
          </span>
        </NextCaseLink>
      )}
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
    </div>
  );
}

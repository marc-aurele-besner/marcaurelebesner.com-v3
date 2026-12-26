import { DocLinks, DocPage, DocSection } from "@/components/DocPage";
import InlineText from "@/components/InlineText";
import ProjectCard from "@/components/ProjectCard";
import { getExperienceBySlug } from "@/config/experience";
import { getNotesForTopic } from "@/config/notes";
import { displayName, getProjectBySlug } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { getTopicBySlug, topics } from "@/config/topics";
import { JsonLdScript, PERSON_ID, WEBSITE_ID, breadcrumbListJsonLd, faqPageJsonLd } from "@/utils/jsonld";
import { pageMetadata } from "@/utils/page-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const topic = getTopicBySlug((await params).slug);
  if (!topic) return { title: "Page Not Found" };
  return pageMetadata({
    title: topic.seoTitle,
    description: topic.description,
    path: `/expertise/${topic.slug}`,
    ownImage: true,
  });
}

export default async function TopicPage({ params }: TopicPageProps) {
  const topic = getTopicBySlug((await params).slug);
  if (!topic) {
    notFound();
    return null;
  }

  const url = `${siteConfig.url}/expertise/${topic.slug}`;
  const work = topic.work.flatMap(({ slug, text }) => {
    const project = getProjectBySlug(slug);
    return project ? [{ project, text }] : [];
  });
  const roles = topic.roles.flatMap((slug) => {
    const role = getExperienceBySlug(slug);
    return role
      ? [{
          href: `/experience/${slug}`,
          label: `${role.title}, ${role.company}`,
          note: `${role.startDate} to ${role.endDate}`,
        }]
      : [];
  });
  const notes = getNotesForTopic(topic.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: topic.name,
        description: topic.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@type": "Person", "@id": PERSON_ID, name: siteConfig.name, url: siteConfig.url },
        mentions: work.map(({ project }) => ({
          "@type": "CreativeWork",
          name: displayName(project),
          url: `${siteConfig.url}/projects/${project.slug}`,
        })),
      },
      faqPageJsonLd(topic.faqs),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Expertise", item: `${siteConfig.url}/expertise` },
        { name: topic.name, item: url },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Expertise", href: "/expertise" },
        { label: topic.name },
      ]}
      title={topic.name}
      intro={topic.intro}
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      {topic.sections.map((section) => (
        <DocSection key={section.heading} heading={section.heading}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}><InlineText text={paragraph} /></p>
          ))}
          {section.points && (
            <ul>
              {section.points.map((point) => (
                <li key={point}><InlineText text={point} /></li>
              ))}
            </ul>
          )}
        </DocSection>
      ))}
      <section className="doc-work" aria-labelledby="topic-projects">
        <h2 id="topic-projects">Projects</h2>
        <div className="work-grid">
          {work.map(({ project, text }) => (
            <ProjectCard key={project.slug} project={project} size="s4" text={text} />
          ))}
        </div>
      </section>
      <DocSection heading="Roles"><DocLinks links={roles} /></DocSection>
      {notes.length > 0 && (
        <DocSection heading="Writing">
          <DocLinks
            links={notes.map((note) => ({
              href: `/writing/${note.slug}`,
              label: note.title,
              text: note.description,
            }))}
          />
        </DocSection>
      )}
      <DocSection heading="Questions">
        {topic.faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </DocSection>
      <DocSection heading="Work together">
        <p>
          <InlineText text="I take on [advisory and hands-on work](/advisory) in this area. [Send a short note](/contact) about what you are building, and I will reply within two business days." />
        </p>
      </DocSection>
    </DocPage>
  );
}

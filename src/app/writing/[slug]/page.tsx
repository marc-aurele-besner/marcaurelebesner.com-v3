import { DocLinks, DocPage, DocSection } from "@/components/DocPage";
import InlineText from "@/components/InlineText";
import { type NoteBlock, getNoteBySlug, getRelatedNotes, notes } from "@/config/notes";
import { displayName, getProjectBySlug } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { getTopicBySlug } from "@/config/topics";
import { formatDay } from "@/utils/date";
import { JsonLdScript, breadcrumbListJsonLd, noteJsonLd } from "@/utils/jsonld";
import { pageMetadata } from "@/utils/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const note = getNoteBySlug((await params).slug);
  if (!note) return { title: "Page Not Found" };
  const path = `/writing/${note.slug}`;
  return pageMetadata({
    title: note.seoTitle ?? note.title,
    description: note.description,
    path,
    article: note,
    ownImage: true,
    types: { "text/markdown": [{ url: `${path}/markdown`, title: note.title }] },
  });
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "text":
      return <p><InlineText text={block.text} /></p>;
    case "list":
      return (
        <ul>
          {block.items.map((item) => <li key={item}><InlineText text={item} /></li>)}
        </ul>
      );
    case "code":
      return (
        <pre tabIndex={0} aria-label={`Code example, ${block.language}`}><code>{block.code}</code></pre>
      );
    case "table":
      return (
        <div className="doc-table" tabIndex={0} role="region" aria-label={block.head.join(", ")}>
          <table>
            <thead>
              <tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, column) => <td key={column}><InlineText text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function NotePage({ params }: NotePageProps) {
  const note = getNoteBySlug((await params).slug);
  if (!note) {
    notFound();
    return null;
  }

  const related = [
    ...getRelatedNotes(note).map(({ slug, title, description }) => ({
      href: `/writing/${slug}`,
      label: title,
      text: description,
    })),
    ...note.projects.flatMap((slug) => {
      const project = getProjectBySlug(slug);
      return project
        ? [{ href: `/projects/${slug}`, label: `${displayName(project)} case study`, text: project.summary }]
        : [];
    }),
    ...note.topics.flatMap((slug) => {
      const topic = getTopicBySlug(slug);
      return topic ? [{ href: `/expertise/${slug}`, label: topic.name, text: topic.description }] : [];
    }),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      noteJsonLd(note),
      breadcrumbListJsonLd([
        { name: "Home", item: siteConfig.url },
        { name: "Writing", item: `${siteConfig.url}/writing` },
        { name: note.title, item: `${siteConfig.url}/writing/${note.slug}` },
      ]),
    ],
  };

  return (
    <DocPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Writing", href: "/writing" },
        { label: note.title },
      ]}
      title={note.title}
      intro={note.summary}
      meta={
        <>
          By <Link href="/about">{siteConfig.name}</Link>, published{" "}
          <time dateTime={note.published}>{formatDay(note.published)}</time>
          {note.updated !== note.published && (
            <>, updated <time dateTime={note.updated}>{formatDay(note.updated)}</time></>
          )}
        </>
      }
    >
      <JsonLdScript data={jsonLd} data-testid="json-ld" />
      <article>
        {note.sections.map((section) => (
          <DocSection key={section.heading} heading={section.heading}>
            {section.blocks.map((block, index) => <Block key={index} block={block} />)}
          </DocSection>
        ))}
      </article>
      <DocSection heading="Sources"><DocLinks links={note.sources} /></DocSection>
      <DocSection heading="Related"><DocLinks links={related} /></DocSection>
    </DocPage>
  );
}

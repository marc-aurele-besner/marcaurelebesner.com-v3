import { DocLinks, DocSection, type DocLink } from "@/components/DocPage";
import { type NoteData } from "@/config/notes";
import { type TopicData } from "@/config/topics";

/** Links from a case study or role to the expertise pages and notes that use it. */
export default function RelatedReading({
  topics,
  notes = [],
}: {
  topics: ReadonlyArray<TopicData>;
  notes?: ReadonlyArray<NoteData>;
}) {
  const links: DocLink[] = [
    ...topics.map((topic) => ({ href: `/expertise/${topic.slug}`, label: topic.name })),
    ...notes.map((note) => ({ href: `/writing/${note.slug}`, label: note.title })),
  ];
  if (links.length === 0) return null;
  return (
    <DocSection heading="Related">
      <DocLinks links={links} />
    </DocSection>
  );
}

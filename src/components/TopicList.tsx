import { countEvidence, type TopicData } from "@/config/topics";
import Link from "next/link";

/** Expertise pages, each with the number of projects, roles and notes behind it. */
export default function TopicList({
  topics,
  text,
  heading: Heading,
}: {
  topics: readonly TopicData[];
  text: "description" | "intro";
  heading: "h2" | "h3";
}) {
  return (
    <ul className="topic-list">
      {topics.map((topic) => (
        <li key={topic.slug}>
          <Heading>
            <Link href={`/expertise/${topic.slug}`}>{topic.name}</Link>
          </Heading>
          <p>{topic[text]}</p>
          <small>{countEvidence(topic)} sources</small>
        </li>
      ))}
    </ul>
  );
}

import { notes, notesUpdatedAt } from "@/config/notes";
import { siteConfig } from "@/config/site";

const escapeXml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const rfc822 = (day: string) => new Date(`${day}T00:00:00Z`).toUTCString();

/** RSS 2.0 feed of the technical notes, newest first. */
export function buildFeed(): string {
  const items = notes.map((note) => {
    const url = `${siteConfig.url}/writing/${note.slug}`;
    return `    <item>
      <title>${escapeXml(note.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(note.published)}</pubDate>
      <description>${escapeXml(note.description)}</description>
    </item>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)}: writing</title>
    <link>${siteConfig.url}/writing</link>
    <description>Technical notes on AI agents, smart contracts, Next.js and developer tools.</description>
    <language>en</language>
    <lastBuildDate>${rfc822(notesUpdatedAt)}</lastBuildDate>
    <atom:link href="${siteConfig.url}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`;
}

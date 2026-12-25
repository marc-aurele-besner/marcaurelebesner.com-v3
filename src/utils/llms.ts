import { advisoryServices } from "@/config/advisory";
import { type ExperienceData, experiences } from "@/config/experience";
import { type NoteBlock, type NoteData, notes } from "@/config/notes";
import { getProjectDetail } from "@/config/project-details";
import { getProjectShots } from "@/config/project-shots";
import {
  type ProjectData,
  displayName,
  getProjectStory,
  isProjectIndexable,
  projects,
} from "@/config/projects";
import { siteConfig } from "@/config/site";
import { type TopicData, topics } from "@/config/topics";
import { formatLocation } from "@/utils/location";
import { formatProjectType } from "@/utils/project-type";

const PROFILES = [
  ["GitHub", siteConfig.links.github],
  ["LinkedIn", siteConfig.links.linkedin],
  ["X / Twitter", siteConfig.links.twitter],
  ["Instagram", siteConfig.links.instagram],
] as const;

const url = (path: string) => `${siteConfig.url}${path}`;

function dateRange(exp: Pick<ExperienceData, "startDate" | "endDate">) {
  return `${exp.startDate} – ${exp.endDate}`;
}

function currentRoles(): string {
  const current = experiences.filter((exp) => exp.endDate === "Present");
  if (current.length === 0) return "";
  const roles = current
    .map((exp) => `${exp.title} at ${exp.company}`)
    .join("; ");
  return `Currently: ${roles}.`;
}

function header(): string[] {
  const roles = currentRoles();
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## About",
    "",
    `${siteConfig.name} is a ${siteConfig.role} based in ${siteConfig.city}, Canada, working remotely.`,
    ...(roles ? ["", roles] : []),
    "",
    "## Specialties",
    "",
    ...siteConfig.about.capabilities.map(({ label, value }) => `- ${label}: ${value}`),
  ];
}

function footer(): string[] {
  return [
    "## Profiles",
    "",
    ...PROFILES.map(([label, href]) => `- ${label}: ${href}`),
    "",
    "## Contact",
    "",
    `- Form: ${url("/contact")}`,
    `- ${siteConfig.contact.responseTime}`,
    `- Engagements: see [Advisory](${url("/advisory")})`,
  ];
}

function indexedProjects(): ProjectData[] {
  return projects.filter(isProjectIndexable);
}

/** Turn site-relative Markdown links into absolute ones, so they work outside the site. */
const absoluteLinks = (value: string) => value.replace(/\]\(\//g, `](${siteConfig.url}/`);

function noteBlock(block: NoteBlock): string {
  switch (block.type) {
    case "text":
      return absoluteLinks(block.text);
    case "list":
      return block.items.map((item) => `- ${absoluteLinks(item)}`).join("\n");
    case "code":
      return `\`\`\`${block.language}\n${block.code}\n\`\`\``;
    case "table":
      return [block.head, block.head.map(() => "---"), ...block.rows]
        .map((cells) => `| ${cells.map(absoluteLinks).join(" | ")} |`)
        .join("\n");
  }
}

/** One technical note as a standalone Markdown document. */
export function buildNoteMarkdown(note: NoteData): string {
  const parts = [
    `# ${note.title}`,
    note.summary,
    `By ${siteConfig.name}. Published ${note.published}, updated ${note.updated}. Canonical: ${url(`/writing/${note.slug}`)}`,
    ...note.sections.flatMap((section) => [`## ${section.heading}`, ...section.blocks.map(noteBlock)]),
    "## Sources",
    note.sources.map(({ label, href }) => `- [${label}](${href})`).join("\n"),
  ];
  return `${parts.join("\n\n")}\n`;
}

function topicSection(topic: TopicData): string[] {
  return [
    `### ${topic.name}`,
    "",
    topic.intro,
    "",
    `- Page: ${url(`/expertise/${topic.slug}`)}`,
    ...topic.sections.flatMap((section) => [
      "", `#### ${section.heading}`,
      ...section.paragraphs.flatMap((paragraph) => ["", absoluteLinks(paragraph)]),
      ...(section.points ? ["", ...section.points.map((point) => `- ${absoluteLinks(point)}`)] : []),
    ]),
    ...topic.faqs.flatMap((faq) => ["", `#### ${faq.question}`, "", faq.answer]),
  ];
}

/** Short index: who, what, and links to every indexable page. */
export function buildLlmsTxt(): string {
  const lines = [
    ...header(),
    "",
    "## Key pages",
    "",
    `- [Home](${url("/")}): overview and recent work`,
    `- [About](${url("/about")}): biography, name, roles and official profiles`,
    `- [Projects](${url("/projects")}): full list of Web3, AI, and tooling projects`,
    `- [Experience](${url("/experience")}): career timeline with detailed role descriptions`,
    `- [Expertise](${url("/expertise")}): areas of work with the projects behind them`,
    `- [Writing](${url("/writing")}): technical notes, also as an [RSS feed](${url("/feed.xml")})`,
    `- [Open source](${url("/open-source")}): npm packages and repositories`,
    `- [Advisory](${url("/advisory")}): services, engagement models, and FAQs`,
    `- [Contact](${url("/contact")}): form, response time, and FAQs`,
    `- [Full profile for LLMs](${url("/llms-full.txt")}): every role, project and area of expertise in one Markdown file`,
    "",
    "## Expertise",
    "",
    ...topics.map((topic) => `- [${topic.name}](${url(`/expertise/${topic.slug}`)}): ${topic.description}`),
    "",
    "## Writing",
    "",
    ...notes.map(
      (note) =>
        `- [${note.title}](${url(`/writing/${note.slug}`)}): ${note.description} [Markdown](${url(`/writing/${note.slug}/markdown`)})`,
    ),
    "",
    "## Experience",
    "",
    ...experiences.map(
      (exp) =>
        `- [${exp.title} at ${exp.company}](${url(`/experience/${exp.slug}`)}) (${dateRange(exp)}): ${exp.summary}`,
    ),
    "",
    "## Projects",
    "",
    ...indexedProjects().map(
      (project) =>
        `- [${project.title}](${url(`/projects/${project.slug}`)}): ${project.summary} [Markdown](${url(`/projects/${project.slug}/markdown`)})`,
    ),
    "",
    ...footer(),
  ];
  return `${lines.join("\n")}\n`;
}

function experienceSection(exp: ExperienceData): string[] {
  return [
    `### ${exp.title} at ${exp.company}`,
    "",
    `- Dates: ${dateRange(exp)}`,
    `- Location: ${formatLocation(exp.location, exp.type)}`,
    ...(exp.companyUrl ? [`- Company: ${exp.companyUrl}`] : []),
    `- Page: ${url(`/experience/${exp.slug}`)}`,
    ...(exp.positions && exp.positions.length > 1
      ? [
          `- Positions: ${exp.positions
            .map((pos) => `${pos.title} (${dateRange(pos)})`)
            .join("; ")}`,
        ]
      : []),
    `- Skills: ${exp.skills.join(", ")}`,
    "",
    exp.description,
    ...(exp.highlights.length
      ? ["", ...exp.highlights.map((item) => `- ${item}`)]
      : []),
  ];
}

function projectSection(project: ProjectData, heading: "#" | "###"): string[] {
  const page = url(`/projects/${project.slug}`);
  const detail = getProjectDetail(project.slug);
  const shots = getProjectShots(project.slug);
  const sectionHeading = `${heading}#`;
  const tech = project.card?.stack ?? project.badges.slice(0, 3).join(", ");
  const story = getProjectStory(project);
  return [
    `${heading} ${displayName(project)}`,
    "",
    project.summary,
    "",
    `- Portfolio case study: ${page}`,
    `- Last updated: ${project.updatedAt}`,
    `- Year: ${project.card?.year ?? project.updatedAt.slice(0, 4)}`,
    `- Role: ${project.card?.role ?? formatProjectType(project.projectType)}`,
    `- Stack: ${tech}`,
    ...(project.link ? [`- Project: ${project.link}`] : []),
    ...(project.repoLink && project.repoLink !== project.link ? [`- Source: ${project.repoLink}`] : []),
    ...(heading === "###" && !story.some(({ text }) => text === project.description)
      ? ["", project.description]
      : []),
    ...story.flatMap(({ heading: name, text }) => [
      "", `${sectionHeading} ${name}`, "", text,
    ]),
    ...(heading === "###" && project.highlights?.length
      ? ["", ...project.highlights.map((item) => `- ${item}`)]
      : []),
    ...(detail?.stats?.length
      ? ["", `${sectionHeading} Figures`, "", ...detail.stats.map(({ value, label }) => `- ${value} ${label}`)]
      : []),
    ...(detail?.flow?.length
      ? ["", `${sectionHeading} ${detail.flowTitle ?? "How it works"}`, "",
        ...detail.flow.map(({ title, text }, index) => `${index + 1}. ${title}${text ? `: ${text}` : ""}`)]
      : []),
    ...(detail?.features?.length
      ? ["", `${sectionHeading} What's inside`, "", ...detail.features.map(({ title, text }) => `- ${title}: ${text}`)]
      : []),
    ...(detail?.design?.palette.length
      ? ["", `${sectionHeading} Design tokens`, "",
        ...detail.design.palette.map(({ name, hex, role }) => `- ${name}: \`${hex}\`${role ? ` (${role})` : ""}`),
        ...(detail.design.fonts ?? []).map((font) => `- ${font}`),
        ...(detail.design.notes ?? []).map((note) => `- ${note}`)]
      : []),
    ...(detail?.packages?.items.length
      ? ["", `${sectionHeading} ${detail.packages.title ?? "npm packages"}`, "",
        ...detail.packages.items.map(({ name, version, text, href }) =>
          `- ${href ? `[${name}](${href})` : name}${version ? ` (${version})` : ""}: ${text}`,
        )]
      : []),
    ...(detail?.status ? ["", detail.status] : []),
    ...(shots.length
      ? ["", `${sectionHeading} Screenshots`, "", ...shots.map(({ src, alt }) => `- [${alt}](${url(src)})`)]
      : []),
  ];
}

export function buildProjectMarkdown(project: ProjectData): string {
  return `${projectSection(project, "#").join("\n")}\n`;
}

/** Full profile: every role, project, and service as one Markdown file. */
export function buildLlmsFullTxt(): string {
  const lines = [
    ...header(),
    "",
    "## Experience",
    "",
    ...experiences.flatMap((exp) => [...experienceSection(exp), ""]),
    "## Projects",
    "",
    ...indexedProjects().flatMap((project) => [
      ...projectSection(project, "###"),
      "",
    ]),
    "## Expertise",
    "",
    ...topics.flatMap((topic) => [...topicSection(topic), ""]),
    "## Writing",
    "",
    ...notes.map((note) => `- [${note.title}](${url(`/writing/${note.slug}/markdown`)}): ${note.summary}`),
    "",
    "## Advisory services",
    "",
    ...advisoryServices.map(
      (service) => `- **${service.name}:** ${service.description}`,
    ),
    `- Details: ${url("/advisory")}`,
    "",
    ...footer(),
  ];
  return `${lines.join("\n")}\n`;
}

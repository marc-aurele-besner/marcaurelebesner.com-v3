import { advisoryServices } from "@/config/advisory";
import { type ExperienceData, experiences } from "@/config/experience";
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

/** Short index: who, what, and links to every indexable page. */
export function buildLlmsTxt(): string {
  const lines = [
    ...header(),
    "",
    "## Key pages",
    "",
    `- [Home](${url("/")}): overview and recent work`,
    `- [Projects](${url("/projects")}): full list of Web3, AI, and tooling projects`,
    `- [Experience](${url("/experience")}): career timeline with detailed role descriptions`,
    `- [Advisory](${url("/advisory")}): services, engagement models, and FAQs`,
    `- [Contact](${url("/contact")}): form, response time, and FAQs`,
    `- [Full profile for LLMs](${url("/llms-full.txt")}): every role and project in one Markdown file`,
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

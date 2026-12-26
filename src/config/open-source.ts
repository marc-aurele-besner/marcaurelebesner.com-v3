import { getProjectDetail } from "./project-details";
import { displayName, getProjectBySlug } from "./projects";

export interface OpenSourceItem {
  name: string;
  href: string;
  text: string;
  version?: string;
}

export interface OpenSourceGroup {
  heading: string;
  /** Case study for the product, when there is one. */
  projectSlug?: string;
  items: OpenSourceItem[];
}

/** ISO-8601 month (YYYY-MM) of the last meaningful change to the page. */
export const openSourceUpdatedAt = "2026-12";

const repo = (name: string) => `https://github.com/marc-aurele-besner/${name}`;

/** Skills in the skillable library; also shown on the home page. */
export const agentSkillCount = 161;
export const agentSkillsInstall = "npx skills add marc-aurele-besner/skillable";

/** Products whose published packages are already listed on their case study. */
const packageProjects = ["mymultisig", "payxor", "channlize", "opendrift", "autonomys-auto-sdk"];

const repositories: OpenSourceItem[] = [
  { name: "skillable", href: repo("skillable"), text: `${agentSkillCount} Agent Skills for Claude Code, Cursor, Codex and GitHub Copilot.` },
  { name: "prompts", href: repo("prompts"), text: "A collection of AI prompts for giving a model the right context." },
  { name: "hardhat-awesome-cli", href: repo("hardhat-awesome-cli"), text: "An interactive command line for Hardhat tests, scripts and deployments." },
  { name: "foundry-test-utility", href: repo("foundry-test-utility"), text: "Test helpers for Foundry projects." },
  { name: "hardhat-contract-clarity", href: repo("hardhat-contract-clarity"), text: "A Hardhat plugin that uses AI to summarize contracts and draft README files." },
  { name: "eternalmint-xyz", href: repo("eternalmint-xyz"), text: "The EternalMint app: NFTs with image and metadata stored on-chain." },
  { name: "ai3-info", href: repo("ai3-info"), text: "The AI3.info dashboard for live Autonomys Network figures." },
  { name: "wallets-tracker", href: repo("wallets-tracker"), text: "Tracks wallet activity across several chains." },
  { name: "fileonchain-org", href: "https://github.com/FileOnchain/fileonchain-org", text: "The FileOnChain protocol, SDKs, verifier and web app." },
];

export const isNpmPackage = (item: OpenSourceItem) => item.href.startsWith("https://www.npmjs.com/");

/** npm packages per product, taken from the case studies so versions stay in one place. */
export function getOpenSourceGroups(): OpenSourceGroup[] {
  const packages = packageProjects.flatMap((slug): OpenSourceGroup[] => {
    const project = getProjectBySlug(slug);
    const items = (getProjectDetail(slug)?.packages?.items ?? []).flatMap(
      ({ href, name, text, version }) => (href ? [{ href, name, text, version }] : []),
    );
    return project && items.length > 0
      ? [{ heading: displayName(project), projectSlug: slug, items }]
      : [];
  });
  return [...packages, { heading: "Repositories", items: repositories }];
}

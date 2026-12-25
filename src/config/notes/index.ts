import { agentSkillsContextCost } from "./agent-skills-context-cost";
import { create2MultisigAddress } from "./create2-multisig-address";
import { eip1271SignatureReplay } from "./eip-1271-signature-replay";
import { eip712SignedQuotes } from "./eip-712-signed-quotes";
import { erc4337MultisigContractOwners } from "./erc-4337-multisig-contract-owners";
import { hardhatAndFoundryTogether } from "./hardhat-and-foundry-together";
import { mcpServerWalletSafety } from "./mcp-server-wallet-safety";
import { nextjsLlmsTxtMarkdown } from "./nextjs-llms-txt-markdown";
import { nextjsLoadingHiddenHtml } from "./nextjs-loading-hidden-html";
import { seoRegressionTestsNextjs } from "./seo-regression-tests-nextjs";
import type { NoteData } from "./types";

export type { NoteBlock, NoteData, NoteSection } from "./types";

/** Technical notes, newest first. One file per note; copy is inline Markdown: `code` and [links](/path). */
export const notes: NoteData[] = [
  nextjsLoadingHiddenHtml,
  agentSkillsContextCost,
  seoRegressionTestsNextjs,
  nextjsLlmsTxtMarkdown,
  create2MultisigAddress,
  erc4337MultisigContractOwners,
  hardhatAndFoundryTogether,
  mcpServerWalletSafety,
  eip1271SignatureReplay,
  eip712SignedQuotes,
];

export function getNoteBySlug(slug: string): NoteData | undefined {
  return notes.find((note) => note.slug === slug);
}

export function getNotesForTopic(slug: string): NoteData[] {
  return notes.filter((note) => note.topics.includes(slug));
}

export function getNotesForProject(slug: string): NoteData[] {
  return notes.filter((note) => note.projects.includes(slug));
}

/** Up to three other notes that share a topic. */
export function getRelatedNotes({ slug, topics }: NoteData): NoteData[] {
  return notes
    .filter((note) => note.slug !== slug && note.topics.some((topic) => topics.includes(topic)))
    .slice(0, 3);
}

/** Newest `updated` date across all notes. */
export const notesUpdatedAt = notes.map((note) => note.updated).sort().at(-1)!;

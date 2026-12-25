import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";
import type { FaqEntry } from "@/utils/jsonld";

const current = experiences.find((exp) => exp.endDate === "Present");

/** Third-person biography, written so that it can be quoted as it is. */
export const shortBio =
  "Marc-Aurèle Besner is a Senior AI & Web3 Engineer based in Montreal, Canada. As Principal Product Engineer at Antler Labs, Besner builds AI products and developer tools, including OpenDrift, FileOnChain, Channlize and PayXor. Earlier roles include Lead Product Engineer at Autonomys Network and smart contract engineering at Gluwa and Oamo.";

/** Short facts, each one also stated elsewhere on the site. Values are inline Markdown. */
export const facts: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Name", value: siteConfig.name },
  { label: "Also written", value: "Marc-Aurele Besner, without the accent" },
  { label: "Role", value: siteConfig.role },
  ...(current
    ? [{ label: "Current position", value: `[${current.title}, ${current.company}](/experience/${current.slug}), since ${current.startDate}` }]
    : []),
  { label: "Based in", value: "Montreal, Quebec, Canada, working remotely" },
  { label: "Fields", value: "AI products, developer tools, smart contracts" },
  { label: "Writing Solidity since", value: "2021" },
  { label: "Recognition", value: "2nd place, Polkadot track, Consensus 2024 Hackathon, for [FileOnChain](/projects/fileonchain)" },
  { label: "Available for", value: "[Advisory and hands-on engineering](/advisory)" },
];

export const aboutFaqs: ReadonlyArray<FaqEntry> = [
  {
    question: "Who is Marc-Aurèle Besner?",
    answer:
      "Marc-Aurèle Besner is an AI and Web3 engineer in Montreal, Canada, and Principal Product Engineer at Antler Labs. The work covers AI products, developer tools, TypeScript SDKs and Solidity smart contracts.",
  },
  {
    question: "What has Marc-Aurèle Besner built?",
    answer:
      "Products include OpenDrift, PayXor, Channlize, Chaptrly, MyMultisig, FileOnChain, RepoVitals and the open-source Skillable library. At Autonomys, the work included the Astral block explorer and the Auto-SDK.",
  },
  {
    question: "Is Antler Labs part of the Antler venture firm?",
    answer: "No. Antler Labs is an independent product and engineering studio, not affiliated with the Antler venture firm.",
  },
  {
    question: "Which profiles are official?",
    answer:
      "The website marcaurelebesner.com, the GitHub account marc-aurele-besner, the LinkedIn profile marc-aurele-besner, the X account marcaureleb, the Instagram account mabesner and the npm account marcaurelebesner.",
  },
];

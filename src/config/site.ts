import { type IconType } from "react-icons";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

export const ogImageSize = {
  width: 1200,
  height: 630,
};

// Single source of truth for the primary nav in the site header and the phone menu.
export const navItems = [
  { href: "/projects", label: "Work", id: "work" },
  { href: "/expertise", label: "Expertise", id: "expertise" },
  { href: "/writing", label: "Writing", id: "writing" },
  { href: "/open-source", label: "Open source", id: "open-source" },
  { href: "/experience", label: "Experience", id: "experience" },
  { href: "/advisory", label: "Advisory", id: "advisory" },
  { href: "/contact", label: "Contact", id: "contact" },
] as const;

export type NavItem = typeof navItems[number];
export type SectionId = NavItem["id"];

/** Chapters of the home page that belong to a nav item, in page order. */
export const DEFAULT_SECTIONS: readonly SectionId[] = ["work", "experience", "expertise", "contact"];

export const siteConfig = {
  name: "Marc-Aurèle Besner",
  role: "Senior AI & Web3 Engineer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://marcaurelebesner.com",
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID,
  googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  bingSiteVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION,
  twitterHandle: "@marcaureleb",
  description:
    "Marc-Aurèle Besner is a Montreal-based AI and Web3 engineer building AI products, developer tools, and smart contracts. View his work and advisory services.",
  keywords: [
    "Web3",
    "AI",
    "AI Agents",
    "Smart Contracts",
    "Solidity",
    "Blockchain",
    "DevTooling",
    "SDK",
    "TypeScript",
    "Next.js",
    "React",
    "Ethereum",
    "DeFi",
    "Decentralized Infrastructure",
    "Advisory",
    "Advisor",
  ],
  // Surfaces the canonical Person schema in one place. Consumers
  // (homepage JSON-LD, Person mentions elsewhere) read from this object.
  person: {
    /** Other spellings of the name, for the Person `alternateName` property. */
    alternateName: ["Marc-Aurele Besner", "Marc Aurele Besner", "marc-aurele-besner"],
    /** Path under /public of a real portrait; falls back to the social card until one is added. */
    image: undefined as string | undefined,
    /** Public contact email, if one should be published in the Person schema. */
    email: undefined as string | undefined,
    /** Official profiles for the Person `sameAs` property that are not shown as social links. */
    otherProfiles: ["https://www.npmjs.com/~marcaurelebesner"],
    awards: ["2nd place, Polkadot track, Consensus 2024 Hackathon (FileOnChain)"],
    /** Schools or programs, for the Person `alumniOf` property. */
    alumniOf: [] as string[],
    knowsAbout: [
      "Web3",
      "Smart Contracts",
      "Solidity",
      "AI Agents",
      "Model Context Protocol",
      "AI Coding Agents",
      "Decentralized Infrastructure",
      "DevTooling",
      "SDK Design",
      "Next.js",
      "TypeScript",
      "React",
      "Ethereum",
      "DeFi",
      "IPLD",
      "Polkadot.js",
    ],
    hasOccupation: [
      {
        role: "Senior AI & Web3 Engineer",
        occupation: "Independent Engineer & Advisor",
      },
    ],
  },
  /** Montreal; drives the live clock in the header and the contact receipt. */
  timeZone: "America/Toronto",
  city: "Montreal",
  hero: {
    statementLead: "Building AI products that hold up in production,",
    statementRest: "shaped by years of shipping Web3 systems where a bug costs real money.",
    facts: [
      { label: "Currently", value: "Principal Product Engineer, Antler Labs" },
      { label: "Previously", value: "Autonomys, Oamo, Gluwa" },
      { label: "Focus", value: "AI products, developer platforms" },
      { label: "Based in", value: "Montreal, working remotely" },
    ],
  },
  about: {
    lead: "I take AI products from prototype to something a team can trust in production.",
    leadMuted:
      "Before AI, I spent five years on smart contracts, SDKs and indexers, which is where I learned to build systems other people can verify and build on.",
    capabilities: [
      { label: "AI", value: "LLM tools, agent evidence, MCP servers, AI code audits" },
      { label: "Platforms", value: "SDKs, APIs, indexers, explorers, MetaMask Snaps" },
      { label: "Web3", value: "Smart contracts, staking, DAOs, payments, on-chain storage" },
    ],
  },
  contact: {
    responseTime: "Replies within two business days",
    cta: "Get in touch",
    topics: ["An AI product", "An AI code audit", "Advisory", "Web3 work", "Something else"],
  },
  links: {
    github: "https://github.com/marc-aurele-besner",
    linkedin: "https://www.linkedin.com/in/marc-aurele-besner/",
    twitter: "https://x.com/marcaureleb",
    instagram: "https://www.instagram.com/mabesner/",
  },
};

export type SiteConfig = typeof siteConfig;

// Single source of truth for social platforms (consumed by Menu and Contact).
export const socialLinks = [
  {
    platform: "github",
    href: siteConfig.links.github,
    label: "GitHub",
    title: "GitHub",
    icon: FaGithub,
  },
  {
    platform: "linkedin",
    href: siteConfig.links.linkedin,
    label: "LinkedIn",
    title: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    platform: "twitter",
    href: siteConfig.links.twitter,
    label: "Twitter",
    title: "Twitter/X",
    icon: FaTwitter,
  },
  {
    platform: "instagram",
    href: siteConfig.links.instagram,
    label: "Instagram",
    title: "Instagram",
    icon: FaInstagram,
  },
] as const satisfies ReadonlyArray<{
  platform: string;
  href: string;
  label: string;
  title: string;
  icon: IconType;
}>;

export type SocialPlatform = (typeof socialLinks)[number]["platform"];

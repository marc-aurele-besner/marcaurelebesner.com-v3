export interface ProjectData {
  slug: string;
  title: string;
  /** Search title: the name plus what the project is. Falls back to `title`. */
  seoTitle?: string;
  summary: string;
  description: string;
  highlights?: string[];
  /** Optional case-study copy: the problem the project addresses. */
  problem?: string;
  /** Optional case-study copy: what I did on the project. */
  role?: string;
  /** Optional case-study copy: what actually shipped. */
  outcome?: string;
  imageSrc: string;
  imageAlt: string;
  link?: string;
  repoLink?: string;
  badges: string[];
  projectType: "personal" | "work";
  featured: boolean;
  /**
   * ISO-8601 month (YYYY-MM) representing when the entry was last
   * meaningfully updated. Used by the sitemap to avoid resetting the
   * `lastModified` field on every deploy.
   */
  updatedAt: string;
  /**
   * When true, the project page is kept reachable but excluded from the
   * sitemap and marked `noindex`. Used for short entries that do not yet
   * describe what shipped.
   */
  noindex?: boolean;
  /** Presentation for the "Selected work" grid and the case-study header. */
  card?: ProjectCard;
}

export interface ProjectCard {
  /** Shorter display name, when the full title is too long for a card ("Astral"). */
  name?: string;
  /** One line under the card title, reused as the case-study subtitle. */
  tagline: string;
  /** Year or range shown on the card, e.g. "2024 to 2025". */
  year: string;
  /** Short role for the case-study meta row. */
  role: string;
  /** Short stack for the case-study meta row. */
  stack: string;
  /** Muted plate colour behind the screenshot, as [light theme, dark theme]. */
  plate: [string, string];
  /**
   * Looping clip recorded in both themes, served from
   * /videos/<file>-<light|dark>.mp4 (+ .webm when `webm`) with a matching -poster.jpg.
   */
  clip?: { file: string; webm: boolean };
}

export const projects: ProjectData[] = [
  {
    slug: "antler-labs",
    title: "Antler Labs",
    seoTitle: "Antler Labs: product engineering studio for AI and developer tools",
    summary:
      "Independent product engineering studio building software across AI, infrastructure and developer tools.",
    description:
      "Antler Labs is an independent product engineering studio building software across AI, infrastructure, developer tools, and emerging technologies. The studio site presents its work under the line \"Ideas branch. We build them.\"",
    highlights: [
      "Product engineering across AI, infrastructure and developer tools",
      "Studio site with light and dark themes",
      "Ideas taken from concept to shipped software",
    ],
    problem:
      "Small teams with an idea need an engineering partner that can take it from concept to a shipped product.",
    role: "I engineered the Antler Labs studio site and the software it showcases.",
    outcome:
      "Live at antlerlabs.dev: a studio site presenting Antler Labs and the products it builds.",
    imageSrc: "/images/projects/antlerlabs.webp",
    imageAlt:
      "Antler Labs — independent product engineering studio, ideas branch, we build them",
    link: "https://antlerlabs.dev/",
    badges: ["TypeScript", "Next.js", "AI", "Developer Tools"],
    projectType: "work",
    featured: true,
    updatedAt: "2025-04",
    card: {
      tagline: "A product engineering studio",
      year: "2025",
      role: "Engineer",
      stack: "Next.js, TypeScript",
      plate: ["#ebe8e0", "#1b1d1c"],
      clip: { file: "antlerlabs", webm: true },
    },
  },
  {
    slug: "vibeinprod",
    title: "VibeInProd",
    seoTitle: "VibeInProd: AI code audits and codebase stabilization",
    summary:
      "AI codebase stabilization service for seed to Series A startups scaling beyond prototype.",
    description:
      "VibeInProd audits and cleans up AI-generated code for seed to Series A startups. The audit takes one to two weeks and ranks what to fix. The cleanup takes one to two more: it closes security holes, makes the tests reliable, removes unused code and merges duplicates.",
    highlights: [
      "AI Stability Index™ scoring model",
      "Code audit and risk assessment",
      "Dead code removal and duplication consolidation",
      "Security vulnerability fixes",
      "Preparation for technical due diligence",
    ],
    problem:
      "Seed to Series A AI startups built their codebase with AI tools such as Cursor or Claude, without expert validation, and now need it to hold up beyond the prototype stage.",
    role:
      "I run the service: clients work directly with me on the audit and the cleanup. I also built the vibeinprod.com site.",
    outcome:
      "Three offers are live: a free Code Health Report that scores a codebase from 10 questions, an AI Code Audit Sprint that ends in a cleanup roadmap, and a Stabilization Week of hands-on cleanup.",
    imageSrc: "/images/projects/vibeinprod.webp",
    imageAlt:
      "VibeInProd home page: stop your AI-built codebase from collapsing, beside a leaning tower of blocks",
    link: "https://vibeinprod.com",
    badges: ["TypeScript", "Next.js", "React", "AI", "Consulting"],
    projectType: "personal",
    featured: true,
    updatedAt: "2026-12",
    card: {
      tagline: "Stabilizing AI-written codebases for startups past the prototype",
      year: "2025",
      role: "Founder, engineer",
      stack: "TypeScript, Next.js, AI",
      plate: ["#e9e7f1", "#1b1a22"],
      clip: { file: "vibeinprod", webm: true },
    },
  },
  {
    slug: "opendrift",
    title: "OpenDrift",
    seoTitle: "OpenDrift: ranked LLM answers with Verbalized Sampling",
    summary:
      "AI tool revealing the full spectrum of possible LLM responses using Verbalized Sampling.",
    description:
      "OpenDrift is an AI research tool that surfaces the full distribution of possible responses language models can generate, rather than just the single most likely answer. Uses 'Verbalized Sampling' to show responses ranked by probability, from conventional to surprising, including creative and unconventional outputs that RLHF training typically suppresses.",
    highlights: [
      "Verbalized Sampling technique",
      "Multi-response generation ranked by probability",
      "Integrates with OpenRouter (GPT-4o, Claude, Gemini, Mistral)",
      "Adjustable creativity threshold controls",
    ],
    problem:
      "Language models are trained to give the most probable answer, and RLHF makes them predictable, so a single reply hides the rest of what the model could have said.",
    role:
      "I designed and built OpenDrift; the site credits me as its builder.",
    outcome:
      "One prompt returns several responses, each with the model's own estimate of how likely it was, ranked from typical to unusual, across OpenRouter models.",
    imageSrc: "/images/projects/opendrift.webp",
    imageAlt:
      "OpenDrift — multi-response LLM exploration interface showing ranked outputs from OpenRouter models",
    link: "https://opendrift.app",
    badges: ["AI", "LLM", "TypeScript", "OpenRouter"],
    projectType: "work",
    featured: true,
    updatedAt: "2025-04",
    card: {
      tagline: "Every answer an LLM could give, ranked by probability",
      year: "2025",
      role: "Designer, engineer",
      stack: "TypeScript, OpenRouter, LLMs",
      plate: ["#f1e5e2", "#221a19"],
      clip: { file: "opendrift", webm: false },
    },
  },
  {
    slug: "repovitals",
    title: "RepoVitals",
    seoTitle: "RepoVitals: score a repository for AI coding agents",
    summary:
      "Scores how well a repository is set up for AI coding agents.",
    description:
      "RepoVitals scans a GitHub repository and scores how well it is set up for AI coding agents: five categories, a score, and what to add, fix and delete. Static checks of public repos are free.",
    highlights: [
      "Five scored categories per repository",
      "Sample reports for well-known open-source repos",
      "Swap github.com for repovitals.dev in any repo URL",
      "Static checks of public repos are free",
    ],
    imageSrc: "/images/projects/repovitals.webp",
    imageAlt:
      "RepoVitals home page: vital signs for every repo, with a repository scan form",
    link: "https://repovitals.dev",
    repoLink: "https://github.com/marc-aurele-besner/repovitals.dev",
    badges: ["AI", "Developer Tools", "TypeScript", "Agents"],
    projectType: "personal",
    featured: false,
    updatedAt: "2026-12",
    card: {
      tagline: "Vital signs for every repo, scored for coding agents",
      year: "2026",
      role: "Designer, engineer",
      stack: "TypeScript, Next.js, AI",
      plate: ["#e4eee4", "#0e1a12"],
      clip: { file: "repovitals", webm: false },
    },
  },
  {
    slug: "bedtimewhitepaper",
    title: "Bedtime Whitepaper",
    seoTitle: "Bedtime Whitepaper: crypto whitepapers as bedtime stories",
    summary:
      "Crypto whitepapers retold as bedtime stories. Satire for adults.",
    description:
      "Bedtime Whitepaper retells crypto whitepapers as bedtime stories, with a read-along player, a library of twelve stories and a picture book per project. Satire for adults, nothing to buy.",
    highlights: [
      "Read-along story player",
      "Library of twelve whitepapers with the real summary under each story",
      "One picture book per project",
      "Quote cards from any line",
    ],
    imageSrc: "/images/projects/bedtimewhitepaper.webp",
    imageAlt:
      "Bedtime Whitepaper home page with tonight's story player over a night-time town",
    link: "https://bedtimewhitepaper.com",
    badges: ["Storytelling", "Web3", "TypeScript", "Satire"],
    projectType: "personal",
    featured: false,
    updatedAt: "2026-12",
    card: {
      tagline: "Crypto whitepapers, read slowly at bedtime",
      year: "2026",
      role: "Designer, engineer",
      stack: "TypeScript, Next.js",
      plate: ["#f3ecdc", "#0f1730"],
      clip: { file: "bedtimewhitepaper", webm: true },
    },
  },
  {
    slug: "circus-connect",
    title: "CircusConnect",
    seoTitle: "CircusConnect: open knowledge base for circus arts",
    summary:
      "Open, community-driven knowledge base and directory for circus arts.",
    description:
      "CircusConnect is an online community-driven knowledge base for circus arts. Features a searchable Trick Directory with circus moves across disciplines and difficulty levels, a global Schools Directory with community reviews, and artist/coach profiles. Contributions are community-reviewed before publishing.",
    highlights: [
      "Community-built trick encyclopedia",
      "Global circus schools directory with reviews",
      "Artist and coach profile directory",
      "Community moderation system",
    ],
    problem:
      "Circus artists needed an open handbook for their discipline: tricks, their names, schools and people, documented by the community in English and French.",
    role:
      "Lead developer and main contributor to the CircusConnect codebase.",
    outcome:
      "Trick videos, community voting on trick names, a directory of schools and a sequence builder for chaining tricks into routines, published under CC BY-SA 4.0.",
    imageSrc: "/images/projects/circusconnect.png",
    imageAlt:
      "CircusConnect — community-driven circus arts knowledge base with trick and school directories",
    link: "https://circusconnect.com",
    badges: ["TypeScript", "Next.js", "React", "Community"],
    projectType: "work",
    featured: true,
    updatedAt: "2025-04",
    card: {
      tagline: "An open handbook for the circus arts",
      year: "2025",
      role: "Lead developer",
      stack: "Next.js, TypeScript",
      plate: ["#f1e9dd", "#221d16"],
      clip: { file: "circusconnect", webm: true },
    },
  },
  {
    slug: "mymultisig",
    title: "MyMultisig",
    seoTitle: "MyMultisig: open-source EVM multisig wallet",
    summary: "Create and manage multisig wallets with a simple interface.",
    description:
      "A simple web app that allows you to create and manage multisig wallets.",
    highlights: [
      "Easy multisig wallet creation",
      "Transaction management interface",
      "Multi-owner approval workflows",
    ],
    problem:
      "Managing shared funds safely needs multiple owners to approve each transaction, but existing multisig tools can be heavy to set up.",
    role: "I built MyMultisig and its smart contracts.",
    outcome:
      "Live at mymultisig.app on the Ethereum Sepolia testnet, with mainnets planned: create a multisig wallet, add owners, and propose and approve transactions from a simple interface.",
    imageSrc: "/images/projects/my-multisig.webp",
    imageAlt:
      "MyMultisig — simple web app for creating and managing multisig wallets",
    link: "https://mymultisig.app/",
    repoLink: "https://github.com/marc-aurele-besner/mymultisig-contract",
    badges: ["TypeScript", "Next.js", "React", "Web3", "Solidity"],
    projectType: "personal",
    featured: true,
    updatedAt: "2023-08",
    card: {
      tagline: "Create and manage multisig wallets",
      year: "2023",
      role: "Founder and engineer",
      stack: "Next.js, Solidity",
      plate: ["#e3e8f1", "#171c26"],
      clip: { file: "mymultisig", webm: false },
    },
  },
  {
    slug: "chaptrly",
    title: "Chaptrly",
    seoTitle: "Chaptrly: AI book writing and formatting for Amazon KDP",
    summary:
      "AI-powered book production: from idea to KDP-ready manuscript.",
    description:
      "Chaptrly takes a book from idea to a publication-ready manuscript with AI agents. Generate outlines, write chapters, run expert reviews, and export .docx files formatted for Amazon KDP ebook, paperback, and hardcover.",
    highlights: [
      "AI agents for outlines and chapter drafting",
      "Expert review passes before export",
      "Publication-ready .docx export for KDP",
      "Ebook, paperback, and hardcover formats",
    ],
    problem:
      "Self-publishing a book on Amazon KDP means juggling drafting, editing, and strict formatting rules across several tools.",
    role: "I built Chaptrly and am the main contributor to its codebase.",
    outcome:
      "Live at chaptrly.com: a guided workflow that turns an idea into an outline, drafted and reviewed chapters, and a KDP-ready .docx export.",
    imageSrc: "/images/projects/chaptrly.webp",
    imageAlt:
      "Chaptrly — AI-powered book production for Amazon KDP",
    link: "https://chaptrly.com",
    badges: ["TypeScript", "Next.js", "AI", "Publishing"],
    projectType: "personal",
    featured: true,
    updatedAt: "2025-04",
    card: {
      tagline: "From idea to KDP-ready manuscript",
      year: "2025",
      role: "Founder and engineer",
      stack: "Next.js, TypeScript, AI",
      plate: ["#efe6dc", "#231d17"],
      clip: { file: "chaptrly", webm: true },
    },
  },
  {
    slug: "channlize",
    title: "Channlize",
    seoTitle: "Channlize: website chat and support answered in Slack",
    summary:
      "Slack-native customer support: website chat and contact forms answered in Slack threads.",
    description:
      "Channlize sends website live chat and contact forms to Slack. The team replies in the thread, and the answer goes back to the chat widget, or by email to the person who sent the form. It ships as a React SDK with a free plan and takes about five minutes to set up.",
    highlights: [
      "Website chat and contact forms routed into Slack threads",
      "Reply from Slack: live in the chat widget, by email for contact forms",
      "Webhooks from Stripe, GitHub, Sentry and others become Slack threads and alerts",
      "React SDK, free plan, about five minutes to set up",
    ],
    problem:
      "Support teams already live in Slack, and a separate helpdesk is one more tool to learn and check.",
    role: "I engineered Channlize and its React SDK.",
    outcome:
      "Live at channlize.com: drop a React component into a site and the team answers customers from the Slack channels they already use.",
    imageSrc: "/images/projects/channlize.webp",
    imageAlt:
      "Channlize home page: customer support in Slack, with a Slack thread in front of a ring of chat bubbles",
    link: "https://channlize.com/",
    badges: ["TypeScript", "Next.js", "React", "Slack"],
    projectType: "work",
    featured: true,
    updatedAt: "2026-12",
    card: {
      tagline: "Customer support, in your Slack channel",
      year: "2025",
      role: "Engineer",
      stack: "React, TypeScript, Slack",
      plate: ["#e9eef7", "#e9eef7"],
      clip: { file: "channlize", webm: true },
    },
  },
  {
    slug: "skillable",
    title: "Skillable",
    seoTitle: "Skillable: open-source skills for AI coding agents",
    summary:
      "Open-source library of Agent Skills for Claude Code, Cursor, Codex, and GitHub Copilot.",
    description:
      "Skillable is a free, MIT-licensed collection of SKILL.md playbooks that teach AI coding agents repeatable developer workflows: sweeping dependency PRs, fixing failing CI, shipping GitHub issues, expert code review, persona testing, SEO, and wireframes. Installable with the skills CLI.",
    highlights: [
      "161 open Agent Skills in plain markdown",
      "Works with Claude Code, Cursor, Codex, and Copilot",
      "Changes delivered as branches and pull requests",
      "Read-only expert, persona, and panel reviews",
    ],
    problem:
      "AI coding agents are capable but do not know a team's routines, so developers keep re-explaining the same multi-step workflows.",
    role: "I created and maintain Skillable.",
    outcome:
      "Published on GitHub under an MIT license and installable with one command (npx skills add -g marc-aurele-besner/skillable).",
    imageSrc: "/images/projects/skillable.png",
    imageAlt:
      "Skillable — open-source Agent Skills for Claude Code, Cursor, Codex, and GitHub Copilot",
    link: "https://github.com/marc-aurele-besner/skillable",
    repoLink: "https://github.com/marc-aurele-besner/skillable",
    badges: ["Python", "AI Agents", "Open Source", "Developer Tools"],
    projectType: "personal",
    featured: true,
    updatedAt: "2026-12",
    card: {
      tagline: "Open-source skills for AI coding agents",
      year: "2025",
      role: "Creator and maintainer",
      stack: "Markdown, Python",
      plate: ["#e6e3f1", "#1d1a26"],
    },
  },
  {
    slug: "payxor",
    title: "PayXor",
    seoTitle: "PayXor: stablecoin payments with EIP-712 signed quotes",
    summary:
      "Reusable on-chain payment and entitlement system for EVM-based Web3 applications.",
    description:
      "PayXor is a payment infrastructure platform for Web3 apps enabling merchants to accept USD stablecoin payments. It is in testnet beta on Ethereum Sepolia and built for 7 EVM networks (Ethereum, Arbitrum, Base, Polygon, Avalanche, Optimism, BNB Chain), where mainnet contracts are not deployed yet. Uses EIP-712 signatures for backend-authoritative pricing and smart contracts to unlock on-chain entitlements after payment verification. Charges 1% platform fee.",
    highlights: [
      "Testnet beta on Ethereum Sepolia, built for 7 EVM networks",
      "Backend-signed pricing with EIP-712",
      "On-chain entitlement unlocking via smart contracts",
      "TypeScript SDK and REST API integration",
    ],
    problem:
      "Web3 apps that charge in stablecoins need prices users cannot tamper with, and a way to unlock on-chain access only after payment is verified.",
    role:
      "I built PayXor and am the main contributor to its codebase.",
    outcome:
      "Four payment modes (Session, Feature, Receipt and Pass) backed by server-signed quotes, plus a REST API, a TypeScript SDK, a React package and MCP servers for AI assistants.",
    imageSrc: "/images/projects/payxor.webp",
    imageAlt:
      "PayXor — multi-chain stablecoin payment infrastructure with EIP-712 signed pricing",
    link: "https://payxor.xyz",
    badges: ["TypeScript", "Web3", "EVM", "Smart Contracts", "Payments"],
    projectType: "work",
    featured: true,
    updatedAt: "2025-04",
    card: {
      tagline: "Tamper-proof payments, with MCP servers for AI assistants",
      year: "2025",
      role: "Engineer, main contributor",
      stack: "Solidity, TypeScript, MCP",
      plate: ["#e4ede5", "#18211a"],
      clip: { file: "payxor", webm: false },
    },
  },
  {
    slug: "eternal-mint",
    title: "EternalMint",
    seoTitle: "EternalMint: NFTs with on-chain image and metadata",
    summary:
      "Mint NFTs with permanent on-chain storage: no IPFS dependency, no disappearing art.",
    description:
      "A simple web app to build and mint NFTs on the Autonomys Network. Using the Autonomys Auto-SDK to simplify the process of interacting with the blockchain. (Upload both the image and metadata to the Consensus Chain and mint the NFT on the Autonomys EVM Chain)",
    highlights: [
      "Uses Autonomys Auto-SDK for simplified blockchain interaction",
      "Uploads images and metadata to the Consensus Chain",
      "Mints NFTs on the Autonomys EVM Chain",
      "Permanent on-chain data storage using IPLD/DAG structures",
    ],
    problem:
      "NFTs whose image and metadata live off-chain can stop resolving. EternalMint keeps both on-chain so the token stays fully decentralized and accessible.",
    role:
      "Personal project: I designed and built the app and am the main author of the marc-aurele-besner/eternalmint-xyz repository.",
    outcome:
      "Live at eternalmint.xyz: users mint NFTs with a custom name, supply, description, and external link. The source is public in marc-aurele-besner/eternalmint-xyz.",
    imageSrc: "/images/projects/eternal-mint.webp",
    imageAlt:
      "EternalMint — NFT minting interface for Autonomys with permanent on-chain storage",
    link: "https://eternalmint.xyz/",
    repoLink: "https://github.com/marc-aurele-besner/eternalmint-xyz",
    badges: ["TypeScript", "Auto-SDK", "IPLD", "Blockchain", "Solidity"],
    projectType: "personal",
    featured: true,
    updatedAt: "2026-12",
    card: {
      tagline: "Mint NFTs that live fully on-chain",
      year: "2024",
      role: "Founder and engineer",
      stack: "Next.js, Auto-SDK, Solidity",
      plate: ["#e8e4f0", "#1c1924"],
      clip: { file: "eternalmint", webm: true },
    },
  },
  {
    slug: "ai3-info",
    title: "AI3.info",
    seoTitle: "AI3.info: live Autonomys network stats in 3D",
    summary:
      "Real-time blockchain analytics through an immersive 3D interface powered by Auto SDK.",
    description:
      "Simple web app that provides real-time insights into the Autonomys Network through an interactive 3D interface. Built with Next.js, React Three Fiber, and powered by the Auto SDK.",
    highlights: [
      "Real-time network statistics visualization",
      "Interactive 3D interface with React Three Fiber",
      "Powered by Auto SDK for live data",
    ],
    problem:
      "The Autonomys community needed a readable view of live network figures, and a way to compare their spare disk space with the storage pledged to the network.",
    role:
      "Personal project: I designed and built the app and am the main author of its repository.",
    outcome:
      "Mainnet readings for pledged storage, blockchain size and block height, shareable per-network pages, a storage sandbox, and readable HTML metrics with a WebGL fallback.",
    imageSrc: "/images/projects/ai3-info.webp",
    imageAlt:
      "AI3.info — interactive 3D dashboard for real-time Autonomys network statistics",
    link: "https://ai3.info",
    repoLink: "https://github.com/marc-aurele-besner/ai3-info",
    badges: [
      "React",
      "Next.js",
      "Three.js",
      "React Three Fiber",
      "Tailwind CSS",
    ],
    projectType: "personal",
    featured: true,
    updatedAt: "2024-09",
    card: {
      tagline: "Live network data as an explorable 3D scene",
      year: "2024",
      role: "Designer, engineer",
      stack: "React Three Fiber, Next.js",
      plate: ["#e1ecee", "#162224"],
      clip: { file: "ai3info", webm: false },
    },
  },
  {
    slug: "astral-block-explorer",
    title: "Astral Block Explorer",
    seoTitle: "Astral: block explorer and indexers for Autonomys",
    summary:
      "Production block explorer with staking, operator management, and wallet integrations.",
    description:
      "Web application for interacting with the Autonomys Network and exploring the consensus chain. Users could register operators, stake, and nominate on Astral.",
    highlights: [
      "Complete blockchain data exploration",
      "Operator registration and management",
      "Staking and nomination interface",
      "Wallet integration support",
    ],
    problem:
      "The Autonomys Network needed an explorer for its consensus chain where users can also register operators, stake and nominate.",
    role:
      "As Senior, then Lead Product Engineer at Autonomys, I led the indexing systems behind the explorer and owned the frontend migration from a React SPA to Next.js.",
    outcome:
      "From April 2024 to June 2025 Astral served as the Autonomys Network explorer with staking views and wallet integrations. Autonomys retired it in 2025 in favour of Subscan; the archived repository still holds the explorer and its indexers.",
    imageSrc: "/images/projects/astral-block-explorer.png",
    imageAlt:
      "Astral — production block explorer for the Autonomys Network with staking and operator management",
    repoLink: "https://github.com/autonomys/astral",
    badges: ["Next.js", "React", "Polkadot.js", "TypeScript", "GraphQL"],
    projectType: "work",
    featured: true,
    updatedAt: "2026-11",
    card: {
      name: "Astral",
      tagline: "Explorer and indexers for the Autonomys network",
      year: "2024 to 2025",
      role: "Lead engineer, Autonomys",
      stack: "Next.js, GraphQL, SubQuery",
      plate: ["#e3e6ee", "#191c24"],
    },
  },
  {
    slug: "fileonchain",
    title: "FileOnChain",
    seoTitle: "FileOnChain: verifiable evidence for files and AI agent runs",
    summary:
      "Seal any file or AI-agent run into portable evidence anyone can verify. Open protocol, local verifier, hash-only by default.",
    description:
      "FileOnChain is an open evidence protocol: hash, sign, and anchor a document, dataset, release, or full AI-agent run, then hand out one portable evidence package that proves it existed, unchanged, at that time. Anyone can check it with the open-source verifier, which runs locally in the browser or CLI. By default only the hash leaves your machine; the bytes can optionally be stored onchain. Started as a 48-hour project at the Consensus 2024 Hackathon, where it won 2nd place in the Polkadot track.",
    highlights: [
      "Seals files, releases, and AI-agent runs into portable evidence packages",
      "Open-source verifier runs locally in the browser or CLI",
      "Hash-only by default, with optional onchain storage",
      "Live on Autonomys and Solana mainnets, with four testnets to try it on",
      "Started at the Consensus 2024 Hackathon (2nd place, Polkadot track)",
    ],
    problem:
      "Checking that a file, release or AI-agent run is authentic usually means trusting whoever handed it over, or the registry that served it.",
    role:
      "I designed and built FileOnChain; fileonchain.org credits me as its builder.",
    outcome:
      "An MIT-licensed verifier that runs in the browser or as a CLI with no account, plus a reference SDK, a GitHub Action starter and an MCP server.",
    imageSrc: "/images/projects/fileonchain.webp",
    imageAlt:
      "FileOnChain — seal any file or AI-agent run into portable evidence anyone can verify",
    link: "https://fileonchain.org/",
    repoLink: "https://github.com/FileOnchain/fileonchain-org",
    badges: ["TypeScript", "Polkadot.js", "IPLD", "Blockchain"],
    projectType: "personal",
    featured: true,
    updatedAt: "2026-12",
    card: {
      tagline: "Verifiable evidence for files and AI-agent runs",
      year: "2024",
      role: "Designer, engineer",
      stack: "TypeScript, IPLD, MCP",
      plate: ["#e2eaf0", "#172027"],
      clip: { file: "fileonchain", webm: false },
    },
  },
  {
    slug: "autonomys-auto-sdk",
    title: "Autonomys Auto-SDK",
    seoTitle: "Autonomys Auto-SDK: TypeScript SDK for blockchain apps",
    summary:
      "TypeScript SDK powering most apps on Autonomys. Beginner-friendly, production-ready.",
    description:
      "Software development kit for AI and Web3 developers that simplifies interacting with the Autonomys Network for those without a deep understanding of blockchains or smart contracts.",
    highlights: [
      "Simplified blockchain interaction APIs",
      "Designed for developers new to Web3",
      "Full TypeScript support",
      "Comprehensive documentation",
    ],
    problem:
      "AI and Web3 developers needed to build on Autonomys from TypeScript without first learning the details of blockchains or smart contracts.",
    role:
      "As a lead engineer at Autonomys I built developer SDKs to simplify chain interaction and onboarding, and I am one of the main contributors to autonomys/auto-sdk.",
    outcome:
      "A monorepo of packages on npm under the @autonomys scope, including auto-utils, auto-consensus, auto-dag-data, auto-drive and auto-xdm.",
    imageSrc: "/images/projects/autonomys-auto-sdk.png",
    imageAlt:
      "Autonomys Auto-SDK — TypeScript SDK for AI and Web3 developers",
    link: "https://www.npmjs.com/package/@autonomys/auto-consensus",
    repoLink: "https://github.com/autonomys/auto-sdk",
    badges: ["TypeScript", "SDK", "Web3", "AI", "Blockchain"],
    projectType: "work",
    featured: true,
    updatedAt: "2025-04",
    card: {
      name: "Auto-SDK",
      tagline: "The TypeScript SDK most Autonomys apps are built on",
      year: "2024 to 2025",
      role: "Lead engineer, Autonomys",
      stack: "TypeScript, npm monorepo",
      plate: ["#ede9e1", "#201e19"],
    },
  },
  {
    slug: "oamo",
    title: "Oamo App",
    seoTitle: "Oamo: Web3 app with wallet sign-in and decentralized identity",
    summary:
      "Full-stack Web3 platform with wallet auth, smart contracts, and decentralized identity.",
    description:
      "Implement a large amount of the business logic for the Oamo app, including web3 wallets, smart contract interactions, and all web2 OAuth flows.",
    highlights: [
      "Web3 wallet integration",
      "Smart contract interactions",
      "Web2 OAuth authentication flows",
      "User profile and rewards systems",
    ],
    problem:
      "An early-stage team needed a customer-facing app and an app for organizations, each tying Web3 wallets and smart contracts to standard Web2 OAuth sign-in.",
    role:
      "Full-Stack Web3 Software Engineer (Mar 2023 to Apr 2024): I wrote the Solidity contracts for rewards and profiles, integrated Ceramic Network, and implemented encryption workflows with Lit Protocol.",
    outcome:
      "Two web applications, one customer-facing and one for organizational use, with decentralized identity flows built on DIDs plus Sybil resistance and user reputation systems.",
    imageSrc: "/images/projects/oamo.png",
    imageAlt:
      "Oamo — full-stack Web3 platform with wallet auth, smart contracts, and decentralized identity",
    link: "https://oamo.io",
    badges: ["TypeScript", "Next.js", "React", "Web3", "Solidity", "OAuth"],
    projectType: "work",
    featured: true,
    updatedAt: "2024-03",
    card: {
      tagline: "Wallet sign-in and decentralized identity",
      year: "2023 to 2024",
      role: "Full-stack engineer",
      stack: "Solidity, Next.js, Ceramic",
      plate: ["#e6ebe7", "#161c19"],
    },
  },
  {
    slug: "collage-of-myself",
    title: "CollageOfMyself",
    summary: "3D gallery for a personal NFT collection, built with Next.js and React Three Fiber.",
    description:
      "A 3d NFTs Gallery built with Next.js, React Three Fiber for a personal NFT collection.",
    highlights: [
      "Interactive 3D gallery experience",
      "NFT minting and management",
      "Built with React Three Fiber",
    ],
    imageSrc: "/images/projects/collage-of-myself.png",
    imageAlt:
      "CollageOfMyself — 3D NFT gallery built with React Three Fiber",
    link: "https://collageofmyself.com/",
    repoLink: "https://github.com/collageofmyself/collageofmyself-contract",
    badges: ["TypeScript", "Next.js", "React", "Web3", "Solidity"],
    projectType: "personal",
    featured: false,
    noindex: true,
    updatedAt: "2022-12",
    card: {
      tagline: "A personal NFT collection shown as a 3D gallery",
      year: "2022",
      role: "Designer, engineer",
      stack: "React Three Fiber, Next.js",
      plate: ["#ece6ee", "#1e1a21"],
    },
  },
  {
    slug: "plantswap-finance",
    title: "PlantSwap Finance",
    summary: "DeFi platform on BSC with a DEX and yield farming, built in React over multiple smart contracts.",
    description:
      "A decentralized finance (DeFi) platform built with React to provide a user-friendly interface for interacting with multiple smart contracts.",
    highlights: [
      "Decentralized exchange functionality",
      "Yield farming dashboards",
      "Liquidity provider incentives",
      "Built on Binance Smart Chain",
    ],
    imageSrc: "/images/projects/plantswap.webp",
    imageAlt:
      "PlantSwap Finance — DeFi platform with DEX and yield farming on Binance Smart Chain",
    link: "https://plantswap.finance/",
    repoLink: "https://github.com/PlantSwapFinance/plantswapfinance-contracts",
    badges: ["TypeScript", "Next.js", "React", "Web3", "Solidity"],
    projectType: "personal",
    featured: false,
    noindex: true,
    updatedAt: "2022-08",
    card: {
      tagline: "A DEX and yield farming on BNB Smart Chain",
      year: "2022",
      role: "Engineer",
      stack: "React, Solidity",
      plate: ["#e4eee3", "#182019"],
      clip: { file: "plantswap", webm: true },
    },
  },
  {
    slug: "golf-alpine",
    title: "Golf Alpine",
    summary: "Web app for a local golf club with tee time booking.",
    description:
      "A simple web app for a local golf club, allowing you to book tee times and view the scorecards and other information.",
    highlights: [
      "Tee time booking system",
      "Scorecard viewing",
      "Club information display",
    ],
    imageSrc: "/images/projects/golf-alpine.png",
    imageAlt:
      "Golf Alpine — web app for booking tee times and viewing club information",
    link: "https://golfalpine.ca/",
    repoLink: "https://github.com/marc-aurele-besner/golfalpine.ca",
    badges: ["TypeScript", "React", "CSS"],
    projectType: "personal",
    featured: false,
    noindex: true,
    updatedAt: "2022-05",
    card: {
      tagline: "Tee time booking for a local golf club",
      year: "2022",
      role: "Engineer",
      stack: "TypeScript, React",
      plate: ["#e5ece0", "#181d15"],
    },
  },
];

/**
 * Whether a project page should be listed in the sitemap and indexed by
 * search engines.
 */
export function isProjectIndexable(project: ProjectData): boolean {
  return !project.noindex;
}

/**
 * Look up a project by its slug.
 *
 * @returns the matching project, or `undefined` if none exists.
 */
/** Every project, as shown in the home "Work" grid, in display order. Each one has a `card`. */
export const selectedWorkSlugs = ["opendrift", "repovitals", "bedtimewhitepaper", "antler-labs", "vibeinprod", "circus-connect", "chaptrly", "channlize", "mymultisig", "fileonchain", "payxor", "skillable", "astral-block-explorer", "autonomys-auto-sdk", "ai3-info", "eternal-mint", "plantswap-finance", "collage-of-myself", "oamo", "golf-alpine"] as const;

export function getSelectedWork(): ProjectData[] {
  return selectedWorkSlugs.map((slug) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project?.card) throw new Error(`Selected work "${slug}" needs a project with a card`);
    return project;
  });
}

/** The name shown on cards and case-study headers. */
export function displayName(project: ProjectData): string {
  return project.card?.name ?? project.title;
}

/** The story sections shown in the portfolio case study and its Markdown version. */
export function getProjectStory(project: ProjectData): { heading: string; text: string }[] {
  const sections = [
    { heading: "The problem", text: project.problem },
    { heading: "My role", text: project.role },
    { heading: "What shipped", text: project.outcome },
  ].filter((section): section is { heading: string; text: string } => Boolean(section.text));

  return sections.length > 0 ? sections : [{ heading: "Overview", text: project.description }];
}

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export interface AdjacentProjects {
  /** Previous project in the list, or `null` if `slug` is the first project. */
  prev: ProjectData | null;
  /** Next project in the list, or `null` if `slug` is the last project. */
  next: ProjectData | null;
}

/**
 * Find the projects that come immediately before and after the given slug in
 * the `projects` array. Returns `{ prev: null, next: null }` when the slug
 * does not match any project.
 */
export function getAdjacentProjects(slug: string): AdjacentProjects {
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: currentIndex > 0 ? projects[currentIndex - 1] : null,
    next: currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null,
  };
}

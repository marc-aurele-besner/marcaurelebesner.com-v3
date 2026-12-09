/**
 * Screenshots of each live product, captured at 1440px wide and stored in
 * public/images/projects/shots/<slug>-<n>.webp (1280x800). Each entry is the
 * alt text of one image, in display order.
 */
const projectShots: Record<string, string[]> = {
  "antler-labs": [
    "Antler Labs home page: Ideas branch. We build them.",
    "Antler Labs work list with OpenDrift, Channlize and PayXor marked live",
    "Antler Labs lab section: explore, engineer, ship",
  ],
  vibeinprod: [
    "VibeInProd home page: stop your AI codebase from collapsing",
    "The AI Scaling Integrity Framework: assess, stabilize, harmonize",
    "Three entry points: free report, audit sprint and stabilization week",
    "Measured results and an example audit breakdown",
  ],
  opendrift: [
    "OpenDrift home page with a particle plot of the response distribution",
    "One prompt, three realities: conventional, creative and wild answers with probabilities",
    "Comparing creativity across GPT, Claude, Gemini and Mistral",
    "Closing call to action: stop asking for the most likely",
  ],
  repovitals: [
    "RepoVitals home page: vital signs for every repo",
    "A sample checkup report in the terminal-style hero",
    "Three layers shipped in order, starting with the checkup",
  ],
  bedtimewhitepaper: [
    "Bedtime Whitepaper home page with tonight's story player",
    "The library of twelve whitepapers retold as stories",
    "The books: one picture book per project",
  ],
  "circus-connect": [
    "CircusConnect home page: the open handbook of circus arts",
    "Trending tricks and discipline filters",
    "Recently added tricks and the sequence builder",
    "Schools near you on a world map",
    "Shows and workshops near you",
  ],
  mymultisig: [
    "MyMultisig home: no one person can move the funds",
    "How it works: create, choose owners, propose and approve",
    "Supported networks: seven EVM mainnets",
  ],
  chaptrly: [
    "Chaptrly home page: from idea to KDP-ready manuscript",
    "Premise to published in six stages",
    "Feature cards: AI agent pipeline, eight expert reviewers, KDP export",
    "Export formats: ebook, paperback and hardcover",
    "Pricing: Starter, Professional and Publisher",
  ],
  channlize: [
    "Channlize home page with a Slack thread beside the website widget",
    "Capabilities for your team, developers and business",
    "Channlize compared with a traditional helpdesk",
    "Works with the stack you have: Slack, React, TypeScript, webhooks",
    "Pricing: Free, Personal, Pro and Business",
  ],
  payxor: [
    "PayXor home page: charge in stablecoins, unlock on-chain",
    "Interactive checkout demo with copyable integration code",
    "MCP servers for AI assistants",
    "Payment modes: session, feature, receipt and pass",
  ],
  "eternal-mint": [
    "EternalMint home page with the create NFT form",
    "Latest NFTs and frequently asked questions",
  ],
  fileonchain: [
    "FileOnChain home page",
    "Drop a file to seal it into an evidence package",
    "Four steps from file to evidence",
    "Supported chains across two live runtimes",
    "Paid private cache for hot retrieval of CIDs",
  ],
  "collage-of-myself": [
    "CollageOfMyself home page: 500 collages pieced into one silhouette",
    "The interactive 3D gallery",
    "About the collection",
  ],
  "plantswap-finance": [
    "PlantSwap home page: DeFi that helps the planet",
    "Farm PLANT with us, with supply and burn figures",
    "Farms: earn PLANT with LP tokens",
  ],
  skillable: [
    "Skillable repository on GitHub",
    "The morning routine: one command sweeps every repo",
    "What's inside: skills grouped into eight families",
    "The catalogue of skills with what each one does",
  ],
  "autonomys-auto-sdk": [
    "Auto SDK repository on GitHub",
    "Repository files and the README banner",
    "Overview and package list",
    "Usage example: activate a wallet and transfer funds",
  ],
  "astral-block-explorer": [
    "Astral repository, archived by Autonomys in November 2025",
    "README of the Astral block explorer",
    "The explorer dashboard from the README",
  ],
  "ai3-info": [
    "AI3.info Mainnet view: pledged space, chain size and block height beside a 3D ring",
    "The storage lab: compare 10 TB of your own space with the network",
  ],
};

/** Projects whose screenshots were captured in both themes: <slug>-<light|dark>-<n>.webp. */
const themedSlugs = new Set(["repovitals", "bedtimewhitepaper"]);

export interface ProjectShot {
  src: string;
  /** Dark-theme twin of `src`, when the project has one. */
  darkSrc?: string;
  alt: string;
}

export function getProjectShots(slug: string): ProjectShot[] {
  const themed = themedSlugs.has(slug);
  return (projectShots[slug] ?? []).map((alt, i) => ({
    src: `/images/projects/shots/${slug}${themed ? "-light" : ""}-${i + 1}.webp`,
    ...(themed && { darkSrc: `/images/projects/shots/${slug}-dark-${i + 1}.webp` }),
    alt,
  }));
}

/**
 * Screenshots of each live product, captured at 1440px wide and stored in
 * public/images/projects/shots/<slug>-<n>.webp (1280x800). Each entry is the
 * alt text of one image, in display order.
 */
const projectShots: Record<string, string[]> = {
  "antler-labs": [
    "Antler Labs home page: Ideas branch. We build them.",
    "Our work: OpenDrift, Channlize and PayXor, live, beside a drawn tree with a lit bud",
    "The lab: explore, engineer, ship",
    "How Channlize works, drawn as strands twisting into one stem",
    "From the notebook: articles beside a drawing of growth rings",
    "Start a conversation: the contact form beside a drawn tree",
  ],
  vibeinprod: [
    "VibeInProd home page: stop your AI-built codebase from collapsing, beside a leaning tower of blocks",
    "Sound familiar? The tower of blocks falls apart",
    "Assess: the tower split into four stacks, with problem lines marked in red and amber",
    "Harmonize: the same blocks rebuilt in even rows",
    "How to get started: free report, audit sprint and stabilization week",
    "Results from three codebases, with a founder quote and case studies",
  ],
  opendrift: [
    "OpenDrift home page with a particle plot of the response distribution",
    "Falling through the answers to one prompt: Re-Entry, a creative one at 14%",
    "The response distribution, with sliders for the number of answers and the threshold",
    "One prompt, three realities: conventional, creative and wild answers with probabilities",
    "Closing call to action: stop asking for the most likely",
  ],
  repovitals: [
    "RepoVitals home page: vital signs for every repo",
    "22 checks, one by one, as a tunnel of rule names",
    "A sample scan scored in five categories, 91 out of 100",
    "Drift caught in the pull request that introduces it",
    "A public checkup report for anthropics/claude-code",
  ],
  bedtimewhitepaper: [
    "Bedtime Whitepaper home page with tonight's story player",
    "The library of whitepapers retold as stories",
    "The books: picture book collections of the stories",
    "A story page: the Dai whitepaper, with the full video",
  ],
  "circus-connect": [
    "CircusConnect home page: the open handbook of circus arts",
    "Trending tricks and discipline filters",
    "Recently added tricks and the sequence builder",
    "Schools near you on a world map",
    "Shows and workshops near you",
  ],
  mymultisig: [
    "MyMultiSig home page: no one person can move the funds",
    "How it works: create, choose owners, collect approvals, send the payment",
    "What you can do with it: send tokens, batch payments, approve from a link",
    "Who shares a wallet: a club with 3 of 5 approvals, a community with 4 of 7",
  ],
  chaptrly: [
    "Chaptrly home page: from idea to KDP-ready manuscript",
    "A sample outline and chapter with reviewer notes to accept or reject",
    "Feature cards: AI agent pipeline, eight expert reviewers, KDP export",
    "Manuscript formatting for Amazon KDP, with a page spread drawn to scale",
    "Pricing: Starter, Professional and Publisher",
    "Premise to published in six stages: the expert review stage, with accepted edits on an open book",
  ],
  channlize: [
    "Channlize home page: customer support in Slack, with a Slack thread in front of a ring of chat bubbles",
    "Follow one message to Slack and back: a tunnel of chat bubbles",
    "Someone writes on your site: chat bubbles spell out the visitor's question",
    "Routing rules pick the channel: one stream of messages splits into five",
    "It opens as a Slack thread: the question in front of a hash sign made of bubbles",
    "Pricing: Free, Personal, Pro and Business",
  ],
  payxor: [
    "PayXor home page: charge in stablecoins, unlock on-chain",
    "Define products: stacks of coins for each price",
    "Interactive checkout demo with copyable integration code",
    "MCP servers: run PayXor from your AI assistant",
    "Payment modes: Feature, a one-time payment for a permanent unlock",
    "Multi-chain support: one contract design for seven EVM networks",
  ],
  "eternal-mint": [
    "EternalMint home page: turn a picture into an NFT that lasts",
    "What makes it eternal: a picture cut into pieces and spread across the network",
    "Explore: every NFT made on the site, newest first",
    "Ideas for a first NFT and common questions",
  ],
  fileonchain: [
    "FileOnChain home page: seal any file or agent run",
    "Drop a file to put it onchain",
    "The whole loop in a few lines of the SDK",
    "Step 2 of 4: sign the evidence",
    "Step 4 of 4: hand over the sealed envelope",
    "Paid private cache for hot retrieval of CIDs",
  ],
  "collage-of-myself": [
    "CollageOfMyself home page: 500 collages pieced into one silhouette",
    "The interactive 3D gallery",
    "About the collection",
  ],
  "plantswap-finance": [
    "PlantSwap home page: DeFi that helps the planet, over a 3D garden",
    "Farm PLANT with us, with supply and burn figures",
    "Where the Development Fund goes: trees, burns and treasury",
    "Swap: trade tokens beside a pond that shows the pool size",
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
    "AI3.info Mainnet view: pledged space, chain size and block height around a 3D ring",
    "Space pledged: one cube per terabyte, forming the Autonomys logo",
    "Mainnet week by week, with pledged space stacked on the ring",
    "Chain size shown as the fill of a single cube",
    "The storage sandbox: compare 10 TB of your own space with the network",
  ],
};

/** Projects whose screenshots were captured in both themes: <slug>-<light|dark>-<n>.webp. */
const themedSlugs = new Set([
  "antler-labs",
  "vibeinprod",
  "opendrift",
  "payxor",
  "mymultisig",
  "fileonchain",
  "repovitals",
  "bedtimewhitepaper",
  "chaptrly",
  "eternal-mint",
  "plantswap-finance",
]);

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

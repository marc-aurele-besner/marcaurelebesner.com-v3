/**
 * Extra case-study material for the project pages: figures, a "how it works"
 * flow and a feature list. Everything here comes from the live product (site,
 * docs or README), so it is kept separate from the card/story copy in
 * `projects.ts`. Slugs without an entry simply skip the extra sections.
 */
export interface ProjectDetail {
  /** Headline figures, shown as large numbers (3 to 4 works best). */
  stats?: { value: string; label: string }[];
  /** Heading for the flow; defaults to "How it works". */
  flowTitle?: string;
  /** Ordered steps, drawn as a connected diagram. */
  flow?: { title: string; text?: string }[];
  /** Named capabilities, drawn as a grid of cells. */
  features?: { title: string; text: string }[];
  /** Short status line (live, archived, offline), shown under the figures. */
  status?: string;
}

export const projectDetails: Record<string, ProjectDetail> = {
  "antler-labs": {
    stats: [
      { value: "5", label: "products on the studio page" },
      { value: "3", label: "live today" },
      { value: "3", label: "steps: explore, engineer, ship" },
    ],
    flow: [
      { title: "Explore", text: "Test an idea before committing to it." },
      { title: "Engineer", text: "Build the product end to end." },
      { title: "Ship", text: "Release it and keep it running." },
    ],
    features: [
      { title: "OpenDrift", text: "Several ranked answers to one prompt. Live." },
      { title: "Channlize", text: "Website chat answered in Slack threads. Live." },
      { title: "PayXor", text: "On-chain stablecoin payments for Web3 apps. Live." },
      { title: "LaCrew", text: "Budgets, approvals and spending rules for AI agent organizations. In development." },
      { title: "FileOnChain", text: "Portable, independently checkable evidence for artifacts. In development." },
    ],
  },
  vibeinprod: {
    stats: [
      { value: "10", label: "point AI Stability Index" },
      { value: "3", label: "service tiers" },
      { value: "-70%", label: "duplication, typical in targeted modules" },
      { value: "-80%", label: "unused code, typical in targeted modules" },
    ],
    flowTitle: "The framework",
    flow: [
      { title: "Assess", text: "Week 1. Score the codebase and map the risks." },
      { title: "Stabilize", text: "Weeks 2 to 4. Clean up, secure and test the weak spots." },
      { title: "Harmonize", text: "Ongoing. Keep the architecture consistent as the team grows." },
    ],
    features: [
      { title: "Free Code Health Report", text: "The five biggest AI-code risks in your repository." },
      { title: "AI Code Audit Sprint", text: "A prioritized roadmap, in one to two weeks." },
      { title: "Stabilization Week", text: "Hands-on cleanup of the riskiest modules." },
      { title: "AI Architecture Risk Map", text: "Where the structure will break as you scale." },
    ],
  },
  opendrift: {
    stats: [
      { value: "3", label: "probability tiers" },
      { value: "4", label: "models side by side" },
      { value: "7%", label: "platform fee on paid models" },
      { value: "$0", label: "to run the free models" },
    ],
    flow: [
      { title: "One prompt goes in", text: "You pick how many answers (k) and a probability ceiling (τ)." },
      { title: "The model verbalizes its distribution", text: "It writes several answers and says how likely each one is." },
      { title: "You get a ranked spread", text: "Conventional, creative and wild, ordered by probability." },
    ],
    features: [
      { title: "Verbalized Sampling", text: "Asks for a distribution instead of a single most likely answer." },
      { title: "Probability tiers", text: "Conventional above 30%, creative 10 to 30%, wild under 10%." },
      { title: "Compare models", text: "Run the same prompt across providers through OpenRouter." },
      { title: "SDK and REST", text: "Use it from code with @opendrift/sdk or a REST endpoint." },
    ],
  },
  "circus-connect": {
    stats: [
      { value: "50", label: "circus disciplines" },
      { value: "2", label: "languages: English and French" },
      { value: "CC BY-SA", label: "4.0 licensed text" },
    ],
    flow: [
      { title: "Watch it", text: "A video of the trick." },
      { title: "Name it", text: "Vote for the name or suggest another." },
      { title: "Learn it at", text: "Find a school that teaches it." },
    ],
    features: [
      { title: "Trick library", text: "Moves with video, organized by discipline." },
      { title: "Schools directory", text: "Circus schools around the world, with reviews." },
      { title: "Sequence builder", text: "Chain tricks into a routine, time it to music and share it." },
      { title: "Community directories", text: "Shows, workshops, venues, troupes, shops and a job board." },
    ],
  },
  mymultisig: {
    stats: [
      { value: "7", label: "EVM mainnets" },
      { value: "8", label: "testnets" },
      { value: "0", label: "gas to approve; only the final transaction pays" },
    ],
    flow: [
      { title: "Create a multisig", text: "Deploy a shared wallet on the network you want." },
      { title: "Choose the owners", text: "Set who signs and how many approvals are needed." },
      { title: "Propose and approve", text: "Propose a payment, collect approvals, then execute." },
    ],
    features: [
      { title: "Create or import", text: "Start a new wallet or open an existing multisig." },
      { title: "Non-custodial", text: "Funds move only when enough owners approve." },
      { title: "Agents and API", text: "An MCP server, CLI, SDK and scoped API keys." },
      { title: "Open source", text: "The contracts are public on GitHub." },
    ],
    status: "Not professionally audited, as the site says plainly.",
  },
  chaptrly: {
    stats: [
      { value: "8", label: "expert reviewers" },
      { value: "3", label: "KDP formats: ebook, paperback, hardcover" },
      { value: "1 to 3 h", label: "for a 60,000-word novel, per the site" },
    ],
    flow: [
      { title: "Brainstorm with AI", text: "Optional. Shape the premise." },
      { title: "Define your book", text: "Genre, voice, length and level of control." },
      { title: "AI generates the manuscript", text: "Outline, then chapters, by an agent pipeline." },
      { title: "Expert reviewers refine it", text: "Eight review passes before export." },
      { title: "Export KDP-ready files", text: "A .docx sized for Amazon KDP." },
    ],
    features: [
      { title: "Author personas", text: "Keep a consistent voice across a book or a series." },
      { title: "Level of control", text: "Heavy, medium or light AI involvement." },
      { title: "Full edit history", text: "Every change is tracked." },
      { title: "AI cover images and series support", text: "Covers and multi-book projects." },
    ],
  },
  channlize: {
    stats: [
      { value: "~5 min", label: "to set up" },
      { value: "$0", label: "free plan, 100 conversations" },
      { value: "20+", label: "providers for connections" },
    ],
    flowTitle: "Setup",
    flow: [
      { title: "Install the Slack app", text: "Pick a default channel and invite the bot." },
      { title: "Install @channlize/react", text: "Create a widget key." },
      { title: "Render the chat", text: "Visitors write; your team replies in Slack." },
    ],
    features: [
      { title: "Threaded conversations", text: "Each chat or form becomes a Slack thread." },
      { title: "Routing rules", text: "Send conversations to the right channel." },
      { title: "Slash commands", text: "/assign, /resolve, /tag and /priority." },
      { title: "Connections", text: "Webhooks from providers such as Stripe and GitHub land in Slack." },
      { title: "Support metrics", text: "See response times and volume." },
    ],
  },
  skillable: {
    stats: [
      { value: "MIT", label: "license" },
      { value: "5", label: "agents supported" },
      { value: "1", label: "command to install" },
    ],
    flowTitle: "Using a skill",
    flow: [
      { title: "Install", text: "npx skills add marc-aurele-besner/skillable" },
      { title: "Ask or type /skill-name", text: "Describe the task, or call the skill by name." },
      { title: "Review the pull request", text: "Changes arrive as a branch and a PR." },
    ],
    features: [
      { title: "sweep-dependency-prs", text: "Review and merge bot PRs when CI is green." },
      { title: "fix-failing-ci", text: "Read the failed logs, fix, push and watch." },
      { title: "fix-issue", text: "Take an open issue to a pull request." },
      { title: "Expert and persona reviews", text: "Read-only reviews, from appsec to a grandmother's first visit." },
      { title: "optimize-seo-aeo and wireframes", text: "Discoverability and interactive prototypes." },
    ],
  },
  payxor: {
    stats: [
      { value: "7", label: "networks live" },
      { value: "4", label: "payment modes" },
      { value: "1%", label: "platform fee" },
      { value: "6", label: "decimals of USD precision" },
    ],
    flowTitle: "A checkout",
    flow: [
      { title: "Backend signs a quote", text: "An EIP-712 signed price the buyer cannot change." },
      { title: "Buyer approves USDC", text: "Then calls pay() on the contract." },
      { title: "Backend confirms", text: "The transaction is verified server-side." },
      { title: "Entitlement written on-chain", text: "Access unlocks only after payment." },
    ],
    features: [
      { title: "Backend-authoritative pricing", text: "Prices come from your server, signed per quote." },
      { title: "Four payment modes", text: "Session, Feature, Receipt and Pass." },
      { title: "@payxor/react", text: "Hooks for checkout flows." },
      { title: "MCP servers", text: "@payxor/mcp-admin and @payxor/mcp-client for AI assistants." },
    ],
  },
  "eternal-mint": {
    stats: [
      { value: "ERC-1155", label: "token standard" },
      { value: "2", label: "things stored on-chain: image and metadata" },
      { value: "0", label: "IPFS dependencies" },
    ],
    flow: [
      { title: "Fill the form", text: "Name, supply, external link, description and image." },
      { title: "Upload to Auto-Drive", text: "Content-addressed, stored on Autonomys." },
      { title: "Mint on the EVM chain", text: "The CIDs go into the on-chain metadata." },
    ],
    features: [
      { title: "Create New NFT", text: "A single form from image to token." },
      { title: "Browse NFTs", text: "See what others have minted." },
      { title: "Latest feed", text: "The newest tokens on the home page." },
    ],
    status: "Runs on Autonomys Chronos Auto EVM.",
  },
  "ai3-info": {
    stats: [
      { value: "3", label: "networks: Mainnet and two testnets" },
      { value: "30 s", label: "refresh interval" },
      { value: "3D", label: "WebGL view, with an HTML fallback" },
    ],
    features: [
      { title: "Network space", text: "A 3D view of the space pledged to the network." },
      { title: "At a glance", text: "Pledged storage, chain size and block height." },
      { title: "Storage lab", text: "Enter your own disk space and see your share of the network." },
      { title: "Field notes", text: "A short FAQ on proof of archival storage." },
    ],
  },
  "astral-block-explorer": {
    stats: [
      { value: "2", label: "parts: explorer and indexers" },
      { value: "MIT", label: "license" },
      { value: "Nov 2025", label: "archived by Autonomys" },
    ],
    features: [
      { title: "Explorer", text: "Next.js, React, Tailwind CSS and Apollo Client." },
      { title: "SubQuery indexers", text: "Consensus, domain, staking and leaderboard data." },
      { title: "Data stack", text: "PostgreSQL, Hasura and a BullMQ task board." },
      { title: "Staking tools", text: "Register operators, stake and nominate." },
    ],
    status: "Archived and read-only on GitHub.",
  },
  fileonchain: {
    stats: [
      { value: "2", label: "live networks: Autonomys and Solana" },
      { value: "12", label: "chain-family adapters in the SDK" },
      { value: "MIT", label: "license" },
      { value: "2nd", label: "Consensus 2024, Polkadot track" },
    ],
    flowTitle: "The pipeline",
    flow: [
      { title: "Hash and describe", text: "Only the hash leaves your machine." },
      { title: "Sign it", text: "With eip-191 or ed25519." },
      { title: "Anchor it", text: "On a supported chain." },
      { title: "Hand over the envelope", text: "One portable evidence package." },
    ],
    features: [
      { title: "Evidence Protocol envelope", text: "A portable proof that a file existed, unchanged." },
      { title: "Agent Evidence Profile", text: "The same proof for a full AI-agent run." },
      { title: "Local verifier", text: "fileonchain verify evidence.json, no account needed." },
      { title: "Receipt adapters and explorer", text: "Check anchors across chains." },
    ],
  },
  "autonomys-auto-sdk": {
    stats: [
      { value: "5", label: "npm packages" },
      { value: "MIT", label: "license" },
      { value: "2,500+", label: "commits" },
    ],
    features: [
      { title: "auto-utils", text: "Core helpers for wallets and connections." },
      { title: "auto-consensus", text: "Functions for the consensus layer." },
      { title: "auto-dag-data", text: "Prepares IPLD DAGs from files and folders." },
      { title: "auto-drive", text: "Client for the Auto-Drive API." },
      { title: "auto-xdm", text: "Cross-domain transfers of native tokens." },
    ],
  },
  oamo: {
    features: [
      { title: "Wallet and OAuth sign-in", text: "Web3 wallets next to standard Web2 OAuth flows." },
      { title: "Solidity contracts", text: "Rewards and profile contracts." },
      { title: "Ceramic Network", text: "Decentralized identity built on DIDs." },
      { title: "Lit Protocol", text: "Encryption workflows for user data." },
    ],
  },
  "collage-of-myself": {
    stats: [
      { value: "500", label: "pieces in Collection 1" },
      { value: "45", label: "Concession Spots" },
      { value: "137", label: "Polygon chain ID" },
    ],
    flow: [
      { title: "Open the build panel", text: "No wallet is needed just to look around." },
      { title: "Choose your NFTs", text: "Pick the pieces to show." },
      { title: "Arrange them in 3D", text: "Place them in the gallery space." },
      { title: "Share the URL", text: "Every gallery gets its own link." },
    ],
    features: [
      { title: "3D gallery", text: "A WebGL gallery for the whole collection." },
      { title: "Build your own gallery", text: "With a connected wallet." },
      { title: "Concession Spots", text: "A limited set that pins an NFT in the main gallery." },
      { title: "Per-NFT pages", text: "Each piece has its own page." },
    ],
  },
  "plantswap-finance": {
    features: [
      { title: "Swap", text: "An automated market maker on BNB Smart Chain." },
      { title: "Farms and pools", text: "Earn $PLANT with LP tokens." },
      { title: "Gardens and collectibles", text: "Vertical gardens, collectible farms and an NFT market." },
      { title: "Foundation", text: "A share of every transaction funds causes such as tree planting." },
    ],
  },
  "golf-alpine": {
    status: "The site is currently offline.",
  },
};

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetails[slug];
}

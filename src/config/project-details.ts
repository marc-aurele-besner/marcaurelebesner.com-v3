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
  /** The product's own design tokens, read from its live stylesheet. */
  design?: {
    /** Colours, with the role each one plays. */
    palette: { name: string; hex: string; role?: string }[];
    /** Typefaces in use. */
    fonts?: string[];
    /** Other tokens worth noting, e.g. "Radius 12px". */
    notes?: string[];
  };
  /** Published npm packages (or key dependencies when `title` says so). */
  packages?: {
    title?: string;
    items: { name: string; text: string; version?: string; href?: string }[];
  };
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
      { title: "PayXor", text: "On-chain stablecoin payments for Web3 apps. Testnet beta." },
      { title: "LaCrew", text: "Budgets, approvals and spending rules for AI agent organizations. In development." },
      { title: "FileOnChain", text: "Portable, independently checkable evidence for artifacts. In development." },
    ],
  },
  vibeinprod: {
    stats: [
      { value: "10", label: "point AI Stability Index" },
      { value: "3", label: "service tiers" },
      { value: "-70%", label: "duplicate code, in one two-week cleanup" },
      { value: "-90%", label: "flaky test failures, in the same cleanup" },
    ],
    flowTitle: "The framework",
    flow: [
      { title: "Assess", text: "One to two weeks. Record each problem with evidence and rank the fixes." },
      { title: "Stabilize", text: "One to two weeks. Close security holes, make tests reliable, then remove unused and duplicate code." },
      { title: "Harmonize", text: "Ongoing. Agree one pattern for each common job and write it down." },
    ],
    features: [
      { title: "Free Code Health Report", text: "Ten questions, a score out of 100 and up to five likely risks. No repository access." },
      { title: "AI Code Audit Sprint", text: "A written report and a cleanup roadmap, in one to two weeks." },
      { title: "Stabilization Week", text: "Hands-on cleanup, in one to two intensive weeks." },
      { title: "AI Architecture Risk Map", text: "The parts most likely to need a rewrite or fail as you grow, by impact and effort." },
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
      { value: "8", label: "sections: tricks, schools, jobs, sequences, shows, venues, troupes, shops" },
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
      { value: "1", label: "live network: Sepolia, a testnet" },
      { value: "7", label: "EVM mainnets planned" },
      { value: "0", label: "gas to approve; only the final transaction pays" },
    ],
    flow: [
      { title: "Create a multisig", text: "Deploy a shared wallet, on Sepolia for now." },
      { title: "Choose the owners", text: "Set who signs and how many approvals are needed." },
      { title: "Propose and approve", text: "Propose a payment, collect approvals, then execute." },
    ],
    features: [
      { title: "Create or import", text: "Start a new wallet or open an existing multisig." },
      { title: "Non-custodial", text: "Funds move only when enough owners approve." },
      { title: "Agents and API", text: "An MCP server, CLI, SDK and scoped API keys." },
      { title: "Open source", text: "The contracts are public on GitHub." },
    ],
    status: "Live on Ethereum Sepolia, a test network. Mainnets are planned. Not professionally audited.",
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
      { value: "4", label: "plans, from free to Business" },
    ],
    flowTitle: "Setup",
    flow: [
      { title: "Install the Slack app", text: "Pick a default channel and invite the bot." },
      { title: "Install @channlize/react", text: "Create a widget key." },
      { title: "Render the chat", text: "Visitors write; your team replies in Slack." },
    ],
    features: [
      { title: "Threaded conversations", text: "Each chat or form becomes a Slack thread." },
      { title: "Routing rules", text: "Pick the channel by page, domain, language or message text." },
      { title: "Slash commands", text: "/assign, /resolve, /tag and /priority." },
      { title: "Connections", text: "Webhooks from Stripe, GitHub, Sentry and others become Slack threads and alerts." },
      { title: "Support metrics", text: "Volume, first response and resolution times." },
      { title: "Email fallback", text: "If posting to Slack fails, the message goes to your support inbox." },
      { title: "Channlize for Agents", text: "Give AI agents an identity, channels and an inbox." },
    ],
  },
  skillable: {
    stats: [
      { value: "161", label: "Agent Skills" },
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
      { value: "7", label: "EVM mainnets planned" },
      { value: "4", label: "payment modes" },
      { value: "1%", label: "platform fee" },
      { value: "3", label: "stablecoins accepted: USDC, USDT, DAI" },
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
    status: "Testnet beta on Ethereum Sepolia. Mainnet contracts are not deployed yet.",
  },
  "eternal-mint": {
    stats: [
      { value: "ERC-1155", label: "token standard" },
      { value: "2", label: "things stored on-chain: image and metadata" },
      { value: "0", label: "IPFS dependencies" },
    ],
    flow: [
      { title: "Choose a picture", text: "Then add a name and the number of copies. Description and link are optional." },
      { title: "Upload to Auto-Drive", text: "Content-addressed, stored on Autonomys." },
      { title: "Mint on the EVM chain", text: "The CIDs go into the on-chain metadata." },
    ],
    features: [
      { title: "Create", text: "Drop a picture of up to 20 MB, on the home page or the Create page." },
      { title: "Explore", text: "Every NFT made on the site, with search, filters and sorting." },
      { title: "My NFTs", text: "What your wallet holds, with transfers to other addresses." },
      { title: "NFT pages", text: "Links to the stored picture, its metadata and the contract." },
      { title: "Why it lasts", text: "How the network keeps a picture, and what that does not cover." },
      { title: "Three languages", text: "English, French and Spanish." },
    ],
    status: "Live on Autonomys Chronos Auto EVM, a test network.",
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
      { value: "2", label: "live mainnets: Autonomys and Solana" },
      { value: "4", label: "testnets: Autonomys Taurus, Solana Devnet, Ethereum Sepolia, Auto EVM Chronos" },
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
      { value: "11", label: "npm packages in the monorepo" },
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

type Design = NonNullable<ProjectDetail["design"]>;
type Packages = NonNullable<ProjectDetail["packages"]>;

/** Tokens read from each product's served stylesheet (light theme first where there are two). */
const projectDesigns: Record<string, Design> = {
  "antler-labs": {
    palette: [
      { name: "Ink", hex: "#171a18", role: "Text" },
      { name: "Bone", hex: "#f5f3ed", role: "Background" },
      { name: "Raised", hex: "#fbfaf6", role: "Surface" },
      { name: "Stone", hex: "#cbc9c1", role: "Border" },
      { name: "Lichen", hex: "#71836a", role: "Accent" },
      { name: "Amber", hex: "#c68a3a", role: "Second accent" },
      { name: "Dark ground", hex: "#121413", role: "Dark background" },
    ],
    fonts: ["Instrument Sans", "Geist", "Geist Mono"],
    notes: ["Radius 6px"],
  },
  vibeinprod: {
    palette: [
      { name: "White", hex: "#ffffff", role: "Background" },
      { name: "Ink", hex: "#0a0a0a", role: "Text" },
      { name: "Blue", hex: "#3b82f6", role: "Links, actions" },
      { name: "Amber", hex: "#f59e0b", role: "Warnings" },
      { name: "Muted", hex: "#6b7280", role: "Secondary text" },
      { name: "Line", hex: "#e5e5e5", role: "Border" },
      { name: "Dark text", hex: "#e8e8e8", role: "Text on dark" },
    ],
    fonts: ["Geist", "Geist Mono"],
    notes: ["Radius 10px"],
  },
  opendrift: {
    palette: [
      { name: "Paper", hex: "#f8f5ee", role: "Light background" },
      { name: "Ink", hex: "#190f0a", role: "Light text" },
      { name: "Red", hex: "#d40924", role: "Primary" },
      { name: "Coral", hex: "#f94144", role: "Tier accent" },
      { name: "Lime", hex: "#9dda4f", role: "Tier accent" },
      { name: "Violet", hex: "#9d5bf4", role: "Tier accent" },
      { name: "Dark ground", hex: "#0c0603", role: "Dark background" },
      { name: "Dark primary", hex: "#ff5050", role: "Primary on dark" },
    ],
    fonts: ["Syne", "DM Sans", "Geist Mono"],
    notes: ["Radius 8px"],
  },
  "circus-connect": {
    palette: [
      { name: "Stage", hex: "#f9f9f7", role: "Light background" },
      { name: "On stage", hex: "#141317", role: "Light text" },
      { name: "Brand red", hex: "#d63a22", role: "Primary" },
      { name: "Brand gold", hex: "#ffb23e" },
      { name: "Brand purple", hex: "#6a3fc8" },
      { name: "Brand teal", hex: "#17734d" },
      { name: "Brand pink", hex: "#b0266b" },
      { name: "Dark stage", hex: "#0f0e12", role: "Dark background" },
    ],
    fonts: ["Bricolage Grotesque", "Geist", "Geist Mono"],
    notes: ["Card radius 14px", "Control radius 10px"],
  },
  mymultisig: {
    palette: [
      { name: "Background", hex: "oklch(16% .008 55)", role: "Dark ground" },
      { name: "Card", hex: "oklch(20.5% .01 55)", role: "Surface" },
      { name: "Foreground", hex: "oklch(96% .005 75)", role: "Text" },
      { name: "Primary", hex: "oklch(68.6% .207 41.1)", role: "Orange accent" },
      { name: "Amber", hex: "oklch(76.9% .188 70)", role: "Warnings" },
    ],
    fonts: ["Bricolage Grotesque", "Instrument Sans", "JetBrains Mono"],
    notes: ["Light and dark themes", "Radius 10px"],
  },
  chaptrly: {
    palette: [
      { name: "Ink", hex: "#17142b", role: "Text" },
      { name: "Page", hex: "#f3f2f8", role: "Background" },
      { name: "Teal", hex: "#0f766e", role: "Primary" },
      { name: "Coral", hex: "#ff6b4a", role: "Calls to action" },
      { name: "Sunshine", hex: "#ffc83d", role: "Stage card" },
      { name: "Lilac", hex: "#cdbdff", role: "Stage card" },
      { name: "Mint", hex: "#99f6e4", role: "Stage card" },
      { name: "Sky", hex: "#bfe3ff", role: "Stage card" },
      { name: "Night", hex: "#1d1b2d", role: "Dark background" },
    ],
    fonts: ["Literata", "Bricolage Grotesque", "Geist"],
    notes: ["Radius 8px"],
  },
  channlize: {
    palette: [
      { name: "Paper", hex: "#fcfdff", role: "Background" },
      { name: "Paper 2", hex: "#f4f7fb", role: "Surface" },
      { name: "Ink", hex: "#121b29", role: "Text" },
      { name: "Blue", hex: "#2879dc", role: "Brand" },
      { name: "Amber", hex: "#e79700" },
      { name: "Emerald", hex: "#23ac74" },
      { name: "Violet", hex: "#906ae5" },
      { name: "Rose", hex: "#eb596e" },
    ],
    fonts: ["Geist", "Geist Mono"],
    notes: ["Radius 8px"],
  },
  payxor: {
    palette: [
      { name: "Background", hex: "#f7f8fa" },
      { name: "Foreground", hex: "#0f172a", role: "Text" },
      { name: "Accent", hex: "#2563eb", role: "Primary" },
      { name: "Line", hex: "#e3e7ee", role: "Border" },
      { name: "Dark ground", hex: "#0b0f17", role: "Dark background" },
      { name: "Dark surface", hex: "#111723" },
      { name: "Dark accent", hex: "#60a5fa", role: "Primary on dark" },
    ],
    fonts: ["Geist", "Geist Mono"],
    notes: ["Radius 8px"],
  },
  "eternal-mint": {
    palette: [
      { name: "White", hex: "#ffffff", role: "Background" },
      { name: "Ink", hex: "#15171c", role: "Text" },
      { name: "Surface", hex: "#f1f2f4", role: "Surface" },
      { name: "Button blue", hex: "#1e58fc", role: "Main button" },
      { name: "Blue", hex: "#1a4be0", role: "Primary" },
      { name: "Dark ground", hex: "#14161a", role: "Dark background" },
      { name: "Dark surface", hex: "#21242a" },
      { name: "Dark blue", hex: "#8fabff", role: "Primary on dark" },
    ],
    fonts: ["Geist", "Geist Mono", "Manrope"],
    notes: ["Radius 14px", "Light and dark themes"],
  },
  "ai3-info": {
    palette: [
      { name: "Black", hex: "#000000", role: "Background" },
      { name: "Paper", hex: "#050810", role: "Surface" },
      { name: "Foreground", hex: "#c4d2fa", role: "Text" },
      { name: "Muted", hex: "#9caed3", role: "Secondary text" },
      { name: "Line", hex: "#26334e", role: "Border" },
      { name: "Accent", hex: "#9db5ff" },
      { name: "Mint", hex: "#90e4c3" },
      { name: "Ember", hex: "#e0905a" },
    ],
    fonts: ["Geist"],
    notes: ["Dark only"],
  },
  fileonchain: {
    palette: [
      { name: "Paper", hex: "#faf9f6", role: "Background" },
      { name: "Ink", hex: "#0b0d12", role: "Text" },
      { name: "Blue", hex: "#1652e0", role: "Primary" },
      { name: "Orange", hex: "#c2410c", role: "Accent" },
      { name: "Pass", hex: "#2dd4bf", role: "Verified (dark)" },
      { name: "Fail", hex: "#f87171", role: "Failed (dark)" },
      { name: "Warn", hex: "#fbbf24", role: "Warning (dark)" },
      { name: "Dark ground", hex: "#0f1218", role: "Dark background" },
    ],
    fonts: ["Instrument Serif", "Geist"],
    notes: ["Radius 6, 10 and 16px"],
  },
  "collage-of-myself": {
    palette: [
      { name: "Black", hex: "#000000", role: "Background" },
      { name: "White", hex: "#ffffff", role: "Text" },
    ],
    fonts: ["Roboto"],
    notes: ["Lets the artwork carry the colour"],
  },
  "plantswap-finance": {
    palette: [
      { name: "White", hex: "#ffffff", role: "Background" },
      { name: "Forest", hex: "#2b6e37", role: "Text, headings, buttons" },
      { name: "Leaf", hex: "#399349", role: "Illustration green" },
      { name: "Meadow", hex: "#71be63", role: "Gradient end" },
      { name: "Bark", hex: "#4d2419", role: "Illustration outline" },
    ],
    fonts: ["Kanit"],
    notes: ["White to green gradient at 140°"],
  },
};

const npm = (name: string) => `https://www.npmjs.com/package/${name}`;

/** Published packages (registry versions) or, for repos without any, the key dependencies from package.json. */
const projectPackages: Record<string, Packages> = {
  opendrift: {
    items: [{ name: "@opendrift/sdk", version: "0.1.3", href: npm("@opendrift/sdk"), text: "Official SDK: one API key, ranked responses with probability scores." }],
  },
  channlize: {
    title: "npm packages, all MIT",
    items: [
      { name: "@channlize/react", version: "0.11.0", href: npm("@channlize/react"), text: "React components for the chat widget." },
      { name: "@channlize/core", version: "0.11.0", href: npm("@channlize/core"), text: "TypeScript API wrapper for the platform." },
      { name: "@channlize/mcp", version: "0.11.0", href: npm("@channlize/mcp"), text: "MCP server for AI agent integration." },
      { name: "@channlize/skills", version: "0.11.0", href: npm("@channlize/skills"), text: "Agent Skills with an installer CLI and prompt library." },
    ],
  },
  payxor: {
    title: "npm packages, all MIT",
    items: [
      { name: "@payxor/sdk", version: "0.1.2", href: npm("@payxor/sdk"), text: "TypeScript SDK for payments and entitlements." },
      { name: "@payxor/react", version: "0.1.2", href: npm("@payxor/react"), text: "React hooks and components." },
      { name: "@payxor/types", version: "0.1.2", href: npm("@payxor/types"), text: "Shared TypeScript types." },
      { name: "@payxor/mcp-client", version: "0.1.2", href: npm("@payxor/mcp-client"), text: "MCP server for quotes, balances and entitlements." },
      { name: "@payxor/mcp-admin", version: "0.1.2", href: npm("@payxor/mcp-admin"), text: "MCP server for apps, products and quotes." },
    ],
  },
  mymultisig: {
    title: "npm packages, all MIT",
    items: [
      { name: "mymultisig-contract", version: "0.5.2", href: npm("mymultisig-contract"), text: "The Solidity multisig contract, built on OpenZeppelin 5." },
      { name: "mymultisig-sdk", version: "0.1.0", href: npm("mymultisig-sdk"), text: "Create, propose, sign and execute from scripts and agents." },
      { name: "mymultisig-cli", version: "0.1.0", href: npm("mymultisig-cli"), text: "Command line, with --json output for agents." },
      { name: "mymultisig-mcp", version: "0.1.3", href: npm("mymultisig-mcp"), text: "MCP server for AI agents." },
    ],
  },
  "autonomys-auto-sdk": {
    title: "npm packages in the monorepo",
    items: [
      { name: "@autonomys/auto-utils", version: "1.8.0", href: npm("@autonomys/auto-utils"), text: "Core helpers for wallets and connections." },
      { name: "@autonomys/auto-consensus", version: "1.8.0", href: npm("@autonomys/auto-consensus"), text: "Consensus layer functions." },
      { name: "@autonomys/auto-dag-data", version: "1.8.0", href: npm("@autonomys/auto-dag-data"), text: "IPLD DAG preparation." },
      { name: "@autonomys/auto-drive", version: "1.8.0", href: npm("@autonomys/auto-drive"), text: "Auto-Drive API client." },
      { name: "@autonomys/auto-xdm", version: "1.8.0", href: npm("@autonomys/auto-xdm"), text: "Cross-domain token transfers." },
      { name: "@autonomys/auto-files", version: "1.8.0", href: npm("@autonomys/auto-files"), text: "File handling." },
      { name: "@autonomys/auto-agents", version: "1.8.0", href: npm("@autonomys/auto-agents"), text: "Agent tooling." },
      { name: "@autonomys/auto-wallet", version: "1.8.0", href: npm("@autonomys/auto-wallet"), text: "Framework-agnostic wallet connection core." },
      { name: "@autonomys/auto-wallet-react", version: "1.8.0", href: npm("@autonomys/auto-wallet-react"), text: "React wallet connection components." },
      { name: "@autonomys/auto-design-system", version: "1.8.0", href: npm("@autonomys/auto-design-system"), text: "The Autonomys design system." },
      { name: "@autonomys/auto-mcp-servers", version: "1.8.0", href: npm("@autonomys/auto-mcp-servers"), text: "MCP servers for the network." },
    ],
  },
  "eternal-mint": {
    title: "Key dependencies",
    items: [
      { name: "next", version: "^16.1.1", text: "App framework, with React ^19.2.3." },
      { name: "wagmi", version: "^3.0.0", text: "Wallet and contract hooks, with viem ^2.21 and ethers ^6.13." },
      { name: "@rainbow-me/rainbowkit", version: "^2.2.0", text: "Wallet connect modal." },
      { name: "@autonomys/auto-drive", version: "^1.6.5", href: npm("@autonomys/auto-drive"), text: "Uploads the image and metadata." },
      { name: "@tanstack/react-query", version: "^5.59.15", text: "Data fetching." },
      { name: "@graphprotocol/graph-cli", version: "0.98.1", text: "Subgraph that indexes the mints." },
      { name: "tailwindcss", version: "^4", text: "Styling." },
    ],
  },
  "ai3-info": {
    title: "Key dependencies",
    items: [
      { name: "next", version: "16.4.6", text: "App framework, with React ^19.2." },
      { name: "three", version: "^0.187.0", text: "3D engine." },
      { name: "@react-three/fiber", version: "^9.3.0", text: "React renderer for three, with @react-three/drei ^10." },
      { name: "@autonomys/auto-consensus", version: "^1.6.9", href: npm("@autonomys/auto-consensus"), text: "Live chain readings." },
      { name: "zustand", version: "^5.0.0", text: "State." },
      { name: "@vercel/kv", version: "^3.0.0", text: "Short-lived cache for the readings." },
      { name: "@playwright/test", version: "^1.63.0", text: "End-to-end tests." },
    ],
  },
  "astral-block-explorer": {
    title: "Key dependencies (explorer)",
    items: [
      { name: "next", version: "^14.2.26", text: "App framework, with React ^18.3." },
      { name: "@apollo/client", version: "^3.13.5", text: "GraphQL client, with graphql-ws for subscriptions." },
      { name: "@autonomys/auto-consensus", version: "^1.4.18", href: npm("@autonomys/auto-consensus"), text: "Chain access, alongside auto-drive, auto-utils and auto-xdm." },
      { name: "@polkadot/extension-dapp", version: "^0.46.7", text: "Wallet extensions." },
      { name: "@nivo/*", version: "^0.88.0", text: "Charts, with d3 ^7." },
      { name: "next-auth", version: "^4.24.11", text: "Authentication." },
      { name: "zod", version: "^3.24.2", text: "Validation." },
    ],
  },
  fileonchain: {
    title: "Key dependencies (hackathon app)",
    items: [
      { name: "next", version: "14.2.3", text: "App framework, with React 18." },
      { name: "@polkadot/api", version: "^11.2.1", text: "Chain access, with extension-dapp and keyring." },
      { name: "@ipld/car", version: "^5.3.0", text: "CAR archives, with @ipld/dag-cbor ^9.2." },
      { name: "multiformats", version: "^13.1.0", text: "Content identifiers." },
    ],
  },
  "collage-of-myself": {
    title: "Contract toolchain",
    items: [
      { name: "hardhat", version: "~3.23.0", text: "Build and test, next to a Foundry config." },
      { name: "@openzeppelin/contracts", version: "5.6.1", text: "Contract base, with the upgradeable variant." },
      { name: "@openzeppelin/hardhat-upgrades", version: "^4", text: "Upgradeable deployments." },
      { name: "solidity-coverage", version: "^0.8.2", text: "Coverage, with hardhat-gas-reporter ^2." },
      { name: "solhint", version: "^6", text: "Linting." },
    ],
  },
  "golf-alpine": {
    title: "Key dependencies",
    items: [
      { name: "react", version: "^19", text: "UI, built with Create React App (react-scripts ^5)." },
      { name: "react-router-dom", version: "^7", text: "Routing." },
      { name: "styled-components", version: "^6", text: "Styling." },
      { name: "react-datepicker", version: "^9", text: "Tee time picker." },
      { name: "@emailjs/browser", version: "^5", text: "Booking emails." },
      { name: "react-pdf", version: "^11", text: "Scorecards." },
    ],
  },
};

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  const base = projectDetails[slug];
  const design = projectDesigns[slug];
  const packages = projectPackages[slug];
  if (!design && !packages) return base;
  return { ...base, ...(design && { design }), ...(packages && { packages }) };
}

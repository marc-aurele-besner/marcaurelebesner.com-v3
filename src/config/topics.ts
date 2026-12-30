import { getNotesForTopic } from "@/config/notes";
import type { FaqEntry } from "@/utils/jsonld";

export interface TopicSection {
  heading: string;
  /** Paragraphs in inline Markdown: `code` and [links](/path) are rendered. */
  paragraphs: string[];
  points?: string[];
}

export interface TopicData {
  slug: string;
  /** Page heading. */
  name: string;
  /** Label for filter buttons, when the name is too long for one. */
  shortName?: string;
  /** Search title. */
  seoTitle: string;
  description: string;
  /** Direct answer shown under the heading. */
  intro: string;
  /** ISO-8601 month (YYYY-MM) of the last meaningful change. */
  updatedAt: string;
  sections: TopicSection[];
  /** Case studies that back the page, with what each one shows about the topic. */
  work: { slug: string; text: string }[];
  /** Experience slugs where the skill was used. */
  roles: string[];
  faqs: FaqEntry[];
}

/** Areas of work, each backed by shipped projects, published packages or roles. */
export const topics: TopicData[] = [
  {
    slug: "ai-product-engineering",
    name: "AI product engineering",
    seoTitle: "AI product engineering: LLM products I have shipped",
    description:
      "AI products built by Marc-Aurèle Besner: ranked LLM answers, multi-step book writing and signed evidence of agent runs, with the design choices behind them.",
    intro:
      "I build products on top of language models and take them from prototype to production. OpenDrift, Chaptrly and FileOnChain each deal with a different weakness of AI output: sameness, quality over a long text, and trust.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "More than one answer",
        paragraphs: [
          "A model gives its most typical answer by default. [OpenDrift](/projects/opendrift) asks for several answers with an estimated probability for each, and ranks them from conventional to unusual. The method is called Verbalized Sampling, and the product's blog explains [how it works](https://opendrift.app/blog/how-verbalized-sampling-works).",
          "Models do not always follow an output format, so the SDK includes fallbacks for replies that ignore it. The function that sends the request is a parameter, which lets the same code run against the OpenDrift API or a provider you call yourself.",
        ],
      },
      {
        heading: "Long work, in reviewed steps",
        paragraphs: [
          "One prompt cannot write a good book. [Chaptrly](/projects/chaptrly) splits the job into an outline, chapters, eight review passes and an export formatted for Amazon KDP.",
          "The author chooses how much the AI does, and every change is kept in an edit history. The same structure suits other long tasks: small steps, a check after each one, and a person who can step in.",
        ],
      },
      {
        heading: "Evidence of what an agent did",
        paragraphs: [
          "When an agent produces a report or a deployment, someone may later need to know what ran and whether the result was changed. [FileOnChain](/projects/fileonchain) records an agent run as a signed evidence file that anyone can check locally.",
          "Prompts and tool data are stored as hashes by default, so the record can be shared without exposing them. The [agent evidence page](https://fileonchain.org/agent-evidence) describes the format.",
        ],
      },
      {
        heading: "Questions to ask before launch",
        paragraphs: ["A short checklist for any product built on a language model:"],
        points: [
          "What happens when the model ignores the format, times out or refuses?",
          "Who pays for each request, and what stops one user from running up the bill?",
          "Which actions need a person to approve them?",
          "Can the team change the model without rewriting the product?",
        ],
      },
    ],
    work: [
      { slug: "opendrift", text: "Ranked answers from many models, as an app, an SDK and an API." },
      { slug: "chaptrly", text: "A book pipeline with outlines, chapters, reviews and export." },
      { slug: "fileonchain", text: "Signed, portable evidence of AI agent runs." },
    ],
    roles: ["antler-labs"],
    faqs: [
      {
        question: "What does an AI product engineer do?",
        answer:
          "Builds the whole product around a model: the interface, the prompts and parsing, error handling, cost limits, storage and deployment. Training models is usually a different job.",
      },
      {
        question: "Can you help with an AI prototype that already exists?",
        answer:
          "Yes. I work on AI products from prototype to production, either as an advisor or hands-on. If the main problem is code written by AI tools, VibeInProd is the service I run for that.",
      },
    ],
  },
  {
    slug: "mcp-servers",
    name: "MCP servers",
    seoTitle: "MCP server development: servers I have built",
    description:
      "Model Context Protocol servers built by Marc-Aurèle Besner for payments, multisig wallets and customer support, with the npm packages and design choices.",
    intro:
      "I build Model Context Protocol (MCP) servers that let AI agents use a product safely. Four are published on npm, covering stablecoin payments, multisig wallets and customer support.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "What is published",
        paragraphs: ["Each server ships as an npm package under the MIT license, next to the SDK of the same product."],
        points: [
          "[mymultisig-mcp](https://www.npmjs.com/package/mymultisig-mcp) lets an agent inspect multisig wallets, decode requests, propose transactions, sign and execute.",
          "[@payxor/mcp-client](https://www.npmjs.com/package/@payxor/mcp-client) returns signed payment quotes and checks balances, allowances and entitlements.",
          "[@payxor/mcp-admin](https://www.npmjs.com/package/@payxor/mcp-admin) manages apps, products and quotes.",
          "[@channlize/mcp](https://www.npmjs.com/package/@channlize/mcp) connects agents to the Channlize support platform.",
        ],
      },
      {
        heading: "How I design them",
        paragraphs: [
          "Reading and writing are different risks, so they are separated. PayXor splits them into a client server and an admin server. MyMultisig keeps one server and adds a read-only mode that registers no write tools.",
          "Tools that change something carry MCP annotations such as `destructiveHint`, and an execution is simulated before it is sent. Annotations are only hints to the client, so the real limit has to sit where the agent cannot change it. For a multisig, that is the on-chain approval threshold.",
          "I wrote up the full set of controls in [MCP server safety for a multisig wallet](/writing/mcp-server-wallet-safety).",
        ],
      },
      {
        heading: "MCP next to an SDK",
        paragraphs: [
          "Each of these servers sits next to a typed SDK. MyMultisig, PayXor and Channlize publish both, so a script and an agent work with the same product operations.",
        ],
      },
    ],
    work: [
      { slug: "mymultisig", text: "An MCP server, a CLI and an SDK over the same multisig contracts." },
      { slug: "payxor", text: "Separate client and admin MCP servers for a payment system." },
      { slug: "channlize", text: "An MCP server and Agent Skills beside the React SDK." },
      { slug: "fileonchain", text: "An MCP server for anchoring and looking up evidence, in the open-source monorepo." },
    ],
    roles: ["antler-labs"],
    faqs: [
      {
        question: "What is an MCP server?",
        answer:
          "It is a program that exposes tools, resources and prompts to AI applications through the Model Context Protocol. Clients such as Claude, Cursor and VS Code can then call those tools without a custom integration for each one.",
      },
      {
        question: "Can an AI agent move funds through these servers?",
        answer:
          "With mymultisig-mcp, an agent that holds an owner key can sign and execute, but only once enough owners have approved. The PayXor client server returns quotes and checks entitlements; none of its documented tools sends a payment.",
      },
    ],
  },
  {
    slug: "smart-contracts",
    name: "Solidity smart contracts",
    shortName: "Smart contracts",
    seoTitle: "Solidity smart contract engineering: wallets, payments, staking",
    description:
      "Solidity work by Marc-Aurèle Besner since 2021: multisig wallets, stablecoin payments, staking, DAOs and NFTs, tested with Hardhat and Foundry.",
    intro:
      "I have written Solidity since 2021, for my own products and for Gluwa, Oamo and Autonomys. The work covers multisig wallets, stablecoin payments, staking, DAOs and NFTs.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "Wallets and signatures",
        paragraphs: [
          "The [MyMultisig contract](https://www.npmjs.com/package/mymultisig-contract) is an open-source multisig wallet built on OpenZeppelin. Owners approve with EIP-712 signatures, so only the final transaction pays gas.",
          "It supports EIP-1271, which lets the wallet sign as a contract and lets one wallet own another. The extended version adds optional timelocks, transaction guards, daily allowances, modules and ERC-4337 v0.7 support.",
          "Signature handling is where small mistakes matter most. [This note](/writing/eip-1271-signature-replay) explains one replay problem in detail and how version 0.5.2 closed it.",
        ],
      },
      {
        heading: "Payments and entitlements",
        paragraphs: [
          "PayXor accepts stablecoin payments. It is in testnet beta on Ethereum Sepolia and built for seven EVM networks. The backend signs each price as EIP-712 typed data and the contract unlocks access after payment. The pattern is described in [EIP-712 signed quotes](/writing/eip-712-signed-quotes).",
        ],
      },
      {
        heading: "Testing and tooling",
        paragraphs: [
          "The MyMultisig contracts are tested with both Hardhat and Foundry, and I used the two together at Gluwa. The setup is described in [using Hardhat and Foundry in the same repository](/writing/hardhat-and-foundry-together). I also maintain two open-source tools for that workflow.",
        ],
        points: [
          "[hardhat-awesome-cli](https://github.com/marc-aurele-besner/hardhat-awesome-cli) is an interactive command line for running Hardhat tests, scripts and deployments.",
          "[foundry-test-utility](https://github.com/marc-aurele-besner/foundry-test-utility) is a set of test helpers for Foundry.",
        ],
      },
      {
        heading: "Addresses and account abstraction",
        paragraphs: [
          "MyMultisig wallets can be created with CREATE2, so a wallet can have [the same address on several chains](/writing/create2-multisig-address) and the app can show it before deployment.",
          "The extended wallet also accepts ERC-4337 operations. Public bundlers restrict what a wallet may read, which affects [multisigs owned by other contracts](/writing/erc-4337-multisig-contract-owners).",
        ],
      },
    ],
    work: [
      { slug: "mymultisig", text: "Multisig wallet contracts with EIP-712 approvals and EIP-1271 support." },
      { slug: "payxor", text: "Payment and entitlement contracts for EVM networks." },
      { slug: "eternal-mint", text: "ERC-1155 tokens whose image and metadata are stored on-chain." },
      { slug: "oamo", text: "Rewards and profile contracts." },
    ],
    roles: ["gluwa", "oamo", "autonomys", "indigo", "self-directed"],
    faqs: [
      {
        question: "Are the MyMultisig contracts audited?",
        answer:
          "No. They are open source and tested with Hardhat and Foundry, but they are in beta and have not been professionally audited. The site and the repository both say so.",
      },
      {
        question: "Do you review existing contracts?",
        answer:
          "Yes. Contract architecture and review are part of my advisory work, including security practices, gas use and upgrade patterns.",
      },
    ],
  },
  {
    slug: "ai-coding-agents",
    name: "Tooling for AI coding agents",
    shortName: "AI coding agents",
    seoTitle: "Tools for AI coding agents: skills, repo scoring, code audits",
    description:
      "How Marc-Aurèle Besner makes repositories work with Claude Code, Cursor, Codex and Copilot: open-source skills, repository scoring and audits of AI-written code.",
    intro:
      "I build tools that make AI coding agents more reliable: a library of 161 reusable skills, a scanner that scores how ready a repository is, and a service that cleans up AI-written code.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "Give the agent instructions it can use",
        paragraphs: [
          "An agent does not know how a team triages dependency updates or what \"fix CI\" means in its repository. [Skillable](/projects/skillable) packages those routines as `SKILL.md` files that Claude Code, Cursor, Codex and GitHub Copilot can load.",
          "Changes arrive as a branch and a pull request, so a person still reviews them. The expert and persona reviews are read-only.",
          "Every installed skill also takes up context. I measured that cost in [what 161 Agent Skills cost in context](/writing/agent-skills-context-cost).",
        ],
      },
      {
        heading: "Measure whether a repository is ready",
        paragraphs: [
          "[RepoVitals](/projects/repovitals) scans a public GitHub repository and returns a score from 0 to 100. Its rules check things such as:",
        ],
        points: [
          "whether there is an agent instruction file at the root, with build, test and lint commands;",
          "whether the documented commands exist in the project;",
          "whether instruction files contradict each other or exceed a token budget;",
          "whether agent settings expose secrets or grant overly broad permissions.",
        ],
      },
      {
        heading: "Repair code that agents already wrote",
        paragraphs: [
          "AI-written codebases tend to collect duplication, dead code and tests that fail at random. [VibeInProd](/projects/vibeinprod) audits those codebases for seed to Series A startups and can do the cleanup. Offers and prices are on [vibeinprod.com](https://vibeinprod.com/services).",
        ],
      },
    ],
    work: [
      { slug: "skillable", text: "161 open-source Agent Skills, installed with one command." },
      { slug: "repovitals", text: "Scores a repository for coding agents and lists the fixes." },
      { slug: "vibeinprod", text: "Audits and stabilizes AI-written codebases." },
    ],
    roles: ["antler-labs"],
    faqs: [
      {
        question: "What is an Agent Skill?",
        answer:
          "It is a folder with a SKILL.md file: a name, a short description and step-by-step instructions. The agent reads only the description until a request matches, then loads the full instructions.",
      },
      {
        question: "What should an AGENTS.md or CLAUDE.md file contain?",
        answer:
          "At minimum, the commands to build, test and lint, where things live in the project, and how the agent should check its own work. Keep it short and specific, and remove advice the model follows anyway.",
      },
    ],
  },
  {
    slug: "typescript-sdks",
    name: "TypeScript SDKs and developer tools",
    shortName: "SDKs and dev tools",
    seoTitle: "TypeScript SDK development: packages published on npm",
    description:
      "TypeScript SDKs, React packages and command-line tools by Marc-Aurèle Besner, from the Autonomys Auto-SDK to PayXor, Channlize, OpenDrift and MyMultisig.",
    intro:
      "I design and publish TypeScript SDKs, React packages and command-line tools. They cover blockchain access, payments, customer support, LLM sampling and multisig wallets.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "SDKs on npm",
        paragraphs: ["The full list, with versions and repositories, is on the [open source page](/open-source)."],
        points: [
          "Autonomys Auto-SDK is a monorepo of packages for wallets, consensus, storage and cross-domain transfers. I am one of its main contributors.",
          "[@opendrift/sdk](https://www.npmjs.com/package/@opendrift/sdk) returns several ranked responses to one prompt, with probability scores.",
          "[@payxor/sdk](https://www.npmjs.com/package/@payxor/sdk) requests signed quotes, pays and checks entitlements, on top of viem.",
          "[@channlize/react](https://www.npmjs.com/package/@channlize/react) adds a chat widget whose conversations are answered in Slack.",
          "[mymultisig-sdk](https://www.npmjs.com/package/mymultisig-sdk) creates, proposes, signs and executes multisig transactions from scripts.",
        ],
      },
      {
        heading: "How they are built",
        paragraphs: [
          "The Auto-SDK was written for developers without a deep understanding of blockchains, so common tasks are plain functions and the chain details stay underneath.",
          "Layers stay separate. PayXor and Channlize both split a core client from the React package, so a server or a script does not pull in React.",
        ],
      },
      {
        heading: "Command-line tools",
        paragraphs: [
          "[mymultisig-cli](https://www.npmjs.com/package/mymultisig-cli) prints readable output by default and JSON with `--json`, which makes the same command usable by a person, a script or an agent. [hardhat-awesome-cli](https://github.com/marc-aurele-besner/hardhat-awesome-cli) gives Hardhat projects an interactive menu.",
        ],
      },
    ],
    work: [
      { slug: "autonomys-auto-sdk", text: "The TypeScript SDK for building on the Autonomys Network." },
      { slug: "opendrift", text: "An SDK and REST endpoint for ranked LLM responses." },
      { slug: "payxor", text: "A core SDK, a React package and shared types." },
      { slug: "channlize", text: "A React SDK for website chat, with a core client." },
      { slug: "mymultisig", text: "An SDK and a CLI for multisig wallets." },
    ],
    roles: ["antler-labs", "autonomys"],
    faqs: [
      {
        question: "Which SDKs has Marc-Aurèle Besner worked on?",
        answer:
          "The Autonomys Auto-SDK as a main contributor, and the OpenDrift, PayXor, Channlize and MyMultisig SDKs. All are written in TypeScript and published on npm.",
      },
      {
        question: "Can you build an SDK for an existing API?",
        answer:
          "Yes. SDK and developer tooling work is one of my advisory services, either as a review of an existing package or as hands-on development.",
      },
    ],
  },
  {
    slug: "nextjs-development",
    name: "Next.js and React applications",
    shortName: "Next.js and React",
    seoTitle: "Next.js and React development: apps in production",
    description:
      "Next.js and React work by Marc-Aurèle Besner: a block explorer moved from a single-page app, 3D dashboards, a React chat SDK and search-friendly rendering.",
    intro:
      "I use Next.js and React for most of the products I ship, from the Autonomys Network block explorer to small 3D dashboards. This page also covers server-rendered HTML, which is what search engines, AI agents and slow phones receive first.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "From a single-page app to Next.js",
        paragraphs: [
          "At Autonomys I owned the migration of the [Astral block explorer](/projects/astral-block-explorer) from a React single-page app to Next.js. It read indexed chain data through GraphQL with Apollo Client.",
        ],
      },
      {
        heading: "3D that still works as a page",
        paragraphs: [
          "[AI3.info](/projects/ai3-info) shows live network figures in a React Three Fiber scene. The same figures are in the page as plain HTML, so the site works without WebGL and can be read by a crawler.",
        ],
      },
      {
        heading: "React as a product",
        paragraphs: [
          "[Channlize](/projects/channlize) ships as a React package that adds a chat widget to a website. A separate core client keeps React out of servers and scripts that do not need it.",
        ],
      },
      {
        heading: "Pages that can be read without JavaScript",
        paragraphs: [
          "This site is a Next.js App Router project, and its [source is public](https://github.com/marc-aurele-besner/marcaurelebesner.com-v3). I wrote down what I learned from making it readable to search engines and AI agents:",
        ],
        points: [
          "[How `loading.tsx` can hide static content](/writing/nextjs-loading-hidden-html), with measurements from two builds.",
          "[SEO regression tests in CI](/writing/seo-regression-tests-nextjs) that check the final HTML of every page.",
          "[llms.txt and Markdown pages](/writing/nextjs-llms-txt-markdown) generated from the same data as the site.",
        ],
      },
    ],
    work: [
      { slug: "astral-block-explorer", text: "A production explorer moved from a React single-page app to Next.js." },
      { slug: "ai3-info", text: "Live network figures in 3D, with an HTML version." },
      { slug: "circus-connect", text: "A community knowledge base in English and French." },
      { slug: "channlize", text: "A React SDK and the product behind it." },
    ],
    roles: ["antler-labs", "autonomys", "oamo"],
    faqs: [
      {
        question: "Is a static Next.js page always readable without JavaScript?",
        answer:
          "No. A loading.tsx file or a Suspense boundary can leave the content in a hidden element until JavaScript runs, even on a page generated at build time. Check the raw HTML of your longest pages.",
      },
      {
        question: "Can you move a React single-page app to Next.js?",
        answer:
          "Yes. I did this for the Astral block explorer at Autonomys, and I take on similar work as an advisor or hands-on engineer.",
      },
    ],
  },
  {
    slug: "blockchain-data",
    name: "Blockchain indexers, explorers and on-chain storage",
    shortName: "Blockchain data",
    seoTitle: "Blockchain indexers, block explorers and on-chain storage",
    description:
      "Indexing, block explorer and on-chain storage work by Marc-Aurèle Besner: the Astral explorer, SubQuery indexers, live network dashboards and IPLD data.",
    intro:
      "I build the systems that make chain data readable and the ones that store data on-chain. That includes the production indexers behind the Astral explorer at Autonomys.",
    updatedAt: "2026-12",
    sections: [
      {
        heading: "Indexers and explorers",
        paragraphs: [
          "At Autonomys I led the indexing systems behind [Astral](/projects/astral-block-explorer), the network's block explorer, and moved its frontend from a React single-page app to Next.js.",
          "SubQuery indexers covered consensus, domain, staking and leaderboard data. The data stack used PostgreSQL, Hasura for GraphQL and BullMQ for background tasks. Autonomys retired Astral in 2025 in favour of Subscan, and the archived code is still public.",
        ],
      },
      {
        heading: "Live network views",
        paragraphs: [
          "[AI3.info](/projects/ai3-info) reads the chain directly through the Auto-SDK and shows pledged storage, chain size and block height in a 3D scene. The same figures are available as plain HTML, so the page still works without WebGL.",
        ],
      },
      {
        heading: "Storing data on-chain",
        paragraphs: [
          "A token that points to a web server or an unpinned file can lose its image. [EternalMint](/projects/eternal-mint) uploads both the image and the metadata to the Autonomys Network and writes their content identifiers into an ERC-1155 token.",
          "[FileOnChain](/projects/fileonchain) takes the opposite default. Only a hash leaves the machine, and that hash is anchored on-chain so anyone can check later that a file or an AI-agent run was not changed.",
        ],
      },
    ],
    work: [
      { slug: "astral-block-explorer", text: "Block explorer, staking views and the indexers behind them." },
      { slug: "ai3-info", text: "Live network readings in a 3D interface." },
      { slug: "eternal-mint", text: "NFT images and metadata stored on-chain." },
      { slug: "fileonchain", text: "Hashes anchored on-chain as portable evidence." },
      { slug: "autonomys-auto-sdk", text: "Packages for IPLD data preparation and storage uploads." },
    ],
    roles: ["autonomys"],
    faqs: [
      {
        question: "What does a blockchain indexer do?",
        answer:
          "It reads blocks as they are produced and writes the useful parts to a database. An explorer or an app can then answer queries, such as an account's history, that would be slow or impossible to ask a node directly.",
      },
      {
        question: "Should a file be stored on-chain, or only its hash?",
        answer:
          "Store the hash if you only need to prove that a file existed and has not changed. Store the file itself when it must stay retrievable without depending on whoever published it.",
      },
    ],
  },
];

export function getTopicBySlug(slug: string): TopicData | undefined {
  return topics.find((topic) => topic.slug === slug);
}

export function getTopicsForProject(slug: string): TopicData[] {
  return topics.filter((topic) => topic.work.some((entry) => entry.slug === slug));
}

export function getTopicsForRole(slug: string): TopicData[] {
  return topics.filter((topic) => topic.roles.includes(slug));
}

/** How many projects, roles and notes back a topic. */
export function countEvidence(topic: TopicData): number {
  return topic.work.length + topic.roles.length + getNotesForTopic(topic.slug).length;
}

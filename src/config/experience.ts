export interface ExperiencePosition {
  title: string;
  startDate: string;
  endDate: string;
}

export interface ExperienceData {
  slug: string;
  title: string;
  company: string;
  location: string;
  type: "remote" | "onsite" | "hybrid";
  startDate: string;
  endDate: string;
  /**
   * ISO-8601 month (YYYY-MM) representing when the entry was last
   * meaningfully updated. Used by the sitemap to avoid resetting the
   * `lastModified` field on every deploy.
   */
  updatedAt: string;
  summary: string;
  description: string;
  highlights: string[];
  skills: string[];
  companyUrl?: string;
  /**
   * Distinct titles held at the same company, newest first. When set, each
   * position is shown with its own date range, matching how the role is
   * listed on LinkedIn. `title`, `startDate`, and `endDate` still describe
   * the whole tenure (latest title, first start, last end).
   */
  positions?: ExperiencePosition[];
  isWeb3: boolean;
  /** Shorter copy for the home page list; the fields above stay the full record. */
  listing?: ExperienceListing;
}

export interface ExperienceListing {
  summary: string;
  /** Extra context revealed with the hidden highlights. */
  context?: string;
  /** Overrides `highlights` on the home page. */
  highlights?: string[];
  /** Comma-separated stack line. */
  stack?: string;
  /** Overrides the location derived from `location` and `type`. */
  location?: string;
  /** Project slugs linked from the role. */
  relatedProjects?: string[];
  /** Shown in the compact "earlier" list without highlights. */
  earlier?: boolean;
}

export const experiences: ExperienceData[] = [
  {
    slug: "antler-labs",
    title: "Principal Product Engineer",
    company: "Antler Labs",
    location: "Remote",
    type: "remote",
    startDate: "Jun 2025",
    endDate: "Present",
    updatedAt: "2026-11",
    summary:
      "Architect and build production software across AI, developer tooling, infrastructure, and blockchain systems.",
    description:
      "Antler Labs is an independent product and engineering studio, not affiliated with the Antler venture firm. Own end-to-end product development at Antler Labs, from product definition and technical architecture through implementation, deployment, and iteration. Build multiple independent products spanning AI, developer tooling, infrastructure, and blockchain systems.",
    highlights: [
      "Shipped OpenDrift and PayXor, with LaCrew, FileOnChain, and Channlize in development",
      "Own end-to-end product development, from product definition and technical architecture through implementation, deployment, and iteration",
      "Built multiple independent products using TypeScript, Next.js, Node.js, PostgreSQL, Solidity, and modern cloud infrastructure",
    ],
    skills: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Solidity",
      "AI",
      "Cloud Infrastructure",
      "Developer Tooling",
    ],
    companyUrl: "https://antlerlabs.dev",
    isWeb3: true,
    listing: {
      summary: "Architect and build production software across AI, developer tooling, infrastructure and blockchain systems, owning each product from definition to deployment.",
      context: "Antler Labs is an independent product and engineering studio, not affiliated with the Antler venture firm.",
      highlights: [
        "Shipped OpenDrift and PayXor, with LaCrew, FileOnChain and Channlize in development",
        "Own end-to-end product development, from product definition and technical architecture through implementation, deployment and iteration",
        "Built multiple independent products using TypeScript, Next.js, Node.js, PostgreSQL, Solidity and modern cloud infrastructure",
      ],
      stack: "TypeScript, Next.js, Node.js, PostgreSQL, Solidity, AI, cloud infrastructure",
      relatedProjects: ["opendrift", "payxor", "fileonchain"],
    },
  },
  {
    slug: "autonomys",
    title: "Lead Product Engineer",
    company: "Autonomys Network",
    location: "Palo Alto, California, United States",
    type: "remote",
    startDate: "Apr 2024",
    endDate: "Jun 2025",
    updatedAt: "2026-11",
    summary:
      "Led design and implementation of production indexing systems, block explorer, developer SDKs, and EVM tooling for the Autonomys blockchain network.",
    description:
      "As a Senior Product Engineer, then Lead Product Engineer in the product team at Autonomys, I focused on hands-on development to build and enhance blockchain and Web3 solutions, ensuring performance, scalability, and usability for both end-users and developers.",
    highlights: [
      "Led design and implementation of production indexing systems powering the block explorer",
      "Owned migration of block explorer frontend from React SPA to Next.js",
      "Designed and implemented Solidity smart contracts for testnet tooling and stablecoin functionality",
      "Built developer SDKs to simplify chain interaction and improve onboarding",
      "Developed advanced explorer features including staking views and wallet integrations",
      "Prototyped on-chain permanent data storage using IPLD and DAG structures",
      "Led development of a custom MetaMask Snap for Substrate interaction",
      "Built EVM testnet tooling including web and Discord-based faucets",
    ],
    skills: [
      "Solidity",
      "TypeScript",
      "React",
      "Next.js",
      "Polkadot.js",
      "Python",
      "MetaMask Snap",
      "IPLD",
    ],
    companyUrl: "https://autonomys.xyz",
    positions: [
      {
        title: "Lead Product Engineer",
        startDate: "Apr 2025",
        endDate: "Jun 2025",
      },
      {
        title: "Senior Product Engineer",
        startDate: "Apr 2024",
        endDate: "Apr 2025",
      },
    ],
    isWeb3: true,
    listing: {
      summary: "Led production indexing systems, the block explorer, developer SDKs and EVM tooling for the Autonomys network.",
      context: "Hands-on development in the product team, building blockchain and Web3 tools with a focus on performance, scalability and usability for both end users and developers.",
      highlights: [
        "Led design and implementation of the production indexing systems powering the block explorer",
        "Owned the explorer frontend migration from a React SPA to Next.js",
        "Built developer SDKs to simplify chain interaction and improve onboarding",
        "Designed and implemented Solidity contracts for testnet tooling and stablecoin functionality",
        "Developed advanced explorer features including staking views and wallet integrations",
        "Prototyped on-chain permanent data storage using IPLD and DAG structures",
        "Led development of a custom MetaMask Snap for Substrate interaction",
        "Built EVM testnet tooling including web and Discord-based faucets",
      ],
      stack: "Solidity, TypeScript, React, Next.js, Polkadot.js, Python, MetaMask Snap, IPLD",
      relatedProjects: ["autonomys-auto-sdk", "astral-block-explorer"],
    },
  },
  {
    slug: "oamo",
    title: "Full-Stack Web3 Software Engineer",
    company: "Oamo",
    location: "Montreal, Quebec, Canada",
    type: "remote",
    startDate: "Mar 2023",
    endDate: "Apr 2024",
    updatedAt: "2024-04",
    summary:
      "Authored Solidity smart contracts for rewards and profiles, integrated decentralized data systems using Ceramic Network and Lit Protocol for encryption workflows.",
    description:
      "As a key member of an early-stage team at Oamo, I played a pivotal role in building two web applications: one customer-facing and one for internal use by organizations.",
    highlights: [
      "Authored Solidity smart contracts for rewards distribution and profile management",
      "Integrated decentralized data systems using Ceramic Network",
      "Implemented encryption workflows using Lit Protocol",
      "Designed decentralized identity flows using DIDs",
      "Implemented Sybil resistance and user reputation systems",
    ],
    skills: [
      "Solidity",
      "Web3",
      "Node.js",
      "React",
      "Next.js",
      "Lit Protocol",
      "Ceramic",
      "IPFS",
    ],
    companyUrl: "https://oamo.io",
    isWeb3: true,
    listing: {
      summary: "Authored Solidity contracts for rewards and profiles, and integrated decentralized data systems using Ceramic Network and Lit Protocol for encryption workflows.",
      context: "A key member of an early-stage team, building two web applications: one customer-facing and one for internal use by organizations.",
      highlights: [
        "Authored Solidity smart contracts for rewards distribution and profile management",
        "Integrated decentralized data systems using Ceramic Network",
        "Implemented encryption workflows using Lit Protocol",
        "Designed decentralized identity flows using DIDs",
        "Implemented Sybil resistance and user reputation systems",
      ],
      stack: "Solidity, Node.js, React, Next.js, Lit Protocol, Ceramic, IPFS",
    },
  },
  {
    slug: "gluwa",
    title: "Smart Contract Engineer",
    company: "Gluwa",
    location: "San Francisco, California, United States",
    type: "remote",
    startDate: "Feb 2022",
    endDate: "Jun 2023",
    updatedAt: "2023-06",
    summary:
      "Developed staking systems, DAOs, and multisig wallets. Built internal dashboards and automated reporting tools for contract interaction.",
    description:
      "Developed and tested smart contracts for financial applications including staking, DAOs, and multi-signature wallets using Solidity, Hardhat, and Foundry. Engineered tools to enhance smart contract interaction and efficiency for developers not specialized in Web3 technologies.",
    highlights: [
      "Developed staking systems, DAOs, and multisig wallets",
      "Built internal dashboards to simplify contract interaction for non-Web3 developers",
      "Developed automated reporting and transaction monitoring tools",
      "Contributed to security tooling for malicious transaction detection",
    ],
    skills: [
      "Solidity",
      "Smart Contracts",
      "Security",
      "Ethers.js",
      "React",
      "Ethereum",
    ],
    companyUrl: "https://gluwa.com",
    isWeb3: true,
    listing: {
      summary: "Developed staking systems, DAOs and multisig wallets, plus internal dashboards and automated reporting for contract interaction.",
      context: "Developed and tested smart contracts for financial applications with Solidity, Hardhat and Foundry, and built tools that made contracts usable by developers outside Web3.",
      highlights: [
        "Developed staking systems, DAOs and multisig wallets",
        "Built internal dashboards to simplify contract interaction for non-Web3 developers",
        "Developed automated reporting and transaction monitoring tools",
        "Contributed to security tooling for malicious transaction detection",
      ],
      stack: "Solidity, Security, Ethers.js, React, Ethereum",
    },
  },
  {
    slug: "indigo",
    title: "Blockchain Programming Instructor",
    company: "Indigo Blockchain School",
    location: "France",
    type: "remote",
    startDate: "Jan 2023",
    endDate: "Apr 2023",
    updatedAt: "2023-04",
    summary:
      "Led hands-on courses teaching smart contract development with Solidity, Hardhat, and Foundry. Guided students through NFT and marketplace implementations.",
    description:
      "Led a hands-on course on Blockchain Programming & Smart Contracts, teaching students how to write, test, and deploy smart contracts in Solidity using Hardhat and Foundry. This course was highly interactive, focusing on demonstrating coding techniques and engaging students in writing code collaboratively.",
    highlights: [
      "Guided students through the creation of NFT contracts",
      "Collaborated on developing functional NFT marketplaces",
      "Developed secure multi-signature contract implementations",
      "Taught essential skills including GitHub and peer code reviews",
    ],
    skills: [
      "Communication",
      "Ethereum",
      "Smart Contracts",
      "Online Teaching",
      "Solidity",
      "Blockchain",
    ],
    isWeb3: true,
    listing: {
      summary: "Taught hands-on smart contract development with Solidity, Hardhat and Foundry, guiding students through NFT and marketplace builds.",
      context: "A highly interactive course: live coding demonstrations, collaborative contract writing, testing and deployment.",
      highlights: [
        "Guided students through the creation of NFT contracts",
        "Collaborated on functional NFT marketplaces",
        "Developed secure multi-signature contract implementations",
        "Taught GitHub workflows and peer code review",
      ],
      stack: "Solidity, Ethereum, teaching",
    },
  },
  {
    slug: "self-directed",
    title: "Self-Directed Projects",
    company: "Independent",
    location: "Remote",
    type: "remote",
    startDate: "May 2021",
    endDate: "2022",
    updatedAt: "2023-01",
    summary:
      "Built multiple blockchain projects including a DeFi platform (PlantSwap Finance) and an NFT gallery with 3D web experience (Collage of Myself).",
    description:
      "Engaged in multiple self-directed projects focused on blockchain technology and web development, building practical experience with smart contracts, DeFi protocols, and creative Web3 applications.",
    highlights: [
      "Developed PlantSwap Finance, a DEX and farming DeFi platform forked from PancakeSwap v2",
      "Built and deployed smart contracts on Binance Smart Chain",
      "Created Collage of Myself, combining NFT smart contracts with a 3D web gallery using Three.js",
      "Implemented advanced staking, yield farming dashboards, and liquidity provider incentives",
    ],
    skills: [
      "Solidity",
      "TypeScript",
      "React",
      "React Three Fiber",
      "Hardhat",
      "Ethers.js",
      "DeFi",
    ],
    isWeb3: true,
    listing: {
      summary: "Built a DeFi platform (PlantSwap Finance) and an NFT gallery with a 3D web experience (Collage of Myself).",
      context: "Self-directed projects that built practical experience with smart contracts, DeFi protocols and creative Web3 applications.",
      highlights: [
        "Developed PlantSwap Finance, a DEX and farming platform forked from PancakeSwap v2",
        "Built and deployed smart contracts on Binance Smart Chain",
        "Created Collage of Myself, NFT contracts with a 3D web gallery in Three.js",
        "Implemented staking, yield farming dashboards and liquidity provider incentives",
      ],
      stack: "Solidity, TypeScript, React, React Three Fiber, Hardhat",
    },
  },
  {
    slug: "payfacto",
    title: "Technical Support Specialist",
    company: "PayFacto",
    location: "Montreal, Quebec, Canada",
    type: "remote",
    startDate: "Jun 2020",
    endDate: "Apr 2021",
    updatedAt: "2022-01",
    summary:
      "Provided technical support for POS software, enhanced PHP/SQL backend, and developed Zoho plugins to automate workflows.",
    description:
      "Provided technical support for the company's point of sale (POS) software, assisting both colleagues and customers in troubleshooting issues and optimizing the use of internal tools.",
    highlights: [
      "Enhanced PHP/SQL backend to streamline workflows and improve data management",
      "Developed multiple Zoho plugins to integrate tools into the support dashboard",
      "Automated routine tasks to reduce manual workflow steps and minimize errors",
    ],
    skills: [
      "PHP",
      "WordPress",
      "Node.js",
      "MySQL",
      "Zoho",
      "Plugin Development",
    ],
    isWeb3: false,
    listing: {
      summary: "POS software support; enhanced the PHP/SQL backend and built Zoho plugins that automated support workflows.",
      location: "Montreal",
      earlier: true,
    },
  },
  {
    slug: "youtube",
    title: "Content Creator",
    company: "YouTube",
    location: "Canada",
    type: "onsite",
    startDate: "Aug 2019",
    endDate: "Nov 2019",
    updatedAt: "2022-01",
    summary:
      "Created cryptocurrency news content 3-4 times weekly, learning video production, public speaking, and social media marketing.",
    description:
      "Cryptocurrency News Presenter creating educational content about cryptocurrency news and trends.",
    highlights: [
      "Created and published educational content 3-4 times a week",
      "Learned public speaking, video editing, light and sound engineering",
      "Managed camera operations, lighting, and audio configurations",
      "Executed self-promotion strategies across social media platforms",
    ],
    skills: [
      "Blockchain",
      "Video Editing",
      "Content Creation",
      "YouTube",
      "Public Speaking",
    ],
    isWeb3: false,
    listing: {
      summary: "Crypto news videos three to four times a week: production, lighting, sound, public speaking and promotion.",
      earlier: true,
    },
  },
];

/**
 * Look up an experience by its slug.
 *
 * @returns the matching experience, or `undefined` if none exists.
 */
export function getExperienceBySlug(slug: string): ExperienceData | undefined {
  return experiences.find((exp) => exp.slug === slug);
}

export interface AdjacentExperiences {
  /** Previous experience in the list, or `null` if `slug` is the first. */
  prev: ExperienceData | null;
  /** Next experience in the list, or `null` if `slug` is the last. */
  next: ExperienceData | null;
}

/**
 * Find the experiences that come immediately before and after the given slug
 * in the `experiences` array. Returns `{ prev: null, next: null }` when the
 * slug does not match any experience.
 */
export function getAdjacentExperiences(slug: string): AdjacentExperiences {
  const currentIndex = experiences.findIndex((exp) => exp.slug === slug);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: currentIndex > 0 ? experiences[currentIndex - 1] : null,
    next: currentIndex < experiences.length - 1 ? experiences[currentIndex + 1] : null,
  };
}

export type NoteBlock =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; code: string }
  | { type: "table"; head: string[]; rows: string[][] };

export interface NoteSection {
  heading: string;
  blocks: NoteBlock[];
}

export interface NoteData {
  slug: string;
  title: string;
  /** Search title, when the full title is too long for a result. */
  seoTitle?: string;
  description: string;
  /** The answer in two or three sentences, shown first. */
  summary: string;
  /** ISO-8601 dates (YYYY-MM-DD). Change `updated` only when the content changes. */
  published: string;
  updated: string;
  sections: NoteSection[];
  sources: { label: string; href: string }[];
  /** Project slugs the note draws on. */
  projects: string[];
  /** Topic slugs the note belongs to. */
  topics: string[];
}

const text = (value: string): NoteBlock => ({ type: "text", text: value });
const list = (...items: string[]): NoteBlock => ({ type: "list", items });
const code = (language: string, value: string): NoteBlock => ({ type: "code", language, code: value });

/** Technical notes, newest first. Text is inline Markdown: `code` and [links](/path). */
export const notes: NoteData[] = [
  {
    slug: "mcp-server-wallet-safety",
    title: "MCP server safety: letting an AI agent use a multisig wallet",
    seoTitle: "MCP server safety for AI agents that use a wallet",
    description:
      "Controls for an MCP server that can sign transactions: read-only mode, separate agent keys, chain allowlists, simulation, and an on-chain approval threshold.",
    summary:
      "Give the agent its own key, and set the wallet's approval threshold so that key can never act alone. Everything in the MCP server, such as read-only mode, scoped API keys, tool annotations and simulation, reduces mistakes. Only the on-chain threshold stops a compromised or confused agent.",
    published: "2026-12-23",
    updated: "2026-12-23",
    sections: [
      {
        heading: "What the agent can do",
        blocks: [
          text(
            "[mymultisig-mcp](https://www.npmjs.com/package/mymultisig-mcp) is the MCP server I built for MyMultisig. It lets Claude, Cursor or another MCP client work with multi-signature wallets. Its tools fall into two groups.",
          ),
          {
            type: "table",
            head: ["Group", "Tools", "Risk"],
            rows: [
              ["Read", "`whoami`, `list_networks`, `get_multisig`, `list_my_multisigs`, `list_requests`, `get_request`, `get_balances`, `predict_multisig_address`, `encode_function_call`", "Discloses information"],
              ["Write", "`create_multisig`, `propose_transaction`, `approve_request`, `execute_request`, `cancel_request`, `reset_request`", "Changes state or moves funds"],
            ],
          },
          text("The rest of this note is about keeping the second group under control."),
        ],
      },
      {
        heading: "Start with the threshold",
        blocks: [
          text(
            "A multisig runs a transaction only when enough owners have approved it. If the agent is one owner of a wallet that needs two approvals, it can prepare and sign a payment, and a person still has to approve it.",
          ),
          text(
            "This rule lives in the contract. It holds even if the prompt is manipulated, the MCP client skips a confirmation, or the server has a bug. Do not give an agent a key to a wallet with a threshold of one.",
          ),
        ],
      },
      {
        heading: "Limit what the server exposes",
        blocks: [
          text("The server reads its limits from the environment, so whoever installs it decides them, not the model."),
          code(
            "json",
            `{
  "mcpServers": {
    "mymultisig": {
      "command": "npx",
      "args": ["-y", "mymultisig-mcp"],
      "env": {
        "MYMULTISIG_API_KEY": "mms_...",
        "MYMULTISIG_CHAINS": "11155111",
        "MYMULTISIG_READ_ONLY": "1"
      }
    }
  }
}`,
          ),
          list(
            "`MYMULTISIG_READ_ONLY` registers the read tools only. The model cannot call a tool that was never registered.",
            "`MYMULTISIG_CHAINS` is an allowlist of chain IDs. The value above is Sepolia, a test network.",
            "`MYMULTISIG_API_KEY` is a scoped key. Give it the smallest set of permissions that works.",
            "`MYMULTISIG_PRIVATE_KEY` is left out here. Signing needs it, and it should be the agent's own owner key, never a person's.",
          ),
        ],
      },
      {
        heading: "Make writes visible",
        blocks: [
          text(
            "Write tools carry MCP annotations such as `destructiveHint`, so a client can ask for confirmation. The [MCP specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) treats annotations as hints, not as a security boundary. A client may ignore them.",
          ),
          text(
            "Raw calldata is hard for a person to review. `get_request` therefore returns the decoded call, risk warnings and signatures that were verified locally. The server also instructs the model to show that output and get approval before it signs.",
          ),
          text(
            "`execute_request` simulates the transaction first. It refuses to continue when signatures are missing or invalid.",
          ),
        ],
      },
      {
        heading: "Another approach: split the server",
        blocks: [
          text(
            "PayXor separates the risks into two packages. [@payxor/mcp-client](https://www.npmjs.com/package/@payxor/mcp-client) returns quotes and checks balances and entitlements, and none of its documented tools sends a payment. [@payxor/mcp-admin](https://www.npmjs.com/package/@payxor/mcp-admin) manages apps and products.",
          ),
          text(
            "Splitting suits a product whose operators and customers are different people. A read-only switch suits a product where the same person does both.",
          ),
        ],
      },
      {
        heading: "Checklist",
        blocks: [
          list(
            "The agent has its own key and cannot reach the approval threshold alone.",
            "Write tools can be turned off without changing code.",
            "Networks are allowlisted, and the first setup uses a test network.",
            "API keys are scoped and can be revoked separately from the signing key.",
            "A person sees the decoded transaction, not only the calldata.",
            "Execution is simulated, and a failed simulation stops it.",
          ),
        ],
      },
    ],
    sources: [
      { label: "mymultisig-mcp on npm", href: "https://www.npmjs.com/package/mymultisig-mcp" },
      { label: "@payxor/mcp-client on npm", href: "https://www.npmjs.com/package/@payxor/mcp-client" },
      { label: "Model Context Protocol specification: tools", href: "https://modelcontextprotocol.io/specification/2025-06-18/server/tools" },
    ],
    projects: ["mymultisig", "payxor"],
    topics: ["mcp-servers"],
  },
  {
    slug: "eip-1271-signature-replay",
    title: "EIP-1271 signature replay: bind the hash to the wallet",
    seoTitle: "EIP-1271 signature replay and how to prevent it",
    description:
      "Why multisig owners should not sign the raw EIP-1271 hash, how that lets one signature work on several wallets, and the EIP-712 binding that fixes it.",
    summary:
      "If the owners of a smart contract wallet sign the raw hash passed to `isValidSignature`, the same signatures are valid on every wallet with the same owners. The fix is to have owners sign an EIP-712 message that contains the hash, under a domain that includes the wallet's address and chain ID.",
    published: "2026-12-23",
    updated: "2026-12-23",
    sections: [
      {
        heading: "What EIP-1271 does",
        blocks: [
          text(
            "A contract has no private key, so it cannot produce an ECDSA signature. [EIP-1271](https://eips.ethereum.org/EIPS/eip-1271) gives it another way to approve a message. Whoever needs to check a signature calls the contract and asks.",
          ),
          code(
            "solidity",
            `function isValidSignature(bytes32 hash, bytes calldata signature)
    external view returns (bytes4 magicValue);`,
          ),
          text(
            "The contract returns `0x1626ba7e` if it accepts the signature. A multisig normally accepts when enough of its owners have signed. The standard does not say what exactly those owners must sign, and that gap is where the problem starts.",
          ),
        ],
      },
      {
        heading: "The problem with signing the raw hash",
        blocks: [
          text(
            "Version 0.5.0 of the MyMultisig contract had owners sign `hash` directly. That looks natural, and tests that use a single wallet will pass. It has two consequences.",
          ),
          list(
            "One set of signatures was valid on every wallet with the same owners, because nothing in the signed data named a wallet.",
            "An owner's ordinary signature could count as a wallet vote. For example, an owner who signed a Permit2 permit for their own address had also signed a hash that the wallet would accept as their vote.",
          ),
          text("In both cases the owner approved one thing and the signature was usable for another."),
        ],
      },
      {
        heading: "The fix: sign a wallet-bound message",
        blocks: [
          text(
            "Since version 0.5.2, owners sign an EIP-712 message that wraps the hash. The domain contains the wallet's name, version, chain ID and address, so the signature is meaningless anywhere else.",
          ),
          code(
            "ts",
            `const sig = await owner.signTypedData(
  {
    name: await wallet.name(),
    version: await wallet.version(),
    chainId,
    verifyingContract: wallet.target,
  },
  { MyMultiSigMessage: [{ name: "message", type: "bytes" }] },
  { message: ethers.AbiCoder.defaultAbiCoder().encode(["bytes32"], [hash]) },
);`,
          ),
          text(
            "Inside `isValidSignature`, the wallet computes the same wrapped hash and checks each vote against it. The external interface does not change. Only the data the owners sign is different, so signing code must be updated together with the contract.",
          ),
        ],
      },
      {
        heading: "When an owner is another contract",
        blocks: [
          text(
            "A multisig can own another multisig. The outer wallet then calls `isValidSignature` on the inner one and passes the outer wallet's bound hash. The inner wallet wraps that value again, under its own domain, and its owners sign the result.",
          ),
          text(
            "Each level is bound to its own wallet. MyMultisig makes this call with `staticcall` and a gas limit of 200,000, so a nested owner cannot change state while a signature is being checked.",
          ),
        ],
      },
      {
        heading: "How to check your own wallet",
        blocks: [
          list(
            "Deploy two wallets with the same owners and threshold on a test network.",
            "Collect owner signatures for a hash on the first wallet, and confirm that it returns the magic value.",
            "Pass the same hash and signatures to the second wallet. It must reject them.",
            "Have an owner sign an unrelated EIP-712 message, then submit that message's hash and signature to the wallet. It must not count as a vote.",
          ),
          text(
            "These contracts are open source but have not been professionally audited. Treat this note as an explanation of one issue, not as a security review.",
          ),
        ],
      },
    ],
    sources: [
      { label: "EIP-1271: Standard Signature Validation Method for Contracts", href: "https://eips.ethereum.org/EIPS/eip-1271" },
      { label: "EIP-712: Typed structured data hashing and signing", href: "https://eips.ethereum.org/EIPS/eip-712" },
      { label: "mymultisig-contract source and README", href: "https://github.com/marc-aurele-besner/mymultisig-contract" },
    ],
    projects: ["mymultisig"],
    topics: ["smart-contracts"],
  },
  {
    slug: "eip-712-signed-quotes",
    title: "EIP-712 signed quotes: prices a buyer cannot change",
    seoTitle: "EIP-712 signed quotes for stablecoin payments",
    description:
      "How a backend can sign on-chain prices as EIP-712 typed data, what each field of the quote protects against, and what the signature does not solve.",
    summary:
      "In an on-chain checkout, the buyer sends the transaction, so the contract cannot trust the amount it receives. Have your backend sign a quote as EIP-712 typed data with the price, token, payer, chain and deadline. The contract accepts a payment only when it matches a valid signature.",
    published: "2026-12-23",
    updated: "2026-12-23",
    sections: [
      {
        heading: "Why the price needs a signature",
        blocks: [
          text(
            "In a card checkout, the server creates the charge. In an on-chain checkout, the buyer's wallet calls the contract, and the buyer controls every argument of that call. If the amount is one of those arguments, the buyer can lower it.",
          ),
          text(
            "Storing every price in the contract is one answer. It makes each price change a transaction on each network. A signed quote keeps prices on the server and still lets the contract verify them.",
          ),
        ],
      },
      {
        heading: "What goes in the quote",
        blocks: [
          text("This is the quote used by [PayXor](/projects/payxor), the payment system I built. Each field has a specific job."),
          {
            type: "table",
            head: ["Field", "Why it is there"],
            rows: [
              ["`amount`, `token`", "Stops the buyer from paying less or in a different token"],
              ["`payee`", "Fixes the address that receives the payment"],
              ["`payer`", "Ties the quote to one buyer"],
              ["`appId`, `productId`, `entitlementId`", "Stops a cheap product from unlocking an expensive one"],
              ["`mode`, `duration`", "Fixes the type of access and how long it lasts"],
              ["`chainId`", "Ties the quote to one network"],
              ["`expiresAt`, `deadline`", "Stops an old price from being used after it changed"],
              ["`quoteId`", "Lets the backend match a payment to its quote"],
            ],
          },
        ],
      },
      {
        heading: "The checkout",
        blocks: [
          text("With the TypeScript SDK, the app asks for a quote, pays it and reports the transaction."),
          code(
            "ts",
            `const { quote, sigBackend } = await client.getQuote({
  appId,
  productId,
  chainId,
  payer: userAddress,
  tokenAddress: stablecoin.address,
});

const txHash = await client.pay(quote, sigBackend, userAddress, chainId);

await client.confirmTransaction(txHash, quote.quoteId);`,
          ),
          text(
            "The browser carries the quote but cannot edit it. Changing any field changes the EIP-712 hash, and the signature no longer matches. The last call lets the backend confirm the payment and mark the quote as used.",
          ),
        ],
      },
      {
        heading: "What the signature does not solve",
        blocks: [
          list(
            "The signing key becomes the source of truth. Anyone who obtains it can issue any price, so it needs the same care as a payment credential.",
            "A wrong price is still a valid price. If the backend signs a mistake, it can be paid until it expires, so keep quotes short-lived.",
            "Token approval is separate. An unlimited ERC-20 approval is convenient, but it leaves the contract with access to the buyer's balance. Approving the exact amount is safer and costs an extra transaction next time.",
            "The browser's report is not proof of payment. The backend should check the transaction on-chain before it delivers anything.",
          ),
        ],
      },
    ],
    sources: [
      { label: "EIP-712: Typed structured data hashing and signing", href: "https://eips.ethereum.org/EIPS/eip-712" },
      { label: "@payxor/sdk on npm: quote type and payment flow", href: "https://www.npmjs.com/package/@payxor/sdk" },
    ],
    projects: ["payxor"],
    topics: ["smart-contracts", "typescript-sdks"],
  },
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

/** Newest `updated` date across all notes. */
export const notesUpdatedAt = notes.map((note) => note.updated).sort().at(-1)!;

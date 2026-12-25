import { type NoteData, code, list, text } from "./types";

export const mcpServerWalletSafety: NoteData = {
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
};

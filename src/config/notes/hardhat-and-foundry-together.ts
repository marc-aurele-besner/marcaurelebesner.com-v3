import { type NoteData, code, list, table, text } from "./types";

export const hardhatAndFoundryTogether: NoteData = {
  slug: "hardhat-and-foundry-together",
  title: "Using Hardhat and Foundry in the same repository",
  seoTitle: "How to use Hardhat and Foundry in the same repository",
  description:
    "A working setup for Hardhat 3 and Foundry side by side: shared compiler settings, one copy of OpenZeppelin, which tests go where, and when one is enough.",
  summary:
    "Keep both tools on identical compiler settings, take dependencies from `node_modules`, and give each tool the tests it is good at. Foundry handles invariants and low-level attacks. Hardhat handles deployment scripts and anything in TypeScript. If you only need unit tests, one tool is enough, because Hardhat 3 also runs Solidity tests.",
  published: "2026-12-25",
  updated: "2026-12-25",
  sections: [
    {
      heading: "Do you still need both?",
      blocks: [
        text(
          "Often not. Hardhat has [built-in support for Solidity tests](https://hardhat.org/docs/guides/testing/using-solidity), including the `forge-std` library, so the old reason for adding Foundry is weaker than it was. Start with one tool, and add the other when you have a specific need.",
        ),
        text(
          "The [MyMultisig contracts](/projects/mymultisig) use both. The deployment and verification scripts are in TypeScript, and the invariant tests run in Foundry. The configuration below comes from that repository.",
        ),
      ],
    },
    {
      heading: "Match the compiler settings",
      blocks: [
        text(
          "If the settings differ, the two tools test different bytecode. Four values matter most, and a comment in each file should say that they must match.",
        ),
        code(
          "toml",
          `# foundry.toml
[profile.default]
evm_version = 'cancun'
optimizer = true
optimizer_runs = 100
via_ir = true`,
        ),
        code(
          "ts",
          `// hardhat.config.ts
solidity: {
  compilers: [{
    version: "0.8.24",
    settings: {
      optimizer: { enabled: true, runs: 100 },
      viaIR: true,
      evmVersion: "cancun",
    },
  }],
}`,
        ),
        text(
          "Here `cancun` is needed because OpenZeppelin 5 uses the `mcopy` instruction. The IR pipeline keeps the largest contract under the 24,576-byte limit of EIP-170.",
        ),
      ],
    },
    {
      heading: "Use one copy of the dependencies",
      blocks: [
        text(
          "Install OpenZeppelin once, through the package manager, and point Foundry at it. Two copies can drift to different versions without any error.",
        ),
        code(
          "text",
          `# remappings.txt
@openzeppelin/contracts/=node_modules/@openzeppelin/contracts
forge-std/=lib/forge-std/src/`,
        ),
        text("`forge-std` stays a Git submodule in `lib`, so CI must check out submodules."),
      ],
    },
    {
      heading: "Decide which tests go where",
      blocks: [
        table(
          ["Foundry", "Hardhat"],
          ["Invariants, such as \"a transaction executes at most once\" and daily spending limits", "Deployment scripts and the checks that run before a release"],
          ["Attacks that need full control of the caller and gas", "Contract size against the EIP-170 limit"],
          ["Exact events and custom errors", "Signatures created by the same library as the app"],
        ),
        text(
          "Some overlap is useful. Core behavior such as creating a wallet and executing a transaction is tested in both, once from Solidity and once through an ABI with real EIP-712 signatures. An encoding mistake on one side fails on the other.",
        ),
      ],
    },
    {
      heading: "Run them separately in CI",
      blocks: [
        text(
          "Use one workflow per tool. They run at the same time, and the name of the failed check tells you where to look.",
        ),
        code(
          "yaml",
          `# workflow 1
- run: yarn hardhat compile
- run: yarn hardhat test

# workflow 2
- run: npm run build
- run: forge test`,
        ),
        text("Locally, one `yarn test` command runs both in sequence, so nobody has to remember the second."),
      ],
    },
    {
      heading: "Problems to expect",
      blocks: [
        list(
          "Hardhat 3 treats a file ending in `.t.sol` inside `contracts` as a test. If your Foundry tests are there, decide which tool should run them.",
          "The IR pipeline makes compilation slower, and you pay for it twice.",
          "A setting changed in only one file produces no error. Review the two configuration files together.",
          "Gas figures from the two tools are not comparable unless the settings match.",
        ),
        text(
          "Two of my open-source tools support this kind of setup: [hardhat-awesome-cli](https://github.com/marc-aurele-besner/hardhat-awesome-cli), an interactive command line for Hardhat, and [foundry-test-utility](https://github.com/marc-aurele-besner/foundry-test-utility), a set of helpers for Foundry tests.",
        ),
      ],
    },
  ],
  sources: [
    { label: "mymultisig-contract: both configurations and test suites", href: "https://github.com/marc-aurele-besner/mymultisig-contract" },
    { label: "Hardhat: Solidity tests", href: "https://hardhat.org/docs/guides/testing/using-solidity" },
    { label: "Foundry: configuration", href: "https://getfoundry.sh/config/" },
    { label: "EIP-170: Contract code size limit", href: "https://eips.ethereum.org/EIPS/eip-170" },
  ],
  projects: ["mymultisig"],
  topics: ["smart-contracts"],
};

import { type NoteData, code, list, table, text } from "./types";

export const erc4337MultisigContractOwners: NoteData = {
  slug: "erc-4337-multisig-contract-owners",
  title: "ERC-4337 multisig wallets: why bundlers reject contract owners",
  seoTitle: "ERC-4337 multisig: why bundlers reject contract owners",
  description:
    "A multisig that accepts EIP-1271 votes can fail with public ERC-4337 bundlers. Which votes pass the ERC-7562 validation rules, which do not, and what to do.",
  summary:
    "During ERC-4337 validation, a wallet may read only a limited set of storage. Checking an EIP-1271 vote calls the owner contract and reads its storage, which the ERC-7562 rules forbid, so public bundlers reject the operation. Votes from ordinary accounts work. A contract owner can approve on-chain first instead.",
  published: "2026-12-25",
  updated: "2026-12-25",
  sections: [
    {
      heading: "The situation",
      blocks: [
        text(
          "A multisig can have two kinds of owners. Some are ordinary accounts that sign with a private key. Others are contracts, such as another multisig, which approve through [EIP-1271](https://eips.ethereum.org/EIPS/eip-1271).",
        ),
        text(
          "Both kinds work when someone calls the wallet directly. The extended [MyMultisig](/projects/mymultisig) wallet also supports ERC-4337 v0.7, where a bundler submits the operation. There, the same set of votes can be rejected before it reaches the chain.",
        ),
      ],
    },
    {
      heading: "Why validation is restricted",
      blocks: [
        text(
          "A bundler simulates `validateUserOp` before it includes an operation, and it pays for the gas if the result changes later. [ERC-7562](https://eips.ethereum.org/EIPS/eip-7562) protects it by limiting what validation can touch. The account may use its own storage. In other contracts, it may use only slots associated with the account.",
        ),
        text(
          "An EIP-1271 check breaks that rule. The wallet calls `isValidSignature` on the owner contract, which reads its own list of owners and its threshold. Those can change at any time, so the bundler cannot rely on the simulation.",
        ),
      ],
    },
    {
      heading: "Which votes work",
      blocks: [
        table(
          ["Vote", "What validation reads", "Public bundler"],
          ["ECDSA signature from an ordinary account", "The wallet's own owner list", "Accepted"],
          ["Earlier `approveHash` call by an owner", "The wallet's own approval records", "Accepted"],
          ["EIP-1271 signature from a contract owner", "Code and storage of the owner contract", "Rejected"],
        ),
        text(
          "The wallet counts votes the same way on both paths. The restriction comes from the bundler, so the contract does not revert with a helpful message. The operation is simply never included.",
        ),
      ],
    },
    {
      heading: "What to do about it",
      blocks: [
        list(
          "Reach the threshold with ordinary accounts when you use a public bundler. A contract owner can stay on the wallet as long as its vote is not needed.",
          "Have the contract owner call `approveHash` first. This is an ordinary transaction, and it leaves a record in the wallet's own storage.",
          "Call `execTransaction` directly. ERC-4337 is optional, and the direct path accepts every kind of vote.",
          "Use a private bundler that does not enforce these rules, if you operate one and accept the risk.",
        ),
        text(
          "For the second option, the hash to approve is the one the wallet checks during validation, not the raw `userOpHash`:",
        ),
        code("solidity", "bytes32 hash = wallet.userOpSigningHash(userOpHash);\n\n// sent by the contract owner\nwallet.approveHash(hash);"),
        text(
          "The operation must not change after that. A new gas value or nonce gives a new hash, and the approval no longer applies.",
        ),
      ],
    },
    {
      heading: "If you are writing a wallet",
      blocks: [
        list(
          "Document the limit where integrators will look. It cannot be seen from the function signatures.",
          "Test against a bundler that enforces ERC-7562. A test that calls `validateUserOp` from a mock EntryPoint will pass.",
          "Tell users before they collect signatures, not after the operation fails.",
        ),
        text(
          "MyMultisig keeps the vote counting identical on both paths on purpose, and documents the limit instead of enforcing it on-chain. Anyone who runs a private bundler can still use contract owners.",
        ),
      ],
    },
  ],
  sources: [
    { label: "ERC-7562: Account Abstraction Validation Scope Rules", href: "https://eips.ethereum.org/EIPS/eip-7562" },
    { label: "ERC-4337: Account Abstraction Using Alt Mempool", href: "https://eips.ethereum.org/EIPS/eip-4337" },
    { label: "mymultisig-contract: validateUserOp and its documented limits", href: "https://github.com/marc-aurele-besner/mymultisig-contract" },
  ],
  projects: ["mymultisig"],
  topics: ["smart-contracts"],
};

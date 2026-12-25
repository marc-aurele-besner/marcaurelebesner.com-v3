import { type NoteData, code, list, text } from "./types";

export const eip1271SignatureReplay: NoteData = {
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
};

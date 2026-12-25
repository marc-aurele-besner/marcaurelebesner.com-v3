import { type NoteData, code, list, table, text } from "./types";

export const create2MultisigAddress: NoteData = {
  slug: "create2-multisig-address",
  title: "CREATE2: one multisig address on every EVM chain",
  seoTitle: "Same multisig address on every chain with CREATE2",
  description:
    "How a wallet factory uses CREATE2 to give a multisig the same address on several chains, how to predict it before deployment, and how to stop squatting.",
  summary:
    "A CREATE2 address depends on the deployer's address, a salt and the contract's creation code. If your factory has the same address on each chain, and you use the same salt, owners and threshold, the wallet gets the same address everywhere. Mix the creator's address into the salt, or someone else can deploy there first.",
  published: "2026-12-25",
  updated: "2026-12-25",
  sections: [
    {
      heading: "What decides the address",
      blocks: [
        text(
          "With ordinary `CREATE`, an address depends on the deployer and its nonce. Nonces differ between chains, so the same wallet ends up at different addresses. [EIP-1014](https://eips.ethereum.org/EIPS/eip-1014) defines `CREATE2` without a nonce:",
        ),
        code("text", "keccak256(0xff ++ deployer ++ salt ++ keccak256(init_code))[12:]"),
        text(
          "`init_code` includes the constructor arguments. For a multisig, that means the name, the owners and the threshold are part of the address.",
        ),
      ],
    },
    {
      heading: "Start with the factory",
      blocks: [
        text(
          "The wallet address can only match if the contract that deploys it has the same address on every chain. [MyMultisig](/projects/mymultisig) sends its factory and deployers through the [deterministic deployment proxy](https://github.com/Arachnid/deterministic-deployment-proxy) at `0x4e59b44847b379578588920cA78FbF26c0B4956C`, with fixed salts.",
        ),
        text(
          "The proxy has the same address on each chain because it is deployed from a one-time account with a fixed transaction. Before using it, the deploy script checks that the code at that address has the expected hash.",
        ),
      ],
    },
    {
      heading: "Predict the address before deploying",
      blocks: [
        text("The factory has a matching `view` function for each way to create a wallet, so an app can show the address first."),
        code(
          "solidity",
          `address predicted = factory.predictMultiSigAddress(
    creator, "Treasury", owners, 2, salt
);

// called by \`creator\`
address wallet = factory.createDeterministicMultiSig(
    "Treasury", owners, 2, salt
);

assert(wallet == predicted);`,
        ),
        text("Inside the deployer, the prediction uses `Create2.computeAddress` from OpenZeppelin with the same creation code and arguments."),
      ],
    },
    {
      heading: "Stop someone else from taking the address",
      blocks: [
        text(
          "If the salt is used as it is, anyone can call the factory with your parameters. The wallet they create has your owners, so they cannot spend from it. They can still make your own transaction fail and confuse any system that expects you to be the creator.",
        ),
        text("MyMultisig mixes the caller into the salt twice."),
        code(
          "solidity",
          `// in the factory
computeSalt(msg.sender, salt) // keccak256(abi.encode(creator, salt))

// in the deployer, which the factory calls
keccak256(abi.encode(msg.sender, salt))`,
        ),
        text(
          "The first step gives each creator a separate set of addresses. The second covers a person who skips the factory and calls the deployer directly with the same derived salt. They get a different address, because the caller is different. The Foundry suite has a test for exactly this case.",
        ),
      ],
    },
    {
      heading: "What changes the address",
      blocks: [
        table(
          ["Change", "Same address?"],
          ["Different chain, everything else equal", "Yes"],
          ["Different salt or creator", "No"],
          ["Different owners, owner order or threshold at creation", "No"],
          ["Owners changed after deployment", "Yes, the address of a deployed contract never changes"],
          ["Different compiler version, optimizer settings or metadata", "No, the bytecode is different"],
        ),
        text(
          "The last row is the one that surprises people. Deploy to every chain from the same tagged commit with the same compiler settings. A comment changed in the source can change the metadata hash, and with it every address.",
        ),
      ],
    },
    {
      heading: "Before you send funds to a predicted address",
      blocks: [
        list(
          "Check that the factory exists on that chain, at the expected address. A matching prediction on one chain says nothing about another.",
          "Keep the creator account. When the salt includes the creator, only that account can deploy the wallet there.",
          "Remember that owner changes do not travel. If you replace an owner on one chain, the wallet on another chain still has the original owners.",
          "Prefer to deploy first and send funds second.",
        ),
        text(
          "The MyMultisig contracts are open source, in beta, and have not been professionally audited.",
        ),
      ],
    },
  ],
  sources: [
    { label: "EIP-1014: Skinny CREATE2", href: "https://eips.ethereum.org/EIPS/eip-1014" },
    { label: "Deterministic deployment proxy", href: "https://github.com/Arachnid/deterministic-deployment-proxy" },
    { label: "mymultisig-contract: factory, deployers and CREATE2 tests", href: "https://github.com/marc-aurele-besner/mymultisig-contract" },
  ],
  projects: ["mymultisig"],
  topics: ["smart-contracts"],
};

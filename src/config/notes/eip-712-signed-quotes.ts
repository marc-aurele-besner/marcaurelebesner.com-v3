import { type NoteData, code, list, text } from "./types";

export const eip712SignedQuotes: NoteData = {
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
};

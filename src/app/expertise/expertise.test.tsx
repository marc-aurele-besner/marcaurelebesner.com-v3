import { render, screen } from "@testing-library/react";
import { topics } from "@/config/topics";
import OpenSourcePage from "../open-source/page";
import TopicPage, { generateMetadata, generateStaticParams } from "./[slug]/page";
import ExpertisePage from "./page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("expertise", () => {
  it("lists every topic", () => {
    render(<ExpertisePage />);
    for (const topic of topics) {
      expect(screen.getByRole("link", { name: topic.name })).toHaveAttribute("href", `/expertise/${topic.slug}`);
    }
    expect(generateStaticParams()).toHaveLength(topics.length);
  });

  it("renders a topic with its evidence and visible answers", async () => {
    const topic = topics.find(({ slug }) => slug === "smart-contracts")!;
    render(await TopicPage(params(topic.slug)));
    expect(screen.getByRole("heading", { level: 1, name: topic.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^MyMultisig interface/ })).toHaveAttribute("href", "/projects/mymultisig");
    expect(screen.getByRole("link", { name: "Smart Contract Engineer, Gluwa" })).toHaveAttribute("href", "/experience/gluwa");
    const graph = JSON.parse(screen.getByTestId("json-ld").textContent!)["@graph"];
    for (const { name } of graph[1].mainEntity) {
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    }
  });

  it("keeps the canonical on the topic", async () => {
    const metadata = await generateMetadata(params("mcp-servers"));
    expect(metadata.alternates?.canonical).toBe("/expertise/mcp-servers");
  });
});

describe("open source", () => {
  it("links packages, repositories and case studies", () => {
    render(<OpenSourcePage />);
    expect(screen.getByRole("link", { name: "@payxor/sdk" })).toHaveAttribute("href", "https://www.npmjs.com/package/@payxor/sdk");
    expect(screen.getByRole("link", { name: "PayXor case study" })).toHaveAttribute("href", "/projects/payxor");
  });
});

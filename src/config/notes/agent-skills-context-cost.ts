import { type NoteData, code, list, table, text } from "./types";

export const agentSkillsContextCost: NoteData = {
  slug: "agent-skills-context-cost",
  title: "What 161 Agent Skills cost in context, measured",
  seoTitle: "Agent Skills context cost, measured on 161 skills",
  description:
    "Description and body lengths of 161 published SKILL.md files, what they use of a coding agent's context, and how to write descriptions that still trigger.",
  summary:
    "The descriptions of all 161 skills in my open-source library add up to 132,565 characters, or roughly 33,000 tokens. Claude Code reserves about 1% of the context window for that list, so most of them would be cut if you installed everything. Install the skills you use, and put the trigger in the first sentence.",
  published: "2026-12-25",
  updated: "2026-12-26",
  sections: [
    {
      heading: "What was measured",
      blocks: [
        text(
          "[Skillable](/projects/skillable) is my open-source library of Agent Skills. I measured every `SKILL.md` file at commit `5ad1bb97`, on December 26, 2026.",
        ),
        table(
          ["161 skills", "Smallest", "Median", "90th percentile", "Largest"],
          ["Description, characters", "276", "877", "958", "1,018"],
          ["Body, characters", "3,198", "15,996", "18,573", "22,500"],
          ["Body, lines", "65", "168", "223", "270"],
        ),
        text(
          "Of the 161 skills, 70 have a `references` folder, 48 ship at least one script and 8 have an `assets` folder. Token figures in this note assume four characters per token, which is an approximation for English text.",
        ),
      ],
    },
    {
      heading: "Two different costs",
      blocks: [
        text(
          "A skill is loaded in stages. The agent always sees the name and description. It reads the body only when a request matches, and opens other files only when the body points to them.",
        ),
        list(
          "The description is a fixed cost. You pay it in every session, whether or not the skill runs. The median here is about 220 tokens.",
          "The body is a cost per use. The median here is about 4,000 tokens, under the 5,000 that the [specification](https://agentskills.io/specification) recommends.",
        ),
      ],
    },
    {
      heading: "What happens when you install all of them",
      blocks: [
        text(
          "Claude Code gives the skill list a budget of 1% of the model's context window. With a 200,000-token window, that is about 2,000 tokens, enough for nine or ten descriptions of this length. With a million tokens, it is about 48.",
        ),
        text(
          "When the list is over budget, [Claude Code keeps every name and drops descriptions](https://code.claude.com/docs/en/skills), starting with the skills you use least. A skill without a description can still be called by name, but the agent has little to match a request against.",
        ),
      ],
    },
    {
      heading: "Why the trigger goes first",
      blocks: [
        text(
          "Claude Code's documentation says to put the key use case first, because long entries are shortened. A tool that cuts text from the end removes whatever comes last.",
        ),
        text(
          "In my library, that used to be the trigger. \"Use when\" started at character 596 in the median description, and after character 250 in 145 of the 161. The descriptions were valid, but a cut would have kept the explanation and lost the part that tells the agent when to act.",
        ),
        text(
          "Every description now opens with \"use when\", and in 156 of them the whole trigger sentence fits in the first 250 characters. The list is about as long as before, so this saves no context. It only decides what survives a cut. I have not measured whether agents pick the right skill more often.",
        ),
      ],
    },
    {
      heading: "How to write the description",
      blocks: [
        text("Start with the request that should trigger the skill. Say what the skill does after that."),
        code(
          "yaml",
          `---
name: fix-failing-ci
description: Use when checks are red, a build broke, or the user pastes a CI
  log. Fixes a failing CI run on a pull request. Reads the failed job, pushes
  a fix to the branch and watches the result.
---`,
        ),
        list(
          "Write in the third person. The text becomes part of the agent's instructions.",
          "Use the words a person would type, such as \"checks are red\", not only the formal name of the task.",
          "Stay under the 1,024-character limit. A shorter description leaves room for other skills.",
          "Name the neighboring skill when two are easy to confuse. In this library, 128 skill bodies have a \"Not this skill\" note for that reason.",
        ),
      ],
    },
    {
      heading: "How to keep the list small",
      blocks: [
        list(
          "Install single skills instead of a whole library: `npx skills add marc-aurele-besner/skillable --skill fix-failing-ci`.",
          "Install skills in the project that needs them, not for your whole account.",
          "Set `disable-model-invocation: true` on skills you only start by hand. In Claude Code, their descriptions stay out of the context.",
          "Run `/doctor` in Claude Code to see the estimated cost of the list.",
        ),
      ],
    },
  ],
  sources: [
    { label: "Skillable: the measured files and their validation script", href: "https://github.com/marc-aurele-besner/skillable" },
    { label: "Agent Skills specification", href: "https://agentskills.io/specification" },
    { label: "Claude Code: skills documentation", href: "https://code.claude.com/docs/en/skills" },
    { label: "Anthropic: skill authoring best practices", href: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices" },
  ],
  projects: ["skillable"],
  topics: ["ai-coding-agents"],
};

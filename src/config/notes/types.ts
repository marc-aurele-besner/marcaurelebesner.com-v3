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

export const text = (value: string): NoteBlock => ({ type: "text", text: value });
export const list = (...items: string[]): NoteBlock => ({ type: "list", items });
export const code = (language: string, value: string): NoteBlock => ({ type: "code", language, code: value });
export const table = (head: string[], ...rows: string[][]): NoteBlock => ({ type: "table", head, rows });

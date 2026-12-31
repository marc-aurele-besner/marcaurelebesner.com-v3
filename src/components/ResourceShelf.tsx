import { notes } from "@/config/notes";
import { agentSkillCount, agentSkillsInstall, getOpenSourceGroups, isNpmPackage } from "@/config/open-source";
import { getProjectBySlug } from "@/config/projects";
import { formatDay } from "@/utils/date";
import Link from "next/link";
import CopyButton from "./CopyButton";

const NOTES_SHOWN = 4;
const FEATURED_PACKAGES = ["mymultisig-mcp", "@payxor/sdk", "@channlize/react", "@opendrift/sdk"];

/** Things a visitor can take away from the home page: notes, packages, skills and a free report. */
export default function ResourceShelf() {
  const items = getOpenSourceGroups().flatMap((group) => group.items);
  const packages = items.filter(isNpmPackage);
  const featured = FEATURED_PACKAGES.flatMap((name) => packages.find((item) => item.name === name) ?? []);
  const report = getProjectBySlug("vibeinprod")?.link;
  return (
    <div className="shelf">
      <section className="wide" aria-labelledby="shelf-notes">
        <h3 id="shelf-notes">Latest notes</h3>
        <ul className="shelf-list">
          {notes.slice(0, NOTES_SHOWN).map((note) => (
            <li key={note.slug}>
              <Link href={`/writing/${note.slug}`}>{note.title}</Link>
              <time dateTime={note.published}>{formatDay(note.published)}</time>
            </li>
          ))}
        </ul>
        <p className="shelf-links">
          <Link href="/writing">All {notes.length} notes</Link>
          <a href="/feed.xml">RSS feed</a>
        </p>
      </section>
      <section aria-labelledby="shelf-skills">
        <h3 id="shelf-skills">{agentSkillCount} Agent Skills</h3>
        <p>For Claude Code, Cursor, Codex and GitHub Copilot. One command to install.</p>
        <pre tabIndex={0}>
          <code>{agentSkillsInstall}</code>
        </pre>
        <div className="actions">
          <CopyButton className="btn" text={agentSkillsInstall} label="Copy command" />
          <Link className="btn alt" href="/projects/skillable">
            Case study
          </Link>
        </div>
      </section>
      {report && (
        <section aria-labelledby="shelf-report">
          <h3 id="shelf-report">Is your AI-written code holding up?</h3>
          <p>VibeInProd offers a free Code Health Report: 10 questions, a score out of 100 and up to five likely risks.</p>
          <div className="actions">
            <a className="btn" href={report} target="_blank" rel="noopener noreferrer">
              Get the free report
            </a>
          </div>
        </section>
      )}
      <section className="wide" aria-labelledby="shelf-packages">
        <h3 id="shelf-packages">Packages to install</h3>
        <ul className="shelf-list">
          {featured.map((item) => (
            <li key={item.name}>
              <div>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.name}
                </a>
                <p>{item.text}</p>
              </div>
              <CopyButton text={`npm i ${item.name}`} label="Copy install" name={item.name} />
            </li>
          ))}
        </ul>
        <p className="shelf-links">
          <Link href="/open-source">
            All {packages.length} packages and {items.length - packages.length} repositories
          </Link>
        </p>
      </section>
    </div>
  );
}

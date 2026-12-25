import { notes } from "@/config/notes";
import { formatDay } from "@/utils/date";
import Link from "next/link";

const SHOWN = 4;

/** Latest technical notes on the home page, one link per row. */
export default function HomeNotes() {
  return (
    <section aria-labelledby="writing-title">
      <div className="sechead">
        <h2 id="writing-title">Writing</h2>
        <span>
          <Link className="u" href="/writing">All {notes.length} notes</Link>
        </span>
      </div>
      <ul className="home-notes">
        {notes.slice(0, SHOWN).map((note) => (
          <li key={note.slug}>
            <Link href={`/writing/${note.slug}`}>
              <span className="u">{note.title}</span>
            </Link>
            <time dateTime={note.published}>{formatDay(note.published)}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}

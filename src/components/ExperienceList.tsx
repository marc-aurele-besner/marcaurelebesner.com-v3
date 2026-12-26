"use client";

import { formatDuration, type RoleView } from "@/utils/experienceListing";
import { trackExperienceDetails } from "@/utils/analytics";
import Link from "next/link";
import { useState } from "react";

const SHOW = 3;

function Role({ role, compact }: { role: RoleView; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const shown = compact ? [] : role.highlights.slice(0, SHOW);
  const extra = compact ? [] : role.highlights.slice(SHOW);
  const hasMore = !compact && (extra.length > 0 || Boolean(role.context));
  const extraId = `more-${role.slug}`;
  const Heading = compact ? "h3" : "h2";
  const closedLabel = extra.length ? `${extra.length} more highlight${extra.length > 1 ? "s" : ""}` : "More context";

  return (
    <li className="role">
      <div className="role-when">
        <b>
          {!role.end && <span className="live" aria-hidden="true" />}
          {role.start} → {role.end ?? "Now"}
        </b>
        {/* an open role keeps counting; the server and the browser may disagree by a month */}
        <span suppressHydrationWarning>{formatDuration(role.start, role.end ?? "Present")}</span>
        <span>{role.location}</span>
      </div>
      <div className="role-main">
        <Heading>
          <Link className="u" href={`/experience/${role.slug}`} onClick={() => trackExperienceDetails(role.title, role.company, role.slug)}>
            {role.title}
          </Link>
        </Heading>
        <p className="co">
          {role.companyUrl ? (
            <a className="u" href={role.companyUrl} target="_blank" rel="noopener noreferrer">
              {role.company}
            </a>
          ) : (
            role.company
          )}
        </p>
        {role.promotion && <p className="promo">{role.promotion}</p>}
        <p className="sum">{role.summary}</p>
        {role.related.length > 0 && (
          <p className="rel">
            Projects:
            {role.related.map((p) => (
              <Link key={p.slug} className="u" href={`/projects/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </p>
        )}
      </div>
      <div className="role-hl">
        {shown.length > 0 && (
          <ul>
            {shown.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {hasMore && (
          <>
            <div className={`extra${open ? " open" : ""}`} id={extraId}>
              <div>
                {extra.length > 0 && (
                  <ul>
                    {extra.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {role.context && <p>{role.context}</p>}
              </div>
            </div>
            <button type="button" className="more" aria-expanded={open} aria-controls={extraId} onClick={() => setOpen((v) => !v)}>
              {open ? "Show less" : closedLabel} <i aria-hidden="true">+</i>
            </button>
          </>
        )}
        {!compact && role.stack && <p className="role-stack">{role.stack}</p>}
      </div>
    </li>
  );
}

/** Every role with its highlights, newest first; the earlier ones are shorter. */
export default function ExperienceList({ roles }: { roles: RoleView[] }) {
  const main = roles.filter((r) => !r.earlier);
  const earlier = roles.filter((r) => r.earlier);
  return (
    <>
      <ol className="roles">
        {main.map((role) => (
          <Role key={role.slug} role={role} />
        ))}
      </ol>
      {earlier.length > 0 && (
        <section aria-labelledby="earlier-experience">
          <h2 id="earlier-experience" className="roles-title">
            Earlier experience
          </h2>
          <ol className="roles earlier">
            {earlier.map((role) => (
              <Role key={role.slug} role={role} compact />
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

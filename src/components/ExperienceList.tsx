"use client";

import { formatDuration, type RoleView } from "@/utils/experienceListing";
import Link from "next/link";
import { useState } from "react";

const SHOW = 3;

function Role({ role, compact }: { role: RoleView; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const shown = compact ? [] : role.highlights.slice(0, SHOW);
  const extra = compact ? [] : role.highlights.slice(SHOW);
  const hasMore = !compact && (extra.length > 0 || Boolean(role.context));
  const extraId = `more-${role.slug}`;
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
        <h3>{role.title}</h3>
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

export default function ExperienceList({
  roles,
  lead,
  leadMuted,
  capabilities,
}: {
  roles: RoleView[];
  lead: string;
  leadMuted: string;
  capabilities: readonly { label: string; value: string }[];
}) {
  const main = roles.filter((r) => !r.earlier);
  const earlier = roles.filter((r) => r.earlier);
  const since = roles.at(-1)?.start.match(/\d{4}/)?.[0];
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="sechead">
        <h2 id="experience-title">Experience</h2>
        <span>{since ? `Since ${since}, newest first` : "Newest first"}</span>
      </div>
      <div className="about">
        <p className="lead">
          {lead} <span>{leadMuted}</span>
        </p>
        <dl className="caps">
          {capabilities.map((c) => (
            <div key={c.label}>
              <dt>{c.label}</dt>
              <dd>{c.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ol className="roles">
        {main.map((role) => (
          <Role key={role.slug} role={role} />
        ))}
        {earlier.length > 0 && (
          <li className="earlier">
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {earlier.map((role) => (
                <Role key={role.slug} role={role} compact />
              ))}
            </ol>
          </li>
        )}
      </ol>
    </section>
  );
}

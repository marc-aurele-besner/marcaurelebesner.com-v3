import type { CSSProperties } from "react";
import type { ProjectDetail } from "@/config/project-details";

/** Figures, flow diagram and feature grid under a case study. Renders nothing without data. */
export default function ProjectDetails({ detail }: { detail?: ProjectDetail }) {
  if (!detail) return null;
  const { stats, flow, flowTitle, features, status, design, packages } = detail;
  if (!stats?.length && !flow?.length && !features?.length && !status && !design && !packages) return null;

  return (
    <div className="cdetail fade-in" style={{ animationDelay: ".36s" }}>
      {stats && stats.length > 0 && (
        <dl className="cstats">
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      )}
      {flow && flow.length > 0 && (
        <section aria-labelledby="flow-title">
          <h2 id="flow-title">{flowTitle ?? "How it works"}</h2>
          <ol className="cflow" style={{ "--n": flow.length } as CSSProperties}>
            {flow.map((step, i) => (
              <li key={step.title}>
                <span className="cflow-dot" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong>{step.title}</strong>
                {step.text && <p>{step.text}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}
      {features && features.length > 0 && (
        <section aria-labelledby="features-title">
          <h2 id="features-title">What&apos;s inside</h2>
          <ul className="cfeat">
            {features.map((f) => (
              <li key={f.title}>
                <strong>{f.title}</strong>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {design && design.palette.length > 0 && (
        <section aria-labelledby="design-title">
          <h2 id="design-title">Design tokens</h2>
          <ul className="cswatch">
            {design.palette.map((c) => (
              <li key={c.name}>
                <span className="cswatch-chip" style={{ background: c.hex }} aria-hidden="true" />
                <strong>{c.name}</strong>
                <code>{c.hex}</code>
                {c.role && <small>{c.role}</small>}
              </li>
            ))}
          </ul>
          {(design.fonts?.length || design.notes?.length) && (
            <p className="cdesign-meta">
              {design.fonts?.map((f) => (
                <span key={f}>{f}</span>
              ))}
              {design.notes?.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </p>
          )}
        </section>
      )}
      {packages && packages.items.length > 0 && (
        <section aria-labelledby="packages-title">
          <h2 id="packages-title">{packages.title ?? "npm packages"}</h2>
          <ul className="cpkg">
            {packages.items.map((p) => (
              <li key={p.name}>
                <code>
                  {p.href ? (
                    <a className="u" href={p.href} target="_blank" rel="noopener noreferrer">
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </code>
                {p.version && <small>{p.version}</small>}
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {status && <p className="cstatus">{status}</p>}
    </div>
  );
}

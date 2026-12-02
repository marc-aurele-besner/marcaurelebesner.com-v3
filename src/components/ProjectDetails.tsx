import type { CSSProperties } from "react";
import type { ProjectDetail } from "@/config/project-details";

/** Figures, flow diagram and feature grid under a case study. Renders nothing without data. */
export default function ProjectDetails({ detail }: { detail?: ProjectDetail }) {
  if (!detail) return null;
  const { stats, flow, flowTitle, features, status } = detail;
  if (!stats?.length && !flow?.length && !features?.length && !status) return null;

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
      {status && <p className="cstatus">{status}</p>}
    </div>
  );
}

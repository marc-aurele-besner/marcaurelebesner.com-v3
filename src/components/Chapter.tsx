import type { ReactNode } from "react";

/** A home page chapter: heading and lead on the left, the point field's drawing on the right. */
export default function Chapter({
  id,
  title,
  lead,
  slot,
  children,
}: {
  id: string;
  title: string;
  lead: ReactNode;
  slot?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="chapter" aria-labelledby={`${id}-title`}>
      <div className="chapter-head">
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{lead}</p>
        </div>
        {slot}
      </div>
      {children}
    </section>
  );
}

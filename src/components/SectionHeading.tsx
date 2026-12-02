import { ReactNode } from "react";

export default function SectionHeading({
  children,
  as: Heading = "h2",
}: {
  children: ReactNode;
  /** Heading level. Use "h1" when the section is the page's main heading. */
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-8">
      <Heading className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight text-balance">
        {children}
      </Heading>
    </div>
  );
}

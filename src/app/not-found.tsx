import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has been moved.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="wrap min-h-[60vh] flex flex-col justify-center py-16">
      <p
        aria-hidden
        className="font-[family-name:var(--font-geist-mono)] text-[clamp(6rem,22vw,13rem)] font-bold leading-none tracking-[-0.06em] text-[var(--accent)] -ml-[0.06em]"
      >
        404
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white/95">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-xl text-lg text-slate-600 dark:text-grayTone">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--accent-fill)] text-[var(--bg)] font-semibold rounded-lg"
        >
          Go Home
        </Link>
        <Link
          href="/#projects"
          className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[var(--accent-weak)] text-[var(--accent)] font-semibold rounded-lg"
        >
          View Projects
        </Link>
      </div>
      <p className="mt-8 text-sm text-slate-600 dark:text-grayTone">
        Looking for something specific? Check out my{" "}
        <Link href="/#experience" className="text-[var(--accent)] underline underline-offset-2 hover:decoration-2">
          experience
        </Link>{" "}
        or{" "}
        <Link href="/#contact" className="text-[var(--accent)] underline underline-offset-2 hover:decoration-2">
          contact me
        </Link>
        .
      </p>
    </div>
  );
}

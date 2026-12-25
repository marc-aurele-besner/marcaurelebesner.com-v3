import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer band">
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <nav aria-label="Portfolio pages">
          <Link className="u" href="/about">About</Link>
          <Link className="u" href="/projects">All projects</Link>
          <Link className="u" href="/experience">Full experience</Link>
          <Link className="u" href="/expertise">Expertise</Link>
          <Link className="u" href="/writing">Writing</Link>
          <Link className="u" href="/open-source">Open source</Link>
          <Link className="u" href="/advisory">Advisory</Link>
          <Link className="u" href="/contact">Contact</Link>
        </nav>
        <span>{siteConfig.hero.facts.find((f) => f.label === "Based in")?.value}</span>
      </div>
    </footer>
  );
}

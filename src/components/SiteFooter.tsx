import { siteConfig } from "@/config/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer band">
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <span>{siteConfig.hero.facts.find((f) => f.label === "Based in")?.value}</span>
      </div>
    </footer>
  );
}

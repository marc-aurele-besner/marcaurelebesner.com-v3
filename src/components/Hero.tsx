import { siteConfig } from "@/config/site";
import Link from "next/link";
import { FieldSlot } from "./SettleField";

/** Name, title and statement beside the loose cloud of points, which settles as you scroll. */
export default function Hero() {
  const { hero } = siteConfig;
  return (
    <section id="hero" className="hero" aria-labelledby="who">
      <div className="hero-main">
        <div>
          <h1 id="who">{siteConfig.name}</h1>
          <p className="title">{siteConfig.role}</p>
          <p className="stmt">
            <b>{hero.statementLead}</b> {hero.statementRest}
          </p>
          <div className="actions">
            <Link className="btn" href="/projects">
              See the work <i aria-hidden="true">→</i>
            </Link>
            <Link className="btn alt" href="/advisory">
              Work with me
            </Link>
          </div>
        </div>
        <FieldSlot kind="cloud" label="A loose cloud of points" />
      </div>
      <dl className="hmeta">
        {hero.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

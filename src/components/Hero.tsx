import { siteConfig } from "@/config/site";
import PointField from "./PointField";

/** Pinned hero: name, title and statement over the point field, which settles as you scroll past. */
export default function Hero() {
  const { hero } = siteConfig;
  return (
    <div className="stage" id="stage">
      <div className="pin">
        <div className="wrap">
          <section className="hero" aria-labelledby="who">
            <h1 id="who">{siteConfig.name}</h1>
            <p className="title">{siteConfig.role}</p>
            <p className="stmt">
              <b>{hero.statementLead}</b> {hero.statementRest}
            </p>
            <dl className="hmeta">
              {hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <PointField stageId="stage" />
        <span className="cue band" aria-hidden="true">
          <i />
          Scroll
        </span>
      </div>
    </div>
  );
}

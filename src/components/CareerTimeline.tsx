import type { ExperienceData } from "@/config/experience";
import { type CareerTimeline as Timeline, isOngoing } from "@/utils/experienceListing";
import Link from "next/link";
import { FieldSlot } from "./SettleField";

/** Every role on one axis; the point field draws the bars. */
export default function CareerTimeline({ roles, timeline }: { roles: ExperienceData[]; timeline: Timeline }) {
  const { years } = timeline;
  return (
    <div className="career">
      <div className="career-rows">
        <ol>
          {roles.map((role) => (
            <li key={role.slug}>
              <Link href={`/experience/${role.slug}`}>
                <b>{role.title}</b>
                <span>
                  {role.company}, {role.startDate} to {isOngoing(role) ? "now" : role.endDate}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <FieldSlot kind="roles" label={`Each role drawn as a bar between ${years[0]} and ${years.at(-1)}`} />
      </div>
      <div className="career-axis" aria-hidden="true">
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </div>
  );
}

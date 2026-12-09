import Image from "next/image";
import type { ProjectShot } from "@/config/project-shots";

/** Screenshots of the live product, closing the case study. Renders nothing without images. */
export default function ProjectGallery({ shots, name }: { shots: ProjectShot[]; name: string }) {
  if (shots.length === 0) return null;
  return (
    <section className="cgallery" aria-labelledby="gallery-title">
      <h2 id="gallery-title">Screenshots</h2>
      <ul>
        {shots.map((shot, i) => (
          <li key={shot.src} className={i === 0 ? "wide" : undefined}>
            <figure>
              <Image
                className={shot.darkSrc ? "theme-light-only" : undefined}
                src={shot.src}
                alt={shot.alt}
                width={1280}
                height={800}
                sizes={i === 0 ? "(max-width: 900px) 100vw, 1200px" : "(max-width: 900px) 100vw, 600px"}
                loading="lazy"
              />
              {shot.darkSrc && (
                <Image
                  className="theme-dark-only"
                  src={shot.darkSrc}
                  alt=""
                  aria-hidden="true"
                  width={1280}
                  height={800}
                  sizes={i === 0 ? "(max-width: 900px) 100vw, 1200px" : "(max-width: 900px) 100vw, 600px"}
                  loading="lazy"
                />
              )}
              <figcaption aria-hidden="true">{shot.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="cgallery-note">{name}, captured December 2026.</p>
    </section>
  );
}

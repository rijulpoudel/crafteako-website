import Link from "next/link";
import StudioImage from "@/components/StudioImage";
import { GRADUATION_PACKAGES } from "@/data/packages";
import { findProjectById } from "@/data/projects";
import Pan from "./Pan";
import styles from "./portraits.module.css";

// Each column pairs two different sessions. An omitted frame uses the album cover.
const columns: { id: string; frame?: number; position?: string }[][] = [
  [{ id: "paperplane", frame: 11, position: "0% 50%" }, { id: "minjun", frame: 7 }],
  [{ id: "paperplane", frame: 1 }, { id: "xavier", frame: 1 }],
  [{ id: "linh", frame: 1 }, { id: "paperplane", frame: 2 }],
  [{ id: "bijay", position: "center 35%" }, { id: "linh", frame: 7, position: "50% 10%" }],
  [{ id: "xavier", position: "center 20%" }, { id: "minjun" }],
];

export default function PortraitWall() {
  return (
    <section className={styles.wall} aria-labelledby="grad-title">
      <div className={styles.intro}>
        <h1 id="grad-title">On the <em>hill</em></h1>
        <div>
          <p>KU graduation portraits</p>
          <a href="#packages" className="sweep-link">Packages from {GRADUATION_PACKAGES[0].price} ↓</a>
        </div>
      </div>
      <Pan>
        {columns.map(column => (
          <div className={styles.column} key={column[0].id + column[1].id}>
            {column.map(({ id, frame, position }, i) => {
              const { project } = findProjectById(id);
              if (!project) throw new Error(`Missing graduation album ${id}`);
              const photo = frame ? project.albumImages[frame - 1] : null;
              return (
                <Link href={`/albums/${id}`} key={id} className="frame-zoom"
                  aria-label={`View ${project.displayTitle} album`}>
                  <StudioImage src={photo ? photo.src : project.coverImage}
                    alt={photo ? photo.alt : `${project.displayTitle} at KU`}
                    fill sizes="(max-width: 700px) 48vw, 26vw" loading={i ? "lazy" : "eager"}
                    className="object-cover" style={{ objectPosition: position }} />
                  <span>{project.displayTitle} ↗</span>
                </Link>
              );
            })}
          </div>
        ))}
      </Pan>
      <div className={styles.invite}>
        <div>
          <h2 className="display-title">Which part of campus <em>will you miss?</em></h2>
          <p>For Linh, we went into the library stacks. For Xavier, we stopped on the limestone steps.
            Bring your cap and a few places that feel like yours. I’ll help with the rest.</p>
        </div>
        <div className="flex flex-wrap gap-6 items-center">
          <Link href="/contact?type=Graduation" className="ink-button">Check availability ↗</Link>
          <Link href="/portfolio?category=Graduations" className="story-link">All sessions →</Link>
        </div>
      </div>
    </section>
  );
}

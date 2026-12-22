"use client";

import { useState } from "react";
import Link from "next/link";
import { albumFrames, type Project } from "@/data/projects";
import type { Chapter } from "@/data/stories";
import StudioImage from "@/components/StudioImage";
import PhotoViewer from "@/components/PhotoViewer";
import styles from "./album.module.css";

export default function Album({ project, chapters, initialFrame }: {
  project: Project;
  chapters?: Chapter[];
  initialFrame: number;
}) {
  const frames = albumFrames(project);
  const [mode, setMode] = useState(chapters?.length ? "Story" : "Gallery");
  const [active, setActive] = useState<number | null>(frames[initialFrame - 1] ? initialFrame - 1 : null);

  function select(index: number | null) {
    setActive(index);
    const url = new URL(window.location.href);
    if (index === null) url.searchParams.delete("frame");
    else url.searchParams.set("frame", String(index + 1));
    window.history.replaceState(null, "", url);
  }

  function photo(number: number, sizes: string) {
    const item = frames[number - 1];
    return (
      <button className={styles.photo} key={item.src} type="button" onClick={() => select(number - 1)}
        aria-label={`Open frame ${number} of ${frames.length} · ${item.alt}`}>
        <StudioImage src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={sizes} />
      </button>
    );
  }

  return (
    <>
      <section className={styles.intro}>
        <div>
          <p className="eyebrow">{project.type} · {project.year}</p>
          <h1 className="display-title">{project.displayTitle}</h1>
          <p className="font-serif text-xl sm:text-2xl leading-relaxed mt-6">{project.description}</p>
          <p className="text-sm text-graphite mt-7">{project.venue} · {project.location}</p>
        </div>
        <div className={project.coverOrientation === "portrait" ? styles.portrait : styles.cover}>
          <StudioImage src={project.coverImage} alt={`${project.displayTitle}, ${project.location}`} fill priority
            sizes="(max-width: 800px) 100vw, 55vw" className="object-cover"
            style={{ objectPosition: project.coverPosition }} />
        </div>
      </section>
      <section className="studio-wrap">
        <div className={styles.controls}>
          <div role="group" aria-label="Album view">
            {(chapters?.length ? ["Story", "Gallery"] : ["Gallery"]).map(view => (
              <button key={view} type="button" aria-pressed={view === mode} onClick={() => setMode(view)}>
                {view}{view === "Gallery" && ` (${frames.length})`}
              </button>
            ))}
          </div>
          <Link href="/portfolio">All work ↗</Link>
        </div>
        {mode === "Story" ? chapters?.map((chapter, i) => (
          <section className={styles.chapter} key={chapter.heading}>
            <div className={styles.label}>
              <h2><span>0{i + 1}</span> {chapter.heading}</h2>
              {chapter.note && <p>{chapter.note}</p>}
            </div>
            {chapter.rows.map(row => (
              <div key={row[0]} className={styles.row}>
                {row.map(n => photo(n, row.length === 1 ? "(max-width: 1300px) 92vw, 1200px" : "(max-width: 600px) 92vw, 45vw"))}
              </div>
            ))}
          </section>
        )) : (
          <div className={styles.gallery}>
            {frames.map(f => photo(f.number, "(max-width: 700px) 46vw, 24vw"))}
          </div>
        )}
      </section>
      {active !== null && <PhotoViewer frames={frames} index={active} select={select} />}
    </>
  );
}

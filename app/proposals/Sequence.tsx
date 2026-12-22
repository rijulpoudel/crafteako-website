"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import StudioImage from "@/components/StudioImage";
import type { AlbumImage } from "@/data/projects";
import styles from "./proposals.module.css";

type Scene = { photo: AlbumImage; number: number; label: string; text: string };

export default function Sequence({ scenes, title, location, album }: {
  scenes: Scene[]; title: string; location: string; album: string;
}) {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = scenes[index];

  function step(direction: number) {
    const next = (index + direction + scenes.length) % scenes.length;
    setIndex(next);
    return next;
  }

  return (
    <section className={styles.evening} aria-labelledby="title">
      <div className={styles.sequence}>
        <div className={styles.intro}>
          <p>{title} · {location}</p>
          <h1 id="title">Two <em>surprises</em></h1>
        </div>
        <Link className={styles.stage} href={`${album}?frame=${current.number}`}
          aria-label={`Open photo · ${current.photo.alt}`}
          onTouchStart={event => {
            const t = event.touches[0];
            touch.current = event.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={event => {
            const start = touch.current;
            touch.current = null;
            if (!start || (window.visualViewport?.scale ?? 1) > 1) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.35)) step(dx < 0 ? 1 : -1);
          }}>
          {scenes.map(({ photo }, i) => (
            <StudioImage key={photo.src} src={photo.src} alt={i === index ? photo.alt : ""} fill
              className="object-cover" priority={i === 0} sizes="(max-width: 800px) 100vw, 62vw"
              style={{ opacity: i === index ? 1 : 0 }} />
          ))}
        </Link>
        <div className={styles.story}>
          <div role="group" aria-label="Proposal moments" className={styles.moments}>
            {scenes.map(({ photo, label }, i) => (
              <button key={photo.src} type="button" aria-label={label} aria-pressed={index === i}
                onClick={() => setIndex(i)}
                onKeyDown={event => {
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    const next = step(event.key === "ArrowRight" ? 1 : -1);
                    event.currentTarget.parentElement?.querySelectorAll("button")[next].focus();
                  }
                }}>
                <StudioImage src={photo.src} alt="" fill sizes="(max-width: 800px) 22vw, 8vw" className="object-cover" />
              </button>
            ))}
          </div>
          <div className={styles.caption} aria-live="polite" aria-atomic="true">
            <p>0{index + 1} &nbsp; / &nbsp; {current.label}</p>
            <p>{current.text}</p>
          </div>
          <Link className="sweep-link" href={album}>View their story ⟶</Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { AlbumImage } from "@/data/projects";
import StudioImage from "./StudioImage";
import AlbumShare from "./AlbumShare";
import Dialog from "./Dialog";
import styles from "./viewer.module.css";

export type Frame = AlbumImage & { albumId: string; title: string; number: number };

export function framePath(frame: Frame) {
  return `/albums/${frame.albumId}?frame=${frame.shareId ?? frame.number}`;
}

export default function PhotoViewer({ frames, index, select, archive = false }: {
  frames: Frame[];
  index: number;
  select: (index: number | null) => void;
  archive?: boolean;
}) {
  const frame = frames[index];
  const start = useRef<{ x: number; y: number } | null>(null);
  const [notice, setNotice] = useState("");
  const [manualLink, setManualLink] = useState("");

  function step(direction: number) {
    setNotice("");
    setManualLink("");
    select((index + direction + frames.length) % frames.length);
  }

  async function share() {
    const url = new URL(framePath(frame), window.location.origin).href;
    try {
      if (navigator.share) {
        await navigator.share({ title: frame.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setNotice("Link copied");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setManualLink(url);
    }
  }

  return (
    <Dialog label="Photo viewer" close={() => select(null)}>
      <div className={styles.viewer} onKeyDown={e => {
        if (e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}>
        <div className={styles.bar}>
          <div>
            {archive ? <Link href={`/albums/${frame.albumId}`}>{frame.title} ↗</Link> : frame.title}
          </div>
          {!archive && <AlbumShare id={frame.albumId} title={frame.title} />}
          <button type="button" onClick={() => select(null)}>Close <span aria-hidden="true">×</span></button>
        </div>
        <div className={styles.stage}
          onTouchStart={e => {
            const t = e.touches[0];
            start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={e => {
            if (!start.current || window.visualViewport && window.visualViewport.scale > 1) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - start.current.x;
            const dy = t.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
          }}>
          <StudioImage key={frame.src} src={frame.src} alt={frame.alt} fill loading="eager"
            sizes="100vw" className="object-contain" />
        </div>
        <div className={styles.bar}>
          <button type="button" className={styles.step} onClick={() => step(-1)} aria-label="Previous image">←</button>
          <span className="tabular-nums" aria-live="polite">
            {index + 1} / {frames.length}<span className="sr-only"> · {frame.alt}</span>
          </span>
          <button type="button" onClick={share} aria-live="polite">{notice || "Share photo"}</button>
          <button type="button" className={styles.step} onClick={() => step(1)} aria-label="Next image">→</button>
        </div>
        {manualLink && <input className="p-2 bg-white text-pure-ink" aria-label="Photo link" value={manualLink}
          readOnly onFocus={e => e.target.select()} />}
      </div>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import PhotoViewer, { type Frame } from "@/components/PhotoViewer";
import StudioImage from "@/components/StudioImage";
import styles from "./archive.module.css";

export default function Wall({ frames }: { frames: Frame[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className={styles.wall}>
        {frames.map((frame, index) => (
          <figure key={frame.src}>
            <button type="button" aria-label={`Open ${frame.title}, frame ${frame.number}`}
              onClick={() => setActive(index)} className="frame-zoom">
              <StudioImage src={frame.src} alt={frame.alt} width={frame.width} height={frame.height} loading={index < 2 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 46vw, (max-width: 1000px) 31vw, 23vw" />
            </button>
            <figcaption>
              <Link href={`/albums/${frame.albumId}`}>{frame.title} ↗</Link>
            </figcaption>
          </figure>
        ))}
      </div>
      {active !== null && <PhotoViewer archive frames={frames} index={active} select={setActive} />}
    </>
  );
}

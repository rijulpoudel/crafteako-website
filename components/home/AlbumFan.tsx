"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import StudioImage from "@/components/StudioImage";
import styles from "./cover.module.css";

type Print = {
  id: string;
  name: string;
  image: string;
  alt: string;
  position: string;
  landscape: boolean;
};

// One extra print beyond each edge lets the visible seven slide in either direction.
const slots = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

function Arrow() {
  return (
    <svg aria-hidden="true" width="25" height="20" viewBox="0 0 25 20" fill="none">
      <path d="M1 10h22m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function AlbumFan({ prints }: { prints: Print[] }) {
  const [front, setFront] = useState(0);
  const drag = useRef<{ x: number; y: number; pointer: number } | null>(null);
  const openLink = useRef<HTMLAnchorElement>(null);
  const at = (n: number) => prints[((n % prints.length) + prints.length) % prints.length];
  const selected = at(front);

  return (
    <div id="work" className={styles.albums} role="region" aria-label="Featured albums"
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          // Keep keyboard focus on a stable link while the individual prints move.
          if (event.target instanceof HTMLAnchorElement && event.target !== openLink.current) {
            openLink.current?.focus({ preventScroll: true });
          }
          setFront(n => n + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      <div className={styles.fan}
        onPointerDown={event => {
          if (event.button !== 0 || !event.isPrimary) return;
          drag.current = { x: event.clientX, y: event.clientY, pointer: event.pointerId };
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || start.pointer !== event.pointerId || !event.buttons) return;
          const x = event.clientX - start.x;
          if (Math.abs(x) < 9 || Math.abs(x) <= Math.abs(event.clientY - start.y)) return;
          event.currentTarget.setPointerCapture(start.pointer);
          event.currentTarget.style.setProperty("--drag", `${Math.max(-75, Math.min(75, x * .45))}px`);
        }}
        onPointerUp={event => {
          const start = drag.current;
          if (!start || start.pointer !== event.pointerId) return;
          const x = event.clientX - start.x;
          if (event.currentTarget.hasPointerCapture(start.pointer) && Math.abs(x) > 36) {
            setFront(n => n + (x < 0 ? 1 : -1));
          }
          drag.current = null;
          event.currentTarget.style.removeProperty("--drag");
        }}
        onPointerCancel={event => {
          drag.current = null;
          event.currentTarget.style.removeProperty("--drag");
        }}>
        {slots.map(slot => {
          const print = at(front + slot);
          const distance = Math.abs(slot);
          const hidden = distance === 4;
          return (
            <Link key={front + slot} className={styles.print} data-distance={distance}
              style={{ "--slot": slot, "--drop": slot * slot, "--depth": 5 - distance } as CSSProperties}
              href={`/albums/${print.id}`} prefetch={false} draggable={false}
              aria-label={`Open album · ${print.name}`} aria-hidden={hidden} tabIndex={hidden ? -1 : undefined}>
              <span className={styles.paper}>
                <span className={styles.picture}>
                  <StudioImage src={print.image} alt={print.alt} fill priority={slot === 0}
                    sizes={print.landscape ? "(max-width: 700px) 115vw, 47vw" : "(max-width: 700px) 58vw, 24vw"}
                    className="object-cover" style={{ objectPosition: print.position }} />
                  <span className={styles.label}>{print.name} ↗</span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous album" onClick={() => setFront(n => n - 1)}><Arrow /></button>
        <div aria-live="polite" aria-atomic="true">
          <Link ref={openLink} className={styles.open} href={`/albums/${selected.id}`}>
            <span>{selected.name}</span>
            <span>Open album ↗</span>
          </Link>
        </div>
        <button type="button" aria-label="Next album" onClick={() => setFront(n => n + 1)}><Arrow /></button>
      </div>
    </div>
  );
}

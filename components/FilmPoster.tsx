"use client";

import { useState, useEffect } from "react";
import type { FilmWork } from "@/data/films";
import VideoTheaterModal from "./VideoTheaterModal";

export default function FilmPoster({ film }: { film: FilmWork }) {
  const [play, setPlay] = useState(false);
  const [hover, setHover] = useState(false);
  const [preview, setPreview] = useState(false);
  const [image, setImage] = useState(film.still);

  useEffect(() => {
    if (!hover || play) return;
    const start = setTimeout(() => setPreview(true), 650);
    const end = setTimeout(() => setPreview(false), 10500);
    return () => { clearTimeout(start); clearTimeout(end); };
  }, [hover, play]);

  return (
    <>
      <div className="relative aspect-video overflow-hidden bg-black"
        onPointerEnter={event => {
          if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) setHover(true);
        }}
        onPointerLeave={() => { setHover(false); setPreview(false); }}>
        <button type="button" aria-label={`Play ${film.title}`}
          onClick={() => { setHover(false); setPreview(false); setPlay(true); }}
          className="group cursor-pointer block w-full h-full focus-visible:-outline-offset-4 focus-visible:outline-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover"
            onError={() => setImage(image === film.still ? film.thumbnail : film.fallbackThumbnail)} />
          <span className="absolute left-5 bottom-5 bg-black/55 rounded-full w-12 h-12 grid place-items-center text-white border border-white/55 group-hover:bg-white group-hover:text-black" aria-hidden="true">▶</span>
        </button>
        {preview && <iframe title={`Muted preview of ${film.title}`} tabIndex={-1} aria-hidden="true"
          className="absolute inset-0 pointer-events-none w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?mute=1&autoplay=1&controls=0&playsinline=1&start=${film.start}&end=${film.start+10}`}
          allow="autoplay; encrypted-media" />}
      </div>
      <VideoTheaterModal film={play ? film : null} onClose={() => setPlay(false)} />
    </>
  );
}

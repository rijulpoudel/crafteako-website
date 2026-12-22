"use client";

import type { FilmWork } from "@/data/films";
import Dialog from "./Dialog";

export default function VideoTheaterModal({ film, onClose }: {
  film: FilmWork | null;
  onClose: () => void;
}) {
  if (!film) return null;
  return (
    <Dialog label={`${film.title} music video`} close={onClose}>
      <div className="max-w-6xl w-full m-auto">
        <div className="flex justify-between gap-5 px-4 py-4 items-center">
          <div>
            <h2 className="font-serif text-2xl">{film.title}</h2>
            <p className="text-sm opacity-75">{film.artist}</p>
          </div>
          <button className="cursor-pointer min-h-11 whitespace-nowrap" type="button" onClick={onClose}>Close ×</button>
        </div>
        <iframe className="w-full aspect-video min-h-[200px] bg-black"
          src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={film.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        <a className="inline-flex items-center min-h-11 m-3 text-sm sweep-link"
          href={film.youtubeUrl} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
      </div>
    </Dialog>
  );
}

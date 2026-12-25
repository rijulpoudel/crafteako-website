"use client";

import { siteUrl } from "@/data/site";
import { shareAlbum } from "@/public/album-share.js";
import "@/public/album-share.css";

export default function AlbumShare({ id, title }: { id: string; title: string }) {
  const url = new URL(`/albums/${id}`, siteUrl).href;

  return (
    <button type="button" className="album-share" title="Share album" aria-label="Share album"
      onClick={() => shareAlbum(title, url)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 15V2m-5 5 5-5 5 5M6 10H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1" />
      </svg>
      <span>Share<span> album</span></span>
    </button>
  );
}

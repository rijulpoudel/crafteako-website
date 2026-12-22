"use client";

import { useEffect, useRef, useState } from "react";
import { FILMS } from "@/data/films";
import Dialog from "./Dialog";

const length = 18;
type Player = { destroy: () => void };
type YouTube = {
  Player: new (target: HTMLIFrameElement, options: {
    events: {
      onStateChange: (event: { data: number }) => void;
      onError: () => void;
    };
  }) => Player;
};

declare global {
  interface Window {
    YT?: YouTube;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function ReelPlayer({ close }: { close: () => void }) {
  const mount = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const container = mount.current!;
    const film = FILMS[index];
    let player: Player | undefined;
    const iframe = document.createElement("iframe");
    iframe.title = `Director’s reel · ${film.title}`;
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.src = `https://www.youtube-nocookie.com/embed/${film.youtubeId}?enablejsapi=1&origin=${encodeURIComponent(location.origin)}&autoplay=1&mute=1&playsinline=1&rel=0&start=${film.start}&end=${film.start + length}`;
    container.appendChild(iframe);

    function init() {
      if (!window.YT?.Player || player || !iframe.isConnected) return;
      player = new window.YT.Player(iframe, {
        events: {
          onStateChange: ({ data }) => {
            if (data !== 0 || !iframe.isConnected) return;
            if (index + 1 < FILMS.length) setIndex(index + 1);
            else setEnded(true);
          },
          onError: () => setError(true),
        },
      });
    }

    let script: HTMLScriptElement | undefined;
    if (window.YT?.Player) init();
    else {
      window.onYouTubeIframeAPIReady = init;
      script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => setError(true);
      document.head.appendChild(script);
    }
    return () => {
      if (window.onYouTubeIframeAPIReady === init) delete window.onYouTubeIframeAPIReady;
      script?.remove();
      player?.destroy();
      iframe.remove();
    };
  }, [index]);

  function jump(next: number) {
    setEnded(false);
    setError(false);
    setIndex(next);
  }

  return (
    <Dialog label="Director’s reel" close={close}>
      <div className="m-auto w-full max-w-6xl">
        <div className="flex items-center justify-between py-3 px-4 gap-4">
          <span aria-live="polite">{index + 1} / {FILMS.length} · {FILMS[index].title}</span>
          <button type="button" className="cursor-pointer min-h-11 px-2" onClick={close}>Close ×</button>
        </div>
        <div className="aspect-video min-h-[200px] w-full bg-black" ref={mount} />
        <div className="flex flex-wrap items-center justify-between px-4 py-4 gap-4">
          {error && <p role="alert">The reel couldn’t load. Watch the film on YouTube.</p>}
          <a href={FILMS[index].youtubeUrl} target="_blank" rel="noreferrer">Full film on YouTube ↗</a>
          <button className="cursor-pointer min-h-11" onClick={() => jump((index + 1) % FILMS.length)}>
            {ended ? "Replay reel ↻" : index + 1 === FILMS.length ? "First clip ←" : "Next clip →"}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

export default function DirectorReel() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="inline-flex gap-3 items-center bg-white text-footer-sky rounded-full px-6 py-3 min-h-11 cursor-pointer font-medium text-[15px] hover:bg-warm-stone">
        <span aria-hidden="true">▶</span> Director’s reel · {length * FILMS.length}s
      </button>
      {open && <ReelPlayer close={() => setOpen(false)} />}
    </>
  );
}

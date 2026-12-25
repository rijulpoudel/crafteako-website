import Link from "next/link";
import { CrafteakoLogo } from "@/components/BrandMarks";
import { workLinks } from "@/data/sessions";

const ALBUM_LINKS = [
  { label: "For Bhattu", href: "/albums/bhattu" },
  { label: "Asem & Himal", href: "/albums/asem-himal" },
  { label: "Claire & Daniel", href: "/albums/claire-daniel" },
  { label: "Samantha & Rob", href: "/albums/samantha-rob" },
  { label: "Paper Plane", href: "/albums/paperplane" },
  { label: "Xavier Murray", href: "/albums/xavier" },
];

const STUDIO_LINKS = [
  { label: "Full archive", href: "/portfolio" },
  { label: "Graduation sessions", href: "/graduations" },
  { label: "About", href: "/#about" },
  { label: "Inquire", href: "/contact" },
];

function AnimatedPrairieBirds() {
  return (
    <svg
      viewBox="0 0 1200 180"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 w-full h-[150px] sm:h-[190px] z-10 overflow-visible"
    >
      {/* Distant small flock drifting across left sky */}
      <g className="flock-path" fill="#F2EFE9">
        {[
          { x: 0, y: 112, s: 0.42 },
          { x: 26, y: 102, s: 0.36 },
          { x: 48, y: 118, s: 0.4 },
          { x: 74, y: 108, s: 0.34 },
          { x: 96, y: 96, s: 0.38 },
          { x: 122, y: 112, s: 0.32 },
        ].map((b, idx) => (
          <g key={idx} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
            <path
              className="wing-l wing-slow"
              d="M0 0 C-7 -9 -16 -10 -24 -4 C-16 -4 -8 -1 0 3 Z"
            />
            <path
              className="wing-r wing-slow"
              d="M0 0 C7 -9 16 -10 24 -4 C16 -4 8 -1 0 3 Z"
            />
          </g>
        ))}
      </g>

      {/* Hero soaring bird 1 */}
      <g className="bird-path-a" fill="#F4F2EC">
        <g transform="translate(0, 84) scale(0.95)">
          <ellipse cx="0" cy="2" rx="4.5" ry="1.8" />
          <path
            className="wing-l"
            d="M-1 1 C-9 -12 -22 -14 -33 -5 C-22 -6 -11 -1 -2 4 Z"
          />
          <path
            className="wing-r"
            d="M1 1 C9 -12 22 -14 33 -5 C22 -6 11 -1 2 4 Z"
          />
        </g>
      </g>

      {/* Hero soaring bird 2 */}
      <g className="bird-path-b" fill="#F4F2EC">
        <g transform="translate(0, 62) scale(0.74)">
          <ellipse cx="0" cy="2" rx="4.2" ry="1.6" />
          <path
            className="wing-l wing-slow"
            d="M-1 1 C-9 -11 -21 -13 -31 -4 C-21 -5 -10 -1 -2 4 Z"
          />
          <path
            className="wing-r wing-slow"
            d="M1 1 C9 -11 21 -13 31 -4 C21 -5 10 -1 2 4 Z"
          />
        </g>
      </g>

      {/* Hero soaring bird 3 */}
      <g className="bird-path-c" fill="#F4F2EC">
        <g transform="translate(0, 108) scale(0.62)">
          <ellipse cx="0" cy="2" rx="4" ry="1.5" />
          <path
            className="wing-l"
            d="M-1 1 C-8 -10 -19 -12 -29 -4 C-19 -5 -10 -1 -2 3.5 Z"
          />
          <path
            className="wing-r"
            d="M1 1 C8 -10 19 -12 29 -4 C19 -5 10 -1 2 3.5 Z"
          />
        </g>
      </g>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-footer-sky">
      <div
        data-nav-theme="dark"
        data-nav-hide="true"
        className="mx-auto overflow-hidden bg-[#1C3048] text-[#F4F2EC] shadow-sm"
      >
        {/* Top directory in the open sky */}
        <div className="studio-wrap pt-10 sm:pt-14 pb-8 sm:pb-10">
          {/* Header Row: Real Crafteako Logo + Title + Tagline */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F4F2EC]/30">
            <Link
              href="/"
              className="flex items-center gap-3 text-[#F4F2EC] hover:opacity-85 transition-opacity"
            >
              <CrafteakoLogo className="w-8 h-8 sm:w-9 sm:h-9 block text-[#F4F2EC] shrink-0" />
              <span className="font-serif text-[2rem] sm:text-[2.5rem] leading-none tracking-[-0.015em] font-normal">
                Crafteako
              </span>
            </Link>

            <p className="font-serif italic text-[14px] sm:text-[15px] text-[#F4F2EC]/80">
              Photography &amp; film by Rijul
            </p>
          </div>

          {/* 4-column hairline-divided directory */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 text-[14px]">
            {/* Column 1 */}
            <div className="space-y-2">
              <p className="font-serif italic text-[15px] text-[#F4F2EC]/80 mb-3">
                Work
              </p>
              {workLinks.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="sweep-link text-[#F4F2EC]/95 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-2 lg:border-l lg:border-[#F4F2EC]/18 lg:pl-7">
              <p className="font-serif italic text-[15px] text-[#F4F2EC]/80 mb-3">
                Albums
              </p>
              {ALBUM_LINKS.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="sweep-link text-[#F4F2EC]/95 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>

            {/* Column 3 */}
            <div className="space-y-2 lg:border-l lg:border-[#F4F2EC]/18 lg:pl-7">
              <p className="font-serif italic text-[15px] text-[#F4F2EC]/80 mb-3">
                Studio
              </p>
              {STUDIO_LINKS.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="sweep-link text-[#F4F2EC]/95 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </div>

            {/* Column 4 */}
            <div className="space-y-2 lg:border-l lg:border-[#F4F2EC]/18 lg:pl-7">
              <p className="font-serif italic text-[15px] text-[#F4F2EC]/80 mb-3">
                Write
              </p>
              <div>
                <a
                  href="mailto:hello@crafteako.com"
                  className="sweep-link text-[#F4F2EC]/95 hover:text-white"
                >
                  hello@crafteako.com
                </a>
              </div>
              <p className="text-[#F4F2EC]/85">Lawrence &amp; Kansas City</p>
              <div className="flex flex-wrap items-center gap-4 pt-0.5 text-[13px] text-[#F4F2EC]/80">
                <a
                  href="https://instagram.com/crafteako"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sweep-link hover:text-white"
                >
                  Instagram
                </a>
                <a
                  href="https://youtube.com/@crafteako"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sweep-link hover:text-white"
                >
                  YouTube
                </a>
                <a
                  href="https://tiktok.com/@crafteako"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sweep-link hover:text-white"
                >
                  TikTok
                </a>
              </div>
              <p className="font-serif italic text-[13px] text-[#F4F2EC]/65 pt-2">
                Available for travel.
              </p>
            </div>
          </div>
        </div>

        {/* Open Sky Flying Zone + Engraved Kansas Flint Hills & Campanile Horizon */}
        <div className="relative w-full pt-20 sm:pt-28 overflow-hidden">
          <AnimatedPrairieBirds />

          <div className="relative w-full">
            {/* Soft top fade ensures zero seam between solid #1C3048 sky and etched clouds */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#1C3048] via-[#1C3048]/35 to-transparent z-[1]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kansas-footer-etching.jpg"
              loading="lazy"
              alt="Engraved illustration of the Kansas Flint Hills and Lawrence prairie horizon"
              className="w-full h-auto block select-none"
            />
            <div className="absolute right-4 sm:right-8 bottom-3 sm:bottom-4 z-10 px-2.5 py-1 rounded bg-[#1C3048]/75 backdrop-blur-[2px]">
              <p className="text-[11px] tracking-wide text-[#F4F2EC]/85">
                © {new Date().getFullYear()} Crafteako
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

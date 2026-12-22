import Link from "next/link";
import { FILMS } from "@/data/films";
import DirectorReel from "../DirectorReel";
import FilmPoster from "../FilmPoster";
import { inquiryHref } from "@/data/sessions";

export default function CinemaSection() {
  return (
    <section id="films" className="bg-[#14191e] text-white py-14 md:py-20">
      <div className="studio-wrap">
        <div className="flex flex-wrap justify-between items-center gap-6 mb-10">
          <div>
            <p className="text-sm text-white/75 mb-3">Directed by Rijul Poudel</p>
            <h1 className="font-serif text-5xl md:text-7xl tracking-tight">Music <i>videos</i></h1>
          </div>
          <DirectorReel />
        </div>
        <div className="grid gap-10 md:gap-6 md:grid-cols-2">
          {FILMS.map(film => (
            <article key={film.id}>
              <FilmPoster film={film} />
              <h3 className="font-serif text-3xl md:text-4xl mt-6">
                <Link className="sweep-link" href={`/films/${film.id}`}>{film.title} <span className="text-lg">↗</span></Link>
              </h3>
              <p className="text-sm text-white/75">{film.artist}</p>
            </article>
          ))}
        </div>
        <div className="border-t border-white/25 mt-10 pt-6 flex gap-6 flex-wrap items-center justify-between">
          <Link className="sweep-link" href={inquiryHref("Music Video")}>Discuss a music video ↗</Link>
          <Link className="sweep-link" href="/portfolio">All work →</Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/data/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilmPoster from "@/components/FilmPoster";
import { FILMS } from "@/data/films";
import { inquiryHref } from "@/data/sessions";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return FILMS.map(({ id }) => ({ id }));
}

async function getFilm({ params }: Props) {
  const { id } = await params;
  const film = FILMS.find(item => item.id === id);
  if (!film) notFound();
  return film;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const film = await getFilm(props);
  const title = `${film.title} · ${film.artist} | Crafteako`;
  const metadata = pageMetadata(title, film.note, `/films/${film.id}`, film.thumbnail);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "video.other" } };
}

export default async function FilmPage(props: Props) {
  const film = await getFilm(props);
  return (
    <>
      <Navbar active="Music Video" />
      <main className="bg-[#14191e] text-white">
        <div className="studio-wrap py-12 md:py-24 grid lg:grid-cols-[1.65fr_1fr] items-center gap-8 lg:gap-16">
          <FilmPoster film={film} />
          <div>
            <Link href="/films" className="text-sm sweep-link">← All films</Link>
            <h1 className="display-title mt-5">{film.title}</h1>
            <p>{film.artist}</p>
            <p className="mt-6 font-serif text-2xl leading-snug">{film.note}</p>
            <p className="text-sm text-white/75 mt-5">Directed by Rijul Poudel</p>
            <div className="flex gap-6 flex-wrap mt-9 text-sm">
              <a className="sweep-link" href={film.youtubeUrl} target="_blank" rel="noreferrer">YouTube ↗</a>
              <Link className="sweep-link" href={inquiryHref("Music Video")}>Discuss a music video ↗</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

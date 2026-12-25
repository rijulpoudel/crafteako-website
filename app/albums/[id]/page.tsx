import type { Metadata } from "next";
import { pageMetadata } from "@/data/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import AlbumShare from "@/components/AlbumShare";
import Footer from "@/components/Footer";
import { findProjectById, projects } from "@/data/projects";
import { inquiryHref, sessions } from "@/data/sessions";
import { stories } from "@/data/stories";
import Album from "./Album";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ frame?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { project } = findProjectById((await params).id);
  if (!project) notFound();
  const number = Number((await searchParams).frame);
  const frame = project.albumImages[number - 1];
  const title = `${project.displayTitle} · ${project.type} · ${project.location} | Crafteako`;
  const url = `/albums/${project.id}`;
  const metadata = pageMetadata(title, project.description, url, frame?.src ?? project.coverImage);
  if (frame && metadata.openGraph) metadata.openGraph.url = `${url}?frame=${number}`;
  return metadata;
}

export default async function AlbumPage({ params, searchParams }: Props) {
  const { project, index } = findProjectById((await params).id);
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index + projects.length - 1) % projects.length];
  const number = Number((await searchParams).frame);
  const session = sessions[project.type];

  return (
    <>
      <Navbar active={project.type} albumAction={<AlbumShare id={project.id} title={project.displayTitle} />} />
      <main>
        <Album project={project} chapters={stories[project.id]} initialFrame={number || 0} />
        <section className="bg-warm-stone text-center px-5 py-16">
          <h2 className="font-serif text-4xl sm:text-5xl">Planning your own {project.type.toLowerCase()}{project.type === "Portrait" ? " session" : ""}?</h2>
          <p className="mx-auto max-w-lg text-graphite mt-4 mb-7">{session.answer}</p>
          <Link className="ink-button" href={inquiryHref(project.type)}>{session.action} ↗</Link>
          {project.type === "Graduation" && <Link className="story-link mx-5" href="/graduations#packages">Packages →</Link>}
        </section>
        <nav aria-label="Other albums" className="studio-wrap flex flex-wrap gap-5 justify-between py-9 text-sm">
          <Link href={`/albums/${prev.id}`}>← {prev.displayTitle}</Link>
          <Link href="/portfolio" className="sweep-link">All work</Link>
          <Link href={`/albums/${next.id}`}>{next.displayTitle} →</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}

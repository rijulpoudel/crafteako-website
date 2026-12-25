import { pageMetadata } from "@/data/site";
import { redirect } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StudioImage from "@/components/StudioImage";
import { albumFrames, projects, type ProjectCategory } from "@/data/projects";
import { inquiryHref, sessions } from "@/data/sessions";
import Wall from "./Wall";
import styles from "./archive.module.css";

const categories: Record<ProjectCategory, string> = {
  Wedding: "Weddings",
  Proposal: "Proposals",
  Graduation: "Graduations",
  Portrait: "Portraits",
};

export const metadata = pageMetadata(
  "Explore photography & film | Crafteako",
  "Browse weddings, proposals, graduation sessions and portraits by Rijul Poudel in Lawrence, Kansas City and St. Louis.",
  "/portfolio",
  "/albums/asem-himal/cover.jpg",
);

const leads = [
  ["bhattu", 10], ["asem-himal", 20], ["linh", 1], ["claire-daniel", 6], ["paperplane", 1],
  ["samantha-rob", 10], ["asem-himal", 2], ["xavier", 1], ["bijay", 2],
] as const;

function interleave(albums: typeof projects) {
  const groups = albums.map(albumFrames);
  const all = groups.flat();
  const lead = leads.flatMap(([id, n]) => all.filter(f => f.albumId === id && f.number === n));
  const seen = new Set(lead.map(f => f.src));
  const frames = [...lead];
  for (let i = 0; i < Math.max(...groups.map(group => group.length)); i++) {
    for (const group of groups) {
      const frame = group[i];
      if (frame && !seen.has(frame.src)) {
        seen.add(frame.src);
        frames.push(frame);
      }
    }
  }
  return frames;
}

type Props = { searchParams: Promise<{ category?: string; view?: string }> };

export default async function Explore({ searchParams }: Props) {
  const { category, view } = await searchParams;
  if (category === "Films") redirect("/films");
  const active = (Object.keys(categories) as ProjectCategory[]).find(type => categories[type] === category);
  const albums = active ? projects.filter(p => p.type === active) : projects;
  const frames = interleave(albums);
  const showAlbums = view === "albums";

  function href(label?: string, albumView = showAlbums) {
    const params = new URLSearchParams();
    if (label) params.set("category", label);
    if (albumView) params.set("view", "albums");
    return params.size ? `/portfolio?${params}` : "/portfolio";
  }

  return (
    <>
      <Navbar active={active} albums={showAlbums} />
      <main className={styles.archive}>
        <div className={styles.title}>
          <h1 className="display-title">{showAlbums ? "Albums" : "Explore"}</h1>
          <nav aria-label="Display work">
            <Link href={href(category, false)} aria-current={!showAlbums || undefined}>Frames ({frames.length})</Link>
            <Link href={href(category, true)} aria-current={showAlbums || undefined}>Albums ({albums.length})</Link>
          </nav>
        </div>
        <nav className={styles.filters} aria-label="Filter by category">
          <Link href={href()} aria-current={!active || undefined}>All</Link>
          {Object.values(categories).map(label => (
            <Link key={label} href={href(label)} aria-current={category === label || undefined}>{label}</Link>
          ))}
          <Link href="/films">Films ↗</Link>
        </nav>
        {showAlbums ? (
          <div className={styles.albums}>
            {albums.map(p => (
              <Link key={p.id} href={`/albums/${p.id}`}>
                <div className="relative aspect-[4/3] frame-zoom bg-warm-stone">
                  <StudioImage src={p.coverImage} alt="" fill sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 33vw"
                    className="object-cover" style={{ objectPosition: p.coverPosition }} />
                </div>
                <h2>{p.displayTitle}</h2>
                <p>{p.type} · {p.year}</p>
              </Link>
            ))}
          </div>
        ) : <Wall key={active ?? "all"} frames={frames} />}
        <div className="flex justify-center mt-14">
          <Link href={inquiryHref(active)} className="ink-button">{sessions[active ?? "Other"].action} ↗</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

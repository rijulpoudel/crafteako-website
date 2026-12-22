import { redirect } from "next/navigation";
import Link from "next/link";
import { pageMetadata } from "@/data/site";
import Navbar from "@/components/Navbar";
import StudioCover from "@/components/home/StudioCover";
import StatementBio from "@/components/home/StatementBio";
import Footer from "@/components/Footer";

type Props = { searchParams: Promise<{ work?: string }> };

export const metadata = pageMetadata(
  "Crafteako | Photography & film by Rijul Poudel",
  "Weddings, proposals, graduations and music videos by Rijul Poudel in Lawrence and Kansas City.",
  "/", "/about-me.jpg",
);

export default async function Home({ searchParams }: Props) {
  const { work } = await searchParams;
  if (work === "weddings" || work === "proposals" || work === "graduations") redirect(`/${work}`);

  return (
    <>
      <Navbar home />
      <main>
        <StudioCover />
        <StatementBio />
        <div id="rates" className="bg-warm-stone">
          <div className="studio-wrap py-12 flex flex-wrap gap-4 items-center justify-between">
            <h2 className="font-serif text-3xl md:text-4xl">Graduating at KU?</h2>
            <Link href="/graduations" className="story-link">Explore graduation packages →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

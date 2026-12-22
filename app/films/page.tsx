import { pageMetadata } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinemaSection from "@/components/home/CinemaSection";

export const metadata = pageMetadata(
  "Music videos directed by Rijul Poudel | Crafteako",
  "Watch the director’s reel, Ta Garjide and Lok Katha Ki Pari, or talk to Rijul about directing your music video.",
  "/films",
  "https://i.ytimg.com/vi/cCr_WikOMso/maxresdefault.jpg",
);

export default function Films() {
  return (
    <>
      <Navbar active="Music Video" />
      <main><CinemaSection /></main>
      <Footer />
    </>
  );
}

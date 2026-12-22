import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StudioImage from "@/components/StudioImage";
import { findProjectById } from "@/data/projects";
import { inquiryHref } from "@/data/sessions";
import { pageMetadata } from "@/data/site";
import styles from "./weddings.module.css";

export const metadata = pageMetadata(
  "Wedding photography | Crafteako",
  "Asem and Himal’s wedding in Overland Park, from the morning preparations to a Nepali reception with both families.",
  "/weddings", "/albums/asem-himal/14-through-the-veil.jpg",
);

export default function WeddingsPage() {
  const { project } = findProjectById("asem-himal");
  if (!project) throw new Error("Missing Asem and Himal’s wedding album");
  const album = `/albums/${project.id}`;
  const photos = project.albumImages;

  function print(n: number, sizes: string, position = "center", priority = false) {
    const photo = photos[n - 1];
    return (
      <Link className="frame-zoom" href={`${album}?frame=${n}`}>
        <StudioImage src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority}
          className="object-cover" style={{ objectPosition: position }} />
      </Link>
    );
  }

  return (
    <>
      <Navbar active="Wedding" />
      <main className={styles.feature}>
        <section aria-labelledby="story-title">
          <div className={styles.pair}>
            {print(14, "(max-width: 560px) 100vw, 65vw", "57% 50%", true)}
            {print(15, "(max-width: 560px) 100vw, 65vw", "43% 50%", true)}
          </div>
          <div className={styles.caption}>
            <div>
              <p className="eyebrow">{project.displayTitle} · {project.location}</p>
              <h1 id="story-title" className="display-title">Through the <em>veil</em></h1>
            </div>
            <Link href={album} className="story-link">View story <span aria-hidden="true">⟶</span></Link>
          </div>
        </section>

        <section className={styles.morning}>
          <div className={styles.details}>
            {print(5, "(max-width: 700px) 42vw, 22vw")}
            {print(9, "(max-width: 700px) 90vw, 48vw", "32% center")}
          </div>
          <div className={styles.note}>
            <h2>Before the veil, <em>a little mirror.</em></h2>
            <p>I see Asem’s smile first. Then the hand on her shoulder and the two women leaning in beside her.</p>
            <p>I love photographing the morning. It’s when I get to see how a family takes care of each other.</p>
          </div>
        </section>

        <figure className={styles.dance}>
          {print(26, "100vw", "39% 45%")}
          <figcaption>
            <p>Later that evening <i>·</i> The reception</p>
            <Link href={album} className="sweep-link">Asem &amp; Himal’s album ↗</Link>
          </figcaption>
        </figure>
        <section className={styles.invite}>
          <h2>Who do you want <em>in the frame?</em></h2>
          <div>
            <p>Tell me about your families, the traditions you’re bringing together and where you’ll be celebrating. A city and a rough date are enough to start.</p>
            <Link href={inquiryHref("Wedding")} className="ink-button">Check my date ↗</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StudioImage from "@/components/StudioImage";
import { findProjectById } from "@/data/projects";
import { inquiryHref } from "@/data/sessions";
import { pageMetadata } from "@/data/site";
import Sequence from "./Sequence";
import styles from "./proposals.module.css";

const moments = [
  [1, "A note", "Claire reached up for one of the notes hanging from the lights. Daniel stood beside her."],
  [2, "The question", "When she looked back, he was on one knee. Her hand went straight to her mouth."],
  [10, "The front door", "Inside, their families were waiting. There was that same hand over her smile."],
  [11, "The celebration", "A hug at the door, then another. The surprise in the backyard had turned into a family party."],
] as const;

export const metadata = pageMetadata(
  "Surprise proposal photography | Crafteako",
  "A backyard strung with lights in Overland Park and a garden at Loose Park. Two proposals photographed by Rijul Poudel.",
  "/proposals", "/albums/claire-daniel/01-reading-notes.jpg",
);

export default function ProposalsPage() {
  const { project: claire } = findProjectById("claire-daniel");
  const { project: samantha } = findProjectById("samantha-rob");
  if (!claire || !samantha) throw new Error("Missing proposal album");
  const scenes = moments.map(([n, label, text]) => ({
    photo: claire.albumImages[n - 1], label, text, number: n,
  }));

  return (
    <>
      <Navbar active="Proposal" />
      <main>
        <Sequence title={claire.displayTitle} location={claire.location} album={`/albums/${claire.id}`} scenes={scenes} />
        <section className={styles.garden}>
          <div className={styles.gardenIntro}>
            <div>
              <p className="eyebrow">{samantha.venue} · {samantha.location}</p>
              <h2 className="display-title">Samantha <em>&amp; Rob</em></h2>
            </div>
            <p>First, they were laughing at something on her phone. A moment later, Rob was down on one knee by the railing.</p>
          </div>
          <div className={styles.strip}>
            {[3, 5, 8].map(n => {
              const photo = samantha.albumImages[n - 1];
              return (
                <Link href={`/albums/${samantha.id}?frame=${n}`} key={n} className="frame-zoom">
                  <StudioImage src={photo.src} alt={photo.alt} fill sizes="(max-width: 650px) 94vw, 40vw"
                    className="object-cover" />
                </Link>
              );
            })}
          </div>
          <Link href={`/albums/${samantha.id}`} className="story-link">View their story →</Link>
        </section>
        <section className={styles.plan}>
          <h2 className="display-title">How do we <em>keep it quiet?</em></h2>
          <p>Tell me where you’re thinking of asking and when it’s safe to reply. We’ll pick a spot where I can see you both, agree on a signal and decide who else will be in on it.</p>
          <Link className="ink-button" href={inquiryHref("Proposal")}>Plan a surprise ↗</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

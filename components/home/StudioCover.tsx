import { projects } from "@/data/projects";
import AlbumFan from "./AlbumFan";
import styles from "./cover.module.css";

// Starting at the front print and working to the right. Omit frame to use the album cover.
const selections: { id: string; frame?: number; position?: string }[] = [
  { id: "bhattu", frame: 1, position: "50% 19%" },
  { id: "claire-daniel", frame: 6, position: "34% 50%" },
  { id: "xavier", frame: 4, position: "86% 50%" },
  { id: "samantha-rob", frame: 8, position: "70% 50%" },
  { id: "bijay" },
  { id: "minjun", frame: 7 },
  { id: "paperplane" },
  { id: "linh" },
  { id: "asem-himal", frame: 15, position: "76% 50%" },
];

const prints = selections.map(({ id, frame, position }) => {
  const project = projects.find(item => item.id === id);
  if (!project) throw new Error(`Missing homepage album ${id}`);
  const photo = frame ? project.albumImages[frame - 1] : null;
  return {
    id,
    name: project.shortTitle ?? project.displayTitle,
    image: photo?.src ?? project.coverImage,
    alt: photo?.alt ?? project.displayTitle,
    position: position ?? project.coverPosition ?? "center",
    landscape: photo ? photo.width > photo.height : project.coverOrientation === "landscape",
  };
});

export default function StudioCover() {
  return (
    <section className={styles.cover} aria-labelledby="studio-title">
      <div className={styles.masthead}>
        <h1 id="studio-title">Crafteako</h1>
        <p className={styles.byline}>Photography <i>&amp;</i> film<br /> by <a href="#about">Rijul Poudel</a></p>
        <p className={styles.place}>Lawrence <i>&amp;</i><br /> Kansas City</p>
      </div>
      <AlbumFan prints={prints} />
    </section>
  );
}

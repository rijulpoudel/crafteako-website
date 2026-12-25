export interface AlbumImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
  shareId?: string;
}

export type ProjectCategory =
  | "Wedding"
  | "Proposal"
  | "Graduation"
  | "Portrait";

export interface Project {
  id: string;
  aliases?: string[];
  firstName: string;
  lastName: string;
  displayTitle: string;
  shortTitle?: string;
  type: ProjectCategory;
  year: string;
  coverImage: string;
  coverOrientation: "landscape" | "portrait";
  coverPosition?: string;
  featuredImage: string;
  featuredPosition?: string;
  description: string;
  venue: string;
  location: string;
  format: string;
  albumImages: AlbumImage[];
}

const cdn = (id: string, asset: string) => `crafteako/projects/${id}/${asset}`;
const asem = (file: string) => `/albums/asem-himal/${file}`;
const claire = (file: string) => `/albums/claire-daniel/${file}`;
const samantha = (file: string) => `/albums/samantha-rob/${file}`;
const bhattu = (id: string) => `/albums/bhattu/photos/${id}.jpg`;

// The portfolio features a selection. Shared photos open in the full weekend roll.
const weekendFrame = (shareId: string, width: number, height: number, alt: string): AlbumImage =>
  ({ src: bhattu(shareId), shareId, width, height, alt });

export const projects: Project[] = [
  {
    id: "bhattu",
    firstName: "Navin",
    lastName: "Bhattarai",
    displayTitle: "Navin “Bhattu” Bhattarai",
    shortTitle: "For Bhattu",
    type: "Graduation",
    year: "2026",
    coverImage: bhattu("c9895"),
    coverOrientation: "landscape",
    featuredImage: bhattu("c9736"),
    description:
      "Nine of us came to St. Louis for Navin’s graduation. We put our phone clips, his portraits and a letter to Bhattu in one album.",
    venue: "Washington University in St. Louis",
    location: "St. Louis, MO",
    format: "Graduation Weekend",
    albumImages: [
      weekendFrame("c9736", 1855, 3000, "Navin Bhattarai smiling in his green WashU gown and Nepal stole, holding a bouquet"),
      weekendFrame("c9740", 2000, 3000, "Bhattu in profile with a red tassel and a bouquet of roses"),
      weekendFrame("c9743", 2000, 3000, "The sun shining through the tassel on Navin’s cap"),
      weekendFrame("c9787e", 3000, 2000, "Bhattu laughing in the middle of a handshake with Rijul"),
      weekendFrame("c9815", 3000, 2000, "Arika Didi giving Bhattu the first chocolate after the ceremony"),
      weekendFrame("c9850", 3000, 2000, "Navin sitting cross-legged on the Danforth Campus seal"),
      weekendFrame("c9855e", 3000, 2000, "Navin looking across campus from the top of the steps"),
      weekendFrame("c9862e", 2733, 3000, "Navin on the stone steps with his bouquet beside him"),
      weekendFrame("c9888", 3000, 2612, "Bhattu seen from above on the steps"),
      weekendFrame("c9895", 3000, 2000, "Bhattu lying on the grass in sunglasses with yellow roses under his arm"),
      weekendFrame("c9911", 3000, 2000, "Navin silhouetted against the classroom windows"),
      weekendFrame("c9922", 3000, 1829, "Bhattu with his feet up and flowers on the desk in the lecture hall"),
      weekendFrame("c9926", 2799, 3000, "Bhattu leaning back with his arms across the seats"),
      weekendFrame("c9960", 3000, 2000, "Navin beside the chalkboard with Bhattu ’26 and a little graduation cap drawn in chalk"),
    ],
  },
  {
    id: "asem-himal",
    aliases: ["himal-asem"],
    firstName: "Asem",
    lastName: "Himal",
    displayTitle: "Asem & Himal",
    type: "Wedding",
    year: "2026",
    coverImage: asem("cover.jpg"),
    coverOrientation: "landscape",
    coverPosition: "center 22%",
    featuredImage: asem("cover.jpg"),
    featuredPosition: "center 22%",
    description:
      "Asem and Himal brought two families and two cultures together in Overland Park, joining her Uzbek heritage with his Nepalese roots. After morning preparations and the ceremony, they celebrated with a close-knit Nepali marriage reception full of tika blessings and dancing.",
    venue: "Ceremony & Nepali Reception",
    location: "Overland Park, KS",
    format: "Wedding Album",
    albumImages: [
      { src: asem("01-morning-laugh.jpg"), width: 1187, height: 1800, alt: "Asem laughing during morning hair preparations" },
      { src: asem("02-window-silhouette-bw.jpg"), width: 1087, height: 1800, alt: "Asem getting ready in monochrome window light" },
      { src: asem("03-bridal-tray.jpg"), width: 1800, height: 1268, alt: "Bridal silver tray with red embroidered textiles and bangles" },
      { src: asem("04-gold-tilahari.jpg"), width: 1800, height: 1415, alt: "Gold Nepali bridal tilahari necklace and crimson bangles" },
      { src: asem("05-crimson-silk-sari.jpg"), width: 1226, height: 1800, alt: "Folded crimson and gold silk bridal sari in window light" },
      { src: asem("06-gold-bracelet.jpg"), width: 1200, height: 1800, alt: "Close-up of a delicate gold bracelet on Asem's wrist" },
      { src: asem("07-draping-sari.jpg"), width: 1800, height: 1297, alt: "Family laughing while helping drape Asem's bridal sari" },
      { src: asem("08-red-lipstick.jpg"), width: 1175, height: 1800, alt: "Asem applying red lipstick before the ceremony" },
      { src: asem("09-mirror-families.jpg"), width: 1800, height: 796, alt: "Both families reflected smiling together in the mirror" },
      { src: asem("10-stone-archway.jpg"), width: 1800, height: 1013, alt: "Limestone architectural detail outside the ceremony" },
      { src: asem("11-arrival-sunlight.jpg"), width: 1767, height: 993, alt: "Guests gathering in spring sunlight before the ceremony" },
      { src: asem("12-shubha-bibaha.jpg"), width: 1767, height: 939, alt: "Traditional crimson Nepali Shubha Bibaha welcome banner" },
      { src: asem("13-family-greetings.jpg"), width: 1800, height: 1034, alt: "Uzbek and Nepali family members greeting each other warmly" },
      { src: asem("14-through-the-veil.jpg"), width: 1800, height: 1013, alt: "Himal and family framed through Asem's crimson bridal veil" },
      { src: asem("15-first-glance-veil.jpg"), width: 1800, height: 1034, alt: "Himal smiling across at Asem behind her sheer red veil" },
      { src: asem("16-sindoor-blessing.jpg"), width: 1613, height: 1037, alt: "Asem beaming during the sindoor blessing" },
      { src: asem("17-stage-portrait.jpg"), width: 1800, height: 1253, alt: "Asem and Himal seated together during the Nepali reception" },
      { src: asem("18-uzbek-family-portrait.jpg"), width: 1800, height: 1282, alt: "Asem and Himal with her Uzbek family under warm lights" },
      { src: asem("19-dhaka-topi-family.jpg"), width: 1800, height: 1253, alt: "Cross-cultural family portrait at the reception" },
      { src: asem("cover.jpg"), width: 1800, height: 1213, alt: "Himal turning to look at Asem smiling under golden fairy lights" },
      { src: asem("20-cake-moment.jpg"), width: 1800, height: 1393, alt: "Asem and Himal sharing cake at the reception" },
      { src: asem("21-toast-cheers.jpg"), width: 1800, height: 1034, alt: "Reception toast with family and friends" },
      { src: asem("22-pheta-blessing.jpg"), width: 1800, height: 1200, alt: "Traditional Nepali pheta blessing ceremony" },
      { src: asem("23-candid-laughter.jpg"), width: 1800, height: 1283, alt: "Candid laughter between Asem and Himal on stage" },
      { src: asem("24-tika-blessing.jpg"), width: 1800, height: 1226, alt: "Elders placing tika blessings during the Nepali reception" },
      { src: asem("25-reception-dance.jpg"), width: 1800, height: 1034, alt: "Dancing and celebration at the Nepali reception" },
    ],
  },
  {
    id: "claire-daniel",
    firstName: "Claire",
    lastName: "Daniel",
    displayTitle: "Claire & Daniel",
    type: "Proposal",
    year: "2025",
    coverImage: claire("02-the-proposal.jpg"),
    coverOrientation: "landscape",
    coverPosition: "center 30%",
    featuredImage: claire("06-admiring-the-ring.jpg"),
    featuredPosition: "center 35%",
    description:
      "I photographed Daniel proposing to Claire in an Overland Park backyard beneath strings of warm lights and hanging paper notes. After the ring went on, they went inside to celebrate with family.",
    venue: "Backyard & Family Home",
    location: "Overland Park, KS",
    format: "Proposal Session",
    albumImages: [
      { src: claire("01-reading-notes.jpg"), width: 1800, height: 1200, alt: "Claire reaching for a hanging note beneath warm string lights while Daniel stands beside her" },
      { src: claire("02-the-proposal.jpg"), width: 1800, height: 1200, alt: "Daniel on one knee proposing to Claire as she covers her mouth in surprise under string lights" },
      { src: claire("03-the-embrace.jpg"), width: 1800, height: 1200, alt: "Claire and Daniel hugging beneath the string lights after the proposal" },
      { src: claire("04-the-ring.jpg"), width: 1800, height: 1200, alt: "Daniel holding Claire's hand as she laughs beside the lace-covered table" },
      { src: claire("05-laughing-together.jpg"), width: 1800, height: 1200, alt: "Daniel kissing Claire's temple as she laughs under the warm string lights" },
      { src: claire("06-admiring-the-ring.jpg"), width: 1800, height: 1200, alt: "Claire and Daniel smiling over her hand beneath the warm string lights after the proposal" },
      { src: claire("07-under-the-lights.jpg"), width: 1800, height: 1200, alt: "Claire and Daniel embracing beneath a canopy of warm string lights and hanging notes" },
      { src: claire("08-face-to-face.jpg"), width: 1800, height: 1200, alt: "Claire and Daniel facing each other beneath the hanging notes and warm lights" },
      { src: claire("09-holding-close.jpg"), width: 1800, height: 1200, alt: "Daniel holding Claire close beneath the string lights after the proposal" },
      { src: claire("10-family-reveal.jpg"), width: 1800, height: 1237, alt: "Claire covering her mouth in surprise in the doorway as family gathers around her" },
      { src: claire("11-celebration-hugs.jpg"), width: 1800, height: 1200, alt: "Family members hugging in the living room during the engagement celebration" },
      { src: claire("12-celebration-dance.jpg"), width: 1800, height: 1200, alt: "Claire laughing and holding hands with a guest beside the lit holiday tree" },
      { src: claire("13-hug-in-red.jpg"), width: 1800, height: 1200, alt: "Claire hugging a guest in a red sweater beside the lit holiday tree" },
      { src: claire("14-family-hug.jpg"), width: 1800, height: 1338, alt: "Daniel smiling at two family members hugging during the celebration" },
      { src: claire("15-group-celebration.jpg"), width: 1800, height: 1219, alt: "Family and friends cheering and clapping together during the celebration" },
    ],
  },
  {
    id: "samantha-rob",
    firstName: "Samantha",
    lastName: "Rob",
    displayTitle: "Samantha & Rob",
    type: "Proposal",
    year: "2026",
    coverImage: samantha("11-couple-portrait.jpg"),
    coverOrientation: "landscape",
    coverPosition: "center 25%",
    featuredImage: samantha("10-kiss-by-bridge.jpg"),
    featuredPosition: "center 30%",
    description:
      "I photographed Rob proposing to Samantha in a sunlit garden at Loose Park. They were looking at her phone by the wooden railing when he knelt down behind it, and she said yes. After a kiss by the footbridge, we finished with portraits under the trees.",
    venue: "Loose Park",
    location: "Kansas City, MO",
    format: "Proposal Session",
    albumImages: [
      { src: samantha("01-checking-phone.jpg"), width: 1800, height: 1178, alt: "Samantha holding her phone with Rob leaning in beside her in the garden" },
      { src: samantha("02-showing-the-phone.jpg"), width: 1800, height: 1200, alt: "Samantha showing Rob something on her phone behind the wooden railing" },
      { src: samantha("03-laughing-at-the-phone.jpg"), width: 1800, height: 1200, alt: "Samantha and Rob laughing at her phone in the sunlit garden" },
      { src: samantha("04-the-proposal-wide.jpg"), width: 1800, height: 1200, alt: "Rob kneeling behind the wooden railing as Samantha looks down in surprise" },
      { src: samantha("05-down-on-one-knee.jpg"), width: 1800, height: 1198, alt: "Rob on one knee reaching for Samantha's hand beside the garden railing" },
      { src: samantha("06-the-proposal.jpg"), width: 1800, height: 1200, alt: "Rob holding Samantha's hand from one knee as she reacts to the proposal" },
      { src: samantha("07-the-kiss.jpg"), width: 1800, height: 1200, alt: "Samantha and Rob kissing behind the garden railing after the proposal" },
      { src: samantha("08-the-hug.jpg"), width: 1800, height: 1249, alt: "Samantha hugging Rob tightly after the proposal" },
      { src: samantha("09-laughing-together.jpg"), width: 1800, height: 1248, alt: "Samantha and Rob laughing together beside the railing with her red tote bag" },
      { src: samantha("10-kiss-by-bridge.jpg"), width: 1800, height: 1200, alt: "Samantha and Rob kissing with the curved footbridge behind them" },
      { src: samantha("11-couple-portrait.jpg"), width: 1800, height: 1200, alt: "Samantha and Rob smiling together under the leafy garden arbor" },
    ],
  },
  {
    id: "paperplane",
    firstName: "Paper",
    lastName: "Plane",
    displayTitle: "Paper Plane",
    type: "Graduation",
    year: "2025",
    coverImage: cdn("paperplane", "img-07"),
    coverOrientation: "portrait",
    coverPosition: "center center",
    featuredImage: cdn("paperplane", "img-07"),
    featuredPosition: "center center",
    description:
      "I photographed this Class of 2025 Computer Science graduation session around Eaton Hall and Burge Union for a client who asked to stay anonymous. I kept the shoot focused on the concrete walkways and late afternoon sun.",
    venue: "Eaton Hall, Burge Union",
    location: "University of Kansas",
    format: "Graduation Album",
    albumImages: [
      { src: cdn("paperplane", "img-07"), width: 800, height: 1200, alt: "Full-length graduation portrait holding cap overhead against architectural panels" },
      { src: cdn("paperplane", "img-13"), width: 800, height: 1200, alt: "Seated graduation portrait with KU School of Engineering diploma cover" },
      { src: cdn("paperplane", "img-12"), width: 800, height: 1200, alt: "Full-length seated graduation portrait on concrete bench" },
      { src: cdn("paperplane", "img-01"), width: 800, height: 1200, alt: "Graduation portrait outside Eaton Hall glass facade" },
      { src: cdn("paperplane", "img-02"), width: 800, height: 1200, alt: "Full-length smiling graduation portrait in front of Eaton Hall" },
      { src: cdn("paperplane", "img-03"), width: 800, height: 1200, alt: "Paper Plane graduation frame 3" },
      { src: cdn("paperplane", "img-04"), width: 800, height: 1200, alt: "Paper Plane graduation frame 4" },
      { src: cdn("paperplane", "img-05"), width: 800, height: 1200, alt: "Paper Plane graduation frame 5" },
      { src: cdn("paperplane", "img-06"), width: 800, height: 1200, alt: "Smiling graduation portrait in cap and stole by glass doors" },
      { src: cdn("paperplane", "img-08"), width: 800, height: 1200, alt: "Paper Plane graduation frame 8" },
      { src: cdn("paperplane", "img-09"), width: 800, height: 1200, alt: "Paper Plane graduation frame 9" },
      { src: cdn("paperplane", "img-10"), width: 800, height: 1200, alt: "Paper Plane graduation frame 10" },
      { src: cdn("paperplane", "img-11"), width: 800, height: 1200, alt: "Backlit graduation profile portrait" },
      { src: cdn("paperplane", "img-14"), width: 800, height: 1200, alt: "Paper Plane graduation frame 14" },
      { src: cdn("paperplane", "img-15"), width: 800, height: 1200, alt: "Paper Plane graduation frame 15" },
      { src: cdn("paperplane", "img-16"), width: 800, height: 1200, alt: "Paper Plane graduation frame 16" },
    ],
  },
  {
    id: "linh",
    aliases: ["sneha"],
    firstName: "Linh",
    lastName: "Nguyen",
    displayTitle: "Linh Nguyen",
    type: "Portrait",
    year: "2024",
    coverImage: cdn("sneha", "img-05"),
    coverOrientation: "portrait",
    coverPosition: "center 20%",
    featuredImage: cdn("sneha", "img-05"),
    featuredPosition: "center 20%",
    description:
      "Linh graduated from KU in 2024 with a Bachelor's degree in Architecture. I kept the shoot focused on stairwells, library stacks, and hard shadow lines instead of standard lawn portraits.",
    venue: "Architecture Hall & Stacks",
    location: "University of Kansas",
    format: "Portrait Session",
    albumImages: [
      { src: cdn("sneha", "img-05"), width: 800, height: 1000, alt: "Linh Nguyen black and white portrait on concrete stairs" },
      { src: cdn("sneha", "img-01"), width: 800, height: 1200, alt: "Linh Nguyen portrait 1" },
      { src: cdn("sneha", "img-02"), width: 800, height: 1000, alt: "Linh Nguyen portrait 2" },
      { src: cdn("sneha", "img-03"), width: 800, height: 900, alt: "Linh Nguyen portrait 3" },
      { src: cdn("sneha", "img-04"), width: 800, height: 1000, alt: "Linh Nguyen portrait 4" },
      { src: cdn("sneha", "img-06"), width: 800, height: 1000, alt: "Linh Nguyen portrait 6" },
      { src: cdn("sneha", "img-07"), width: 800, height: 1000, alt: "Linh Nguyen portrait in library stacks" },
      { src: cdn("sneha", "img-08"), width: 800, height: 1000, alt: "Linh Nguyen portrait 8" },
      { src: cdn("sneha", "img-09"), width: 800, height: 1000, alt: "Linh Nguyen portrait 9" },
      { src: cdn("sneha", "img-10"), width: 800, height: 1000, alt: "Linh Nguyen portrait 10" },
      { src: cdn("sneha", "img-11"), width: 800, height: 1000, alt: "Linh Nguyen portrait 11" },
      { src: cdn("sneha", "img-12"), width: 800, height: 1000, alt: "Linh Nguyen portrait 12" },
    ],
  },
  {
    id: "xavier",
    firstName: "Xavier",
    lastName: "Murray",
    displayTitle: "Xavier Murray",
    type: "Graduation",
    year: "2025",
    coverImage: cdn("xavier", "cover"),
    coverOrientation: "portrait",
    coverPosition: "center 22%",
    featuredImage: cdn("xavier", "cover"),
    featuredPosition: "center 22%",
    description:
      "I walked across Strong Hall, the KU Biodiversity Institute, and the Memorial Campanile with Xavier for his Class of 2025 shoot. Some of my favorite frames from that evening were the quiet black-and-white moments on the limestone steps.",
    venue: "Strong Hall, Biodiversity Institute, Campanile",
    location: "University of Kansas",
    format: "Graduation Album",
    albumImages: [
      { src: cdn("xavier", "img-04"), width: 800, height: 800, alt: "Xavier Murray black and white silhouette on limestone steps" },
      { src: cdn("xavier", "img-01"), width: 800, height: 900, alt: "Xavier Murray graduation frame 1" },
      { src: cdn("xavier", "img-02"), width: 800, height: 850, alt: "Xavier Murray graduation frame 2" },
      { src: cdn("xavier", "img-03"), width: 800, height: 800, alt: "Xavier Murray graduation frame 3" },
      { src: cdn("xavier", "img-05"), width: 800, height: 800, alt: "Xavier Murray graduation frame 5" },
      { src: cdn("xavier", "img-06"), width: 800, height: 800, alt: "Xavier Murray graduation frame 6" },
      { src: cdn("xavier", "img-07"), width: 800, height: 800, alt: "Xavier Murray graduation frame 7" },
      { src: cdn("xavier", "img-08"), width: 800, height: 800, alt: "Xavier Murray graduation frame 8" },
      { src: cdn("xavier", "img-09"), width: 800, height: 800, alt: "Xavier Murray graduation frame 9" },
      { src: cdn("xavier", "img-10"), width: 800, height: 800, alt: "Xavier Murray graduation frame 10" },
      { src: cdn("xavier", "img-11"), width: 800, height: 800, alt: "Xavier Murray graduation frame 11" },
      { src: cdn("xavier", "img-12"), width: 800, height: 800, alt: "Xavier Murray graduation frame 12" },
      { src: cdn("xavier", "img-13"), width: 800, height: 800, alt: "Xavier Murray graduation frame 13" },
      { src: cdn("xavier", "img-14"), width: 800, height: 800, alt: "Xavier Murray graduation frame 14" },
      { src: cdn("xavier", "img-15"), width: 800, height: 800, alt: "Xavier Murray graduation frame 15" },
      { src: cdn("xavier", "img-16"), width: 800, height: 800, alt: "Xavier Murray graduation frame 16" },
      { src: cdn("xavier", "img-17"), width: 800, height: 800, alt: "Xavier Murray graduation frame 17" },
      { src: cdn("xavier", "img-18"), width: 800, height: 800, alt: "Xavier Murray graduation frame 18" },
      { src: cdn("xavier", "img-19"), width: 800, height: 800, alt: "Xavier Murray graduation frame 19" },
      { src: cdn("xavier", "img-20"), width: 800, height: 800, alt: "Xavier Murray graduation frame 20" },
    ],
  },
  {
    id: "minjun",
    aliases: ["sagar"],
    firstName: "Minjun",
    lastName: "Park",
    displayTitle: "Minjun Park",
    type: "Graduation",
    year: "2024",
    coverImage: cdn("sagar", "cover"),
    coverOrientation: "portrait",
    coverPosition: "center 20%",
    featuredImage: cdn("sagar", "img-07"),
    featuredPosition: "center center",
    description:
      "I photographed Minjun across the KU campus in 2024 after he graduated with honors. I mixed full-length campus portraits with close detail frames of his cap and diploma.",
    venue: "KU Main Campus",
    location: "University of Kansas",
    format: "Graduation Album",
    albumImages: [
      { src: cdn("sagar", "img-01"), width: 800, height: 1000, alt: "Minjun Park graduation frame 1" },
      { src: cdn("sagar", "img-02"), width: 800, height: 850, alt: "Minjun Park graduation frame 2" },
      { src: cdn("sagar", "img-03"), width: 800, height: 1100, alt: "Minjun Park graduation frame 3" },
      { src: cdn("sagar", "img-04"), width: 800, height: 1000, alt: "Minjun Park graduation frame 4" },
      { src: cdn("sagar", "img-05"), width: 800, height: 1000, alt: "Minjun Park graduation frame 5" },
      { src: cdn("sagar", "img-06"), width: 800, height: 1000, alt: "Minjun Park graduation frame 6" },
      { src: cdn("sagar", "img-07"), width: 800, height: 1000, alt: "Close-up of Minjun holding graduation cap and diploma" },
    ],
  },
  {
    id: "bijay",
    firstName: "Bijay",
    lastName: "Tiwari",
    displayTitle: "Bijay Tiwari",
    type: "Graduation",
    year: "2025",
    coverImage: cdn("bijay", "cover"),
    coverOrientation: "portrait",
    coverPosition: "center 35%",
    featuredImage: cdn("bijay", "cover"),
    featuredPosition: "center 35%",
    description:
      "Bijay finished his Master's in Structural Engineering at KU in 2025 before relocating to Texas for work. I kept shooting into dusk to catch the open sky right before dark.",
    venue: "Outdoor Campus & Horizon",
    location: "University of Kansas",
    format: "Graduation Album",
    albumImages: [
      { src: cdn("bijay", "img-01"), width: 800, height: 1200, alt: "Bijay Tiwari graduation frame 1" },
      { src: cdn("bijay", "img-02"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 2" },
      { src: cdn("bijay", "img-03"), width: 800, height: 900, alt: "Bijay Tiwari graduation frame 3" },
      { src: cdn("bijay", "img-04"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 4" },
      { src: cdn("bijay", "img-05"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 5" },
      { src: cdn("bijay", "img-06"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 6" },
      { src: cdn("bijay", "img-07"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 7" },
      { src: cdn("bijay", "img-08"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 8" },
      { src: cdn("bijay", "img-09"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 9" },
      { src: cdn("bijay", "img-10"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 10" },
      { src: cdn("bijay", "img-11"), width: 800, height: 1000, alt: "Bijay Tiwari graduation frame 11" },
    ],
  },
];

export function findProjectById(id: string | undefined): {
  project: Project | undefined;
  index: number;
} {
  if (!id) return { project: undefined, index: -1 };
  const idx = projects.findIndex(
    (p) => p.id === id || (p.aliases && p.aliases.includes(id))
  );
  return { project: idx >= 0 ? projects[idx] : undefined, index: idx };
}

export function albumFrames(project: Project) {
  return project.albumImages.map((image, i) => ({
    ...image,
    number: i + 1,
    albumId: project.id,
    title: project.displayTitle,
  }));
}

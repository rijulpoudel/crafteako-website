export interface FilmWork {
  id: string;
  youtubeId: string;
  youtubeUrl: string;
  title: string;
  artist: string;
  thumbnail: string;
  fallbackThumbnail: string;
  start: number;
  still: string;
  note: string;
}

export const FILMS: FilmWork[] = [
  {
    id: "ta-garjide",
    youtubeId: "cCr_WikOMso",
    youtubeUrl: "https://www.youtube.com/watch?v=cCr_WikOMso",
    title: "Ta Garjide",
    artist: "Dr. Suraj Niraula ft. Sajja Chaulagain",
    thumbnail: "https://i.ytimg.com/vi/cCr_WikOMso/maxresdefault.jpg",
    fallbackThumbnail: "https://i.ytimg.com/vi/cCr_WikOMso/hqdefault.jpg",
    start: 0,
    still: "https://i.ytimg.com/vi/cCr_WikOMso/hq1.jpg",
    note: "A small figure in an open field, a bolt of lightning and a sky that fills most of the frame. The landscape sets the scale for this song.",
  },
  {
    id: "lok-katha-ki-pari",
    youtubeId: "WtbpIE7OObg",
    youtubeUrl: "https://www.youtube.com/watch?v=WtbpIE7OObg",
    title: "Lok Katha Ki Pari",
    artist: "Dr. Suraj Niraula",
    thumbnail: "https://i.ytimg.com/vi/WtbpIE7OObg/maxresdefault.jpg",
    fallbackThumbnail: "https://i.ytimg.com/vi/WtbpIE7OObg/hqdefault.jpg",
    start: 0,
    still: "https://i.ytimg.com/vi/WtbpIE7OObg/maxres1.jpg",
    note: "A ribbon of red against a field of gold. A bicycle in the grass. The color and the small details carry the story of Lok Katha Ki Pari.",
  },
];

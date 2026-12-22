export interface GraduationPackage {
  id: "classic" | "signature" | "group";
  number: string;
  name: string;
  price: string;
  priceNote?: string;
  tagline: string;
  duration: string;
  location: string;
  summary: string;
  deliverables: string[];
  featured: boolean;
}

export const GRADUATION_PACKAGES: GraduationPackage[] = [
  {
    id: "classic",
    number: "01",
    name: "The Classic",
    price: "$199",
    tagline: "A focused solo session at one campus spot.",
    duration: "1-hour session",
    location: "1 campus location",
    summary:
      "1 hour · 1 campus location · 15 edited high-res images · private online gallery · 5-7 business days",
    deliverables: [
      "15 fully edited high-resolution images",
      "Private online gallery with print release",
      "Pre-shoot style consultation",
      "Turnaround: 5-7 business days",
    ],
    featured: false,
  },
  {
    id: "signature",
    number: "02",
    name: "The Signature",
    price: "$379",
    tagline: "Room for multiple outfits, sunset light, and off-camera flash.",
    duration: "1.5-2 hour session",
    location: "Up to 3 campus locations",
    summary:
      "1.5-2 hours · up to 3 campus locations · 45 edited images · golden hour + 8x10 print · 5-7 business days",
    deliverables: [
      "45 fully edited high-resolution images",
      "Off-camera cinematic lighting",
      "Sunset / golden hour (weather permitting)",
      "1 complimentary 8x10 fine art print",
      "Turnaround: 5-7 business days",
    ],
    featured: true,
  },
  {
    id: "group",
    number: "03",
    name: "The Group",
    price: "$549",
    priceNote: "up to 4 people · +$40/person after",
    tagline: "Split a full campus shoot with friends, including solo portraits.",
    duration: "Up to 2-hour session",
    location: "Full campus coverage",
    summary:
      "Up to 2 hours · up to 4 people (+$40/ea) · 90-130 edited images · $75 print credit + short reel · 7-10 business days",
    deliverables: [
      "90-130 edited images (solos + group shots)",
      "$75 print or album credit",
      "Behind-the-scenes short video reel",
      "Turnaround: 7-10 business days",
    ],
    featured: false,
  },
];

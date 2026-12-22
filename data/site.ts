import type { Metadata } from "next";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.crafteako.com");

export function pageMetadata(title: string, description: string, path: string, image: string): Metadata {
  const src = image.startsWith("/") || image.startsWith("https://")
    ? image
    : `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_1200/${image}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { siteName: "Crafteako", type: "website", title, description, url: path, images: [src] },
    twitter: { card: "summary_large_image", title, description, images: [src] },
  };
}

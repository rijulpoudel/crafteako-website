"use client";

import Image from "next/image";
import { CldImage } from "next-cloudinary";

export interface StudioImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders Cloudinary public IDs via CldImage and local/remote URLs via next/image.
 */
export default function StudioImage({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority,
  loading,
  className,
  style,
}: StudioImageProps) {
  const isCloudinary = !src.startsWith("/") && !src.startsWith("http");
  const isRemoteUnsplash = src.startsWith("https://images.unsplash.com");

  if (isCloudinary) {
    if (fill) {
      return (
        <CldImage
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={loading}
          format="auto"
          quality="auto"
          className={className}
          style={style}
        />
      );
    }
    return (
      <CldImage
        src={src}
        alt={alt}
        width={width ?? 1200}
        height={height ?? 1500}
        sizes={sizes}
        priority={priority}
        loading={loading}
        format="auto"
        quality="auto"
        className={className}
        style={style}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={loading}
        unoptimized={isRemoteUnsplash}
        className={className}
        style={style}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 1200}
      height={height ?? 1500}
      sizes={sizes}
      priority={priority}
      loading={loading}
      unoptimized={isRemoteUnsplash}
      className={className}
      style={style}
    />
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { CrafteakoLogo } from "./BrandMarks";
import { inquiryHref, workLinks, type Session } from "@/data/sessions";
import styles from "./navbar.module.css";

export default function Navbar({ active, contact = false, home = false, albums = false, albumAction }: {
  active?: Session;
  contact?: boolean;
  home?: boolean;
  albums?: boolean;
  albumAction?: ReactNode;
}) {
  return (
    <header className={styles.header} data-home={home || undefined} data-album={albumAction ? true : undefined}>
      <Link href="/" aria-label="Crafteako home" className={styles.brand}>
        <CrafteakoLogo aria-hidden className={styles.logo} />
        {!home && <span>Crafteako</span>}
      </Link>
      <nav aria-label="Featured work">
        <Link href="/" aria-current={home ? "page" : undefined}>Home</Link>
        {workLinks.map(({ label, type, href }) => (
          <Link key={type} href={href} aria-current={type === active && !contact ? "true" : undefined}>
            {type === "Music Video" && (
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1L11 6 2 11Z" fill="currentColor" /></svg>
            )}
            {label}
          </Link>
        ))}
      </nav>
      <div className={styles.actions}>
        <Link href="/portfolio?view=albums" className={styles.albums} aria-current={albums ? "page" : undefined}>
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 15 2 5l14-3 .6 3" strokeLinejoin="round" />
            <rect x="6" y="7" width="16" height="14" rx="1.5" />
            <path d="m6 18 5-5 4 4 3-3 4 4" strokeLinejoin="round" />
          </svg>
          Albums
        </Link>
        {albumAction}
        <Link className={`ink-button ${styles.ask}`} href={contact ? "/portfolio" : inquiryHref(active)}>
          {contact ? "Explore" : "Inquire"} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}

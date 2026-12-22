"use client";

import styles from "./portraits.module.css";

export default function Pan({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.pan}
      onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const x = event.clientX / window.innerWidth;
        event.currentTarget.style.setProperty("--shift", `${(0.5 - x) * 5}vw`);
      }}
      onPointerLeave={event => event.currentTarget.style.removeProperty("--shift")}>
      <div className={styles.track}>{children}</div>
    </div>
  );
}

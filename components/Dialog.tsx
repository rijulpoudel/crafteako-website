"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function Dialog({ label, close, children }: {
  label: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog className="theater" ref={ref} aria-label={label}
      onCancel={e => { e.preventDefault(); close(); }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      {children}
    </dialog>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { GRADUATION_PACKAGES } from "@/data/packages";
import { asSession, sessions, type Session } from "@/data/sessions";
import styles from "./inquiry.module.css";

export default function Inquiry({ initialType, initialPackage }: {
  initialType?: Session;
  initialPackage?: string;
}) {
  const [type, setType] = useState(initialType);
  const [timing, setTiming] = useState("Flexible");
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">("ready");
  const details = sessions[type ?? "Other"];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...Object.fromEntries(form),
        }),
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="py-16">
        <h2 className="font-serif text-4xl">Thanks for writing.</h2>
        <p className="my-4">I’ll reply within 24 hours to talk through availability and next steps.</p>
        <Link href="/portfolio" className="story-link">Explore the work →</Link>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <form onSubmit={submit} className={styles.form}>
        <label>Session
          <select name="eventType" required value={type ?? ""} onChange={e => setType(asSession(e.target.value))}>
            <option value="" disabled>Choose a session</option>
            {Object.keys(sessions).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>Timing
          <select name="timing" value={timing} onChange={e => setTiming(e.target.value)}>
            <option value="Flexible">My dates are flexible</option>
            <option value="Date">I have a date in mind</option>
            <option value="Planning">I’m still planning</option>
          </select>
        </label>
        {timing === "Date" && <label>Preferred date<input name="date" type="date" required /></label>}
        {type === "Graduation" && (
          <label>Package
            <select name="package" defaultValue={initialPackage ?? ""}>
              <option value="">Help me choose</option>
              {GRADUATION_PACKAGES.map(pkg => <option key={pkg.id} value={pkg.id}>{pkg.name} · {pkg.price}</option>)}
            </select>
          </label>
        )}
        <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label className={styles.wide}>Tell me about your project
          <textarea name="message" rows={3} required placeholder={details.prompt}
            onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Tell me a little about your project.")} />
        </label>
        {status === "error" && (
          <p className={styles.wide} role="alert">I couldn’t receive your inquiry. Please try again or email <a href="mailto:hello@crafteako.com">hello@crafteako.com</a>.</p>
        )}
        <button className="ink-button justify-between" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send inquiry"} <span aria-hidden="true">↗</span>
        </button>
      </form>
      <aside>
        <h2 className="font-serif text-3xl">Before we shoot</h2>
        <p className="mt-3 mb-5" aria-live="polite">{details.answer}</p>
        {type === "Graduation" && <Link className="story-link mb-5" href="/graduations#packages">Compare packages →</Link>}
        <p>I photograph, direct and edit the work myself. I’m based in Lawrence and Kansas City, and I travel.</p>
        <a href="mailto:hello@crafteako.com" className="story-link mt-6">hello@crafteako.com</a>
      </aside>
    </div>
  );
}

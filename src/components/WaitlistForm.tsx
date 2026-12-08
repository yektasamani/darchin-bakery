"use client";

import { useState, type FormEvent } from "react";
import styles from "./WaitlistForm.module.css";

export default function WaitlistForm({ source }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong signing you up — please try again.");
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <p className={styles.confirmation}>
        Thank you! I&apos;ll let you know as soon as new bakes are ready. 🌿
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={styles.input}
        aria-label="Email address"
      />
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? "Signing up..." : "Notify Me"}
      </button>
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}

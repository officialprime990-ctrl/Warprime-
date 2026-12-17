"use client";

import { useState } from "react";

const NEWSLETTER_ENDPOINT =
  "https://hkgpicroicfhlvrisroj.supabase.co/functions/v1/warprime-newsletter";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setStatus("error");
    setMessage("The free WarPrime newsletter publication is being connected. Please use the Latest page for updates in the meantime.");
  }

  return (
    <section className="newsletter-section" id="newsletter" aria-labelledby="newsletter-title">
      <div className="newsletter-copy">
        <p className="eyebrow">WARPRIME WEEKLY / EMAIL UPDATES</p>
        <h2 id="newsletter-title">WarPrime updates.<br /><em>Without the noise.</em></h2>
        <p>
          A free weekly digest of new films, stories, creative tools, learning resources and community opportunities.
        </p>
      </div>
      <form className="newsletter-form" onSubmit={submit}>
        <label className="newsletter-field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmai¶»§q«^
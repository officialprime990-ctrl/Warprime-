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
    if (!consent) {
      setStatus("error");
      setMessage("Please agree to receive WarPrime weekly emails before subscribing.");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch(NEWSLETTER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "subscribe", email, consent, website }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        setStatus("error");
        setMessage(result.message || "We could not complete your subscription. Please try again.");
        return;
      }
      setStatus("success");
      setMessage(result.message || "Check your inbox to confirm your subscription.");
      setEmail("");
      setConsent(false);
      setWebsite("");
    } catch {
      setStatus("error");
      setMessage("The email service could not be reached. Please try again later.");
    }
  }

  return (
    <section className="newsletter-section" id="newsletter" aria-labelledby="newsletter-title">
      <div className="newsletter-copy">
        <p className="eyebrow">WARPRIME WEEKLY / EMAIL UPDATES</p>
        <h2 id="newsletter-title">One useful email.<br /><em>Every week.</em></h2>
        <p>
          New films, stories, creative tools, learning resources, opportunities,
          collaborations and selected WarPrime promotions — collected in one weekly email.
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
            onChange={(event) => setEmail(event.target.value)}
            required
            maxLength={254}
            disabled={status === "loading"}
          />
        </label>
        <div className="newsletter-honeypot" aria-hidden="true">
          <label>
            Leave this field empty
            <input
              type="text"
              name="website"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>
        <label className="newsletter-consent">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            required
            disabled={status === "loading"}
          />
          <span>
            I agree to receive WarPrime weekly emails, including updates, opportunities
            and promotional offers. I can unsubscribe at any time.
          </span>
        </label>
        <button className="newsletter-submit" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "SENDING…" : "JOIN WARPRIME WEEKLY"} <span>↗</span>
        </button>
        <p className="newsletter-privacy">
          We send a confirmation link first. Your email is not shown publicly and is not used
          for account login.
        </p>
        {message && (
          <p className={"newsletter-message " + (status === "success" ? "is-success" : "is-error")} role="status">
            {message}
          </p>
        )}
        <a className="newsletter-privacy-link" href="/privacy">Read the Privacy Policy ↗</a>
      </form>
    </section>
  );
}

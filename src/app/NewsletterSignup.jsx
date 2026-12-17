const PUBLICATION_URL = "https://warprimeai.substack.com";
const SUBSCRIBE_URL = PUBLICATION_URL + "/subscribe";

export default function NewsletterSignup() {
  return (
    <section className="newsletter-section" id="newsletter" aria-labelledby="newsletter-title">
      <div className="newsletter-copy">
        <p className="eyebrow">WARPRIME WEEKLY / FREE EMAIL NEWSLETTER</p>
        <h2 id="newsletter-title">Ideas worth keeping.<br/><em>Delivered by email.</em></h2>
        <p>
          Get new WarPrime films, original stories, AI experiments, creative tools,
          practical learning notes and useful opportunities in one free publication.
        </p>
      </div>
      <div className="newsletter-form">
        <p className="newsletter-message">
          The WarPrime newsletter is hosted on Substack. Subscribe there to receive
          new posts and manage your email preferences.
        </p>
        <a className="newsletter-submit" href={SUBSCRIBE_URL}>
          SUBSCRIBE FREE ON SUBSTACK <span aria-hidden="true">↗</span>
        </a>
        <a className="newsletter-privacy-link" href={PUBLICATION_URL}>
          READ THE LATEST WARPRIME POSTS ↗
        </a>
        <p className="newsletter-privacy">
          Publication: Official Prime · Substack handle: @warprimeai. Email signup
          and subscription preferences are handled by Substack, not stored on this website.
        </p>
        <a className="newsletter-privacy-link" href="/privacy">Read the WarPrime Privacy Policy ↗</a>
      </div>
    </section>
  );
}

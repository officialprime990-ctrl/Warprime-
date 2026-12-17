import { responsiveImageUrl, responsiveImageSrcSet } from "../../lib/responsive-image";
import "./films.css";
import FilmNav from "../../components/FilmNav";
import FollowWarGang from "../../components/FollowWarGang";
import { SITE, UPDATED } from "../../lib/brand";
import { SWARM, LAST_FREQUENCY, abs } from "../../lib/films";

const LAST_ENEMY = {
  title: "The Last Enemy",
  logline: "His own army calls him a traitor. The enemy calls him a murderer. And the prisoner he was sent to find is the brother they told him was dead. An AI war film series by WarPrime; story and characters are invented.",
  teaser: "https://www.dailymotion.com/video/xc42qn6",
  trailerX: "https://x.com/warprimefilms/status/2131101049205526673"
};

const TITLE = "WarPrime Films — AI War Films by Official Prime";
const DESC = "Original WarPrime films made with AI by Nigerian filmmaker Official Prime: SWARM, a feature in progress with its official trailer out now, The Last Enemy (official teaser out now) and The Last Frequency.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/films" },
  openGraph: { type: "website", url: "/films", siteName: "WarPrime", title: "WarPrime Films", description: DESC, images: [{ url: SWARM.ogImage, width: 1200, height: 630, alt: "SWARM key art, a WarPrime Original AI film" }] },
  twitter: { card: "summary_large_image", site: "@warprimeai", creator: "@warprimeai", title: "WarPrime Films", description: DESC, images: [SWARM.ogImage] }
};

const ld = { "@context": "https://schema.org", "@graph": [
  { "@type": "CollectionPage", "@id": SITE + "/films#page", url: SITE + "/films", name: TITLE, description: DESC, isPartOf: { "@id": SITE + "/#website" }, publisher: { "@id": SITE + "/#organization" }, dateModified: UPDATED.iso,
    mainEntity: { "@type": "ItemList", itemListElement: [
      { "@type": "ListItem", position: 1, url: SITE + SWARM.path, name: "SWARM" },
      { "@type": "ListItem", position: 2, url: LAST_ENEMY.teaser, name: LAST_ENEMY.title },
      { "@type": "ListItem", position: 3, url: LAST_FREQUENCY.medium, name: LAST_FREQUENCY.title }] } },
  { "@type": "CreativeWork", "@id": SITE + "/films#the-last-enemy", name: LAST_ENEMY.title, description: LAST_ENEMY.logline, url: LAST_ENEMY.teaser, sameAs: [LAST_ENEMY.trailerX], author: { "@id": SITE + "/#person" }, publisher: { "@id": SITE + "/#organization" }, genre: "War drama" },
  { "@type": "CreativeWork", "@id": SITE + "/about#the-last-frequency", name: LAST_FREQUENCY.title, description: LAST_FREQUENCY.tagline, image: abs(LAST_FREQUENCY.poster), url: LAST_FREQUENCY.medium, author: { "@id": SITE + "/#person" }, publisher: { "@id": SITE + "/#organization" }, genre: "War drama" },
  { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: "Films", item: SITE + "/films" }] }
] };

export default function Films() {
  return <main className="fm">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <FilmNav current="/films" />
    <nav aria-label="Breadcrumb" className="fm-crumb"><a href="/">Home</a> › Films</nav>
    <header style={{ margin: "30px 0 34px" }}>
      <p className="fm-eye">WarPrime Media and Films</p>
      <h1 style={{ fontSize: "clamp(42px,7vw,84px)", letterSpacing: "-3px", lineHeight: .95, margin: 0 }}>WarPrime films</h1>
      <p style={{ maxWidth: "680px", fontSize: "18px" }}>Original war stories, told as films. Every WarPrime film is written and edited by Official Prime and made with AI. Characters and countries in the originals are invented, and there is no gore.</p>
      <p className="fm-small">Last updated: <time dateTime={UPDATED.iso}>{UPDATED.text}</time></p>
    </header>

    <article className="fm-film wide">
      <a href={SWARM.path}><img
  src={responsiveImageUrl(SWARM.keyArt, 750, 65)}
  srcSet={responsiveImageSrcSet(SWARM.keyArt, [384, 640, 750, 828, 1080, 1200], 65)}
  sizes="(max-width: 760px) 94vw, 640px"
  width="1376"
  height="768"
  alt="SWARM key art: Commander Prime with butterfly tattoos in a ruined town. AI-generated."
  loading="eager"
  fetchPriority="high"
  decoding="async"
/></a>
      <div>
        <p className="fm-eye">WarPrime Original · Feature in progress</p>
        <h2><a href={SWARM.path} style={{ color: "#f2f1e9", textDecoration: "none" }}>SWARM</a></h2>
        <p style={{ fontStyle: "italic", color: "#e8e6df" }}>{SWARM.tagline}</p>
        <p>{SWARM.logline}</p>
        <div className="fm-badges"><span className="fm-badge ai">Made with AI</span><span className="fm-badge">~60 min, released in parts</span><span className="fm-badge">Trailer out now</span></div>
        <a className="fm-cta solid" href={SWARM.path + "#trailer"}>Watch the trailer</a><a className="fm-cta" href={SWARM.path}>Story and characters</a>
      </div>
    </article>

    <article className="fm-film" id="the-last-enemy">
      <div>
        <p className="fm-eye">WarPrime Original · AI war film series</p>
        <h2>The Last Enemy</h2>
        <p>{LAST_ENEMY.logline}</p>
        <div className="fm-badges"><span className="fm-badge ai">Made with AI</span><span className="fm-badge">Official teaser out now</span></div>
        <a className="fm-cta solid" href={LAST_ENEMY.teaser} rel="noopener" target="_blank">Watch the official teaser</a><a className="fm-cta" href={LAST_ENEMY.trailerX} rel="noopener" target="_blank">Official trailer on X</a>
      </div>
    </article>

    <article className="fm-film">
      <a href={LAST_FREQUENCY.medium} rel="noopener" target="_blank" style={{ maxWidth: "360px" }}><img
  src={responsiveImageUrl(LAST_FREQUENCY.poster, 384, 65)}
  srcSet={responsiveImageSrcSet(LAST_FREQUENCY.poster, [256, 384, 640], 65)}
  sizes="(max-width: 760px) 65vw, 360px"
  alt="The Last Frequency poster: a WarPrime story of loyalty, deception, and the voice that arrived too late. AI-generated poster."
  loading="lazy"
  decoding="async"
/></a>
      <div>
        <p className="fm-eye">WarPrime story</p>
        <h2>{LAST_FREQUENCY.title}</h2>
        <p>{LAST_FREQUENCY.tagline}</p>
        <div className="fm-badges"><span className="fm-badge ai">AI-generated poster</span><span className="fm-badge">War drama</span></div>
        <a className="fm-cta" href={LAST_FREQUENCY.medium} rel="noopener" target="_blank">Read it on Medium</a><a className="fm-cta" href="/about">About the creator</a>
      </div>
    </article>

    <section className="fm-section" aria-labelledby="next">
      <p className="fm-eye">Also from WarPrime</p>
      <h2 id="next">True history and original stories</h2>
      <div className="fm-cards">
        <article className="fm-card"><div className="body"><h3><a href="/updates">Latest war-history stories</a></h3><p>Real moments from history, told in about a minute, with sources.</p></div></article>
        <article className="fm-card"><div className="body"><h3><a href="/videos">Videos and storyboards</a></h3><p>Previews, storyboards and story experiments.</p></div></article>
        <article className="fm-card"><div className="body"><h3><a href="/chat">Chat with Commander Prime</a></h3><p>Ask WarPrime's mascot about war history.</p></div></article>
      </div>
    </section>

    <div className="fm-section"><FollowWarGang /></div>
  </main>;
}

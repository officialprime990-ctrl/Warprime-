import { responsiveImageUrl, responsiveImageSrcSet } from "../../../lib/responsive-image";
import { Fragment } from "react";
import "../films.css";
import FilmNav from "../../../components/FilmNav";
import FollowWarGang from "../../../components/FollowWarGang";
import { SITE, UPDATED } from "../../../lib/brand";
import { SWARM as F, LAST_FREQUENCY, abs } from "../../../lib/films";
import { faqPageLd, FaqList } from "../../../lib/faq";

const TITLE = "SWARM | Original AI War Film by WARPRIME";
const DESC = "Watch the trailer and explore the story of SWARM, an original AI-generated war film by WARPRIME where every butterfly on a soldier's skin holds the memory of someone he couldn't bring home.";
const URL = SITE + F.path;

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: F.path },
  openGraph: {
    type: "video.movie", url: F.path, siteName: "WarPrime", title: TITLE,
    description: DESC,
    images: [{ url: F.ogImage, width: 1200, height: 630, alt: "SWARM key art: Commander Prime with butterfly tattoos as butterflies rise from a burning town. AI-generated." }]
  },
  twitter: { card: "summary_large_image", site: "@warprimeai", creator: "@warprimeai", title: TITLE, description: DESC, images: [F.ogImage] }
};

const video = {
  "@type": "VideoObject", "@id": URL + "#trailer", name: F.trailer.name,
  description: F.logline + " Made with AI; characters and places are invented.",
  thumbnailUrl: [abs(F.keyArt), abs(F.poster), F.trailer.dailymotionThumb],
  uploadDate: F.trailer.uploadDate, duration: F.trailer.duration,
  embedUrl: F.trailer.odyseeEmbed, contentUrl: F.trailer.contentUrl, url: F.trailer.archivePage,
  inLanguage: "en", isFamilyFriendly: true,
  author: { "@id": SITE + "/#person" }, publisher: { "@id": SITE + "/#organization" },
  sameAs: F.watch.map(w => w.url),
  transcript: F.transcript.map(l => (l.who.startsWith("On screen") || l.who === "End card" ? "[" + l.who + "] " : l.who + ": ") + l.text).join("\n")
};
const ld = { "@context": "https://schema.org", "@graph": [
  { "@type": ["Movie", "CreativeWork"], "@id": URL + "#film", name: "SWARM", alternateName: "SWARM: A WarPrime Original", url: URL,
    description: F.logline, abstract: F.tagline, image: [abs(F.keyArt), abs(F.poster)], genre: ["War drama", "Action", "Fantasy"],
    inLanguage: "en", countryOfOrigin: { "@type": "Country", name: "Nigeria" }, creativeWorkStatus: "In production",
    author: { "@id": SITE + "/#person" }, director: { "@id": SITE + "/#person" }, creator: { "@id": SITE + "/#person" },
    publisher: { "@id": SITE + "/#organization" }, productionCompany: { "@id": SITE + "/#organization" },
    character: [{ "@type": "Person", name: "Swarm (Prime Okafor / Commander Prime)" }, { "@type": "Person", name: "\"Spider\" Vance" }],
    keywords: "AI film, made with AI, war drama, butterflies, Commander Prime, WarPrime Original",
    trailer: { "@id": URL + "#trailer" }, isPartOf: { "@id": SITE + "/#website" }, sameAs: ["https://filmfreeway.com/SWARM319"] },
  video,
  { "@type": "WebPage", "@id": URL + "#page", url: URL, name: TITLE, description: DESC, isPartOf: { "@id": SITE + "/#website" },
    about: { "@id": URL + "#film" }, primaryImageOfPage: abs(F.keyArt), breadcrumb: { "@id": URL + "#breadcrumb" }, dateModified: UPDATED.iso },
  faqPageLd(F.faqs, F.path, "faq"),
  { "@type": "BreadcrumbList", "@id": URL + "#breadcrumb", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: "Films", item: SITE + "/films" },
    { "@type": "ListItem", position: 3, name: "SWARM", item: URL }] }
] };

export default function SwarmPage() {
  return <main className="fm">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <FilmNav current="/films" />
    <nav aria-label="Breadcrumb" className="fm-crumb"><a href="/">Home</a> › <a href="/films">Films</a> › SWARM</nav>

    <header className="fm-hero">
      <img
        src={responsiveImageUrl(F.keyArt, 828, 65)}
        srcSet={responsiveImageSrcSet(F.keyArt, [384, 640, 750, 828, 1080, 1200, 1920], 65)}
        sizes="(max-width: 760px) 100vw, 1200px"
        width="1376"
        height="768"
        alt="SWARM key art: Commander Prime, covered in butterfly tattoos, stands in a ruined town as butterflies rise from his body. AI-generated image."
        fetchPriority="high"
        loading="eager"
        decoding="async"
/>
      <div className="fm-hero-copy">
        <p className="fm-eye">{F.kicker}</p>
        <h1>SWARM</h1>
        <p className="fm-tag">{F.tagline}</p>
        <div className="fm-badges"><span className="fm-badge ai">Made with AI</span><span className="fm-badge">{F.status}</span><span className="fm-badge">~60 min feature</span><span className="fm-badge">Original fiction</span></div>
        <p className="fm-small" style={{ marginTop: "12px" }}>Last updated: <time dateTime={UPDATED.iso}>{UPDATED.text}</time></p>
      </div>
    </header>

    <div className="fm-grid">
      <section aria-labelledby="trailer">
        <p className="fm-eye">Official trailer</p>
        <h2 id="trailer">Watch the SWARM trailer</h2>
        <div className="fm-video"><iframe src={F.trailer.odyseeEmbed} title="SWARM official trailer (Made with AI) on Odysee" loading="lazy" allow="autoplay; fullscreen; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>
        <p className="fm-small">Trailer played from Odysee. Can't play it here? <a href="https://www.dailymotion.com/video/xc3dopi" rel="noopener" target="_blank">Watch on Dailymotion</a> or the <a href={F.trailer.archivePage} rel="noopener" target="_blank">Internet Archive</a>. Made with AI.</p>
        <p><strong>{F.caption}</strong></p>
        <a className="fm-cta solid" href="#watch">More places to watch</a><a className="fm-cta" href="#story">Read the story</a>
      </section>
      <aside className="fm-poster">
        <img
          src={responsiveImageUrl(F.poster, 384, 65)}
          srcSet={responsiveImageSrcSet(F.poster, [256, 384, 640], 65)}
          sizes="(max-width: 760px) 70vw, 320px"
          width="720"
          height="1280"
          alt="SWARM poster: A WarPrime Original. Every butterfly is someone he couldn't bring home. Official Prime, WarPrime Media and Films, made with AI."
          loading="lazy"
          decoding="async"
/>
      </aside>
    </div>

    <section className="fm-section" id="facts" aria-labelledby="facts-h">
      <p className="fm-eye">Fact box</p>
      <h2 id="facts-h">SWARM at a glance</h2>
      <dl style={{ display: "grid", gridTemplateColumns: "minmax(140px,max-content) 1fr", gap: "8px 22px", margin: "14px 0 0", border: "1px solid #34352e", padding: "18px 20px", maxWidth: "760px" }}>
        {F.facts.map(([k, v]) => <Fragment key={k}><dt style={{ color: "#c4f25b", fontWeight: 700 }}>{k}</dt><dd style={{ margin: 0, color: "#e8e6df" }}>{v}</dd></Fragment>)}
      </dl>
    </section>

    <section className="fm-section" id="transcript" aria-labelledby="transcript-h">
      <p className="fm-eye">Trailer transcript</p>
      <h2 id="transcript-h">SWARM official trailer transcript</h2>
      <p className="fm-small">Every spoken line and on-screen title in the 62-second trailer, in order. Times are approximate. Voices are AI-generated.</p>
      <ol style={{ listStyle: "none", padding: 0, margin: "14px 0 0", maxWidth: "760px" }}>
        {F.transcript.map((l, i) => <li key={i} style={{ margin: "8px 0" }}><span className="fm-small" style={{ marginRight: "10px" }}>{l.t}</span><strong>{l.who}:</strong> {l.who === "On screen" || l.who === "End card" ? <em>{l.text}</em> : <>&ldquo;{l.text}&rdquo;</>}</li>)}
      </ol>
    </section>

    <section className="fm-section" id="story" aria-labelledby="story-h">
      <p className="fm-eye">The story</p>
      <h2 id="story-h">Every butterfly is a name</h2>
      <p style={{ fontSize: "19px", color: "#e8e6df" }}>{F.logline}</p>
      <p>It begins with <em>The Race</em>: Prime and his rival are forced into a selection race through the Hollow Wood, where the old butterfly hives live. When Vance stumbles into a hive, Prime gives up the win and goes back for him. The bites leave no blood. They turn Prime's skin into living butterfly tattoos, and he becomes Swarm.</p>
      <p>Every butterfly is someone he couldn't bring home. Using the swarm costs one butterfly, and when it leaves, he forgets that person. <strong>{F.theme}</strong></p>
      <p className="fm-small">{F.world}</p>
    </section>

    <section className="fm-section" aria-labelledby="characters">
      <p className="fm-eye">Characters</p>
      <h2 id="characters">Swarm and his rival</h2>
      <div className="fm-cards">
        {F.characters.map(c => <article key={c.name} className={"fm-card" + (c.img ? "" : " textonly")}>
          {c.img ? <img src={c.img} alt={c.alt} width="480" height="270" loading="lazy" /> : null}
          <div className="body">{c.img ? null : <div className="mark" aria-hidden="true">VS</div>}<h3>{c.name}</h3><p>{c.text}</p><p className="quote">{c.line}</p></div>
        </article>)}
      </div>
    </section>

    <section className="fm-section" aria-labelledby="commander">
      <div className="fm-film" style={{ margin: 0 }}>
        <img src="/films/swarm/swarm-trailer-butterflies.jpg" width="480" height="270" alt="Swarm releases a black river of butterflies into the smoke. AI-generated still from the SWARM trailer." loading="lazy" />
        <div>
          <p className="fm-eye">WarPrime's mascot</p>
          <h2 id="commander">Swarm is Commander Prime</h2>
          <p>Commander Prime is the face of WarPrime and the voice of the War Gang. In SWARM he finally gets his origin story: the butterfly tattoos, the butterfly-pattern black jacket, the cornrows and the deep, calm voice. His words: <em>&ldquo;For the next one.&rdquo;</em></p>
          <a className="fm-cta" href="/chat">Chat with Commander Prime</a><a className="fm-cta" href="/about">Who makes WarPrime</a>
        </div>
      </div>
    </section>

    <section className="fm-section" aria-labelledby="ai">
      <p className="fm-eye">How it's made</p>
      <h2 id="ai">Made with AI, one scene a day</h2>
      <p>SWARM is made with AI. Official Prime wrote the full screenplay (54 scenes, about one minute each) and makes the film one scene a day with free AI video tools, then edits each scene and releases it as a new part. The finished parts will be assembled into the full feature. The images, video clips and voices are AI-generated; the story, screenplay, direction and editing are his. All characters, countries and armies are invented, and nothing is real footage.</p>
      <p>Free AI tools used so far:</p>
      <ul className="fm-tools">{F.tools.map(t => <li key={t}>{t}</li>)}</ul>
      <h3 style={{ marginTop: "26px" }}>Parts released so far</h3>
      <ul>{F.parts.map(p => <li key={p.n}><a href={p.url} rel="noopener" target="_blank">Part {p.n}: {p.title}</a> (on X)</li>)}</ul>
      <p className="fm-small">Status: {F.status}. New parts are posted on <a href="https://x.com/warprimeai" rel="noopener" target="_blank">X @warprimeai</a>.</p>
    </section>

    <section className="fm-section" id="watch" aria-labelledby="watch-h">
      <p className="fm-eye">Watch the trailer</p>
      <h2 id="watch-h">Where to watch SWARM</h2>
      <p>{F.caption}</p>
      <ul className="fm-links">{F.watch.map(w => <li key={w.url}><a href={w.url} rel="noopener" target="_blank"><b>{w.name}</b><span>{w.note}</span></a></li>)}</ul>
    </section>

    <section className="fm-section fm-faq" id="faq" aria-labelledby="faq-h">
      <p className="fm-eye">Questions</p>
      <h2 id="faq-h">SWARM questions</h2>
      <FaqList faqs={F.faqs} />
      <p style={{ marginTop: "18px" }}>Questions about WarPrime and Official Prime are answered on the <a href="/about#questions">About page</a>.</p>
    </section>

    <section className="fm-section" aria-labelledby="more">
      <p className="fm-eye">More from WarPrime</p>
      <h2 id="more">Keep watching and reading</h2>
      <div className="fm-cards">
        <article className="fm-card"><div className="body"><h3><a href="/films">All WarPrime films</a></h3><p>SWARM, The Last Frequency and what comes next.</p></div></article>
        <article className="fm-card"><div className="body"><h3><a href={LAST_FREQUENCY.medium} rel="noopener" target="_blank">{LAST_FREQUENCY.title}</a></h3><p>{LAST_FREQUENCY.tagline} Read it on Medium.</p></div></article>
        <article className="fm-card"><div className="body"><h3><a href="/content/pearl-harbor-radar-warning-nobody-believed">The radar warning nobody believed</a></h3><p>A true Pearl Harbor story, with sources.</p></div></article>
        <article className="fm-card"><div className="body"><h3><a href="/forge">Story Forge</a></h3><p>Turn your own idea into a story and storyboard, free.</p></div></article>
      </div>
    </section>

    <div className="fm-section"><FollowWarGang /></div>
  </main>;
}

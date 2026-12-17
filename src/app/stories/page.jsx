import { SITE } from "../../lib/brand";
import { supabase } from "../../lib/public-supabase";

export const revalidate = 600;

const featuredStories = [
  {
    href: "/stories/my-name-is-emotions",
    image: "https://gen.krea.ai/images/provenance/61e69967-8376-4806-9ce6-2d8f3ed33422/0-5bd548d4ce72.png",
    imageAlt: "My Name Is Emotions — original WarPrime Story Lab title artwork.",
    type: "ORIGINAL STORY",
    title: "My Name Is Emotions",
    description: "An original emotional story by Official Prime, developed through visual storytelling and character-led scenes.",
  },
  {
    href: "/stories/my-boss-why-are-you-looking-at-me",
    image: "/storyboards/boss-poster.webp",
    imageAlt: "Poster artwork for My Boss, Why Are You Looking at Me?",
    type: "CHAPTERS · STORYBOARD",
    title: "My Boss, Why Are You Looking at Me?",
    description: "A suspense story told through chapters, visual beats and a growing mystery.",
  },
  {
    href: "/films/swarm",
    image: "/films/swarm/swarm-key-art-warprime.jpg",
    imageAlt: "SWARM, a WarPrime original AI-assisted film.",
    type: "WARPRIME ORIGINAL · FILM",
    title: "SWARM",
    description: "A soldier carries the memories of those he could not bring home. An original AI-assisted feature in progress.",
  },
];

export const metadata = {
  title: "WarPrime Stories | Original Stories, Chapters and AI Film Worlds",
  description: "Explore original WarPrime fiction, suspense chapters, storyboards, true war-history stories and AI film worlds by Official Prime.",
  alternates: { canonical: "/stories" },
  openGraph: {
    type: "website",
    url: "/stories",
    siteName: "WarPrime",
    title: "WarPrime Stories | Original Stories and Film Worlds",
    description: "Read original stories and explore cinematic worlds and true-history features created by WarPrime.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WarPrime Stories | Original Stories and Film Worlds",
    description: "Read original stories and explore cinematic worlds and true-history features created by WarPrime.",
  },
};

async function getPublishedStories() {
  try {
    const { data, error } = await supabase
      .from("content_items")
      .select("title,slug,summary,content_type,is_historical_fact,published_at")
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .limit(40);

    if (error || !data) return [];

    return data
      .filter((item) => item.slug && item.title)
      .map((item) => ({
        href: "/content/" + item.slug,
        type: item.is_historical_fact ? "TRUE WAR HISTORY" : "NETWORK STORY",
        title: item.title,
        description: item.summary || "A published story from the WarPrime Network.",
        publishedAt: item.published_at || null,
      }));
  } catch {
    return [];
  }
}

export default async function StoriesIndex() {
  const publishedStories = await getPublishedStories();
  const stories = [...featuredStories, ...publishedStories];
  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": SITE + "/stories#collection",
    name: "WarPrime Stories",
    description: "Original stories, chapters, storyboards, true war-history features and film worlds by Official Prime.",
    url: SITE + "/stories",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: stories.map((story, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: story.title,
        url: SITE + story.href,
      })),
    },
  };

  return (
    <main className="stories-index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <a className="stories-back" href="/">← WARPRIME HOME</a>
      <header className="stories-index-header">
        <p className="eyebrow">WARPRIME STORY ARCHIVE</p>
        <h1>Stories, worlds and <em>ideas.</em></h1>
        <p>
          Original fiction, suspense chapters, visual storyboards and true-history features.
          Every story begins with an idea and grows through characters, choices and consequences.
        </p>
        <a className="cta" href="/forge">BUILD A STORY IN STORY FORGE <span>↗</span></a>
      </header>

      <section className="stories-index-grid" aria-label="Featured WarPrime stories and films">
        {featuredStories.map((story, index) => (
          <article className="stories-index-card" key={story.href}>
            <a className="stories-card-preview" href={story.href} aria-label={"Open " + story.title}>
              <img src={story.image} alt={story.imageAlt} width="1200" height="675" loading="lazy" decoding="async" />
            </a>
            <span className="eyebrow">0{index + 1} / {story.type}</span>
            <h2>{story.title}</h2>
            <p>{story.description}</p>
            <a href={story.href}>READ / EXPLORE <span>↗</span></a>
          </article>
        ))}
      </section>

      {publishedStories.length > 0 && (
        <section className="stories-published" aria-label="More published WarPrime stories">
          <div className="stories-published-heading">
            <p className="eyebrow">FROM THE WARPRIME NETWORK</p>
            <h2>Published stories and <em>history.</em></h2>
          </div>
          <div className="stories-index-grid">
            {publishedStories.map((story, index) => (
              <article className="stories-index-card" key={story.href}>
                <span className="eyebrow">{story.type} / {String(index + 1).padStart(2, "0")}</span>
                <h2>{story.title}</h2>
                <p>{story.description}</p>
                {story.publishedAt && (
                  <time dateTime={story.publishedAt}>
                    {new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeZone: "Africa/Lagos" }).format(new Date(story.publishedAt))}
                  </time>
                )}
                <a href={story.href}>READ STORY <span>↗</span></a>
              </article>
            ))}
          </div>
        </section>
      )}

      <nav className="stories-related" aria-label="Explore more WarPrime sections">
        <a href="/films">FILMS ↗</a>
        <a href="/videos">VIDEOS ↗</a>
        <a href="/qcreate/discover">QCREATE ↗</a>
        <a href="/ideas">IDEAS ↗</a>
        <a href="/about">ABOUT WARPRIME ↗</a>
      </nav>
      <p className="stories-index-note">The archive grows as new stories, film worlds and network features are published.</p>
    </main>
  );
}

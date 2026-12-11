import { notFound } from "next/navigation";
import { supabase } from "../../../lib/public-supabase";
import { SITE, brandText, fmtDate } from "../../../lib/brand";
import "../../public-discovery.css";
export const dynamic = "force-dynamic";
// Verified sources for true-history stories (checked by fetching each page).
const SOURCES = {
  "pearl-harbor-radar-warning-nobody-believed": {
    seoTitle: "Pearl Harbor Radar Warning Nobody Believed (Opana Point, 7 Dec 1941)",
    seoDescription: "At 7:02 am on 7 December 1941, Privates Joseph Lockard and George Elliott spotted the Japanese attack on Opana Point radar, about 130 miles out. Lt. Kermit Tyler told them not to worry. The true story, with sources.",
    about: ["Attack on Pearl Harbor", "Opana Point radar station", "World War II"],
    list: [
      { name: "Opana Radar Site", publisher: "U.S. National Park Service", url: "https://www.nps.gov/articles/opana-radar-site.htm" },
      { name: "Timeline of December 7, 1941 — Pearl Harbor National Memorial", publisher: "U.S. National Park Service", url: "https://www.nps.gov/perl/learn/historyculture/timeline.htm" },
      { name: "Kermit Tyler: A Call That Would Live in Infamy", publisher: "The National WWII Museum", url: "https://www.nationalww2museum.org/war/articles/kermit-tyler-call-would-live-infamy" }
    ]
  }
};
function iso(v){ const d=new Date(v); return isNaN(d) ? undefined : d.toISOString(); }
async function getPublishedContent(slug) {
  const { data, error } = await supabase.from("content_items")
    .select("id,title,slug,summary,body,content_type,media_url,thumbnail_url,published_at,updated_at")
    .eq("slug", slug).eq("is_published", true).maybeSingle();
  if (error || !data) return null;
  return { ...data, title: brandText(data.title), summary: brandText(data.summary), body: brandText(data.body) };
}
export async function generateMetadata({params}) {
  const item = await getPublishedContent(params.slug);
  if (!item) return { title: "Published Content | WarPrime", robots: { index: false, follow: true } };
  const extra = SOURCES[item.slug] || {};
  const title = (extra.seoTitle || item.title) + " | WarPrime";
  const description = extra.seoDescription || item.summary || "A published story from WarPrime by Official Prime.";
  const image = item.thumbnail_url || "/content/" + item.slug + "/opengraph-image";
  return {
    title, description,
    alternates: { canonical: "/content/" + item.slug },
    authors: [{ name: "Official Prime (Onyekachi Emmanuel)", url: SITE + "/about" }],
    openGraph: { title, description, url: "/content/" + item.slug, type: "article", siteName: "WarPrime", publishedTime: iso(item.published_at), authors: [SITE + "/about"], images: [image] },
    twitter: { card: "summary_large_image", site: "@warprimeai", creator: "@warprimeai", title, description, images: [image] }
  };
}
export default async function PublishedContentPage({params}) {
  const item = await getPublishedContent(params.slug);
  if (!item) notFound();
  const extra = SOURCES[item.slug];
  const url = SITE + "/content/" + item.slug;
  const isHistory = item.content_type === "fact";
  const ld = {"@context":"https://schema.org","@graph":[
    {"@type": isHistory ? "Article" : "Article", "@id": url + "#article", headline: item.title, description: item.summary || undefined,
     datePublished: iso(item.published_at), dateModified: iso(item.updated_at && new Date(item.updated_at) > new Date(item.published_at) ? item.updated_at : item.published_at), image: item.thumbnail_url || (url + "/opengraph-image"),
     url, mainEntityOfPage: url, inLanguage: "en", genre: isHistory ? "History" : undefined,
     about: extra ? extra.about.map(n => ({"@type":"Thing", name:n})) : undefined,
     citation: extra ? extra.list.map(s => ({"@type":"CreativeWork", name:s.name, url:s.url, publisher:{"@type":"Organization", name:s.publisher}})) : undefined,
     author: {"@type":"Person","@id":SITE+"/#person",name:"Onyekachi Emmanuel",alternateName:"Official Prime",url:SITE+"/about"},
     publisher: {"@id":SITE+"/#organization"}, isPartOf: {"@id":SITE+"/#website"}},
    {"@type":"BreadcrumbList", itemListElement:[
      {"@type":"ListItem",position:1,name:"Home",item:SITE+"/"},
      {"@type":"ListItem",position:2,name:"Latest",item:SITE+"/updates"},
      {"@type":"ListItem",position:3,name:item.title,item:url}]}
  ]};
  const pub = iso(item.published_at);
  const mod = iso(item.updated_at);
  return <main className="public-discovery"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
    <nav aria-label="Breadcrumb" style={{fontSize:13,marginBottom:12}}><a href="/">Home</a> › <a href="/updates">Latest</a> › {item.title}</nav>
    <div className="eyebrow">WarPrime · {isHistory ? "TRUE WAR HISTORY" : (item.content_type || "PUBLISHED CONTENT")}</div>
    <h1>{item.title}</h1>
    <p style={{fontSize:14,opacity:.8}}>By <a href="/about" rel="author">Official Prime</a> (Onyekachi Emmanuel){pub && <> · Published <time dateTime={pub}>{fmtDate(pub)}</time></>}{mod && mod !== pub && fmtDate(mod) !== fmtDate(pub) && <> · Updated <time dateTime={mod}>{fmtDate(mod)}</time></>}</p>
    {item.summary && <p className="lead"><strong>Summary:</strong> {item.summary}</p>}
    {item.thumbnail_url && <img src={item.thumbnail_url} alt={item.title} style={{maxWidth:900}} />}
    {item.body && <article style={{whiteSpace:"pre-wrap",lineHeight:1.8,maxWidth:900}}>{item.body}</article>}
    {item.media_url && <p><a href={item.media_url}>Open media →</a></p>}
    {extra && <section style={{maxWidth:900,marginTop:28}}><h2>Sources</h2><p style={{fontSize:14,opacity:.8}}>Facts in this story were checked against these sources:</p><ol>{extra.list.map(s=><li key={s.url} style={{margin:"6px 0"}}><a href={s.url} rel="noopener" target="_blank">{s.name}</a> — {s.publisher}</li>)}</ol></section>}
    {isHistory && <p style={{fontSize:13,opacity:.7,maxWidth:900}}>WarPrime films based on true history are AI dramatizations; the history is researched and checked. <a href="/about">How WarPrime checks facts</a>.</p>}
    <a className="secondary" href="/">BACK TO WarPrime</a>
  </main>;
}

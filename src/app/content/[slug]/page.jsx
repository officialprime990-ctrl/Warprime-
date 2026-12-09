import { notFound } from "next/navigation";
import { supabase } from "../../../lib/public-supabase";
import "../../public-discovery.css";
export const dynamic = "force-dynamic";
async function getPublishedContent(slug) {
  const { data, error } = await supabase.from("content_items")
    .select("id,title,slug,summary,body,content_type,media_url,thumbnail_url,published_at")
    .eq("slug", slug).eq("is_published", true).maybeSingle();
  if (error) return null;
  return data || null;
}
export async function generateMetadata({params}) {
  const item = await getPublishedContent(params.slug);
  if (!item) return { title: "Published Content | WARPRIME", robots: { index: false, follow: true } };
  const description = item.summary || "Published original content from WARPRIME.";
  return {
    title: item.title + " | WARPRIME",
    description,
    alternates: { canonical: "/content/" + item.slug },
    openGraph: { title: item.title + " | WARPRIME", description, url: "/content/" + item.slug, type: "article", images: [item.thumbnail_url || "/og-image.svg"] }
  };
}
export default async function PublishedContentPage({params}) {
  const item = await getPublishedContent(params.slug);
  if (!item) notFound();
  const ld={"@context":"https://schema.org","@type":"Article",headline:item.title,description:item.summary||undefined,datePublished:item.published_at||undefined,image:item.thumbnail_url||undefined,url:"https://warprime-creator-profile.vercel.app/content/"+item.slug,author:{"@type":"Person",name:"WarPrime",url:"https://warprime-creator-profile.vercel.app/about"},publisher:{"@id":"https://warprime-creator-profile.vercel.app/#person"}};
  return <main className="public-discovery"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
    <div className="eyebrow">WARPRIME · {item.content_type || "PUBLISHED CONTENT"}</div>
    <h1>{item.title}</h1>
    {item.summary && <p className="lead">{item.summary}</p>}
    {item.thumbnail_url && <img src={item.thumbnail_url} alt={item.title} style={{maxWidth:900}} />}
    {item.body && <article style={{whiteSpace:"pre-wrap",lineHeight:1.8,maxWidth:900}}>{item.body}</article>}
    {item.media_url && <p><a href={item.media_url}>Open media →</a></p>}
    <a className="secondary" href="/">BACK TO WARPRIME</a>
  </main>;
}
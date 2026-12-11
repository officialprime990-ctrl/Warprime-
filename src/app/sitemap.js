import { createClient } from "@supabase/supabase-js";
export const revalidate = 3600;
const SITE = "https://warprime-creator-profile.vercel.app";
const supabase = createClient(
  "https://hkgpicroicfhlvrisroj.supabase.co",
  "sb_publishable_x4zxO3WfEgmg7xTcVf1q1Q_xkgz8ckR"
);
export default async function sitemap() {
  const fixed = [
    "/", "/films", "/films/swarm", "/videos", "/ideas", "/spark", "/collaborations",
    "/stories/my-name-is-emotions",
    "/stories/my-boss-why-are-you-looking-at-me",
    "/videos/idea-lab-preview", "/qcreate", "/qcreate/discover",
    "/community/ideas", "/about", "/contact", "/privacy", "/updates", "/forge", "/chat"
  ].map((path) => ({ url: SITE + path, changeFrequency: path === "/" || path === "/updates" ? "daily" : "weekly", priority: path === "/" ? 1 : (["/about","/updates","/forge","/chat","/films","/films/swarm"].includes(path) ? 0.9 : 0.6) }));
  const [{data: ideas}, {data: content}] = await Promise.all([
    supabase.from("public_collaboration_submissions").select("id,created_at"),
    supabase.from("content_items").select("slug,published_at").eq("is_published", true)
  ]);
  const ideaUrls = (ideas || []).map((idea) => ({
    url: SITE + "/community/ideas/" + idea.id,
    ...(idea.created_at ? {lastModified:new Date(idea.created_at)} : {})
  }));
  const seen = new Set(fixed.map((item) => item.url));
  const contentUrls = (content || []).filter((item) => item.slug).map((item) => ({
    url: SITE + "/content/" + item.slug, priority: 0.8,
    ...(item.published_at ? {lastModified:new Date(item.published_at)} : {})
  })).filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
  const all = [...fixed, ...ideaUrls, ...contentUrls];
  return all.filter((item, index) => all.findIndex(other => other.url === item.url) === index);
}
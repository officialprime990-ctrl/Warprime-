const SITE = "https://warprime.officialprime990.workers.dev";
const routes = [
  "/", "/films", "/films/swarm", "/videos", "/videos/idea-lab-preview",
  "/stories", "/stories/my-name-is-emotions",
  "/stories/my-boss-why-are-you-looking-at-me",
  "/ideas", "/spark", "/collaborations", "/community",
  "/community/ideas", "/faq", "/qcreate", "/qcreate/discover",
  "/about", "/contact", "/privacy", "/updates", "/forge", "/chat"
];
export default function sitemap() {
  return routes.map((path) => ({
    url: SITE + path,
    changeFrequency: path === "/" || path === "/updates" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7
  }));
}

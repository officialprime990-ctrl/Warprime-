import { supabase } from "../../../lib/public-supabase";
import "../../public-discovery.css";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Approved Community Ideas | WARPRIME",
  description: "Discover community ideas reviewed and approved for public sharing through WARPRIME.",
  alternates: { canonical: "/community/ideas" },
  openGraph: { title: "Approved Community Ideas | WARPRIME", description: "Discover community ideas reviewed and approved for public sharing through WARPRIME.", url: "/community/ideas", type: "website", images: ["/og-image.svg"] }
};
async function getApprovedIdeas() {
  const { data, error } = await supabase.from("public_collaboration_submissions")
    .select("id,kind,title,summary,category,preview,created_at,readiness_score")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data || [];
}
export default async function CommunityIdeasPage() {
  const ideas = await getApprovedIdeas();
  return <main className="public-discovery">
    <div className="eyebrow">WARPRIME · COMMUNITY</div>
    <h1>Ideas approved for the community.</h1>
    <p className="lead">This public directory displays submissions only after they have been approved for sharing. Private contact details and pending submissions are not shown.</p>
    {ideas.length ? <div className="grid">{ideas.map((idea) => <article className="panel" key={idea.id}>
      <div className="eyebrow">{idea.category || idea.kind || "Community idea"}</div>
      <h3>{idea.title}</h3><p>{idea.summary || idea.preview || "Approved community submission."}</p>
      <a href={"/community/ideas/" + idea.id}>Read idea →</a>
    </article>)}</div> : <section className="panel">
      <h2>No approved ideas are public yet.</h2>
      <p>When a community submission is reviewed and approved, it will appear here with its own public page. Drafts and pending submissions remain private.</p>
      <a className="secondary" href="/ideas">VISIT THE IDEA WORKSHOP</a>
    </section>}
  </main>;
}
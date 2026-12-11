import { notFound } from "next/navigation";
import { supabase } from "../../../../lib/public-supabase";
import "../../../public-discovery.css";
export const dynamic = "force-dynamic";
async function getIdea(id) {
 const {data,error}=await supabase.from("public_collaboration_submissions").select("id,kind,title,summary,details,category,preview,learning_notes,created_at,readiness_score").eq("id",id).maybeSingle();
 if(error)return null; return data||null;
}
export async function generateMetadata({params}) {
 const idea=await getIdea(params.id);
 if(!idea)return {title:"Community Idea | WarPrime",robots:{index:false,follow:true}};
 const description=idea.summary||idea.preview||"An approved community idea shared through WarPrime.";
 return {title:idea.title+" | WarPrime Community",description,alternates:{canonical:"/community/ideas/"+idea.id},openGraph:{title:idea.title+" | WarPrime Community",description,url:"/community/ideas/"+idea.id,type:"article",images:["/og-image.svg"]}};
}
export default async function ApprovedIdeaPage({params}) {
 const idea=await getIdea(params.id); if(!idea)notFound();
 return <main className="public-discovery"><div className="eyebrow">APPROVED COMMUNITY IDEA · {idea.category||idea.kind||"COMMUNITY"}</div><h1>{idea.title}</h1>
 {idea.summary&&<p className="lead">{idea.summary}</p>}
 {idea.details&&<section><h2>Details</h2><p style={{whiteSpace:"pre-wrap"}}>{idea.details}</p></section>}
 {!idea.details&&idea.preview&&<section><h2>Preview</h2><p>{idea.preview}</p></section>}
 {idea.learning_notes&&<section><h2>Notes</h2><p style={{whiteSpace:"pre-wrap"}}>{idea.learning_notes}</p></section>}
 <a className="secondary" href="/community/ideas">BACK TO APPROVED IDEAS</a></main>;
}
import {supabase} from "../../lib/public-supabase";
import {brandText,fmtDate} from "../../lib/brand";
export const revalidate=300;
export const metadata={title:"Latest from WarPrime | Updates, Ideas and War Stories",description:"New updates, story ideas, war-history facts and films from WarPrime (WarPrime AI), the Nigerian AI war film creator.",alternates:{canonical:"/updates"}};
export default async function Updates(){
 const {data}=await supabase.from("content_items").select("title,slug,summary,content_type,published_at").eq("is_published",true).order("published_at",{ascending:false}).limit(60);
 const items=data||[];
 return <main style={{background:"#10110f",minHeight:"100vh"}}><div style={{maxWidth:"760px",margin:"0 auto",padding:"40px 20px",color:"#e8e6df",fontFamily:"system-ui,sans-serif",lineHeight:1.6}}>
 <a href="/" style={{color:"#c4f25b"}}>← WarPrime home</a><h1 style={{fontSize:"34px"}}>Latest from WarPrime</h1>
 {items.map(it=><article key={it.slug} style={{borderBottom:"1px solid #2a2b25",padding:"14px 0"}}><div style={{color:"#999",fontSize:"12px",textTransform:"uppercase"}}>{it.content_type}{it.published_at?<> · <time dateTime={new Date(it.published_at).toISOString()}>{fmtDate(it.published_at)}</time></>:null} · By Official Prime</div><h2 style={{fontSize:"20px",margin:"4px 0"}}><a href={"/content/"+it.slug} style={{color:"#e8e6df"}}>{brandText(it.title)}</a></h2>{it.summary&&<p style={{margin:0,color:"#bbb"}}>{brandText(it.summary)}</p>}</article>)}
 </div></main>}

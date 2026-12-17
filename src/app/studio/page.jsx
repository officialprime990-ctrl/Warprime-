"use client";
import {useEffect,useState} from "react";
import { getSupabaseClient } from "../../lib/get-supabase-client";
const TYPES=["update","idea","story","fact","article","video","episode","audio"];
const blank={id:null,title:"",slug:"",summary:"",body:"",content_type:"update",media_url:"",thumbnail_url:"",is_historical_fact:false,source_notes:"",is_published:true};
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80);
const inp={width:"100%",padding:"10px",margin:"4px 0 12px",background:"#1b1c18",color:"#eee",border:"1px solid #3a3b33",borderRadius:"8px",fontSize:"15px"};
const btn={padding:"10px 16px",background:"#c4f25b",color:"#111",border:0,borderRadius:"8px",fontWeight:700,marginRight:"8px"};
export default function Studio(){
 const [supabase,setSupabase]=useState(null),[session,setSession]=useState(null),[staff,setStaff]=useState(false),[email,setEmail]=useState(""),[pw,setPw]=useState("");
 const [f,setF]=useState(blank),[items,setItems]=useState([]),[msg,setMsg]=useState("");
 useEffect(()=>{
  let live=true,subscription;
  (async()=>{
   try{
    const client=await getSupabaseClient();
    if(!live)return;
    setSupabase(client);
    const {data:{subscription:authSubscription}}=client.auth.onAuthStateChange((_e,x)=>setSession(x));
    subscription=authSubscription;
    const {data}=await client.auth.getSession();
    if(live)setSession(data.session||null);
   }catch{
    if(live)setMsg("The publishing workspace could not connect. Refresh and try again.");
   }
  })();
  return()=>{live=false;subscription?.unsubscribe()}
 },[]);
 useEffect(()=>{
  if(!supabase||!session){setStaff(false);return}
  let live=true;
  supabase.from("user_roles").select("role").eq("user_id",session.user.id).then(({data})=>{
   if(live)setStaff((data||[]).some(r=>["admin","moderator"].includes(r.role)));
  });
  return()=>{live=false}
 },[supabase,session?.user?.id]);
 useEffect(()=>{if(staff&&supabase)load()},[staff,supabase]);
 async function load(){const {data,error}=await supabase.from("content_items").select("*").order("created_at",{ascending:false}).limit(100);if(error)setMsg(error.message);else setItems(data||[])}
 async function login(e){e.preventDefault();if(!supabase){setMsg("Connecting to the publishing workspace…");return}const {error}=await supabase.auth.signInWithPassword({email,password:pw});setMsg(error?error.message:"")}
 async function save(e){e.preventDefault();if(!supabase){setMsg("Connecting to the publishing workspace…");return}if(!f.title.trim()){setMsg("Add a title.");return}
  const row={title:f.title.trim(),slug:f.slug.trim()||slugify(f.title),summary:f.summary||null,body:f.body||null,content_type:f.content_type,media_url:f.media_url||null,thumbnail_url:f.thumbnail_url||null,is_historical_fact:f.is_historical_fact,source_notes:f.source_notes||null,is_published:f.is_published,updated_at:new Date().toISOString(),published_at:f.is_published?(f.published_at||new Date().toISOString()):null};
  const {error}=f.id?await supabase.from("content_items").update(row).eq("id",f.id):await supabase.from("content_items").insert(row);
  if(error){setMsg("Not saved: "+error.message);return}
  setMsg(f.is_published?"Published! Live at /content/"+row.slug:"Saved as draft.");setF(blank);load()}
 async function del(it){if(!supabase)return;if(!confirm("Delete \""+it.title+"\"? This can't be undone."))return;const {error}=await supabase.from("content_items").delete().eq("id",it.id);setMsg(error?error.message:"Deleted.");load()}
 const set=k=>e=>setF({...f,[k]:e.target.type==="checkbox"?e.target.checked:e.target.value});
 return <main style={{background:"#10110f",minHeight:"100vh",color:"#e8e6df",fontFamily:"system-ui,sans-serif"}}><div style={{maxWidth:"760px",margin:"0 auto",padding:"28px 16px"}}>
 <h1 style={{margin:"0 0 4px"}}>WarPrime Studio</h1><p style={{color:"#999",marginTop:0}}>Post updates, ideas and stories straight to your website.</p>
 {msg&&<p style={{background:"#22301a",padding:"10px",borderRadius:"8px"}}>{msg}</p>}
 {!session?<form onSubmit={login}><label>Email<input style={inp} value={email} onChange={e=>setEmail(e.target.value)} type="email" autoComplete="username"/></label><label>Password<input style={inp} value={pw} onChange={e=>setPw(e.target.value)} type="password" autoComplete="current-password"/></label><button style={btn} disabled={!supabase}>Sign in</button><p style={{color:"#999",fontSize:"13px"}}>Use your WarPrime site account (the one you use on the Ideas page).</p></form>
 :!staff?<p>Signed in as {session.user.email}, but this account isn't a WarPrime admin. <button style={btn} onClick={()=>supabase?.auth.signOut()}>Sign out</button></p>
 :<>
 <form onSubmit={save} style={{background:"#171813",padding:"16px",borderRadius:"12px"}}>
  <h2 style={{marginTop:0}}>{f.id?"Edit post":"New post"}</h2>
  <label>Type<select style={inp} value={f.content_type} onChange={set("content_type")}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></label>
  <label>Title<input style={inp} value={f.title} onChange={set("title")} placeholder="e.g. The Radar Warning Nobody Believed"/></label>
  <label>Short summary (shows in Google and AI answers)<textarea style={{...inp,minHeight:"60px"}} value={f.summary} onChange={set("summary")}/></label>
  <label>Full text<textarea style={{...inp,minHeight:"200px"}} value={f.body} onChange={set("body")}/></label>
  <label>Video or media link (optional)<input style={inp} value={f.media_url} onChange={set("media_url")} placeholder="https://"/></label>
  <label>Image link (optional)<input style={inp} value={f.thumbnail_url} onChange={set("thumbnail_url")} placeholder="https://"/></label>
  <label>Web address ending (optional)<input style={inp} value={f.slug} onChange={set("slug")} placeholder={slugify(f.title)||"auto from title"}/></label>
  <label style={{display:"block",margin:"6px 0"}}><input type="checkbox" checked={f.is_historical_fact} onChange={set("is_historical_fact")}/> Real history fact</label>
  {f.is_historical_fact&&<label>Sources<textarea style={{...inp,minHeight:"50px"}} value={f.source_notes} onChange={set("source_notes")}/></label>}
  <label style={{display:"block",margin:"6px 0 14px"}}><input type="checkbox" checked={f.is_published} onChange={set("is_published")}/> Publish now (untick to save as draft)</label>
  <button style={btn}>{f.id?"Save changes":"Post"}</button>{f.id&&<button type="button" style={{...btn,background:"#444",color:"#eee"}} onClick={()=>setF(blank)}>Cancel</button>}
 </form>
 <h2>Your posts</h2>
 {items.map(it=><div key={it.id} style={{borderBottom:"1px solid #2a2b25",padding:"10px 0"}}><strong>{it.title}</strong> <span style={{color:"#999",fontSize:"12px"}}>{it.content_type} · {it.is_published?"live":"draft"}</span><div style={{marginTop:"6px"}}>{it.is_published&&<a href={"/content/"+it.slug} style={{color:"#c4f25b",marginRight:"12px"}}>View</a>}<a href="#" onClick={e=>{e.preventDefault();setF({...blank,...Object.fromEntries(Object.entries(it).map(([k,v])=>[k,v??(typeof blank[k]==="boolean"?false:"")]))});window.scrollTo(0,0)}} style={{color:"#ddd",marginRight:"12px"}}>Edit</a><a href="#" onClick={e=>{e.preventDefault();del(it)}} style={{color:"#f88"}}>Delete</a></div></div>)}
 <p style={{marginTop:"20px"}}><button style={{...btn,background:"#444",color:"#eee"}} onClick={()=>supabase.auth.signOut()}>Sign out</button></p>
 </>}
 </div></main>}

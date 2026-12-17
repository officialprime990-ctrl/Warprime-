"use client";
import {useState,useEffect,useMemo,useRef,useCallback} from "react";
import Link from "next/link";
import { getSupabaseClient } from "../../lib/get-supabase-client";
import "./qcreate.css";

const BUCKET="qcreate-private";
const frame=(title,visual,dialogue,caption,duration=5)=>({id:typeof crypto!=="undefined"&&crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),title,visual,dialogue,caption,duration,image:"",imagePath:""});
const starter=[
 frame("Opening image","Establish the place, time and character. Let the audience understand where the story begins.","Every story begins before someone realises their life is about to change.","CHAPTER 1 — THE BEGINNING"),
 frame("The moment","Show the character noticing something unusual. Use a close-up and let the image carry the emotion.","Wait… that was not there a moment ago.","A STRANGE DETAIL CHANGES EVERYTHING"),
 frame("The choice","Show the character facing a decision. Keep the important object and expression visible.","If I walk away, I may never know the truth.","CHAPTER 2 — THE CHOICE",6),
 frame("The reveal","Reveal the consequence through a strong image. Do not explain everything at once.","Now I understand why nobody wanted me to ask.","CHAPTER 3 — THE REVEAL",6)
];
function coach(title,premise,frames){const a=[];if(title.trim().length<3)a.push("Give the story a clear, memorable title.");if(premise.trim().length<35)a.push("Explain who the story follows, what changes and what is at stake.");if(!frames.some(x=>x.image||x.imagePath))a.push("Upload an image for the opening moment so the audience can enter the story.");if(frames.length<5)a.push("Consider adding a turning point and an ending image so viewers can see how the character changes.");if(!frames.some(x=>x.dialogue.trim()))a.push("Give a character a short line that reveals what they want, fear or discover.");return a.length?a:["Your storyboard has a beginning and progression. Check that each image changes the situation and the ending gives viewers an emotional payoff."]}
async function signedScenes(scenes,supabase){return Promise.all(scenes.map(async s=>{if(!s.image_path)return {...s,image:"",imagePath:""};const {data,error}=await supabase.storage.from(BUCKET).createSignedUrl(s.image_path,3600);return {...s,imagePath:s.image_path,image:error?"":data?.signedUrl||""}}))}
export default function QCreate(){
 const [title,setTitle]=useState("My first visual story"),[premise,setPremise]=useState(""),[frames,setFrames]=useState(starter),[active,setActive]=useState(0),[voice,setVoice]=useState(true),[playing,setPlaying]=useState(false);
 const [supabase,setSupabase]=useState(null),[session,setSession]=useState(null),[mode,setMode]=useState("signin"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[authMessage,setAuthMessage]=useState(""),[authBusy,setAuthBusy]=useState(false);
 const [projectId,setProjectId]=useState(null),[projects,setProjects]=useState([]),[saving,setSaving]=useState(false),[loading,setLoading]=useState(false),[notice,setNotice]=useState("");
 const timer=useRef(null),current=frames[active]||frames[0],notes=useMemo(()=>coach(title,premise,frames),[title,premise,frames]);
 useEffect(()=>{
  let live=true,subscription;
  (async()=>{
   try{
    const client=await getSupabaseClient({auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    if(!live)return;
    setSupabase(client);
    const {data:{subscription:authSubscription}}=client.auth.onAuthStateChange((_event,s)=>setSession(s||null));
    subscription=authSubscription;
    const {data}=await client.auth.getSession();
    if(live)setSession(data.session||null);
   }catch{
    if(live)setNotice("Your private workspace could not connect. Refresh and try again.");
   }
  })();
  return()=>{live=false;subscription?.unsubscribe();clearTimeout(timer.current);window.speechSynthesis?.cancel()}
 },[]);
 const loadProjects=useCallback(async()=>{if(!supabase||!session?.user?.id){setProjects([]);return}setLoading(true);const {data,error}=await supabase.from("storyboard_projects").select("id,title,logline,scenes,updated_at").eq("author_id",session.user.id).eq("status","draft").order("updated_at",{ascending:false}).limit(40);setLoading(false);if(error){setNotice("Your saved drafts could not be loaded. Refresh and try again.");return}setProjects(data||[])},[supabase,session?.user?.id]);
 useEffect(()=>{if(supabase)loadProjects()},[supabase,loadProjects]);
 function stop(){setPlaying(false);clearTimeout(timer.current);window.speechSynthesis?.cancel()}
 function update(key,value){setFrames(old=>old.map((x,i)=>i===active?{...x,[key]:value}:x))}
 function newFrame(){setFrames(old=>[...old,frame("New story moment","Describe exactly what the audience should see.","Add the character's words or narration.","A NEW MOMENT")]);setActive(frames.length)}
 function removeFrame(){if(frames.length<=1){setNotice("Keep at least one frame in your storyboard.");return}setFrames(old=>old.filter((_,i)=>i!==active));setActive(Math.max(0,active-1))}
 function upload(file){if(!file)return;if(!["image/jpeg","image/png","image/webp","image/gif"].includes(file.type)){setNotice("Use a JPG, PNG, WebP or GIF image.");return}if(file.size>8*1024*1024){setNotice("Choose an image smaller than 8 MB.");return}const reader=new FileReader();reader.onload=()=>update("image",String(reader.result||""));reader.onerror=()=>setNotice("This image could not be opened. Try another file.");reader.readAsDataURL(file)}
 function play(){stop();setPlaying(true);let index=active;const next=()=>{setActive(index);const f=frames[index];if(voice&&f?.dialogue&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(f.dialogue);u.rate=.94;window.speechSynthesis.speak(u)}timer.current=setTimeout(()=>{index++;if(index<frames.length)next();else stop()},Math.max(3,Math.min(30,Number(f?.duration)||5))*1000)};next()}
 async function auth(e){e.preventDefault();if(!supabase){setAuthMessage("Connecting to your private workspace…");return}setAuthBusy(true);setAuthMessage("");const redirectTo=window.location.origin+"/qcreate";const r=mode==="signup"?await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:redirectTo}}):await supabase.auth.signInWithPassword({email:email.trim(),password});setAuthBusy(false);if(r.error){setAuthMessage(r.error.message);return}if(mode==="signup"&&!r.data.session){setAuthMessage("Check your email for the confirmation link, then return here and sign in.");return}setPassword("");setNotice("Signed in. Your private story drafts are available in this workspace.")}
 async function logout(){if(!supabase)return;stop();const {error}=await supabase.auth.signOut();if(error)setNotice("Could not sign out: "+error.message);else{setProjectId(null);setProjects([]);setNotice("Signed out. Your saved drafts remain in your account.")}}
 async function openSaved(id){const row=projects.find(p=>p.id===id);if(!row)return;stop();setNotice("Loading your storyboard…");const scenes=Array.isArray(row.scenes)&&row.scenes.length?row.scenes:starter;const restored=await signedScenes(scenes.map((s,i)=>({...s,id:s.id||"scene-"+i,title:s.title||"Story moment "+(i+1),visual:s.visual||"",dialogue:s.dialogue||"",caption:s.caption||"",duration:Number(s.duration)||5,imagePath:s.image_path||s.imagePath||""})),supabase);setProjectId(row.id);setTitle(row.title||"Untitled story");setPremise(row.logline||"");setFrames(restored);setActive(0);setNotice("Loaded: "+row.title)}
 function reset(){stop();setProjectId(null);setTitle("My first visual story");setPremise("");setFrames(starter.map(x=>({...x})));setActive(0);setNotice("New storyboard. Save it to keep it in your account.")}
 async function save(){
  if(!supabase){setNotice("Connecting to your private workspace…");return}
  if(!session?.user?.id){setNotice("Sign in first to save story projects privately.");return}
  if(title.trim().length<3||title.trim().length>140){setNotice("Your title must be between 3 and 140 characters.");return}
  setSaving(true);setNotice("Saving your storyboard…");let id=projectId,created=false;
  if(!id){const {data,error}=await supabase.from("storyboard_projects").insert({author_id:session.user.id,title:title.trim(),logline:premise.trim(),synopsis:"Created in WarPrime QCreate. Image-led story with chapters, dialogue and narration.",category:"Visual Story",genre:"Image-led story",status:"draft",tags:["qcreate","image-led-story"],scenes:[]}).select("id").single();if(error){setSaving(false);setNotice("Could not create draft: "+error.message);return}id=data.id;created=true;setProjectId(id)}
  const uploaded=[],oldPaths=frames.map(x=>x.imagePath).filter(Boolean),scenes=[];
  for(let i=0;i<frames.length;i++){const f=frames[i];let path=f.imagePath||null;if(f.image?.startsWith("data:image/")){try{const blob=await(await fetch(f.image)).blob(),ext=blob.type==="image/png"?"png":blob.type==="image/webp"?"webp":blob.type==="image/gif"?"gif":"jpg";path=session.user.id+"/"+id+"/"+(f.id||"frame-"+i)+"-"+crypto.randomUUID()+"."+ext;const {error}=await supabase.storage.from(BUCKET).upload(path,blob,{contentType:blob.type,cacheControl:"3600",upsert:false});if(error)throw error;uploaded.push(path)}catch(err){if(uploaded.length)await supabase.storage.from(BUCKET).remove(uploaded);if(created){await supabase.from("storyboard_projects").delete().eq("id",id).eq("author_id",session.user.id);setProjectId(null)}setSaving(false);setNotice("Image upload failed: "+(err?.message||"Try again with a smaller image."));return}}
   scenes.push({id:f.id||"scene-"+(i+1),title:f.title,visual:f.visual,dialogue:f.dialogue,caption:f.caption,duration:Number(f.duration)||5,image_path:path,order:i+1})}
  const cover=scenes.find(x=>x.image_path)?.image_path||null;
  const {error}=await supabase.from("storyboard_projects").update({title:title.trim(),logline:premise.trim(),synopsis:"Created in WarPrime QCreate. "+frames.length+" visual frames with dialogue and narration.",category:"Visual Story",genre:"Image-led story",status:"draft",tags:["qcreate","image-led-story"],cover_url:cover,scenes,updated_at:new Date().toISOString()}).eq("id",id).eq("author_id",session.user.id).select("id").single();
  if(error){if(uploaded.length)await supabase.storage.from(BUCKET).remove(uploaded);setSaving(false);setNotice("Your draft could not be updated: "+error.message);return}
  const newPaths=scenes.map(x=>x.image_path).filter(Boolean),obsolete=oldPaths.filter(x=>!newPaths.includes(x));if(obsolete.length)await supabase.storage.from(BUCKET).remove(obsolete);
  const restored=await signedScenes(scenes.map(x=>({...x,imagePath:x.image_path,image:""})),supabase);setFrames(restored);setSaving(false);setNotice("Saved privately to your WarPrime account.");await loadProjects()
 }
 async function deleteDraft(){if(!supabase||!projectId||!session?.user?.id)return;if(!window.confirm("Delete this draft and its uploaded frame images? This cannot be undone."))return;setSaving(true);const row=projects.find(x=>x.id===projectId),paths=(row?.scenes||[]).map(x=>x.image_path).filter(Boolean);if(paths.length)await supabase.storage.from(BUCKET).remove(paths);const {error}=await supabase.from("storyboard_projects").delete().eq("id",projectId).eq("author_id",session.user.id);setSaving(false);if(error){setNotice("Could not delete draft: "+error.message);return}reset();setNotice("Storyboard deleted.");await loadProjects()}
 function exportOutline(){const obj={title,premise,format:"Image-led storyboard",frames:frames.map((f,i)=>({order:i+1,title:f.title,visual:f.visual,dialogue:f.dialogue,caption:f.caption,duration:Number(f.duration)||5,hasImage:Boolean(f.image||f.imagePath)}))};const url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download=(title||"warprime-story").replace(/[^a-z0-9]+/gi,"-").toLowerCase()+"-outline.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <main className="qc">
  <header className="qchead"><Link href="/ideas">← IDEA WORKSHOP</Link><span>WarPrime / QCREATE</span><Link href="/">MAIN WEBSITE ↗</Link></header>
  <section className="qchero"><p className="qceyebrow">QCREATE STORYBOARD STUDIO · FREE · BY WarPrime</p><h1>QCreate Storyboard Studio: <i>turn a story idea into scenes.</i></h1><p>QCreate is a free storyboard and script tool that helps you turn a story idea into scenes: break it into chapters and frames, write the visual direction, dialogue and captions for each frame, add your own images and preview the sequence with narration. It is not an AI storyboard generator — its suggestions are guided story-structure checks. For an AI storyboard generator, try <a href="/forge">Story Forge</a>, which writes a numbered storyboard from any idea.</p><p>Build chapter-by-chapter visual stories using images, dialogue, captions and narration. The images carry the action — not a talking-head performance.</p></section>
  <section className="qcaccount">{session?.user?<><div><small>YOUR PRIVATE STORY SPACE</small><strong>{session.user.email}</strong><span>Unpublished drafts are visible only to your account.</span></div><button onClick={logout}>SIGN OUT</button></>:<form className="qclogin" onSubmit={auth}><div className="qclogin-copy"><small>KEEP YOUR STORIES</small><strong>{mode==="signup"?"Create a free account":"Sign in to save your work"}</strong><span>Private drafts are linked to your account.</span></div><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label>Password<input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="signup"?"new-password":"current-password"}/></label><button className="qclime" disabled={authBusy||!supabase}>{authBusy?"PLEASE WAIT…":mode==="signup"?"CREATE ACCOUNT":"SIGN IN"}</button><button type="button" className="qclink" onClick={()=>{setMode(mode==="signup"?"signin":"signup");setAuthMessage("")}}>{mode==="signup"?"Already registered? Sign in":"New here? Create an account"}</button>{authMessage&&<p className="qcauth-message" role="status">{authMessage}</p>}</form>}</section>
  {session?.user&&<section className="qcsaved"><div className="qcsaved-heading"><div><small>YOUR WORK</small><strong>Saved story drafts</strong></div><button onClick={reset}>+ NEW STORY</button></div><div className="qcsaved-row"><select defaultValue="" onChange={e=>openSaved(e.target.value)}><option value="">{loading?"Loading drafts…":"Choose a saved story to continue"}</option>{projects.map(p=><option value={p.id} key={p.id}>{p.title}</option>)}</select><button onClick={loadProjects}>REFRESH</button>{projectId&&<button className="qcdanger" disabled={saving} onClick={deleteDraft}>DELETE DRAFT</button>}</div></section>}
  <section className="qcgrid">
   <div className="qceditor">
    <div className="qctop"><h2>01 / Shape the story</h2><span>PROJECT</span></div>
    <label>Story title<input maxLength={140} value={title} onChange={e=>setTitle(e.target.value)}/></label>
    <label>What happens?<textarea value={premise} onChange={e=>setPremise(e.target.value)} placeholder="Who is this about? What changes? What is at stake?"/></label>
    <div className="qctop"><h2>02 / Build the chapters</h2><button onClick={newFrame}>+ ADD STORY FRAME</button></div>
    <div className="qclist">{frames.map((f,i)=><button key={f.id||i} className={i===active?"qcf active":"qcf"} onClick={()=>setActive(i)}><b>{String(i+1).padStart(2,"0")}</b><span>{f.title||"Untitled frame"}</span><small>{f.caption||"Add a caption"}</small></button>)}</div>
    <label>Frame / chapter heading<input value={current.title} onChange={e=>update("title",e.target.value)}/></label>
    <label>What should the image show?<textarea value={current.visual} onChange={e=>update("visual",e.target.value)}/></label>
    <label>Dialogue / narration<textarea value={current.dialogue} onChange={e=>update("dialogue",e.target.value)}/></label>
    <label>On-screen caption<input value={current.caption} onChange={e=>update("caption",e.target.value)}/></label>
    <label>Seconds on screen<input type="number" min="3" max="30" value={current.duration} onChange={e=>update("duration",e.target.value)}/></label>
    <label className="qcupload">Upload image for this moment<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e=>upload(e.target.files?.[0])}/><small>JPG, PNG, WebP or GIF · up to 8 MB · stored privately when saved</small></label>
    {current.image&&<button className="qcoutline" onClick={()=>update("image","")}>REMOVE IMAGE FROM THIS FRAME</button>}
    <button className="qcoutline qcremove" disabled={frames.length<=1} onClick={removeFrame}>REMOVE THIS FRAME</button>
    <div className="qctop"><h2>03 / Story coach</h2><span>CREATIVE GUIDANCE</span></div>
    <p className="qchint">Suggestions update as you write. These are guided story-structure checks, not a connected generative AI model.</p>
    <ul className="qcrecs">{notes.map((x,i)=><li key={i}>{x}</li>)}</ul>
    <button className="qcoutline" onClick={()=>navigator.clipboard?.writeText(notes.join("\n"))}>COPY IMPROVEMENT NOTES</button>
   </div>
   <div className="qcpreview">
    <div className="qctop"><h2>Live storyboard preview</h2><span>FRAME {active+1} / {frames.length}</span></div>
    <div className="qcstage">{current.image?<img src={current.image} alt={current.title||"Storyboard frame"}/>:<div className="qcplaceholder"><span>IMAGE PREVIEW</span><p>{current.visual}</p><small>Upload an image to bring this frame to life</small></div>}<div className="qcoverlay"><b>{current.caption}</b></div></div>
    <h3>{current.title}</h3><blockquote>{current.dialogue}</blockquote><p className="qchint">{current.visual}</p>
    <div className="qccontrols"><button disabled={active===0} onClick={()=>setActive(Math.max(0,active-1))}>PREVIOUS</button><button className="qclime" onClick={playing?stop:play}>{playing?"STOP STORY":"▶ PLAY STORY"}</button><button disabled={active===frames.length-1} onClick={()=>setActive(Math.min(frames.length-1,active+1))}>NEXT</button></div>
    <label className="qccheck"><input type="checkbox" checked={voice} onChange={e=>setVoice(e.target.checked)}/> Read dialogue aloud during playback</label>
    <div className="qctop"><h2>Story flow</h2><span>VISUAL SEQUENCE</span></div>
    <div className="qcstrip">{frames.map((f,i)=><button key={f.id||i} className={i===active?"selected":""} onClick={()=>setActive(i)}>{f.image?<img src={f.image} alt=""/>:<span>{String(i+1).padStart(2,"0")}</span>}<small>{f.title}</small></button>)}</div>
    <div className="qcsave-actions"><button className="qclime" disabled={saving||!supabase} onClick={save}>{saving?"SAVING…":"SAVE PRIVATE DRAFT"}</button><button className="qcoutline" onClick={exportOutline}>EXPORT STORY OUTLINE</button></div>
    {notice&&<p className="qcnotice" role="status">{notice}</p>}
    {projectId&&<p className="qcsaved-state">DRAFT ID · {projectId.slice(0,8).toUpperCase()}</p>}
    <p className="qchint">Your images carry the action. Dialogue and captions explain what happens as the story moves from one moment to the next.</p>
   </div>
  </section>
  <footer className="qcfoot">WarPrime — Stories that stay with you.<Link href="/stories/my-name-is-emotions">Study a sample story →</Link></footer>
 </main>
}

"use client";
import {useEffect,useMemo,useState} from "react";
import { getSupabaseClient } from "../../lib/get-supabase-client";
const QUESTIONS=[
 {topic:"Creative AI",q:"What useful task should AI make easier for ordinary people this year?",hint:"Name the person who needs help, the problem, and one practical solution."},
 {topic:"Story Lab",q:"What makes a story character feel real: their choices, their mistakes, or the way they treat others?",hint:"Share an example or sketch a character who proves your point."},
 {topic:"Business ideas",q:"Which everyday problem in your community could become a small, sustainable business?",hint:"Think about who has the problem and how you could test demand cheaply."},
 {topic:"AI and learning",q:"What skill should people learn alongside AI so they remain useful and independent?",hint:"Explain how a beginner could practise it this week."},
 {topic:"Film making",q:"If you had one location and two actors, what film could you make that people would remember?",hint:"Give us the hook, conflict and ending you would aim for."},
 {topic:"Creative AI",q:"What app do people need but rarely find when they search online?",hint:"Describe the search, the missing answer and the smallest useful version."},
 {topic:"Community",q:"How can talented people without money or formal training get their first real opportunity?",hint:"Suggest a fair way to prove skill and connect people with work."}
];
const TOPICS=["All","Creative AI","Story Lab","Business ideas","Film making","AI and learning","Community"];
function dayQuestion(){const key=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Lagos",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());const [y,m,d]=key.split("-").map(Number);const day=Math.floor(Date.UTC(y,m-1,d)/86400000);return QUESTIONS[((day%QUESTIONS.length)+QUESTIONS.length)%QUESTIONS.length]}
export default function CommunityHub(){
 const daily=useMemo(dayQuestion,[]);const [supabase,setSupabase]=useState(null);const [discussionStarted,setDiscussionStarted]=useState(false);const [user,setUser]=useState(null);const [email,setEmail]=useState("");const [authMsg,setAuthMsg]=useState("");const [topic,setTopic]=useState("All");const [items,setItems]=useState([]);const [loading,setLoading]=useState(false);const [title,setTitle]=useState("");const [body,setBody]=useState("");const [category,setCategory]=useState("Creative AI");const [busy,setBusy]=useState(false);const [notice,setNotice]=useState("");
 async function load(client=supabase){
  if(!client)return;
  setLoading(true);
  const {data,error}=await client.from("community_discussions").select("id,topic,title,body,created_at").eq("status","approved").order("created_at",{ascending:false}).limit(40);
  setItems(error?[]:(data||[]));
  setLoading(false);
 }
 useEffect(()=>{
  let live=true,subscription;
  (async()=>{
   try{
    const client=await getSupabaseClient();
    if(!live)return;
    setSupabase(client);
    const {data:{subscription:authSubscription}}=client.auth.onAuthStateChange((_e,session)=>setUser(session?.user||null));
    subscription=authSubscription;
    const {data}=await client.auth.getSession();
    if(live)setUser(data.session?.user||null);
   }catch{
    if(live)setNotice("The community sign-in service could not connect. Refresh and try again.");
   }
  })();
  return()=>{live=false;subscription?.unsubscribe()}
 },[]);
 useEffect(()=>{
  if(!supabase)return;
  const target=document.getElementById("discuss");
  if(!target||!("IntersectionObserver" in window)){setDiscussionStarted(true);return}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){setDiscussionStarted(true);observer.disconnect()}
  },{rootMargin:"320px"});
  observer.observe(target);
  return()=>observer.disconnect();
 },[supabase]);
 useEffect(()=>{if(supabase&&discussionStarted)load(supabase)},[supabase,discussionStarted]);
 async function signIn(e){e.preventDefault();if(!supabase){setAuthMsg("Connecting to the community…");return}setBusy(true);setAuthMsg("");const {error}=await supabase.auth.signInWithOtp({email,options:{emailRedirectTo:window.location.origin+"/community"}});setAuthMsg(error?error.message:"Check your inbox for a secure sign-in link.");setBusy(false)}
 async function post(e){e.preventDefault();if(!supabase){setNotice("Connecting to the community…");return}if(!user){setNotice("Sign in with your email before posting.");return}setBusy(true);setNotice("");const {error}=await supabase.from("community_discussions").insert({user_id:user.id,topic:category,title:title.trim(),body:body.trim()});setBusy(false);if(error){setNotice("Your post could not be submitted. Please try again.");return}setTitle("");setBody("");setNotice("Your discussion was submitted for community review.");}
 const visible=items.filter(x=>topic==="All"||x.topic===topic);
 return <main className="community-page">
  <div className="community-kicker">WARPRIME / OPEN COMMUNITY</div>
  <h1>Think together.<br/><em>Build something real.</em></h1>
  <p className="community-lead">A practical place for people who make things, ask better questions, explore AI, write stories and turn ideas into useful work.</p>
  <section className="daily-question"><div><span className="daily-tag">TODAY'S QUESTION · {daily.topic.toUpperCase()}</span><h2>{daily.q}</h2><p>{daily.hint}</p><small>A new question rotates automatically each day.</small></div><a href="#discuss" className="community-button">JOIN THE DISCUSSION ↘</a></section>
  <section className="community-values"><article><b>01 / LEARN</b><h3>Ask without fear.</h3><p>Share what you are learning and get practical feedback.</p></article><article><b>02 / CREATE</b><h3>Show the work.</h3><p>Develop scripts, storyboards, AI experiments and app concepts.</p></article><article><b>03 / BUILD</b><h3>Find collaborators.</h3><p>Discuss real problems, useful products and ways to help people.</p></article></section>
  <section id="discuss" className="discussion-area"><div className="discussion-heading"><div><div className="community-kicker">COMMUNITY DISCUSSIONS</div><h2>Ideas are better in the open.</h2></div><span className="review-note">Posts are reviewed before appearing publicly.</span></div>
   <div className="discussion-grid"><div className="discussion-list"><div className="topic-filter">{TOPICS.map(t=><button key={t} className={topic===t?"active":""} onClick={()=>setTopic(t)}>{t}</button>)}</div>
    {!discussionStarted?<p className="community-muted">Discussions load when you reach this section…</p>:loading?<p className="community-muted">Loading discussions…</p>:visible.length===0?<div className="discussion-empty"><h3>Start the first conversation.</h3><p>No approved posts in this topic yet. Share a thoughtful question or idea.</p></div>:visible.map(x=><article className="discussion-card" key={x.id}><div className="discussion-meta">{x.topic} <span>{new Date(x.created_at).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"})}</span></div><h3>{x.title}</h3><p>{x.body}</p></article>)}
   </div><aside className="discussion-compose"><h3>Start a discussion</h3><p>Keep it useful, respectful and clear. No spam or private information.</p>
    {!user?<form onSubmit={signIn}><label htmlFor="community-email">Email for a secure sign-in link</label><input id="community-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><button disabled={busy||!supabase}>{busy?"SENDING…":"SEND SIGN-IN LINK"}</button>{authMsg&&<p role="status">{authMsg}</p>}</form>:<form onSubmit={post}><p className="signed-in">Signed in as {user.email}</p><label htmlFor="discussion-topic">Topic</label><select id="discussion-topic" value={category} onChange={e=>setCategory(e.target.value)}>{TOPICS.slice(1).map(t=><option key={t}>{t}</option>)}</select><label htmlFor="discussion-title">Title</label><input id="discussion-title" minLength="5" maxLength="140" required value={title} onChange={e=>setTitle(e.target.value)} placeholder="What should people discuss?"/><label htmlFor="discussion-body">Your contribution</label><textarea id="discussion-body" minLength="20" maxLength="2500" required rows="6" value={body} onChange={e=>setBody(e.target.value)} placeholder="Add context, examples or a useful question…"/><button disabled={busy||!supabase}>{busy?"SUBMITTING…":"SUBMIT FOR REVIEW"}</button></form>}
    {notice&&<p className="community-notice" role="status">{notice}</p>}
   </aside></div>
  </section>
  <div className="community-bottom"><a href="/ideas">IDEA WORKSHOP ↗</a><a href="/stories">STORY LIBRARY ↗</a><a href="/qcreate/discover">QCREATE STORY LAB ↗</a></div>
 </main>
}

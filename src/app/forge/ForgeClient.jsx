"use client";
import { useState } from "react";
const MODES=[["story","War Story"],["storyboard","Storyboard"],["script","Short Script"],["fact","History Fact Angle"]];
const MAX=1000;
export default function ForgeClient(){
const [idea,setIdea]=useState(""),[mode,setMode]=useState("story"),[loading,setLoading]=useState(false),[result,setResult]=useState(""),[error,setError]=useState(""),[notice,setNotice]=useState(""),[copied,setCopied]=useState(false);
async function create(e){e.preventDefault();if(loading)return;const text=idea.trim();if(text.length<3){setError("Type an idea or inspiration first.");return}
setLoading(true);setError("");setNotice("");setResult("");setCopied(false);
try{const r=await fetch("/api/forge",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idea:text,mode})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.text){if(r.status>=500)throw new Error("NETWORK_UNAVAILABLE");setError(d.error||"The Forge hit a snag. Try again in a moment.");}else {setResult(d.text);setNotice(d.notice || (d.provider==="offline-fallback" ? "Live AI is temporarily unavailable; this is an offline starter." : ""));}}
catch{setResult(`OFFLINE STARTER\n\nIDEA: ${text}\n\nOPENING: Show the main character discovering the problem.\nCONFLICT: Make the cost of failure clear.\nTURN: Reveal one detail that changes the meaning of the situation.\nENDING: Finish with a visual or question that invites the next scene.\n\nThis is a basic local outline, not a live AI-generated result.`);setNotice("The live AI connection could not be reached. This is a basic offline starter, not AI generation.");}
finally{setLoading(false)}}
async function copy(){try{await navigator.clipboard.writeText(result);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{setCopied(false)}}
return <section className="forge-panel">
<form onSubmit={create}>
<label className="forge-label" htmlFor="forge-idea">Your Inspiration</label>
<textarea id="forge-idea" className="forge-input" value={idea} maxLength={MAX} rows={6} placeholder={"e.g. Chai! The radio went silent and my brother was still out there…"} onChange={e=>setIdea(e.target.value)}/>
<div className="forge-count">{idea.length}/{MAX}</div>
<p className="forge-label">Choose Your Output</p>
<div className="forge-modes" role="radiogroup" aria-label="Output type">{MODES.map(([k,l])=><button type="button" key={k} role="radio" aria-checked={mode===k} className={"forge-mode"+(mode===k?" on":"")} onClick={()=>setMode(k)}>{l}</button>)}</div>
<button type="submit" className="cta forge-create" disabled={loading}>{loading?"FORGING…":"CREATE"}<span>→</span></button>
</form>
{loading&&<div className="forge-loading" aria-live="polite"><i/><i/><i/> Commander Prime is forging your story…</div>}
{error&&<p className="forge-error" role="alert">{error}</p>}{notice&&<p className="forge-note" role="status">{notice}</p>}
{result&&<article className="forge-result"><div className="forge-result-head"><p className="eyebrow">{MODES.find(m=>m[0]===mode)?.[1].toUpperCase()}</p><button type="button" className="navbtn" onClick={copy}>{copied?"COPIED ✓":"COPY"}</button></div><div className="forge-text">{result}</div></article>}
</section>}

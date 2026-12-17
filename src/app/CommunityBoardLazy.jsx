"use client";
import {useEffect,useRef,useState} from "react";
export default function CommunityBoardLazy(){
 const anchor=useRef(null); const [Board,setBoard]=useState(null);
 useEffect(()=>{
  const node=anchor.current; if(!node)return;
  let active=true;
  const load=()=>import("./HomeCommunity").then(m=>{if(active)setBoard(()=>m.default)}).catch(()=>{});
  if(!("IntersectionObserver" in window)){load();return ()=>{active=false}}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();load()}
  },{rootMargin:"160px 0px"});
  observer.observe(node);
  return ()=>{active=false;observer.disconnect()};
 },[]);
 return <div ref={anchor} id="community" className="community-lazy-shell" aria-label="WarPrime community">
  {Board?<Board initialItems={[]} initialVotes={{}}/>:<section className="community-loading"><p className="eyebrow">WARPRIME COMMUNITY</p><h2>Ideas grow when people meet.</h2><p>Loading the community when you reach this section…</p><a className="cta" href="/community">OPEN COMMUNITY HUB ↗</a></section>}
 </div>;
}

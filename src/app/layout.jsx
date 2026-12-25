import "./style.css";
import "./responsive-refresh.css";
import "../components/chat-launcher.css";
import ChatLauncher from "../components/ChatLauncher";
import { SITE, SOCIALS, LEAD, personLd, orgLd, websiteLd } from "../lib/brand";
const graph={"@context":"https://schema.org","@graph":[personLd,orgLd,websiteLd]};
export const metadata={
 metadataBase:new URL(SITE),verification:{google:"EQgfRqq-m-KJUwYpqzKjZV5GBJeEkoyDw2Hab-Cp40k",other:{"msvalidate.01":"14F5C317AE720F166695F69C2CD88C29"}},
 title:"WarPrime — AI War Films & True War-History Stories by Official Prime",
 applicationName:"WarPrime",
 manifest:"/manifest.webmanifest",
 appleWebApp:{capable:true,title:"WarPrime",statusBarStyle:"black-translucent"},
 icons:{
  icon:[
   {url:"/icons/warprime-mark.svg",type:"image/svg+xml"},
   {url:"/icons/warprime-mark-192.png",sizes:"192x192",type:"image/png"},
   {url:"/icons/warprime-mark-512.png",sizes:"512x512",type:"image/png"}
  ],
  apple:[{url:"/icons/apple-touch-icon.png",sizes:"180x180",type:"image/png"}]
 },
 description:"WarPrime Media and Films: AI war films, true war-history stories, storyboards and narration by Official Prime (Onyekachi Emmanuel), a Nigerian AI filmmaker. Try Story Forge and chat with Commander Prime.",
 alternates:{canonical:"/"},
 openGraph:{type:"website",locale:"en_NG",url:"/",siteName:"WarPrime",title:"WarPrime: AI War Films and True War-History Stories",description:LEAD,images:[{url:"/opengraph-image",width:1200,height:630,alt:"WarPrime — Stories that stay with you."}]},
 twitter:{card:"summary_large_image",site:"@warprimeai",creator:"@warprimeai",title:"WarPrime: AI War Films and True War-History Stories",description:LEAD,images:["/opengraph-image"]}
};
export default function RootLayout({children}){return <html lang="en"><head><meta name="theme-color" content="#f7f8f4"/><meta name="color-scheme" content="light"/><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4181965980808962" crossOrigin="anonymous"></script></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>{children}<div style={{padding:"18px",textAlign:"center",background:"#10110f",borderTop:"1px solid #34352e"}}><a href="/qcreate/discover" style={{color:"#c4f25b",fontSize:"10px",letterSpacing:"1.4px",textDecoration:"none"}}>DISCOVER QCREATE STORYBOARD STUDIO →</a><div style={{marginTop:"10px",fontSize:"11px"}}><a href="/films" style={{color:"#bbb",marginRight:"14px"}}>Films</a><a href="/films/swarm" style={{color:"#bbb",marginRight:"14px"}}>SWARM</a><a href="/updates" style={{color:"#bbb",marginRight:"14px"}}>Latest</a><a href="/community" style={{color:"#bbb",marginRight:"14px"}}>Community</a><a href="/faq" style={{color:"#bbb",marginRight:"14px"}}>FAQ</a><a href="/about" style={{color:"#bbb",marginRight:"14px"}}>About WarPrime</a><a href="/contact" style={{color:"#bbb",marginRight:"14px"}}>Contact</a><a href="/forge" style={{color:"#bbb",marginRight:"14px"}}>Story Forge</a><a href="/chat" style={{color:"#bbb",marginRight:"14px"}}>Chat</a><a href="/privacy" style={{color:"#bbb"}}>Privacy Policy</a></div><div style={{marginTop:"10px",fontSize:"11px"}}>{SOCIALS.map(s=><a key={s.url} href={s.url} rel="me noopener" target="_blank" style={{color:"#888",margin:"0 7px"}}>{s.name}</a>)}</div></div><script dangerouslySetInnerHTML={{__html:`if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(function(){});},{once:true});}`}}/><ChatLauncher/></body></html>;}
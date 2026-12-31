import "./style.css";
import "./responsive-refresh.css";
import "../components/chat-launcher.css";
import ChatLauncher from "../components/ChatLauncher";
import { SITE, SOCIALS, LEAD, personLd, orgLd, websiteLd } from "../lib/brand";
const graph={"@context":"https://schema.org","@graph":[personLd,orgLd,websiteLd]};
export const metadata={
 metadataBase:new URL(SITE),themeColor:"#0b0c0a",verification:{google:"EQgfRqq-m-KJUwYpqzKjZV5GBJeEkoyDw2Hab-Cp40k",other:{"msvalidate.01":"14F5C317AE720F166695F69C2CD88C29"}},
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
export default function RootLayout({children}){return <html lang="en"><head><meta name="theme-color" content="#0b0c0a"/><meta name="color-scheme" content="dark"/><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4181965980808962" crossOrigin="anonymous"></script><script async src="https://www.googletagmanager.com/gtag/js?id=G-Y5BEYGMTBX"></script><script dangerouslySetInnerHTML={{__html:`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-Y5BEYGMTBX');`}}/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>{children}<footer className="wp-site-footer"><a className="wp-footer-brand" href="/">WarPrime<span>.</span></a><p>AI war films and true war-history stories by Official Prime.</p><a className="wp-footer-feature" href="/qcreate/discover">Explore QCreate Storyboard Studio ↗</a><nav aria-label="Footer navigation"><a href="/films">Films</a><a href="/films/swarm">SWARM</a><a href="/updates">Latest</a><a href="/community">Community</a><a href="/faq">FAQ</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/forge">Story Forge</a><a href="/chat">Chat</a><a href="/privacy">Privacy</a></nav><div className="wp-footer-social">{SOCIALS.map(s=><a key={s.url} href={s.url} rel="me noopener" target="_blank">{s.name}</a>)}</div><small>© 2026 WarPrime Media and Films.</small></footer><script dangerouslySetInnerHTML={{__html:`if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(function(){});},{once:true});}`}}/><ChatLauncher/></body></html>;}
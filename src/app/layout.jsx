import "./style.css";
import "../components/chat.css";
import ChatLauncher from "../components/ChatLauncher";
import { SITE, SOCIALS, LEAD, personLd, orgLd, websiteLd } from "../lib/brand";
const graph={"@context":"https://schema.org","@graph":[personLd,orgLd,websiteLd]};
export const metadata={
 metadataBase:new URL(SITE),verification:{google:"EQgfRqq-m-KJUwYpqzKjZV5GBJeEkoyDw2Hab-Cp40k",other:{"msvalidate.01":"14F5C317AE720F166695F69C2CD88C29"}},
 title:"WarPrime â€” AI War Films & True War-History Stories by Official Prime",
 description:"WarPrime Media and Films: AI war films, true war-history stories, storyboards and narration by Official Prime (Onyekachi Emmanuel), a Nigerian AI filmmaker. Try Story Forge and chat with Commander Prime.",
 alternates:{canonical:"/"},
 openGraph:{type:"website",locale:"en_NG",url:"/",siteName:"WarPrime",title:"WarPrime: AI War Films and True War-History Stories",description:LEAD,images:[{url:"/opengraph-image",width:1200,height:630,alt:"WarPrime â€” Stories that stay with you."}]},
 twitter:{card:"summary_large_image",site:"@warprimeai",creator:"@warprimeai",title:"WarPrime: AI War Films and True War-History Stories",description:LEAD,images:["/opengraph-image"]}
};
export default function RootLayout({children}){return <html lang="en"><head><meta name="theme-color" content="#10110f"/><meta name="color-scheme" content="dark"/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>{children}¶»§q«^
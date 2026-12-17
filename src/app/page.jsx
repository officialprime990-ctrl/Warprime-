import { SWARM } from "../lib/films";
import { SITE, LEAD, UPDATED, WHATSAPP_CHANNEL } from "../lib/brand";
import CommunityBoardLazy from "./CommunityBoardLazy";
import WarprimeWelcome from "./WarprimeWelcome";
import NewsletterSignup from "./NewsletterSignup";
export const revalidate=600;
const HOME_TITLE="WARPRIME | AI Films, War Stories & Creative AI Storytelling";
const HOME_DESC="Explore original AI war films like SWARM, true war-history stories, and creative AI tools by WARPRIME (Onyekachi Emmanuel). Turn ideas into watchable worlds.";
const OG_ALT="SWARM key art: Commander Prime with butterfly tattoos as butterflies rise from a burning town. AI-generated.";
export const metadata={title:HOME_TITLE,description:HOME_DESC,alternates:{canonical:"/"},
 openGraph:{type:"website",locale:"en_NG",url:"/",siteName:"WarPrime",title:HOME_TITLE,description:HOME_DESC,images:[{url:SWARM.ogImage,width:1200,height:630,alt:OG_ALT}]},
 twitter:{card:"summary_large_image",site:"@warprimeai",creator:"@warprimeai",title:HOME_TITLE,description:HOME_DESC,images:[{url:SWARM.ogImage,alt:OG_ALT}]}};
const ld={"@context":"https://schema.org","@graph":[
  {"@type":"WebPage","@id":SITE+"/#webpage",url:SITE+"/",name:"WarPrime: AI War Films and True War-History Stories",description:LEAD,isPartOf:{"@id":SITE+"/#website"},about:{"@id":SITE+"/#organization"},primaryImageOfPage:SITE+SWARM.keyArt,dateModified:UPDATED.iso,inLanguage:"en",hasPart:[{"@id":SITE+"/#welcome-video"},{"@id":SITE+"/#voice-introduc¶»§q«^
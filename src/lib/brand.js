export const SITE="https://warprime.officialprime990.workers.dev";
export const EMAIL="officialprime990@gmail.com";
export const SOCIALS=[
 {name:"X",handle:"@warprimeai",url:"https://x.com/warprimeai"},
 {name:"TikTok",handle:"@warprimeai",url:"https://www.tiktok.com/@warprimeai"},
 {name:"Bluesky",handle:"@warprime.bsky.social",url:"https://bsky.app/profile/warprime.bsky.social"},
 {name:"Pinterest",handle:"warprime",url:"https://www.pinterest.com/warprime/"},
 {name:"Medium",handle:"@warprime",url:"https://medium.com/@warprime"},
 {name:"Substack",handle:"@warprimeai",url:"https://warprimeai.substack.com/"},
 {name:"GitHub",handle:"officialprime990-ctrl",url:"https://github.com/officialprime990-ctrl"}
];
export const SAME_AS=SOCIALS.map(s=>s.url);
export const BIO="Official Prime (Onyekachi Emmanuel) is a Nigerian AI filmmaker and the creator of WarPrime. Through WarPrime Media and Films he turns true war history and original war stories into cinematic AI short films, narrated storyboards and written stories, told with respect and without gore, for a community called the War Gang. On screen he appears as Commander Prime, WarPrime's mascot.";
export const personLd={"@type":"Person","@id":SITE+"/#person",name:"Onyekachi Emmanuel",alternateName:["Official Prime","Mr War Official"],image:{"@type":"ImageObject",url:SITE+"/official-prime-onyekachi-emmanuel.jpg",caption:"Official Prime (Onyekachi Emmanuel), creator of WarPrime"},url:SITE+"/about",email:"mailto:"+EMAIL,jobTitle:"AI filmmaker and war-history storyteller",description:BIO,homeLocation:{"@type":"Country",name:"Nigeria"},nationality:{"@type":"Country",name:"Nigeria"},worksFor:{"@id":SITE+"/#organization"},knowsAbout:["War history","Military history","World War II","AI filmmaking","AI video","Storyboarding","Narration","Storytelling"],sameAs:SAME_AS};
export const orgLd={"@type":"Organization","@id":SITE+"/#organization",name:"WarPrime Media and Films",alternateName:["WarPrime","WARPRIME","WarPrime AI"],url:SITE+"/",logo:SITE+"/og-image.svg",email:EMAIL,description:"WarPrime Media and Films is the creative brand of Nigerian AI filmmaker Official Prime, making AI war films, true war-history stories, storyboards and narration. Started in 2026.",founder:{"@id":SITE+"/#person"},foundingDate:"2026",areaServed:"Worldwide",sameAs:SAME_AS};
export const websiteLd={"@type":"WebSite","@id":SITE+"/#website",name:"WarPrime",alternateName:["WARPRIME","WarPrime AI","War Prime"],url:SITE+"/",description:"Official site of WarPrime — AI war films and true war-history stories by Official Prime.",publisher:{"@id":SITE+"/#organization"},inLanguage:"en"};
export const WHATSAPP_CHANNEL={name:"WhatsApp channel",handle:"WarPrime War Gang",url:"https://whatsapp.com/channel/0029Vb98xnX4IBhKhzjuMq2t"};
export const LEAD="WarPrime is the AI film brand of Nigerian creator Official Prime (Onyekachi Emmanuel), making AI war films like SWARM and true war-history stories.";
// Date the key pages were last changed (ISO for schema, readable for the page).
export const UPDATED={iso:"2026-12-11",text:"11 December 2026"};
export const fmtDate=(v)=>{const d=new Date(v);return isNaN(d)?"":d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Lagos"})};
// Normalise stray brand spellings in database text (titles, summaries, bodies); URLs/handles are lowercase and untouched.
export const brandText=(t)=>typeof t==="string"?t.replace(/\bWAR PRIME NETWORK\b/g,"WarPrime Network").replace(/\bWAR PRIME\b|\bWar Prime\b|\bWARPRIME\b|\bWarprime\b/g,"WarPrime"):t;

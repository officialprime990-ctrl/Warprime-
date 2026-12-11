import CommanderChat from "../../components/CommanderChat";
export const metadata={
 title:"Talk To Commander Prime — WarPrime AI Chat | WARPRIME",
 description:"Chat with Commander Prime, the WarPrime AI: brainstorm war film ideas, turn ideas into storyboards and Short scripts, and get accurate history facts. Pidgin and English slang welcome.",
 alternates:{canonical:"/chat"},
 keywords:["Commander Prime","WarPrime AI chat","war film ideas","storyboard AI","WWII facts","War Gang","AI chatbot"],
 openGraph:{type:"website",url:"/chat",siteName:"WARPRIME",title:"Talk To Commander Prime — WarPrime AI Chat",description:"Brainstorm war films, storyboards, scripts and history facts with Commander Prime.",images:[{url:"/opengraph-image",width:1200,height:630,alt:"Talk To Commander Prime"}]},
 twitter:{card:"summary_large_image",site:"@warprimeai",title:"Talk To Commander Prime",description:"Brainstorm war films, storyboards, scripts and history facts with Commander Prime.",images:["/opengraph-image"]}
};
export default function ChatPage(){return <main className="cp-page">
<nav className="nav"><a className="brand" href="/">WARPRIME<span>.</span></a><div className="cp-page-nav"><a href="/">HOME</a><a href="/forge">STORY FORGE</a></div></nav>
<section className="cp-page-hero"><p className="eyebrow">WARPRIME AI CHAT</p><h1>Talk To <em>Commander Prime</em></h1><p>Brainstorm war films, turn ideas into storyboards and scripts, or ask for a history fact. Your chat stays in this browser.</p></section>
<CommanderChat/>
</main>}

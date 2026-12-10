import "./forge.css";
import ForgeClient from "./ForgeClient";
export const metadata={
 title:"Story Forge — Turn Any Idea Into A War Story | WARPRIME",
 description:"WarPrime Story Forge: type any inspiration (Pidgin or English welcome) and get an original war story, numbered storyboard, Short script or history fact angle by Commander Prime.",
 alternates:{canonical:"/forge"},
 keywords:["Story Forge","WarPrime","AI war story generator","storyboard generator","Short script","War Gang","Pidgin stories"],
 openGraph:{type:"website",url:"/forge",siteName:"WARPRIME",title:"WarPrime Story Forge — Turn Any Idea Into A War Story",description:"Type an idea. Commander Prime forges it into a war story, storyboard, Short script or history fact angle.",images:[{url:"/opengraph-image",width:1200,height:630,alt:"WARPRIME Story Forge"}]},
 twitter:{card:"summary_large_image",site:"@warprimeai",title:"WarPrime Story Forge",description:"Turn any idea into a war story, storyboard or Short script.",images:["/opengraph-image"]}
};
export default function Forge(){return <main className="forge-main">
<nav className="nav"><a className="brand" href="/">WARPRIME<span>.</span></a><div className="forge-navlinks"><a href="/">HOME</a><a href="/updates">LATEST</a></div></nav>
<section className="forge-hero"><p className="eyebrow">WARPRIME STORY FORGE</p><h1>Turn Any Idea Into A <em>War Story</em></h1><p className="lead">Drop an inspiration, a feeling, a line of slang or a moment from history. Commander Prime forges it into an original story, a storyboard, a Short script or a history fact angle. Pidgin and English slang welcome.</p></section>
<ForgeClient/>
<p className="forge-note">Stories are acted fiction and history-inspired. No real people, no real-world harm. By using the Forge you agree to our <a href="/privacy">Privacy Policy</a>.</p>
</main>}

import { SWARM, LAST_FREQUENCY } from "../../lib/films";
import WarPrimeAppShell from "../../components/WarPrimeAppShell";
export const metadata={title:"Search WarPrime | Films, Stories and Videos",description:"Search WarPrime films, stories, videos and creative projects.",robots:{index:true,follow:true}};
const items=[
 {title:"SWARM",description:SWARM.logline,href:"/films/swarm",type:"Original AI film",image:SWARM.keyArt},
 {title:"The Last Enemy",description:"An original WarPrime AI war film series about a soldier accused of betrayal.",href:"/films#the-last-enemy",type:"AI film"},
 {title:LAST_FREQUENCY.title,description:LAST_FREQUENCY.tagline,href:LAST_FREQUENCY.medium,type:"Original story"},
 {title:"My Name Is Emotions",description:"An original emotional story developed through visual storytelling.",href:"/stories/my-name-is-emotions",type:"Story"},
 {title:"My Boss, Why Are You Looking at Me?",description:"A suspense story told through chapters and visual storyboards.",href:"/stories/my-boss-why-are-you-looking-at-me",type:"Storyboard"},
 {title:"WarPrime Videos",description:"Video previews, learning and storyboards.",href:"/videos",type:"Videos"},
 {title:"WarPrime Community",description:"Share ideas and join the WarPrime discussion.",href:"/community",type:"Community"},
 {title:"QCreate Storyboard Studio",description:"Turn ideas into scenes, dialogue and storyboards.",href:"/qcreate/discover",type:"Creative tools"},
 {title:"WarPrime Story Forge",description:"Build original stories and cinematic concepts.",href:"/forge",type:"Creative tools"},
 {title:"WarPrime Idea Workshop",description:"Explore and develop useful ideas.",href:"/ideas",type:"Creative tools"},
];
export default async function SearchPage({searchParams}) {
 const params=await searchParams; const q=String(params?.q||"").trim(); const words=q.toLowerCase().split(/\\s+/).filter(Boolean);
 const results=q?items.filter(item=>words.every(word=>(item.title+" "+item.description+" "+item.type).toLowerCase().includes(word))):[];
 return <WarPrimeAppShell active="search"><main className="wp-search-page">
  <a className="wp-back-home" href="/">← WARPRIME HOME</a>
  <h1>Search WarPrime</h1>
  <form className="wp-search wp-search-page-form" action="/search"><label className="wp-sr-only" htmlFor="wp-search-page-input">Search WarPrime</label><input id="wp-search-page-input" name="q" type="search" defaultValue={q} placeholder="Search films, stories and videos"/><button type="submit" aria-label="Search">⌕</button></form>
  {q?<><p className="wp-search-count">{results.length} result{results.length===1?"":"s"} for “{q}”</p>{results.length?<div className="wp-search-results">{results.map(item=><a href={item.href} key={item.title}><span>{item.type}</span><h2>{item.title}</h2><p>{item.description}</p><b>OPEN ↗</b></a>)}</div>:<p className="wp-search-empty">No exact match yet. Try “SWARM”, “story”, “video” or “community”.</p>}</>:<p className="wp-search-empty">Search WarPrime films, stories, videos and creative tools.</p>}
 </main></WarPrimeAppShell>;
}

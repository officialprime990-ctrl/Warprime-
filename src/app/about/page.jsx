import { responsiveImageUrl, responsiveImageSrcSet } from "../../lib/responsive-image";
import { SITE, EMAIL, SOCIALS, BIO, UPDATED } from "../../lib/brand";
import { SWARM, LAST_FREQUENCY } from "../../lib/films";
import { faqPageLd, FaqList } from "../../lib/faq";
import FilmNav from "../../components/FilmNav";
import "../films/films.css";
export const metadata={
 title:"About WarPrime and Official Prime | Nigerian AI War Filmmaker",
 description:"Who makes WarPrime: Official Prime (Onyekachi Emmanuel), a Nigerian AI filmmaker. What WarPrime Media and Films makes, how AI is used, how history facts are checked, and how to get in touch.",
 alternates:{canonical:"/about"},
 openGraph:{title:"About WarPrime and Official Prime",description:"AI war films and true war-history stories by Official Prime, a Nigerian AI filmmaker. How the work is made and how facts are checked.",url:"/about",type:"profile",images:[{url:"/opengraph-image",width:1200,height:630,alt:"WarPrime — AI war films and true war-history stories"}]},
 twitter:{card:"summary_large_image",site:"@warprimeai",creator:"@warprimeai",title:"About WarPrime and Official Prime",description:"AI war films and true war-history stories by Official Prime, a Nigerian AI filmmaker.",images:["/opengraph-image"]}
};
const faqs=[
{q:"Who is Official Prime?",short:["Official Prime is the creator of WarPrime. His real name is Onyekachi Emmanuel, and he is a Nigerian AI filmmaker born in 2000. He writes, researches, directs and edits every WarPrime film and story, and appears on screen as Commander Prime."],detail:["WarPrime Media and Films is his solo creative brand, started in 2026; it is not a registered company. See his work on the ",["Films page","/films"],"."]},
{q:"Who is Commander Prime?",short:["Commander Prime is WarPrime's mascot and the on-screen persona of Official Prime. He has butterfly tattoos covering his body and face, wears a butterfly-pattern black jacket and speaks in a deep, calm voice. He is the hero Swarm in SWARM, the first WarPrime Original AI film."],detail:["Read his origin story on the ",["SWARM film page","/films/swarm"],", or ask him about war history in ",["Chat with Commander Prime","/chat"],", an AI chat character."]},
{q:"What does WarPrime make?",short:["WarPrime makes cinematic AI war films, true war-history stories told in about a minute, narrated storyboards and written stories. Its first feature, SWARM, is in progress. The website also offers two free tools: Story Forge, an AI story and storyboard generator, and the Commander Prime history chat."],detail:["Browse ",["all WarPrime films","/films"],", the ",["latest war-history stories","/updates"]," or try ",["Story Forge","/forge"],"."]},
{q:"Are WarPrime videos real footage?",short:["No. WarPrime films are AI-generated dramatizations and are labelled as made with AI. The history behind them is researched, but scenes, faces and voices are recreated with AI tools, not taken from archival footage. Original films such as SWARM use invented characters, countries and armies."],detail:["Each true-history story lists its sources, for example ",["the Pearl Harbor radar warning story","/content/pearl-harbor-radar-warning-nobody-believed"],"."]},
{q:"How does WarPrime use AI?",short:["AI tools generate WarPrime's images, video clips and voices. The ideas, scripts, research, story structure, editing and final decisions come from Official Prime. Fiction and true history are kept separate and labelled, every film is marked as made with AI, and war is shown with respect and without gore."],detail:["See how SWARM is made one scene a day on ",["the SWARM page","/films/swarm#ai"],"."]},
{q:"How are WarPrime history facts checked?",short:["Each true-history story is checked against reputable sources before publishing, such as the U.S. National Park Service, national museums, official military history offices and published histories. The sources are listed at the bottom of each history story, and corrections are made when an error is found."],detail:["Spotted a mistake? Email ",[EMAIL,"mailto:"+EMAIL]," and it will be corrected. Read the ",["latest stories","/updates"],"."]},
{q:"What is the War Gang?",short:["The War Gang is the WarPrime community. Every WarPrime Short ends with a question for the War Gang, inviting viewers to say what they would have done in that moment. Anyone can join by following WarPrime on X, TikTok, Bluesky, Pinterest, Medium or the WhatsApp channel."],detail:["All links are on the ",["Contact page","/contact"],". There is no newsletter or sign-up."]},
{q:"How can I contact WarPrime?",short:["Email "+EMAIL+" or send a message on X to @warprimeai, the fastest way to get a reply. WarPrime welcomes collaborations, film festival and press enquiries, and story ideas from the War Gang community. Story ideas can also be shared publicly on the Ideas page."],detail:["Every channel is listed on the ",["Contact page","/contact"],"; ideas go to the ",["Ideas page","/ideas"],"."]}];
const ld={"@context":"https://schema.org","@graph":[
 {"@type":"AboutPage","@id":SITE+"/about#page",url:SITE+"/about",name:"About WarPrime and Official Prime",isPartOf:{"@id":SITE+"/#website"},about:{"@id":SITE+"/#organization"},mainEntity:{"@id":SITE+"/#person"},dateModified:UPDATED.iso},
 faqPageLd(faqs,"/about","faq"),
 {"@type":"CreativeWork","@id":SITE+"/about#the-last-frequency",name:"The Last Frequency",description:"A WarPrime story of loyalty, deception, and the voice that arrived too late.",author:{"@id":SITE+"/#person"},publisher:{"@id":SITE+"/#organization"},image:SITE+"/the-last-frequency-warprime-poster.jpg",url:LAST_FREQUENCY.medium,genre:"War drama"},
 {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE+"/"},{"@type":"ListItem",position:2,name:"About",item:SITE+"/about"}]}
]};
const box={maxWidth:"760px",margin:"0 auto",padding:"40px 20px",color:"#e8e6df",fontFamily:"system-ui,sans-serif",lineHeight:1.65};
const h2={marginTop:"32px",fontSize:"24px"};
const a={color:"#c4f25b"};
export default function About(){return <main style={{background:"#10110f",minHeight:"100vh"}}><FilmNav current="/about"/><div style={box}>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
<nav aria-label="Breadcrumb" style={{fontSize:"13px"}}><a href="/" style={a}>WarPrime home</a> › About</nav>
<h1 style={{fontSize:"34px",margin:"18px 0 8px"}}>About WarPrime and Official Prime</h1>
<p style={{fontSize:"13px",opacity:.75,margin:0}}>Last updated: <time dateTime={UPDATED.iso}>{UPDATED.text}</time></p>
<figure style={{margin:"20px 0"}}><img
  src={responsiveImageUrl("/official-prime-onyekachi-emmanuel.jpg", 384, 60)}
  srcSet={responsiveImageSrcSet("/official-prime-onyekachi-emmanuel.jpg", [256, 384, 640], 60)}
  sizes="(max-width: 640px) 60vw, 240px"
  alt="Official Prime (Onyekachi Emmanuel), Nigerian AI filmmaker and creator of WarPrime"
  width="240"
  height="427"
  loading="lazy"
  decoding="async"
  style={{borderRadius:"12px",maxWidth:"60%",height:"auto"}}
/><figcaption style={{fontSize:"13px",opacity:.8}}>Official Prime (Onyekachi Emmanuel), creator of WarPrime</figcaption></figure>
<p style={{fontSize:"18px"}}>{BIO}</p>
<h2 style={h2}>Who makes the work</h2>
<p><strong>Official Prime</strong> (Onyekachi Emmanuel, born 2000) writes, researches, directs and edits every WarPrime film and story. He works from Nigeria under the name <strong>WarPrime Media and Films</strong>, a one-person creative brand started in 2026. On camera and in the chat tool he appears as <strong>Commander Prime</strong>.</p>
<h2 style={h2}>What WarPrime makes</h2>
<ul>
<li><strong>AI war films</strong> — cinematic short films about soldiers, choices and courage, and <a href="/films/swarm" style={a}>SWARM</a>, a WarPrime Original feature in progress. See all <a href="/films" style={a}>WarPrime films</a>.</li>
<li><strong>True war-history stories</strong> — real moments from history told in about a minute, such as <a href="/content/pearl-harbor-radar-warning-nobody-believed" style={a}>the Pearl Harbor radar warning nobody believed</a>.</li>
<li><strong>Storyboards with narration</strong> and original written stories, published on this site and on <a href="https://medium.com/@warprime" style={a}>Medium</a>.</li>
<li><strong>Free tools</strong> — <a href="/forge" style={a}>Story Forge</a> turns any idea into a story and storyboard, and <a href="/chat" style={a}>Commander Prime</a> is an AI character you can ask about war history.</li>
</ul>
<h2 style={h2}>Featured film: SWARM</h2>
<figure style={{margin:"12px 0"}}><a href="/films/swarm"><img
  src={responsiveImageUrl(SWARM.keyArt, 750, 65)}
  srcSet={responsiveImageSrcSet(SWARM.keyArt, [384, 640, 750, 828, 1080, 1200], 65)}
  sizes="(max-width: 760px) 92vw, 640px"
  alt="SWARM key art: Commander Prime with butterfly tattoos in a ruined town. AI-generated."
  width="1376"
  height="768"
  loading="lazy"
  decoding="async"
  style={{borderRadius:"8px",width:"100%",height:"auto"}}
/></a><figcaption style={{fontSize:"13px",opacity:.8}}>SWARM, a WarPrime Original AI film. Made with AI.</figcaption></figure>
<p>{SWARM.tagline} Swarm is Commander Prime, WarPrime's mascot, and his rival is &ldquo;Spider&rdquo; Vance. The film is a feature of about 60 minutes in progress, made daily with free AI tools and released in parts. <a href="/films/swarm#trailer" style={a}>Watch the official trailer</a>.</p>
<h2 style={h2}>Featured: The Last Frequency</h2>
<figure style={{margin:"12px 0"}}><img
  src={responsiveImageUrl("/the-last-frequency-warprime-poster.jpg", 384, 65)}
  srcSet={responsiveImageSrcSet("/the-last-frequency-warprime-poster.jpg", [256, 384, 640], 65)}
  sizes="(max-width: 760px) 65vw, 320px"
  alt="The Last Frequency — a WarPrime story of loyalty, deception, and the voice that arrived too late. Poster by Official Prime (Mr War Official)"
  width="360"
  loading="lazy"
  decoding="async"
  style={{borderRadius:"8px",maxWidth:"100%",height:"auto"}}
/><figcaption style={{fontSize:"13px",opacity:.8}}>The Last Frequency — a WarPrime story of loyalty, deception, and the voice that arrived too late. AI-generated poster, credited to Mr War Official, a name Official Prime uses.</figcaption></figure>
<p><a href={LAST_FREQUENCY.medium} style={a}>Read The Last Frequency on Medium</a> · <a href="/films" style={a}>All WarPrime films</a></p>
<h2 style={h2}>How AI is used</h2>
<p>WarPrime is AI-assisted and human-written. AI tools generate the images, video clips and voices. The ideas, scripts, research, story structure, editing and final decisions come from Official Prime. Every film is an AI dramatization and is labelled as AI; nothing is presented as real archival footage. War is shown with respect and without gore.</p>
<h2 style={h2}>How history facts are checked</h2>
<p>True-history stories are checked against reputable sources before publishing: national park and museum records, official military history offices and published histories. Each history story ends with a <strong>Sources</strong> section linking to the pages used. Fiction is always labelled as fiction and kept separate from history. If you spot an error, email <a href={"mailto:"+EMAIL} style={a}>{EMAIL}</a> and it will be corrected.</p>
<h2 style={h2} id="questions">Questions people ask</h2>
<FaqList faqs={faqs} qStyle={{fontSize:"18px",margin:"0 0 4px",color:"#c4f25b"}} linkStyle={a}/>
<p>Questions about the film itself are answered on the <a href="/films/swarm#faq" style={a}>SWARM page</a>.</p>
<h2 style={h2}>Contact and profiles</h2>
<p>Email: <a href={"mailto:"+EMAIL} style={a}>{EMAIL}</a></p>
<ul>{SOCIALS.map(s=><li key={s.url}>{s.name}: <a href={s.url} rel="me noopener" style={a}>{s.handle}</a></li>)}</ul>
<p style={{marginTop:"30px"}}><a href="/films" style={{...a,marginRight:"16px"}}>Films</a><a href="/films/swarm" style={{...a,marginRight:"16px"}}>SWARM</a><a href="/updates" style={{...a,marginRight:"16px"}}>Latest stories</a><a href="/forge" style={{...a,marginRight:"16px"}}>Story Forge</a><a href="/chat" style={{...a,marginRight:"16px"}}>Chat with Commander Prime</a><a href="/contact" style={a}>Contact page</a></p>
</div></main>}

const SITE="https://warprime-creator-profile.vercel.app";
export const metadata={title:"About WarPrime (WarPrime AI) | Nigerian AI War Film Creator",description:"WarPrime, also known as WarPrime AI and War Gang, is a Nigerian AI creator and visual storyteller making original AI war films, war-history Shorts, storyboards and stories.",alternates:{canonical:"/about"},openGraph:{title:"About WarPrime (WarPrime AI)",url:"/about",type:"profile"}};
const faqs=[
["Who is WarPrime?","WarPrime (also written WarPrime AI or War Prime) is a Nigerian AI creator and visual storyteller from WarPrime Media and Films. He makes original AI-assisted war films, war-history Shorts, narrated storyboards and fiction."],
["What is the War Gang?","War Gang is the WarPrime community. Every WarPrime Short ends with a question to the War Gang, inviting viewers to share what they would have done."],
["What does WarPrime create?","Acted AI war short films, true war-history stories told in under a minute, storyboards with narration, original stories like My Name Is Emotions, and the QCreate storyboard studio."],
["Are WarPrime videos real footage?","No. WarPrime films are AI-generated dramatizations and are labelled as AI. History facts are researched, but scenes and characters are recreated, not archival footage."],
["Where can I watch WarPrime?","On TikTok and X as @warprimeai, on Bluesky as @warprime.bsky.social, on Pinterest, Dailymotion, Wattpad, Quora and the WarPrime War Gang WhatsApp channel. The official home is warprime-creator-profile.vercel.app."],
["How can I work with WarPrime?","Send a message on X (@warprimeai) or share a story idea on the WarPrime Ideas page. See the Contact page for every channel."]];
const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
const aboutSchema={"@context":"https://schema.org","@type":"AboutPage",url:SITE+"/about",name:"About WarPrime",mainEntity:{"@id":SITE+"/#person"}};
const box={maxWidth:"760px",margin:"0 auto",padding:"40px 20px",color:"#e8e6df",fontFamily:"system-ui,sans-serif",lineHeight:1.65};
export default function About(){return <main style={{background:"#10110f",minHeight:"100vh"}}><div style={box}>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(aboutSchema)}}/>
<a href="/" style={{color:"#c4f25b"}}>← WarPrime home</a>
<h1 style={{fontSize:"34px",margin:"18px 0 8px"}}>About WarPrime</h1>
<p><strong>WarPrime</strong> (WarPrime AI) is a Nigerian AI creator and visual storyteller at WarPrime Media and Films. He turns real war history and original ideas into short acted AI films, narrated storyboards and stories, and leads a community called the <strong>War Gang</strong>.</p>
<p>Every film is an AI dramatization, clearly labelled. The aim is simple: make history and big emotions feel close enough to talk about in a minute.</p>
<h2 style={{marginTop:"30px"}}>Questions people ask</h2>
{faqs.map(([q,a])=><section key={q} style={{margin:"18px 0"}}><h3 style={{fontSize:"18px",margin:"0 0 4px",color:"#c4f25b"}}>{q}</h3><p style={{margin:0}}>{a}</p></section>)}
<p style={{marginTop:"30px"}}><a href="/videos" style={{color:"#c4f25b",marginRight:"16px"}}>Watch videos</a><a href="/ideas" style={{color:"#c4f25b",marginRight:"16px"}}>Share an idea</a><a href="/contact" style={{color:"#c4f25b"}}>Contact</a></p>
</div></main>}

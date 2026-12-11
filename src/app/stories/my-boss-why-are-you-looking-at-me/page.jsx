import "./story.css";
export const metadata = {
  title: "My Boss, Why Are You Looking at Me? | WarPrime Storyboard",
  description: "An original WarPrime visual comedy storyboard about a new job, an unsettling boss and a final reveal.",
  alternates: { canonical: "/stories/my-boss-why-are-you-looking-at-me" },
  openGraph: { title: "My Boss, Why Are You Looking at Me? | WarPrime", description: "A new job, a strange stare and an unexpected final reveal in this WarPrime visual storyboard.", url: "/stories/my-boss-why-are-you-looking-at-me", type: "article", images: ["/storyboards/boss-poster.webp"] }
};
const frames=[
  {src:"/storyboards/boss-poster.webp",alt:"Poster for My Boss, Why Are You Looking at Me?",caption:"The setup: a new job and a boss whose expression raises questions."},
  {src:"/storyboards/boss-chapters.webp",alt:"Five chapter storyboard for My Boss, Why Are You Looking at Me?",caption:"The five-part sequence moves from the new job and warning to the strange stare, the explanation and the final twist."},
  {src:"/storyboards/boss-reveal.webp",alt:"Final reveal artwork for the WarPrime boss storyboard",caption:"The final reveal reframes the strange behaviour."}
];
const storyLd={"@context": "https://schema.org", "@graph": [{"@type": "Article", "@id": "https://warprime-creator-profile.vercel.app/stories/my-boss-why-are-you-looking-at-me#work", "name": "My Boss, Why Are You Looking at Me?", "headline": "My Boss, Why Are You Looking at Me?", "description": "A five-part WarPrime comedy storyboard by Official Prime about a new job, an unsettling boss and a final reveal. Storyboard artwork and chapter outline, not a finished film.", "url": "https://warprime-creator-profile.vercel.app/stories/my-boss-why-are-you-looking-at-me", "mainEntityOfPage": "https://warprime-creator-profile.vercel.app/stories/my-boss-why-are-you-looking-at-me", "genre": "Comedy", "inLanguage": "en", "image": "https://warprime-creator-profile.vercel.app/storyboards/boss-poster.webp", "isFamilyFriendly": true, "datePublished": "2026-12-09", "dateModified": "2026-12-11", "creativeWorkStatus": "In development", "author": {"@type": "Person", "@id": "https://warprime-creator-profile.vercel.app/#person", "name": "Onyekachi Emmanuel", "alternateName": "Official Prime", "url": "https://warprime-creator-profile.vercel.app/about"}, "publisher": {"@id": "https://warprime-creator-profile.vercel.app/#organization"}, "isPartOf": {"@id": "https://warprime-creator-profile.vercel.app/#website"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://warprime-creator-profile.vercel.app/"}, {"@type": "ListItem", "position": 2, "name": "Stories", "item": "https://warprime-creator-profile.vercel.app/updates"}, {"@type": "ListItem", "position": 3, "name": "My Boss, Why Are You Looking at Me?", "item": "https://warprime-creator-profile.vercel.app/stories/my-boss-why-are-you-looking-at-me"}]}]};
export default function BossStoryPage() {
 return <main className="boss-story"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(storyLd)}}/>
  <header><div className="eyebrow">WarPrime · ORIGINAL VISUAL STORY</div><h1>My Boss, Why Are You Looking at Me?</h1><p className="story-byline" style={{fontSize:"13px",opacity:.8,margin:"10px 0 0"}}>By <a href="/about" rel="author" style={{color:"inherit"}}>Official Prime</a> · Published <time dateTime="2026-12-09">9 December 2026</time> · Updated <time dateTime="2026-12-11">11 December 2026</time></p>
   <p>A visual comedy storyboard built around a new-job setup, an unsettling stare and a final reveal. The story is arranged as a five-chapter sequence.</p></header>
  <section className="boss-frames">{frames.map((frame,i)=><figure key={frame.src}>
    <img src={frame.src} alt={frame.alt} />
    <figcaption><span>FRAME {i+1}</span>{frame.caption}</figcaption>
  </figure>)}</section>
  <section className="boss-copy"><h2>Story structure</h2>
   <ol><li><strong>The new job.</strong> A first day begins with a strange atmosphere.</li>
   <li><strong>The warning.</strong> A detail makes the situation feel less ordinary.</li>
   <li><strong>The stare.</strong> The boss's expression becomes the central mystery.</li>
   <li><strong>The real reason.</strong> The scene begins to explain what is happening.</li>
   <li><strong>The reveal.</strong> The final turn changes how the earlier moments read.</li></ol>
   <p className="note">This page shares the existing storyboard artwork and its chapter outline; it is not a finished film.</p>
   <a href="/videos">SEE MORE WarPrime VISUAL WORK →</a>
  </section>
 </main>;
}
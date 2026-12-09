import "./story.css";
export const metadata = {
  title: "My Boss, Why Are You Looking at Me? | WARPRIME Storyboard",
  description: "An original WARPRIME visual comedy storyboard about a new job, an unsettling boss and a final reveal.",
  alternates: { canonical: "/stories/my-boss-why-are-you-looking-at-me" },
  openGraph: { title: "My Boss, Why Are You Looking at Me? | WARPRIME", description: "A new job, a strange stare and an unexpected final reveal in this WARPRIME visual storyboard.", url: "/stories/my-boss-why-are-you-looking-at-me", type: "article", images: ["/storyboards/boss-poster.webp"] }
};
const frames=[
  {src:"/storyboards/boss-poster.webp",alt:"Poster for My Boss, Why Are You Looking at Me?",caption:"The setup: a new job and a boss whose expression raises questions."},
  {src:"/storyboards/boss-chapters.webp",alt:"Five chapter storyboard for My Boss, Why Are You Looking at Me?",caption:"The five-part sequence moves from the new job and warning to the strange stare, the explanation and the final twist."},
  {src:"/storyboards/boss-reveal.webp",alt:"Final reveal artwork for the WARPRIME boss storyboard",caption:"The final reveal reframes the strange behaviour."}
];
export default function BossStoryPage() {
 return <main className="boss-story">
  <header><div className="eyebrow">WARPRIME · ORIGINAL VISUAL STORY</div><h1>My Boss, Why Are You Looking at Me?</h1>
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
   <a href="/videos">SEE MORE WARPRIME VISUAL WORK →</a>
  </section>
 </main>;
}
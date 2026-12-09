export const metadata = {
  title: "QCreate — Storyboard and Visual Story Planning | WARPRIME",
  description: "Explore QCreate, WARPRIME's storyboard planning workspace for turning an original story idea into scenes, image prompts, dialogue and a visual sequence.",
  alternates: { canonical: "/qcreate/discover" },
  robots: { index: true, follow: true },
  openGraph: { title: "QCreate — Storyboard and Visual Story Planning | WARPRIME", description: "Plan scenes, image prompts, dialogue and visual story sequences with QCreate.", url: "/qcreate/discover", type: "website", images: ["/og-image.svg"] }
};
import "../../public-discovery.css";
export default function QCreateDiscoverPage() {
  return <main className="public-discovery">
    <div className="eyebrow">WARPRIME · STORYBOARD STUDIO</div>
    <h1>Turn a story idea into a visual sequence.</h1>
    <p className="lead">QCreate is WARPRIME's storyboard planning workspace. It helps creators organise a story into chapters and frames, develop dialogue and captions, prepare image prompts and review the sequence before sharing or continuing their work.</p>
    <div className="grid">
      <section className="panel"><h3>Build scene by scene</h3><p>Break a premise into chapters and frames with a title, visual direction, dialogue, caption and timing.</p></section>
      <section className="panel"><h3>Shape the visual plan</h3><p>Add reference images and frame artwork, then review the sequence in a storyboard-style preview.</p></section>
      <section className="panel"><h3>Keep drafts private</h3><p>Sign in to save and manage your own drafts. Private editing and saved projects are separate from this public discovery page.</p></section>
    </div>
    <h2>How the workflow fits together</h2>
    <p>Start with a premise, outline the chapters, add frames, write dialogue and captions, then preview the sequence and save a private draft to your account.</p>
    <h2>Examples from WARPRIME</h2>
    <div className="grid">
      <section className="panel">
        <img src="/storyboards/boss-poster.webp" alt="Poster for the WARPRIME storyboard My Boss, Why Are You Looking at Me?" />
        <h3>My Boss, Why Are You Looking at Me?</h3>
        <p>A visual comedy storyboard built around a new-job setup, an unsettling stare and a final reveal.</p>
        <a href="/stories/my-boss-why-are-you-looking-at-me">View the public story page →</a>
      </section>
      <section className="panel">
        <h3>My Name Is Emotions</h3>
        <p>An original emotional-fantasy story exploring the different feelings inside one character.</p>
        <a href="/stories/my-name-is-emotions">Read the story page →</a>
      </section>
    </div>
    <h2>Open the workspace</h2>
    <p>QCreate's editor is a separate workspace. Sign in or create an account there to save your own story drafts. Drafts are not listed in the public discovery pages.</p>
    <a className="cta" href="/qcreate">OPEN QCREATE EDITOR</a>
    <a className="secondary" href="/videos">SEE WARPRIME VIDEOS</a>
    <p className="muted">QCreate currently supports storyboard planning and preview. It does not currently render or export a finished MP4 video.</p>
  </main>;
}
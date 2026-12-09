import "../../public-discovery.css";
const videoUrl = "https://wvd1e9xpjggrdggi.public.blob.vercel-storage.com/warprime/previews/idea-lab-preview.mp4";
const videoSchema = {
  "@context":"https://schema.org",
  "@type":"VideoObject",
  name:"WARPRIME Idea Lab Preview",
  description:"A preview of the WARPRIME Idea Lab creative project.",
  contentUrl:videoUrl,
  publisher:{"@type":"Person",name:"WARPRIME",url:"https://warprime-creator-profile.vercel.app/"}
};
export const metadata = {
  title: "WARPRIME Idea Lab Preview | Original Video",
  description: "Watch the WARPRIME Idea Lab original video preview.",
  alternates: { canonical: "/videos/idea-lab-preview" },
  openGraph: { title: "WARPRIME Idea Lab Preview | Original Video", description: "Watch the WARPRIME Idea Lab original video preview.", url: "/videos/idea-lab-preview", type: "video.other", images: ["/og-image.svg"] }
};
export default function IdeaLabPreviewPage() {
  return <main className="public-discovery">
    <div className="eyebrow">WARPRIME · ORIGINAL VIDEO</div>
    <h1>Idea Lab Preview</h1>
    <p className="lead">An original preview from the WARPRIME creative lab.</p>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(videoSchema)}} />
    <video controls playsInline preload="metadata" src={videoUrl}>Your browser does not support the video element.</video>
    <p className="muted">This page presents the original preview file. Availability depends on the media host.</p>
    <a className="secondary" href="/videos">BACK TO VIDEOS</a>
  </main>;
}
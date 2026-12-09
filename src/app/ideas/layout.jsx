export const metadata = {
  title: "WARPRIME Spark | Idea Workshop",
  description: "Shape story, app, website and community ideas, then learn how to improve them.",
  alternates: { canonical: "/ideas" },
  openGraph: { title: "WARPRIME Spark | Idea Workshop", description: "Shape story, app, website and community ideas, then learn how to improve them.", url: "/ideas", type: "website", images: ["/og-image.svg"] }
};
export default function IdeasLayout({children}) {
  return <><div style={{padding:"14px 5vw",background:"#10110f",borderBottom:"1px solid #34352e",display:"flex",justifyContent:"flex-end"}}>
    <a href="/qcreate/discover" style={{color:"#c4f25b",textDecoration:"none",fontSize:11,letterSpacing:1.4}}>DISCOVER QCREATE STORYBOARD STUDIO →</a>
  </div>{children}</>;
}
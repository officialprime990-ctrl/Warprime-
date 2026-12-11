import { SITE } from "../../lib/brand";
// QCreate's own metadata. QCreate is free (free account to save drafts, no payment anywhere) but it is NOT a generative AI tool:
// its suggestions are rule-based story-structure checks. Do not call QCreate itself "AI"; Story Forge (/forge) is the AI generator.
const TITLE = "QCreate Storyboard Studio | Free Storyboard & Script Tool";
const DESC = "Turn any story idea into structured scenes, dialogue, and visual storyboards with QCreate Storyboard Studio. A free creative storyboard tool built by WARPRIME for creators.";
export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/qcreate" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: "/qcreate", siteName: "WarPrime", title: TITLE, description: DESC, images: [{ url: "/storyboards/boss-chapters.webp", alt: "A five-chapter storyboard planned in QCreate by WarPrime" }] },
  twitter: { card: "summary_large_image", site: "@warprimeai", creator: "@warprimeai", title: TITLE, description: DESC, images: [{ url: "/storyboards/boss-chapters.webp", alt: "A five-chapter storyboard planned in QCreate by WarPrime" }] }
};
const ld = { "@context": "https://schema.org", "@graph": [{
  "@type": "SoftwareApplication", "@id": SITE + "/qcreate#app", name: "QCreate Storyboard Studio", url: SITE + "/qcreate",
  applicationCategory: "DesignApplication", operatingSystem: "Web", inLanguage: "en", isAccessibleForFree: true,
  description: "A free web storyboard and script tool: break a story idea into chapters and frames, write visual direction, dialogue and captions, add frame images, preview the sequence with browser narration, and save private drafts with a free account.",
  featureList: ["Chapter and frame storyboard editor", "Dialogue, captions and timing per frame", "Frame image uploads", "Storyboard preview with browser text-to-speech narration", "Story-structure suggestions (rule-based, not generative AI)", "Private saved drafts with a free account"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  creator: { "@id": SITE + "/#person" }, publisher: { "@id": SITE + "/#organization" }, isPartOf: { "@id": SITE + "/#website" }
}] };
export default function QCreateLayout({ children }) { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</>; }

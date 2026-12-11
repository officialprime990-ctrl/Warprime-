import { SITE } from "./brand";

// Facts about SWARM come from the film's BIBLE, SCREENPLAY, PROGRESS and DISTRIBUTION notes.
// Never add awards, view counts or release dates that are not confirmed.
export const SWARM = {
  slug: "swarm",
  path: "/films/swarm",
  title: "SWARM",
  kicker: "A WarPrime Original · AI film",
  tagline: "Every butterfly is someone he couldn't bring home.",
  logline:
    "When a cruel selection race turns a young WarPrime soldier's skin into living butterflies, one for every comrade he couldn't bring home, he must spend those memories, one by one, to stop a burned-out former officer who starts wars so the world will never forget him.",
  theme: "What do we owe the ones we lose? Remembering costs. Forgetting costs more.",
  status: "Feature in progress, released in parts",
  runtime: "About 60 minutes (feature in progress)",
  caption: "Available soon on other streaming apps — the new journey of WarPrime.",
  keyArt: "/films/swarm/swarm-key-art-warprime.jpg",
  poster: "/films/swarm/swarm-poster-warprime.jpg",
  ogImage: "/films/swarm/swarm-og-1200x630.jpg",
  trailer: {
    name: "SWARM | Official Trailer | A WarPrime Original",
    embedUrl: "https://archive.org/embed/SWARM-official-trailer-warprime",
    archivePage: "https://archive.org/details/SWARM-official-trailer-warprime",
    contentUrl: "https://archive.org/download/SWARM-official-trailer-warprime/SWARM-trailer-16x9.mp4",
    archiveThumb: "https://archive.org/download/SWARM-official-trailer-warprime/__ia_thumb.jpg",
    odyseeEmbed: "https://odysee.com/$/embed/@WarPrime:6/SWARM-trailer-16x9:5",
    dailymotionEmbed: "https://www.dailymotion.com/embed/video/xc3dopi",
    dailymotionThumb: "https://s2.dmcdn.net/v/hbb5M1h5qQLNURdRU/x720",
    uploadDate: "2026-12-08T00:19:16+01:00",
    duration: "PT1M2S"
  },
  watch: [
    { name: "Internet Archive", url: "https://archive.org/details/SWARM-official-trailer-warprime", note: "Full-quality trailer" },
    { name: "Dailymotion", url: "https://www.dailymotion.com/video/xc3dopi", note: "Trailer, AI label on" },
    { name: "FilmFreeway", url: "https://filmfreeway.com/SWARM319", note: "Film project page" },
    { name: "Odysee", url: "https://odysee.com/@WarPrime:6/SWARM-trailer-16x9:5", note: "Trailer on WarPrime Films" },
    { name: "X", url: "https://x.com/warprimeai/status/2130060037896782153", note: "Trailer post by @warprimeai" },
    { name: "Bluesky", url: "https://bsky.app/profile/warprime.bsky.social/post/3n44hc7fu722z", note: "Trailer post" }
  ],
  parts: [
    { n: 1, title: "Cold Open", url: "https://x.com/warprimeai/status/2130809309487325469" },
    { n: 2, title: "Lumen Valley Morning", url: "https://x.com/warprimeai/status/2131159209592922383" },
    { n: 3, title: "Mama's Ledger", url: "https://x.com/warprimeai/status/2131159707901399207" }
  ],
  tools: ["Google Flow", "Leonardo AI", "Adobe Firefly", "Qwen", "Dreamina (Seedance)", "PixVerse", "Upsampler (LTX)"],
  characters: [
    {
      name: "Swarm / Commander Prime",
      img: "/films/swarm/swarm-trailer-swarm-closeup.jpg",
      alt: "Swarm, played by Commander Prime, with butterfly tattoos across his face, in front of a fire. AI-generated still from the SWARM trailer.",
      text:
        "Prime Okafor, a young WarPrime corporal, later Commander Prime: WarPrime's mascot. After the race, butterfly tattoos cover his body and face. Every butterfly is someone he couldn't bring home. Using the swarm costs one butterfly, and with it he forgets that person.",
      line: "\u201cI carry them.\u201d"
    },
    {
      name: "\u201cSpider\u201d Vance",
      img: null,
      alt: "",
      text:
        "Corporal Vance, Prime's rival. A lean climber with a shaved head and a rope coil on his shoulder, who jokes when he is scared. The selection race between him and Prime is where everything changes.",
      line: "\u201cWhen you lose, tell your mama it was close.\u201d"
    }
  ],
  facts: [
    ["Genre", "War drama / action, original fiction"],
    ["Status", "Feature in progress, released in parts"],
    ["Planned runtime", "About 60 minutes"],
    ["Creator", "Official Prime (writer, director, editor)"],
    ["Studio", "WarPrime Media and Films"],
    ["Made with", "AI (images, video clips and voices generated with AI tools)"],
    ["Release plan", "Parts on X and Odysee, then the full cut"],
    ["Main characters", "Swarm / Commander Prime, \u201cSpider\u201d Vance"]
  ],
  // Trailer transcript: transcribed from the final trailer audio (SWARM-trailer-16x9) with Whisper and checked
  // against each source clip and the trailer's title cards. Only verified lines; nothing added.
  transcript: [
    { t: "0:01", who: "Villagers (off screen)", text: "Get out of the village! The trucks are coming, hurry! My house is burning, we have to go!" },
    { t: "0:07", who: "On screen", text: "A WarPrime Original" },
    { t: "0:20", who: "On screen", text: "Every butterfly is someone he couldn't bring home." },
    { t: "0:24", who: "Swarm", text: "Every one of them is someone I couldn't bring home." },
    { t: "0:42", who: "On screen", text: "SWARM" },
    { t: "0:49", who: "Swarm", text: "Would you?" },
    { t: "0:53", who: "On screen", text: "Coming soon" },
    { t: "0:56", who: "End card", text: "A WarPrime Original. SWARM. Every butterfly is someone he couldn't bring home. Written and directed by Official Prime \u00b7 WarPrime Media and Films \u00b7 Made with AI." }
  ],
  world:
    "Original fiction in WarPrime's own universe. All countries, armies, people and places are invented: the Free Coast of Varenne, Lumen Valley and the Hollow Wood. No real flags or insignia, and no gore.",
  faqs: [
    { q: "What is SWARM by WarPrime?",
      short: ["SWARM is a WarPrime Original AI film written and directed by Official Prime. It follows a young soldier whose skin becomes living butterflies, one for every comrade he couldn't bring home. It is a feature of about 60 minutes in progress, made daily with free AI tools and released in parts."],
      detail: ["It is original fiction: every country, army and person in it is invented. ", ["Watch the trailer", "#trailer"], " or browse ", ["all WarPrime films", "/films"], "."] },
    { q: "Who are the main characters in SWARM?",
      short: ["The hero is Swarm, a young WarPrime corporal named Prime Okafor whose body and face become covered in butterfly tattoos. Swarm is Commander Prime, WarPrime's mascot. His rival is Corporal \u201cSpider\u201d Vance, a lean climber who races Prime in the selection race where everything changes."],
      detail: ["Meet them in the ", ["characters section", "#characters"], ", and read who Commander Prime is on the ", ["About page", "/about#questions"], "."] },
    { q: "Is SWARM made with AI?",
      short: ["Yes. SWARM is made with AI and labelled that way everywhere it is posted. Its images, video clips and voices are generated with free AI tools such as Google Flow, Leonardo AI and Adobe Firefly. The story, screenplay, direction and editing are by Official Prime, and nothing is real footage."],
      detail: ["See the full tool list and the parts released so far in ", ["How it's made", "#ai"], "."] },
    { q: "Where can I watch the SWARM trailer?",
      short: ["You can watch the official SWARM trailer at the top of this page, or on the Internet Archive, Dailymotion, FilmFreeway, Odysee, X and Bluesky. The full film is not out yet: SWARM is released in parts, and it will be available soon on other streaming apps."],
      detail: ["Every link is in ", ["Where to watch SWARM", "#watch"], "."] }
  ]
};

export const LAST_FREQUENCY = {
  title: "The Last Frequency",
  tagline: "A WarPrime story of loyalty, deception, and the voice that arrived too late.",
  poster: "/the-last-frequency-warprime-poster.jpg",
  medium: "https://medium.com/@warprime/the-last-frequency-3a67bdb34d0f"
};

export const abs = (p) => (p.startsWith("http") ? p : SITE + p);

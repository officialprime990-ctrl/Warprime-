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
  world:
    "Original fiction in WarPrime's own universe. All countries, armies, people and places are invented: the Free Coast of Varenne, Lumen Valley and the Hollow Wood. No real flags or insignia, and no gore.",
  faqs: [
    ["What is SWARM?", "SWARM is a WarPrime Original AI film by Official Prime: an original war story about a soldier whose skin becomes living butterflies, one for every comrade he couldn't bring home. It is a feature of about 60 minutes in progress, made daily with free AI tools and released in parts."],
    ["Who is Swarm?", "Swarm is Commander Prime, the WarPrime mascot. In the film he is Prime Okafor, a young WarPrime soldier whose body and face become covered in butterfly tattoos after a selection race against his rival, \u201cSpider\u201d Vance."],
    ["Is SWARM made with AI?", "Yes. SWARM is made with AI. The images, video clips and voices are AI-generated using free tools; the story, screenplay and editing are by Official Prime. All characters, countries and armies are invented."],
    ["Where can I watch the SWARM trailer?", "The official trailer is on the WarPrime website, the Internet Archive, Dailymotion, FilmFreeway, Odysee, X and Bluesky. The film is available soon on other streaming apps."]
  ]
};

export const LAST_FREQUENCY = {
  title: "The Last Frequency",
  tagline: "A WarPrime story of loyalty, deception, and the voice that arrived too late.",
  poster: "/the-last-frequency-warprime-poster.jpg",
  medium: "https://medium.com/@warprime/the-last-frequency-3a67bdb34d0f"
};

export const abs = (p) => (p.startsWith("http") ? p : SITE + p);

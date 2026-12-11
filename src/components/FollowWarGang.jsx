import { SOCIALS, WHATSAPP_CHANNEL } from "../lib/brand";
const why={X:"Trailers, new parts and replies",TikTok:"Daily AI war Shorts",Bluesky:"Trailers and new parts",Pinterest:"Posters and key art",Medium:"Written war stories",GitHub:"The code behind this site"};
export default function FollowWarGang({title="Follow the War Gang"}){
 const list=[...SOCIALS.filter(s=>s.name!=="GitHub"),WHATSAPP_CHANNEL];
 return <section className="fm-follow" aria-labelledby="follow-war-gang"><p className="fm-eye">Join the community</p><h2 id="follow-war-gang">{title}</h2><p>The War Gang is the WarPrime community. Every WarPrime Short ends with a question for you: what would you have done? Follow along wherever you watch. No newsletter, no sign-up.</p><ul className="fm-links">{list.map(s=><li key={s.url}><a href={s.url} rel="me noopener" target="_blank"><b>{s.name}</b><span>{s.handle}{why[s.name]?" · "+why[s.name]:" · Daily updates"}</span></a></li>)}</ul></section>;
}

import { SITE } from "./brand";
// FAQ item: { q, short: [segments], detail: [segments] }. A segment is a string or [text, href].
// The visible text and the FAQPage JSON-LD text are built from the same segments, so they always match.
const abs = (h) => h.startsWith("http") || h.startsWith("mailto:") ? h : h.startsWith("#") ? null : SITE + h;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const segHtml = (segs, page) => segs.map(s => typeof s === "string" ? esc(s) : `<a href="${abs(s[1]) || SITE + page + s[1]}">${esc(s[0])}</a>`).join("");
const segJsx = (segs, linkStyle) => segs.map((s, i) => typeof s === "string" ? s : <a key={i} href={s[1]} style={linkStyle}>{s[0]}</a>);
export const plain = (segs) => segs.map(s => typeof s === "string" ? s : s[0]).join("");
export function faqPageLd(faqs, page, id) {
  return { "@type": "FAQPage", "@id": SITE + page + "#" + id, url: SITE + page, mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: `<p>${segHtml(f.short, page)}</p><p>${segHtml(f.detail, page)}</p>` } })) };
}
export function FaqList({ faqs, qStyle, linkStyle }) {
  return faqs.map(f => <section key={f.q} style={{ margin: "18px 0" }}><h3 style={qStyle}>{f.q}</h3><p style={{ margin: "0 0 6px" }}>{segJsx(f.short, linkStyle)}</p><p style={{ margin: 0 }}>{segJsx(f.detail, linkStyle)}</p></section>);
}

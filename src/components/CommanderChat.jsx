"use client";
import "./chat.css";
import { useEffect, useRef, useState } from "react";

const STORE_KEY = "warprime-commander-chat-v1";
const MAX_STORED = 60;
const STARTERS = [
  "Give me a war film idea",
  "Turn my idea into a storyboard",
  "Tell me a WWII fact",
  "Write a 45-second Short script hook"
];
const GREETING = "Commander Prime reporting for duty! Drop a war film idea, ask for a storyboard, a script or a history fact. Pidgin and slang welcome.";

function load() {
  try { const v = JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); return Array.isArray(v) ? v.filter((m) => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant")) : []; }
  catch { return []; }
}
function save(msgs) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(msgs.slice(-MAX_STORED))); window.dispatchEvent(new Event("warprime-chat-sync")); } catch {}
}
const tidy = (t) => t.replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#{1,6}\s+/gm, "");

export default function CommanderChat({ compact = false }) {
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(-1);
  const [slow, setSlow] = useState(false);
  const scroller = useRef(null);
  const box = useRef(null);

  useEffect(() => {
    setMsgs(load());
    const sync = () => setMsgs(load());
    window.addEventListener("storage", sync);
    window.addEventListener("warprime-chat-sync", sync);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener("warprime-chat-sync", sync); };
  }, []);

  useEffect(() => { const el = scroller.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, busy, err]);

  async function send(text) {
    const content = (text ?? input).trim().slice(0, 2000);
    if (!content || busy) return;
    const next = [...msgs, { role: "user", content }];
    setMsgs(next); save(next); setInput(""); setErr(""); setNotice(""); setBusy(true);
    if (box.current) box.current.style.height = "";
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 8000);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-12) }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(r.status >= 500 ? "NETWORK_UNAVAILABLE" : (d.error || "Commander Prime is reloading… Give it a minute and send that again, War Gang."));
      if (!d.reply) throw new Error("NETWORK_UNAVAILABLE");
      const done = [...next, { role: "assistant", content: d.reply }];
      setMsgs(done); save(done);
      setNotice(d.notice || (d.provider === "offline-fallback" ? "Live AI is temporarily unavailable; this reply is an offline starter." : ""));
    } catch (e) {
      const unavailable = e.message === "Failed to fetch" || e.message === "NETWORK_UNAVAILABLE" || e.name === "AbortError";
      if (unavailable) {
        const offline = `Commander Prime is temporarily offline, but I received your message:

“${content.slice(0, 700)}”

For now, shape it by identifying the main character, the problem, the stakes and the ending. Send it again when the live AI connection returns for a full response.`;
        const done = [...next, { role: "assistant", content: offline }];
        setMsgs(done); save(done);
        setNotice("The live AI connection could not be reached. This is a basic offline response, not an AI-generated answer.");
      } else {
        setErr(e.message || "Commander Prime could not complete that request. Please try again.");
      }
    } finally { clearTimeout(slowTimer); setSlow(false); setBusy(false); }
  }

  function newChat() { setMsgs([]); save([]); setErr(""); setInput(""); }
  async function copy(i, text) {
    try { await navigator.clipboard.writeText(text); setCopied(i); setTimeout(() => setCopied(-1), 1500); } catch {}
  }
  function onKey(e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }
  function grow(e) { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px"; }

  return (
    <div className={"cp-chat" + (compact ? " cp-compact" : "")}>
      <div className="cp-bar">
        <span className="cp-status"><i />COMMANDER PRIME</span>
        <button type="button" className="cp-new" onClick={newChat} disabled={busy}>+ NEW CHAT</button>
      </div>
      <div className="cp-scroll" ref={scroller} aria-live="polite">
        <div className="cp-msg cp-bot"><div className="cp-bubble">{GREETING}</div></div>
        {notice && <p className="cp-fine" role="status">{notice}</p>}
        {!msgs.length && (
          <div className="cp-starters">
            {STARTERS.map((s) => <button type="button" key={s} onClick={() => send(s)}>{s}</button>)}
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={"cp-msg " + (m.role === "user" ? "cp-user" : "cp-bot")}>
            <div className="cp-bubble">{m.role === "assistant" ? tidy(m.content) : m.content}</div>
            {m.role === "assistant" && <button type="button" className="cp-copy" onClick={() => copy(i, tidy(m.content))}>{copied === i ? "COPIED ✓" : "COPY"}</button>}
          </div>
        ))}
        {busy && <div className="cp-msg cp-bot"><div className="cp-bubble cp-typing" aria-label="Commander Prime is typing"><i /><i /><i /></div>{slow && <span className="cp-slow">Commander Prime is reloading… hold tight, lots of War Gang chatting right now.</span>}</div>}
        {err && <div className="cp-err">{err}</div>}
      </div>
      <form className="cp-form" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <textarea ref={box} rows={1} value={input} onChange={grow} onKeyDown={onKey} maxLength={2000} placeholder="Message Commander Prime…" aria-label="Message Commander Prime" />
        <button type="submit" className="cp-send" disabled={busy || !input.trim()} aria-label="Send">➤</button>
      </form>
      <p className="cp-fine">AI replies can be wrong. Chats stay in this browser only. <a href="/privacy">Privacy</a></p>
    </div>
  );
}

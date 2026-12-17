"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const CommanderChat = lazy(() => import("./CommanderChat"));

export default function ChatLauncher() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  if (path.startsWith("/studio") || path.startsWith("/chat")) return null;
  return (
    <>
      <div className="cp-fab-spacer" aria-hidden="true" />
      {open && (
        <div className="cp-panel" role="dialog" aria-label="Chat with Commander Prime">
          <div className="cp-panel-head">
            <a href="/chat">OPEN FULL CHAT ↗</a>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>
          <Suspense fallback={<div className="cp-chat-loading" role="status">Opening Commander Prime…</div>}>
            <CommanderChat compact />
          </Suspense>
        </div>
      )}
      <button type="button" className={"cp-fab" + (open ? " cp-fab-open" : "")} onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Chat with Commander Prime"}>
        {open ? "×" : <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01z"/></svg>}
      </button>
    </>
  );
}

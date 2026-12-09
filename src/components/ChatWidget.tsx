"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

type Msg = { id: string; role: "user" | "assistant"; content: string };

const K_MSG = "lbe_chat_messages";
const K_SESS = "lbe_chat_session";
const K_TEASER = "lbe_teaser";
const QUICK = [
  "Should I rent or buy a 70-200mm f/2.8 for 10 weddings?",
  "How do I factor shipping & insurance into rental cost?",
  "Best portrait prime under $1,200 for Sony E-mount?",
  "What should I inspect before buying a used lens?",
];

let idSeq = 0;
const makeId = (p: string) => `${p}${Date.now().toString(36)}${(idSeq++).toString(36)}`;

function getVisitorId(): string {
  try {
    let id = localStorage.getItem("lbe_vid");
    if (!id) {
      id = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("lbe_vid", id);
    }
    return id;
  } catch {
    return "anon";
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [welcome, setWelcome] = useState(
    "Hi! I am your LensBreakeven AI assistant. Ask me whether renting or buying a camera lens makes more sense for your shoots, how to estimate resale value, or which lens fits your camera mount."
  );
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    const restore = requestAnimationFrame(() => {
      try {
        const m = localStorage.getItem(K_MSG);
        const s = localStorage.getItem(K_SESS);
        if (m) setMsgs(JSON.parse(m));
        if (s) setSessionId(s);
      } catch {
        // noop
      }
    });

    let t: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem(K_TEASER)) {
        t = setTimeout(() => {
          setTeaser(true);
          sessionStorage.setItem(K_TEASER, "1");
          t2 = setTimeout(() => setTeaser(false), 8000);
        }, 12000);
      }
    } catch {
      // noop
    }

    const openEv = (ev: Event) => {
      setOpen(true);
      const detail = (ev as CustomEvent<{ prompt?: string }>).detail;
      if (detail?.prompt) setInput(detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, openEv);
    return () => {
      cancelAnimationFrame(restore);
      if (t) clearTimeout(t);
      if (t2) clearTimeout(t2);
      window.removeEventListener(OPEN_CHAT_EVENT, openEv);
    };
  }, []);

  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((c) => {
        if (c.is_enabled === false) setEnabled(false);
        if (c.welcome_message) setWelcome(c.welcome_message);
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
    try {
      localStorage.setItem(K_MSG, JSON.stringify(msgs.slice(-24)));
    } catch {
      // noop
    }
  }, [msgs, loading]);

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || loading || !enabled) return;

    const userMsg: Msg = { id: makeId("u_"), role: "user", content: clean };
    const next = [...msgs, userMsg];
    setMsgs(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          visitor_id: getVisitorId(),
          page_url: window.location.href,
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (data.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(K_SESS, data.session_id);
        } catch {
          // noop
        }
      }
      setMsgs((prev) => [
        ...prev,
        {
          id: makeId("a_"),
          role: "assistant",
          content:
            data.reply ||
            "I could not answer that right now. Please try our Lens Break-Even Calculator on the home page.",
        },
      ]);
    } catch {
      setMsgs((prev) => [
        ...prev,
        {
          id: makeId("e_"),
          role: "assistant",
          content: "Connection issue. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {teaser && !open && (
        <button
          type="button"
          onClick={() => {
            setTeaser(false);
            setOpen(true);
          }}
          className="max-w-[260px] rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-left text-xs font-semibold text-[#0f1f29] shadow-lg hover:border-[#0e7c7b] cursor-pointer"
        >
          Not sure whether to rent or buy your next lens? Ask our Lens AI →
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="LensBreakeven AI Assistant"
          className="flex h-[480px] w-[340px] sm:w-[375px] flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-[#0f1f29] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-extrabold">LensBreakeven AI</p>
              <p className="text-[11px] text-slate-300">Rent vs. Buy Lens Advisor</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full px-2.5 py-1 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            <div className="rounded-2xl bg-white border border-[var(--line)] p-3 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-2xs">
              {welcome}
            </div>

            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-1.5">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-[#0e7c7b]/30 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#095958] hover:bg-[#0e7c7b] hover:text-white transition cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {msgs.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#0e7c7b] text-white"
                      : "bg-white border border-[var(--line)] text-slate-800 shadow-2xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-xs text-slate-500 italic px-2">Calculating lens math...</div>
            )}
            <div ref={end} />
          </div>

          <form onSubmit={handleSubmit} className="border-t border-[var(--line)] bg-white p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about lens break-even or mounts..."
              className="flex-1 rounded-full border border-[var(--line)] px-3.5 py-2 text-xs sm:text-sm focus:border-[#0e7c7b] focus:outline-none"
              disabled={!enabled || loading}
            />
            <button
              type="submit"
              disabled={!enabled || loading || !input.trim()}
              className="rounded-full bg-[#0e7c7b] px-4 py-2 text-xs font-bold text-white hover:bg-[#095958] disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setTeaser(false);
          setOpen((v) => !v);
        }}
        aria-label="Open LensBreakeven AI Chat"
        className="flex items-center gap-2 rounded-full bg-[#0e7c7b] px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-xl hover:bg-[#095958] transition cursor-pointer"
      >
        <span>💬</span>
        <span>{open ? "Close Chat" : "Lens AI"}</span>
      </button>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Send, Sparkles, Bot, User, Check, X } from "lucide-react";
import type { MenuItem } from "@/data/menu";

export type Message = {
  role: "user" | "assistant" | "system";
  content: string;
  meta?: { provider?: "claude" | "gemini" | "kolosal" };
};

const providers: Array<{ key: "claude" | "gemini" | "kolosal"; label: string }> = [
  { key: "claude", label: "Claude" },
  { key: "gemini", label: "Gemini" },
  { key: "kolosal", label: "Kolosal" },
];

const cannedSuggestion = [
  "Rekomendasi paket untuk 10 orang",
  "Menu pedas yang aman buat anak",
  "Pasangan lauk untuk rendang",
  "Berapa ongkir ke Cibubur?",
];

type Props = {
  menu: MenuItem[];
};

export default function FloatingChat({ menu }: Props) {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Halo! Saya asisten Ridha Foods. Ceritakan kebutuhanmu, aku rekomendasikan menu & porsi yang pas.",
      meta: { provider: "claude" },
    },
  ]);
  const [input, setInput] = useState("");
  const [provider, setProvider] = useState<"claude" | "gemini" | "kolosal">("claude");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;
    if (isMobile) {
      setOpen(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleHash = () => {
      const wantsChat = window.location.hash === "#chat";
      if (!wantsChat) return;

      setOpen(true);

      window.requestAnimationFrame(() => {
        document.getElementById("chat")?.scrollIntoView({ behavior: "smooth", block: "center" });
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
      });
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);

    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const context = useMemo(() => {
    const menuLines = menu
      .map(
        (item) => `- ${item.name} (Rp${item.price.toLocaleString("id-ID")}) | ${item.category} | ${item.tags.join(", ")}`,
      )
      .join("\n");
    return `Katalog Ridha Foods:\n${menuLines}\nGunakan bahasa Indonesia dan beri rekomendasi singkat.`;
  }, [menu]);

  async function requestAnswer(question: string) {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, provider, context }),
    });

    if (!res.ok) {
      const { error } = await res.json().catch(() => ({ error: "Gagal memanggil AI" }));
      throw new Error(error || `HTTP ${res.status}`);
    }

    const data = await res.json().catch(() => ({ message: "Maaf, tidak ada respon." }));
    return data?.message as string;
  }

  async function handleSend(text?: string) {
    const question = (text ?? input).trim();
    if (!question) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setLoading(true);

    try {
      const reply = await requestAnswer(question);
      setMessages((prev) => [...prev, { role: "assistant", content: reply, meta: { provider } }]);
    } catch (error: any) {
      const message = error?.message || "Maaf, AI sedang sibuk. Coba lagi sebentar atau pilih provider lain.";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: message,
          meta: { provider },
        },
      ]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div id="chat" className="h-px w-px" aria-hidden />
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 w-full max-w-full sm:max-w-md z-40">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-card backdrop-blur">
          <div className="flex items-center justify-between px-5 py-3">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>AI Asisten Menu</span>
            </div>
            <button
              className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle chat"
              data-cursor="snap"
            >
              {open ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
            </button>
          </div>
          {open && (
            <div className="flex flex-col gap-3 bg-dark/70 px-4 pb-4 pt-0">
              <div className="flex flex-wrap gap-2 px-1 pt-2 text-xs text-white/70">
                {providers.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => setProvider(p.key)}
                    className={`rounded-full px-3 py-1 border text-xs ${
                      provider === p.key ? "border-accent text-accent" : "border-white/15 text-white/70"
                    }`}
                    data-cursor="snap"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div
                ref={scrollRef}
                className="h-[260px] sm:h-72 max-h-[70vh] overflow-y-auto space-y-3 rounded-2xl bg-white/5 p-3"
              >
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.role === "assistant" && (
                      <div className="mt-1 h-7 w-7 rounded-full bg-accent/20 grid place-items-center text-accent">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                        msg.role === "user" ? "bg-white text-dark" : "bg-white/10 text-white"
                      }`}
                    >
                      {msg.content}
                      {msg.meta?.provider && (
                        <div className="mt-1 text-[10px] uppercase tracking-wide text-white/50">{msg.meta.provider}</div>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <div className="mt-1 h-7 w-7 rounded-full bg-white/20 grid place-items-center text-dark">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-xs text-white/70">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>AI sedang mengetik...</span>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-white/60">
                {cannedSuggestion.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="rounded-full border border-white/15 px-3 py-1 hover:border-accent/60 hover:text-white"
                    data-cursor="snap"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Tanya menu, budget, porsi..."
                  className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-accent focus:outline-none"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={loading}
                  className="rounded-full bg-accent px-4 py-3 text-dark font-semibold hover:bg-amber-400 disabled:opacity-60"
                  aria-label="Kirim"
                  data-cursor="snap"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

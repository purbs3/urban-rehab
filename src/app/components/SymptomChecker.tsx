"use client";

import { useState, useRef, useEffect, useCallback, type ReactNode } from "react";
import { IconKnee, IconLumbar, IconShoulder, IconBrain, IconFoot, IconElder } from "./icons";
const qpIcons: Record<string, ReactNode> = {
  knee: <IconKnee size={18} className="text-gold-500" />, back: <IconLumbar size={18} className="text-gold-500" />,
  shoulder: <IconShoulder size={18} className="text-gold-500" />, stroke: <IconBrain size={18} className="text-gold-500" />,
  sports: <IconFoot size={18} className="text-gold-500" />, elder: <IconElder size={18} className="text-gold-500" />,
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
};

const quickPrompts = [
  { iconKey: "knee", label: "Knee Pain", prompt: "I have been experiencing knee pain for the past week" },
  { iconKey: "back", label: "Back Pain", prompt: "I have severe lower back pain that radiates to my leg" },
  { iconKey: "shoulder", label: "Shoulder Issue", prompt: "I can't lift my arm above my shoulder, it's very stiff" },
  { iconKey: "stroke", label: "Post-Stroke", prompt: "My father had a stroke and needs rehabilitation support" },
  { iconKey: "sports", label: "Sports Injury", prompt: "I twisted my ankle while playing football yesterday" },
  { iconKey: "elder", label: "Elder Care", prompt: "My elderly mother has difficulty walking and keeps losing balance" },
];

const sessionId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "session-" + Date.now();

export default function SymptomChecker() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);
    setHasStarted(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          sessionId,
        }),
      });

      const data = await res.json();

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply || "I'm sorry, I couldn't process that. Could you try rephrasing?",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I'm experiencing a connection issue. Please try again in a moment.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const formatContent = (text: string) => {
    return text
      .replace(/## (.*)/g, '<h3 class="text-lg font-extrabold text-navy-900 mt-3 mb-2 font-serif">$1</h3>')
      .replace(/### (.*)/g, '<h4 class="text-sm font-bold text-navy-800 mt-2 mb-1">$1</h4>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-navy-900">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^---$/gm, '<hr class="border-navy-200 my-3" />')
      .replace(/^[•·] (.*)$/gm, '<div class="flex items-start gap-2 ml-1 mb-1"><span class="text-gold-500 mt-0.5 shrink-0">•</span><span>$1</span></div>')
      .replace(/^> (.*)$/gm, '<div class="pl-3 border-l-2 border-gold-400 text-navy-600 italic my-2">$1</div>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-gold-600 underline underline-offset-2 font-semibold hover:text-gold-500">$1</a>')
      .replace(/\n/g, "<br />");
  };

  // ─── Floating button + chat window ───
  return (
    <>
      {/* ─── Floating AI Button ─── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-[70] w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 group ${
          isOpen
            ? "bg-navy-800 text-white rotate-0 shadow-navy-900/40"
            : "bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 text-navy-900 shadow-gold-500/40 hover:shadow-gold-500/60 hover:scale-105"
        }`}
        aria-label="AI Symptom Checker"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <>
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            {/* Notification pulse */}
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            </span>
          </>
        )}
      </button>

      {/* Floating label on hover */}
      {!isOpen && (
        <div className="fixed bottom-[92px] right-6 z-[70] pointer-events-none">
          <div className="bg-navy-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            AI Symptom Checker ✨
          </div>
        </div>
      )}

      {/* ─── Chat Window ─── */}
      <div
        className={`fixed bottom-24 right-6 z-[70] w-[calc(100vw-48px)] sm:w-[420px] transition-all duration-400 origin-bottom-right ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-3xl shadow-2xl shadow-navy-900/20 border border-navy-100 overflow-hidden flex flex-col" style={{ height: "min(600px, calc(100vh - 160px))" }}>

          {/* ─── Chat Header ─── */}
          <div className="bg-navy-900 px-5 py-4 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-navy-900" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Urban Rehab AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-navy-300 text-[11px]">
                      {isTyping ? "Analyzing symptoms..." : "Online — Ready to help"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-navy-800/60 border border-navy-700/50 rounded-lg">
                <svg className="w-3 h-3 text-gold-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
                <span className="text-navy-400 text-[9px] font-bold tracking-wider uppercase">Powered by AI</span>
              </div>
            </div>
          </div>

          {/* ─── Messages ─── */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth" style={{ scrollbarWidth: "thin", scrollbarColor: "#d8e2f0 transparent" }}>
            
            {/* Welcome message (always shown) */}
            {!hasStarted && (
              <div className="fade-in-up">
                {/* AI welcome */}
                <div className="flex gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div className="bg-navy-50/70 rounded-2xl rounded-tl-md px-4 py-3 max-w-[85%] border border-navy-100/60">
                    <p className="text-navy-800 text-[13px] leading-relaxed">
                      Hello! I&apos;m <strong className="text-navy-900">Urban Rehab AI</strong> — your intelligent symptom analysis assistant, built by Dr. Purab Sinha&apos;s clinical team.
                    </p>
                    <p className="text-navy-600 text-[13px] leading-relaxed mt-2">
                      Describe your symptoms or tap a quick option below to get started. I&apos;ll help you find the right care pathway.
                    </p>
                  </div>
                </div>

                {/* Quick prompts */}
                <div className="pl-11">
                  <p className="text-navy-400 text-[10px] font-bold uppercase tracking-wider mb-2.5">Common concerns:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {quickPrompts.map((qp) => (
                      <button
                        key={qp.label}
                        onClick={() => sendMessage(qp.prompt)}
                        className="flex items-center gap-2 px-3 py-2.5 bg-white border-2 border-navy-100 rounded-xl text-left hover:border-gold-300 hover:bg-gold-50/30 transition-all group"
                      >
                        <span className="group-hover:scale-110 transition-transform">{qpIcons[qp.iconKey]}</span>
                        <span className="text-navy-700 text-xs font-semibold">{qp.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Chat messages */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 fade-in-up ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {/* Avatar */}
                {msg.role === "assistant" ? (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}

                {/* Bubble */}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-tr-md"
                      : "bg-navy-50/70 border border-navy-100/60 text-navy-700 rounded-tl-md"
                  }`}
                >
                  {msg.role === "user" ? (
                    <p className="text-[13px] leading-relaxed">{msg.content}</p>
                  ) : (
                    <div
                      className="text-[13px] leading-relaxed prose-sm"
                      dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }}
                    />
                  )}
                  <p className={`text-[10px] mt-1.5 ${msg.role === "user" ? "text-navy-400" : "text-navy-400"}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-3 fade-in-up">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="bg-navy-50/70 rounded-2xl rounded-tl-md px-4 py-3 border border-navy-100/60">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-navy-400 text-[11px] font-medium">Analyzing your symptoms...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ─── Input ─── */}
          <div className="px-4 pb-4 pt-2 shrink-0 border-t border-navy-100/60">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your symptoms..."
                disabled={isTyping}
                className="flex-1 px-4 py-3 bg-navy-50/60 border border-navy-200/70 rounded-xl text-sm text-navy-900 placeholder:text-navy-400 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className="w-11 h-11 bg-gradient-to-br from-gold-500 to-gold-400 text-navy-900 rounded-xl flex items-center justify-center hover:from-gold-400 hover:to-gold-300 transition-all shadow-md shadow-gold-500/20 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </form>

            {/* Disclaimer */}
            <p className="text-center text-navy-400 text-[9px] mt-2 leading-tight">
              AI-powered analysis • Not a medical diagnosis • Always consult a qualified physiotherapist
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

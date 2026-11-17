// src/app/messages/page.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/layout/Navbar";
import {
  Sparkles,
  ArrowRight,
  Lock,
  Loader2,
  Plus,
  Mic,
  ChevronDown,
  Send,
  Zap,
  BookOpen,
  Target,
  FileText,
  BrainCircuit,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

const QUICK_ACTIONS = [
  { emoji: "📄", label: "Analyze my resume" },
  { emoji: "🎯", label: "Find my skill gaps" },
  { emoji: "📚", label: "Build learning plan" },
  { emoji: "🧠", label: "Career path advice" },
  { emoji: "⚡", label: "Mock interview" },
];

function generateAIResponse(userText: string): string {
  const lower = userText.toLowerCase();
  if (lower.includes("resume") || lower.includes("analyze"))
    return "Upload your resume or paste the text and I'll analyze it against real hiring benchmarks — ATS compatibility, keyword coverage, proof-tier strength, and section scoring. Let's start: what role are you targeting?";
  if (lower.includes("gap") || lower.includes("skill"))
    return "To identify your gaps precisely, tell me:\n1. Your target role (e.g. Frontend Dev, ML Engineer)\n2. Your top 5 technical skills and proficiency level\n\nI'll cross-reference them against SkillBridge's deterministic benchmark and surface exactly which competencies are below the hiring bar.";
  if (lower.includes("learn") || lower.includes("plan"))
    return "A great learning plan starts with your baseline score. Based on your current readiness, I'll generate a prioritized 30/60/90-day roadmap with:\n• Week-by-week milestones\n• Coursera + Unstop + Decode course recommendations\n• Project suggestions to build verified proof\n\nWhat's your target role and timeline?";
  if (lower.includes("career") || lower.includes("path"))
    return "Happy to help you navigate your career trajectory! Tell me:\n• Your current experience level (fresher / 1–3 yrs / 3–5 yrs)\n• Your domain (Frontend, Backend, Data, DevOps, etc.)\n• Your 1-year and 5-year goals\n\nI'll map out the salary tiers, skill ladders, and transition moves that make sense for you.";
  if (lower.includes("interview") || lower.includes("mock"))
    return "Let's run a technical mock interview! I'll ask you 5 progressively harder questions based on your target role. After each answer I'll give you immediate feedback on correctness, depth, and communication.\n\nWhich role should we practice for? (e.g. Frontend Dev, Data Scientist, DevOps)";
  return "Great question! As your SkillBridge AI Career Advisor, I can help you with resume analysis, skill gap identification, learning roadmaps, career path planning, and mock interviews.\n\nCould you tell me more about what you're working towards? For example: your target role, current skill level, or a specific challenge you're facing.";
}

export default function MessagesPage() {
  const { data: session, status } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [thinking, setThinking] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const firstName = session?.user?.name?.split(" ")[0] ?? "there";

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setChatStarted(true);
    setInputText("");
    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: trimmed, createdAt: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setThinking(true);
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));
    const aiMsg: Message = { id: `a-${Date.now()}`, role: "assistant", content: generateAIResponse(trimmed), createdAt: new Date() };
    setMessages((prev) => [...prev, aiMsg]);
    setThinking(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(inputText); }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex flex-col bg-canvas text-ink">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen flex flex-col bg-canvas text-ink">
        <Navbar />
        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-12 flex items-center justify-center">
          <div className="card p-12 text-center max-w-md w-full space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-ink">Sign In Required</h2>
            <p className="text-xs text-muted leading-relaxed">
              Sign in to chat with your AI Career Advisor — resume analysis, skill gap reports, and personalised roadmaps.
            </p>
            <Link href="/login?callbackUrl=/messages" className="btn-primary text-xs px-5 py-2.5 inline-flex items-center gap-1.5 justify-center w-full">
              <span>Sign In to Advisor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4f9] text-ink">
      <Navbar />
      <main className="flex-1 flex flex-col max-w-[800px] w-full mx-auto px-4 sm:px-6 py-6">

        {/* Greeting (shown when no chat yet) */}
        {!chatStarted && messages.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center pb-8">
            <div className="flex items-center gap-4 mb-6">
              {/* 4-point star */}
              <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                <defs>
                  <linearGradient id="sg1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4F46E5"/>
                    <stop offset="100%" stopColor="#06B6D4"/>
                  </linearGradient>
                  <linearGradient id="sg2" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B"/>
                    <stop offset="100%" stopColor="#EF4444"/>
                  </linearGradient>
                </defs>
                <path d="M26 2 C27 14 26 26 26 26 C25 14 26 2 26 2Z" fill="url(#sg1)" />
                <path d="M50 26 C38 27 26 26 26 26 C38 25 50 26 50 26Z" fill="url(#sg2)" />
                <path d="M26 50 C25 38 26 26 26 26 C27 38 26 50 26 50Z" fill="url(#sg1)" />
                <path d="M2 26 C14 25 26 26 26 26 C14 27 2 26 2 26Z" fill="url(#sg2)" />
              </svg>
              <h1 className="text-[2.5rem] font-normal text-[#1f1f1f] tracking-tight">
                Hi {firstName}
              </h1>
            </div>
            <p className="text-base text-[#5f6368] text-center max-w-sm">
              What can I help you with today?
            </p>
          </div>
        )}

        {/* Chat thread */}
        {chatStarted && (
          <div className="flex-1 overflow-y-auto space-y-5 pb-4 pr-1 min-h-0">
            {messages.map((m) => (
              <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mt-0.5 shadow-sm">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={`max-w-[72%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-xs ${
                  m.role === "user"
                    ? "bg-primary text-white rounded-tr-sm"
                    : "bg-white border border-[#e0e0e0] text-[#1f1f1f] rounded-tl-sm"
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex gap-3 justify-start">
                <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-[#e0e0e0] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* ── Prompt box ── */}
        <div className="w-full mt-auto pt-4">
          <div className="rounded-2xl bg-white border border-[#dfe1e5] overflow-hidden" style={{ boxShadow: "0 2px 6px rgba(0,0,0,0.06), 0 1px 20px rgba(0,0,0,0.04)" }}>
            <textarea
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your AI Career Advisor anything…"
              rows={2}
              className="w-full px-5 pt-4 pb-2 text-sm text-[#1f1f1f] placeholder:text-[#9aa0a6] bg-transparent resize-none outline-none border-none focus:ring-0"
              style={{ fontFamily: "inherit", lineHeight: 1.65 }}
            />
            {/* Toolbar */}
            <div className="flex items-center justify-between px-3 pb-3 pt-1">
              <div className="flex items-center gap-0.5">
                <button type="button" title="Attach" className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
                <button type="button" className="flex items-center gap-1.5 h-9 px-3 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] transition-colors text-[13px] font-medium">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
                  </svg>
                  Tools
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="flex items-center gap-1 h-8 px-3 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] text-[13px] font-medium border border-[#dfe1e5] transition-colors">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  Fast
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </button>
                <button type="button" title="Voice" className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
                {inputText.trim() && (
                  <button type="button" onClick={() => sendMessage(inputText)} disabled={thinking} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-all shadow-sm disabled:opacity-50">
                    {thinking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick action chips */}
          {!chatStarted && (
            <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
              {QUICK_ACTIONS.map(({ emoji, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => sendMessage(label)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#dfe1e5] text-[13px] font-medium text-[#3c4043] hover:bg-[#f1f3f4] hover:shadow-sm transition-all cursor-pointer"
                  style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
                >
                  <span>{emoji}</span>
                  {label}
                </button>
              ))}
            </div>
          )}

          <p className="text-center text-[11px] text-[#9aa0a6] mt-3 pb-1">
            AI Career Advisor · Powered by SkillBridge deterministic scoring engine
          </p>
        </div>
      </main>
    </div>
  );
}

"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  User,
  UserCheck,
  Volume2,
  Cpu,
  ArrowRight,
  RefreshCw,
  Zap,
  CheckCircle2,
  Send,
} from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { GlowText } from "@/components/shared/glow-text";
import { cn } from "@/lib/utils";

// Dynamic import with SSR disabled for Three.js WebGL rendering
const ThreeDModelViewer = dynamic(
  () => import("./ThreeDModelViewer"),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 sm:h-88 w-full flex items-center justify-center font-mono text-xs text-cyan-400">
        <RefreshCw className="h-5 w-5 animate-spin mr-2" />
        <span>Loading Interactive 3D Avatar...</span>
      </div>
    ),
  }
);

interface ChatMessage {
  id: string;
  sender: "user" | "jarvis";
  text: string;
  timestamp: string;
  highlights?: string[];
  actionUrl?: string;
  actionText?: string;
  quickPrompts?: string[];
}

export default function HologramJarvisAssistant() {
  // Avatar state
  const [avatarGender, setAvatarGender] = useState<"male" | "female">("male");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  // Chat messages state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "jarvis",
      text: "Greetings. I am JARVIS, DWH Tech Solutions' Executive 3D Holographic AI Assistant. I can assist you with evaluating custom software solutions, analyzing project timelines, or claiming our 35% Founding Client Launch Partnership. How may I assist your business today?",
      timestamp: "Just now",
      highlights: [
        "35% Founding Client Launch Partnership",
        "Enterprise Web & Custom AI Solutions",
        "Direct Access to Senior Lead Architects",
      ],
      actionUrl: "/contact",
      actionText: "Claim 35% Launch Partnership",
      quickPrompts: [
        "How do I claim the 35% discount?",
        "What software services do you offer?",
        "What is the project delivery timeline?",
      ],
    },
  ]);
  const [inputText, setInputText] = useState("");

  // CONNECTED TO SERVER LLM API (/api/chat)
  async function handleSendMessage(query?: string) {
    const userQuery = query || inputText;
    if (!userQuery.trim()) return;

    const newMsgId = crypto.randomUUID();
    const userMsg: ChatMessage = {
      id: newMsgId,
      sender: "user",
      text: userQuery,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!query) setInputText("");

    setIsThinking(true);
    setIsSpeaking(false);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userQuery,
          gender: avatarGender,
          history: messages,
        }),
      });

      if (!res.ok) throw new Error("LLM API Response Error");

      const data = await res.json();

      setIsThinking(false);
      setIsSpeaking(true);

      const jarvisReply: ChatMessage = {
        id: crypto.randomUUID(),
        sender: "jarvis",
        text: data.reply || "I have analyzed your request.",
        timestamp: data.timestamp || "Just now",
        highlights: data.highlights || [],
        actionUrl: data.actionUrl || "/contact",
        actionText: data.actionText || "Schedule Consultation",
        quickPrompts: [
          "Claim 35% Launch Partnership",
          "Explore Core Services",
        ],
      };

      setMessages((prev) => [...prev, jarvisReply]);

      setTimeout(() => {
        setIsSpeaking(false);
      }, 4500);

    } catch (err) {
      console.error("LLM Chat error:", err);
      setIsThinking(false);
      setIsSpeaking(true);

      const fallbackReply: ChatMessage = {
        id: crypto.randomUUID(),
        sender: "jarvis",
        text: `${avatarGender === "male" ? "JARVIS" : "FRIDAY"} Executive Intelligence: I have processed your inquiry regarding "${userQuery}". DWH Engineering delivers enterprise-grade software applications, generative AI integrations, and 3D spatial platforms tailored to your business objectives.`,
        timestamp: "Just now",
        highlights: [
          "Tailored Technical Specification & Strategy Blueprint",
          "Founding Partner Guarantee: 35% Discount for first 3 clients",
          "Rapid 2-3 Week MVP Delivery Velocity",
        ],
        actionUrl: "/contact",
        actionText: "Book Strategy Session",
      };

      setMessages((prev) => [...prev, fallbackReply]);

      setTimeout(() => {
        setIsSpeaking(false);
      }, 4000);
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-[#050505] text-slate-100 min-h-screen relative overflow-hidden">
      
      {/* Cinematic Ambient Glow Background Orbs */}
      <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-cyan-600/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-amber-600/15 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Header Title with Silver Hover Enforced */}
        <div className="mx-auto max-w-3xl text-center silver-hover-force">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-cyan-950/60 px-5 py-2 text-xs font-semibold text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Cpu className="h-4 w-4 animate-pulse text-cyan-400" />
            <span>ENTERPRISE AI ASSISTANT — INTERACTIVE 3D HOLOGRAPHIC INTELLIGENCE</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
            <GlowText>3D Holographic AI Assistant</GlowText>
          </h1>

          <p className="mt-4 text-base font-normal text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Experience next-generation enterprise AI guidance. Interact with our 3D holographic neural assistant to analyze your business goals, explore custom software capabilities, and claim our 35% Founding Client Launch Partnership.
          </p>
        </div>

        {/* Avatar Gender & Controls Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <div className="inline-flex rounded-full border border-slate-700 bg-slate-900/90 p-1.5 backdrop-blur-xl shadow-xl">
            <button
              onClick={() => setAvatarGender("male")}
              className={cn(
                "flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition-all duration-300 cursor-pointer",
                avatarGender === "male"
                  ? "bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <User className="h-4 w-4" />
              <span>JARVIS (Executive AI)</span>
            </button>

            <button
              onClick={() => setAvatarGender("female")}
              className={cn(
                "flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition-all duration-300 cursor-pointer",
                avatarGender === "female"
                  ? "bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(251,191,36,0.6)]"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <UserCheck className="h-4 w-4" />
              <span>FRIDAY (Strategic AI)</span>
            </button>
          </div>
        </div>

        {/* Main Grid: Left Three.js 3D WebGL Model Canvas | Right High-Contrast Jarvis HUD Chat */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          
          {/* LEFT THREE.JS 3D WEBGL MODEL VIEWPORT (5 COLS) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-cyan-500/40 bg-slate-950/90 p-6 sm:p-8 text-center relative overflow-hidden shadow-2xl backdrop-blur-2xl">
              
              {/* Telemetry Bar */}
              <div className="flex items-center justify-between text-xs font-mono text-cyan-300 border-b border-cyan-500/30 pb-3 mb-4">
                <span className="flex items-center gap-2 font-bold">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-ping" />
                  3D AVATAR: {avatarGender === "male" ? "JARVIS EXECUTIVE" : "FRIDAY STRATEGIC"}
                </span>
                <span className="text-slate-400">360° SPATIAL VIEW</span>
              </div>

              {/* THREE.JS WEBGL CANVAS VIEWPORT */}
              <div className="h-88 sm:h-96 w-full flex items-center justify-center relative">
                <ThreeDModelViewer
                  avatarGender={avatarGender}
                  isSpeaking={isSpeaking}
                />
              </div>

              {/* Telemetry Footer */}
              <div className="mt-3 pt-3 border-t border-cyan-500/30 flex items-center justify-between text-xs text-slate-200 font-mono">
                <span className="flex items-center gap-2 font-semibold">
                  <Volume2 className="h-4 w-4 text-cyan-400" />
                  {isSpeaking ? "AUDIO WAVEFORM ACTIVE" : isThinking ? "ANALYZING CLIENT REQUEST..." : "ENTERPRISE AI ACTIVE"}
                </span>

                <span className="text-slate-300 font-semibold bg-white/10 px-3 py-1 rounded-md border border-white/10">
                  DRAG TO ROTATE 360°
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT HIGH-CONTRAST JARVIS HUD CHAT CONSOLE (7 COLS) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6 sm:p-8 flex flex-col h-[650px] shadow-2xl backdrop-blur-2xl">
              
              {/* Console Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-wide">
                      JARVIS STRATEGY CONSOLE
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">
                      Enterprise Client Guidance System
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>ONLINE & ASSISTING</span>
                </div>
              </div>

              {/* Chat Messages Container */}
              <div className="flex-1 overflow-y-auto space-y-5 pr-2 scrollbar-hide">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex flex-col max-w-[90%]",
                        msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-2xl p-5 text-sm leading-relaxed shadow-lg space-y-3",
                          msg.sender === "user"
                            ? "bg-cyan-400 text-slate-950 font-semibold shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                            : "bg-slate-900 text-slate-100 border border-slate-700"
                        )}
                      >
                        <p className="font-normal">{msg.text}</p>

                        {/* Bullet Highlights */}
                        {msg.highlights && msg.highlights.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-slate-800">
                            {msg.highlights.map((h, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-slate-200">
                                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Action CTA Button inside Jarvis response */}
                        {msg.actionUrl && (
                          <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
                            <span className="text-xs font-semibold text-amber-400 flex items-center gap-1">
                              <Zap className="h-3.5 w-3.5" />
                              Recommended Action:
                            </span>

                            <Link
                              href={msg.actionUrl}
                              className={cn(
                                buttonVariants({ variant: "default", size: "sm" }),
                                "gap-1.5 bg-white text-slate-950 hover:bg-slate-200 font-bold shadow-md"
                              )}
                            >
                              <span>{msg.actionText}</span>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* Dynamic Follow-up Suggestions */}
                      {msg.quickPrompts && msg.quickPrompts.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {msg.quickPrompts.map((prompt, pIdx) => (
                            <button
                              key={pIdx}
                              onClick={() => handleSendMessage(prompt.replace(/^[^\w\s]+/, "").trim())}
                              className="text-[11px] font-semibold px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-500/20 transition-all cursor-pointer"
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      )}

                      <span className="mt-1.5 text-[11px] text-slate-400 font-mono font-semibold px-2">
                        {msg.sender === "user" ? "You" : avatarGender === "male" ? "JARVIS AI" : "FRIDAY AI"} • {msg.timestamp}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Neural Processing Indicator */}
                {isThinking && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2.5 text-xs font-mono font-semibold text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 p-4 rounded-2xl max-w-xs shadow-lg"
                  >
                    <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
                    <span>JARVIS is processing response...</span>
                  </motion.div>
                )}
              </div>

              {/* Message Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-3"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask JARVIS how DWH Tech Solutions can accelerate your business..."
                  className="flex-1 h-13 rounded-2xl border border-slate-700 bg-slate-900 px-5 text-sm text-white placeholder-slate-400 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40 transition-all font-medium"
                />
                <button
                  type="submit"
                  className="h-13 px-6 rounded-2xl bg-cyan-400 text-slate-950 font-bold flex items-center gap-2 hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(34,211,238,0.5)] cursor-pointer shrink-0"
                >
                  <span>Send</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

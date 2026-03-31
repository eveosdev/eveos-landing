"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/* ═══════════════════════════════════════════
   TYPES & DATA
   ═══════════════════════════════════════════ */

type AgentName = "EVE" | "MUSE" | "CIPHER" | "LUMEN" | "ATLAS";

interface AgentInfo {
  name: AgentName;
  role: string;
  emoji: string;
  color: string;
  tag: string;
}

interface LogEntry {
  day: number;
  date: string;
  agent: AgentName;
  action: string;
  time: string;
}

const agents: AgentInfo[] = [
  { name: "EVE", role: "Chief of Staff", emoji: "👁️", color: "#8B5CF6", tag: "COORDINATOR" },
  { name: "MUSE", role: "Writer", emoji: "✍️", color: "#EC4899", tag: "CONTENT" },
  { name: "CIPHER", role: "Builder", emoji: "⚡", color: "#06B6D4", tag: "ENGINEERING" },
  { name: "LUMEN", role: "Visual Editor", emoji: "🎬", color: "#F59E0B", tag: "VISUAL" },
  { name: "ATLAS", role: "Analyst", emoji: "📊", color: "#10B981", tag: "INTELLIGENCE" },
];

const agentMap: Record<AgentName, AgentInfo> = Object.fromEntries(
  agents.map((a) => [a.name, a])
) as Record<AgentName, AgentInfo>;

const activityLog: LogEntry[] = [
  // Day 1 — March 28
  { day: 1, date: "MAR 28", agent: "EVE", action: "Agent system stood up and went live", time: "09:00" },
  { day: 1, date: "MAR 28", agent: "EVE", action: "3 tasks assigned: Post Caption Studio X thread, DM beta users, Post editor job listing", time: "09:15" },
  { day: 1, date: "MAR 28", agent: "MUSE", action: "Beta user DMs sent to 6 Caption Studio users", time: "11:30" },
  { day: 1, date: "MAR 28", agent: "MUSE", action: "Editor SOP and job post drafted for Pulluphoops", time: "14:45" },
  // Day 2 — March 29
  { day: 2, date: "MAR 29", agent: "MUSE", action: "Wrote Caption Studio X thread — scored and moved to review", time: "10:00" },
  { day: 2, date: "MAR 29", agent: "CIPHER", action: "Editor job post finalized", time: "12:30" },
  { day: 2, date: "MAR 29", agent: "ATLAS", action: "Weekly review: Q1 retrospective initiated", time: "15:00" },
  { day: 2, date: "MAR 29", agent: "EVE", action: "2/3 tasks progressed — tracking pipeline", time: "18:00" },
  // Day 3 — March 30 (Q2 Day 1)
  { day: 3, date: "MAR 30", agent: "EVE", action: "Ran morning briefing at 7am — set 3 priorities", time: "07:00" },
  { day: 3, date: "MAR 30", agent: "ATLAS", action: "Delivered brutally honest Q1 retrospective", time: "09:30" },
  { day: 3, date: "MAR 30", agent: "CIPHER", action: "Deployed EVE OS landing page v1 to production", time: "14:00" },
  { day: 3, date: "MAR 30", agent: "MUSE", action: "Drafted 3 tweet threads for @eveosdev launch", time: "16:30" },
  // Day 4 — March 31
  { day: 4, date: "MAR 31", agent: "EVE", action: "Ran morning briefing — weekly review", time: "07:00" },
  { day: 4, date: "MAR 31", agent: "CIPHER", action: "Deployed landing page v2 premium redesign", time: "10:00" },
  { day: 4, date: "MAR 31", agent: "ATLAS", action: "Analyzed X engagement patterns", time: "11:30" },
  { day: 4, date: "MAR 31", agent: "CIPHER", action: "Set up Google APIs, email integration, Twitter posting", time: "13:00" },
  { day: 4, date: "MAR 31", agent: "MUSE", action: "Sourced 240 TikTok edit links for YouTube shorts", time: "15:00" },
  { day: 4, date: "MAR 31", agent: "LUMEN", action: "Generated 12 thumbnail variants for A/B testing", time: "16:00" },
  { day: 4, date: "MAR 31", agent: "ATLAS", action: "Compiled weekly growth report", time: "17:30" },
];

/* ═══════════════════════════════════════════
   STATS
   ═══════════════════════════════════════════ */

const stats = [
  { label: "Total Tasks", value: "19", icon: "📋", color: "#8B5CF6" },
  { label: "Agents Active", value: "5", icon: "🤖", color: "#06B6D4" },
  { label: "Days Running", value: "4", icon: "📅", color: "#10B981" },
  { label: "Automations Set Up", value: "7", icon: "⚙️", color: "#F59E0B" },
];

/* ═══════════════════════════════════════════
   TYPING EFFECT HOOK
   ═══════════════════════════════════════════ */

function useTypingEffect(text: string, speed: number = 30, delay: number = 0) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started]);

  return displayed;
}

/* ═══════════════════════════════════════════
   SCROLL REVEAL HOOK
   ═══════════════════════════════════════════ */

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ═══════════════════════════════════════════
   ANIMATED LOG FEED
   ═══════════════════════════════════════════ */

function AnimatedLogFeed({ entries }: { entries: LogEntry[] }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visibleCount >= entries.length) return;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
      // Auto-scroll to bottom
      if (feedRef.current) {
        feedRef.current.scrollTop = feedRef.current.scrollHeight;
      }
    }, 150 + Math.random() * 200);
    return () => clearTimeout(timer);
  }, [visibleCount, entries.length]);

  return (
    <div
      ref={feedRef}
      className="h-[500px] sm:h-[600px] overflow-y-auto p-4 sm:p-6 space-y-0 scrollbar-thin"
    >
      {entries.slice(0, visibleCount).map((entry, i) => {
        const agent = agentMap[entry.agent];
        const isNewDay =
          i === 0 || entries[i - 1].date !== entry.date;
        return (
          <div key={i}>
            {isNewDay && (
              <div className="flex items-center gap-3 py-3 mt-2 first:mt-0">
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)",
                  }}
                />
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full"
                  style={{
                    color: "#8B5CF6",
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(124,58,237,0.15)",
                  }}
                >
                  {entry.date} — DAY {entry.day}
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)",
                  }}
                />
              </div>
            )}
            <div
              className="flex items-start gap-3 py-2 px-2 rounded-lg hover:bg-white/[0.02] transition-all group"
              style={{
                animation: "logSlideIn 0.3s ease-out forwards",
              }}
            >
              <span className="font-mono text-[11px] text-text-muted w-12 flex-shrink-0 pt-0.5 text-right">
                {entry.time}
              </span>
              <span className="text-sm flex-shrink-0 pt-0.5">{agent.emoji}</span>
              <span
                className="font-mono text-[11px] font-bold w-14 flex-shrink-0 pt-0.5 tracking-wide"
                style={{ color: agent.color }}
              >
                {entry.agent}
              </span>
              <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors leading-relaxed">
                {entry.action}
              </span>
            </div>
          </div>
        );
      })}

      {/* Blinking cursor at bottom */}
      <div className="flex items-center gap-3 py-2.5 px-2 mt-2">
        <span className="font-mono text-[11px] text-text-muted w-12 flex-shrink-0 text-right">
          now
        </span>
        <span className="text-sm flex-shrink-0">👁️</span>
        <span
          className="font-mono text-[11px] font-bold w-14 flex-shrink-0 tracking-wide"
          style={{ color: "#8B5CF6" }}
        >
          EVE
        </span>
        <span className="font-mono text-sm text-text-muted">
          awaiting next directive
          <span className="inline-block w-2 h-4 ml-1 bg-violet-400 animate-cursor-blink align-middle" />
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN DASHBOARD
   ═══════════════════════════════════════════ */

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState("");
  const [uptime, setUptime] = useState("");
  const heroText = useTypingEffect("EVE OS MISSION CONTROL", 50, 300);
  const revealRef = useReveal();

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      // Uptime from March 28
      const start = new Date("2025-03-28T09:00:00");
      const diff = now.getTime() - start.getTime();
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      setUptime(`${days}d ${hours}h ${minutes}m`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* ===== BACKGROUND ===== */}
      <div className="fixed inset-0 dot-grid pointer-events-none" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>

      {/* ===== LIVE INDICATOR (floating) ===== */}
      <div className="fixed top-20 right-4 sm:right-8 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[11px] tracking-widest uppercase"
        style={{
          background: "rgba(6, 6, 14, 0.8)",
          border: "1px solid rgba(239, 68, 68, 0.3)",
          backdropFilter: "blur(12px)",
        }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
        <span style={{ color: "#EF4444" }}>LIVE</span>
      </div>

      {/* ===== NAVIGATION ===== */}
      <nav
        className="fixed top-0 w-full z-50 border-b border-border/30 backdrop-blur-2xl"
        style={{ background: "rgba(6, 6, 14, 0.7)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-sm font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                E
              </div>
              <span
                className="font-semibold text-lg tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                EVE OS
              </span>
            </Link>
            <span className="text-text-muted mx-2">/</span>
            <span className="font-mono text-sm text-cyan tracking-wide">DASHBOARD</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono text-xs text-text-muted">
              SYS.TIME {currentTime}
            </span>
            <Link
              href="/"
              className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium text-text-secondary"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO / HEADER ===== */}
      <section className="pt-28 pb-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-2">
            <div>
              <p className="font-mono text-xs text-text-muted tracking-[0.3em] uppercase mb-3">
                SYSTEM STATUS: <span className="text-emerald-400">OPERATIONAL</span>
              </p>
              <h1
                className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="gradient-text-hero">{heroText}</span>
                <span className="inline-block w-1 h-8 sm:h-12 ml-1 bg-violet-400 animate-cursor-blink align-middle" />
              </h1>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-1">
              <span className="font-mono text-xs text-text-muted">
                UPTIME: <span className="text-emerald-400">{uptime}</span>
              </span>
              <span className="font-mono text-xs text-text-muted">
                SINCE: <span className="text-text-secondary">2025-03-28 09:00 UTC</span>
              </span>
            </div>
          </div>
          <div
            className="h-px w-full mt-6"
            style={{
              background:
                "linear-gradient(90deg, rgba(124,58,237,0.5), rgba(6,182,212,0.3), transparent)",
            }}
          />
        </div>
      </section>

      {/* ===== STATS CARDS ===== */}
      <section className="px-4 sm:px-8 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-xl p-5 sm:p-6 transition-all hover:scale-[1.02]"
              style={{
                background: "rgba(12, 12, 29, 0.6)",
                border: `1px solid ${stat.color}20`,
                backdropFilter: "blur(12px)",
                animationDelay: `${i * 100}ms`,
              }}
            >
              {/* Glow line at top */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
                }}
              />
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{stat.icon}</span>
                <span
                  className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-md"
                  style={{
                    color: stat.color,
                    background: `${stat.color}10`,
                    border: `1px solid ${stat.color}20`,
                  }}
                >
                  LIVE
                </span>
              </div>
              <p
                className="text-3xl sm:text-4xl font-bold tracking-tight mb-1"
                style={{ fontFamily: "var(--font-display)", color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="font-mono text-xs text-text-muted tracking-wide uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== MAIN GRID: Activity Log + Agent Status ===== */}
      <section className="px-4 sm:px-8 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── Activity Log (2/3 width) ── */}
          <div className="lg:col-span-2">
            <div
              className="terminal-feed overflow-hidden"
              style={{ border: "1px solid rgba(124,58,237,0.2)" }}
            >
              {/* Terminal header */}
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: "#FF5F56" }} />
                <div className="terminal-dot" style={{ background: "#FFBD2E" }} />
                <div className="terminal-dot" style={{ background: "#27C93F" }} />
                <span className="ml-3 font-mono text-xs text-text-muted">
                  eveos-ops — activity log
                </span>
                <span className="ml-auto font-mono text-xs text-text-muted flex items-center gap-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                  </span>
                  {currentTime}
                </span>
              </div>

              {/* Log entries */}
              <AnimatedLogFeed entries={activityLog} />
            </div>
          </div>

          {/* ── Right Sidebar ── */}
          <div className="space-y-6">
            {/* Agent Status Panel */}
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: "rgba(6, 6, 14, 0.8)",
                border: "1px solid rgba(30, 30, 58, 0.6)",
              }}
            >
              <div
                className="px-5 py-3 font-mono text-xs tracking-[0.15em] uppercase text-text-muted flex items-center justify-between"
                style={{ borderBottom: "1px solid rgba(30, 30, 58, 0.6)" }}
              >
                <span>Agent Status</span>
                <span className="text-emerald-400">5/5 online</span>
              </div>
              <div className="p-4 space-y-3">
                {agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-white/[0.02]"
                    style={{ border: "1px solid rgba(30, 30, 58, 0.3)" }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                      style={{
                        background: `${agent.color}15`,
                        border: `1px solid ${agent.color}30`,
                      }}
                    >
                      {agent.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-sm font-bold tracking-wide"
                          style={{ color: agent.color }}
                        >
                          {agent.name}
                        </span>
                        <span className="font-mono text-[9px] text-text-muted tracking-wider">
                          {agent.tag}
                        </span>
                      </div>
                      <p className="text-[11px] text-text-muted">{agent.role}</p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{
                          background: "#10B981",
                          boxShadow: "0 0 8px rgba(16, 185, 129, 0.6)",
                        }}
                      />
                      <span className="font-mono text-[10px] text-emerald-400 tracking-wider">
                        ONLINE
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Day Summary Cards */}
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: "rgba(6, 6, 14, 0.8)",
                border: "1px solid rgba(30, 30, 58, 0.6)",
              }}
            >
              <div
                className="px-5 py-3 font-mono text-xs tracking-[0.15em] uppercase text-text-muted"
                style={{ borderBottom: "1px solid rgba(30, 30, 58, 0.6)" }}
              >
                Daily Breakdown
              </div>
              <div className="p-4 space-y-3">
                {[
                  { day: 1, date: "Mar 28", tasks: 4, label: "System Launch" },
                  { day: 2, date: "Mar 29", tasks: 4, label: "Content Pipeline" },
                  { day: 3, date: "Mar 30", tasks: 4, label: "Q2 Kickoff" },
                  { day: 4, date: "Mar 31", tasks: 7, label: "Full Operations" },
                ].map((d) => (
                  <div
                    key={d.day}
                    className="flex items-center gap-3 p-3 rounded-lg"
                    style={{
                      background: "rgba(124,58,237,0.04)",
                      border: "1px solid rgba(124,58,237,0.08)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm font-bold flex-shrink-0"
                      style={{
                        background: "rgba(124,58,237,0.1)",
                        color: "#A78BFA",
                        border: "1px solid rgba(124,58,237,0.2)",
                      }}
                    >
                      D{d.day}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary">{d.label}</p>
                      <p className="font-mono text-[11px] text-text-muted">{d.date}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-mono text-lg font-bold" style={{ color: "#8B5CF6" }}>
                        {d.tasks}
                      </p>
                      <p className="font-mono text-[9px] text-text-muted tracking-wider">TASKS</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Info */}
            <div
              className="rounded-xl p-4"
              style={{
                background: "rgba(6, 6, 14, 0.8)",
                border: "1px solid rgba(30, 30, 58, 0.6)",
              }}
            >
              <div className="space-y-2 font-mono text-[11px]">
                {[
                  ["SYS.VERSION", "EVE OS v0.4.0"],
                  ["SYS.PLATFORM", "Claude + Next.js"],
                  ["SYS.INFRA", "Hetzner + Vercel"],
                  ["SYS.COMMS", "Telegram Bot API"],
                  ["SYS.STATUS", "ALL SYSTEMS NOMINAL"],
                ].map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-text-muted">{key}</span>
                    <span
                      className={
                        key === "SYS.STATUS"
                          ? "text-emerald-400"
                          : "text-text-secondary"
                      }
                    >
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TIMELINE SECTION ===== */}
      <section className="px-4 sm:px-8 py-12" ref={revealRef}>
        <div className="max-w-7xl mx-auto">
          <div className="section-divider mb-12" />
          <h2
            className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] mb-10 text-center"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="gradient-text-subtle">Operations Timeline</span>
          </h2>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div
              className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent, rgba(124,58,237,0.4), rgba(6,182,212,0.3), transparent)",
              }}
            />

            {[
              {
                day: 1,
                date: "March 28",
                title: "System Genesis",
                items: [
                  { agent: "EVE" as AgentName, text: "Agent system stood up and went live" },
                  { agent: "EVE" as AgentName, text: "3 tasks assigned to pipeline" },
                  { agent: "MUSE" as AgentName, text: "Beta user DMs sent to 6 users" },
                  { agent: "MUSE" as AgentName, text: "Editor SOP drafted for Pulluphoops" },
                ],
              },
              {
                day: 2,
                date: "March 29",
                title: "Content Pipeline",
                items: [
                  { agent: "MUSE" as AgentName, text: "Caption Studio X thread written & scored" },
                  { agent: "CIPHER" as AgentName, text: "Editor job post finalized" },
                  { agent: "ATLAS" as AgentName, text: "Q1 retrospective initiated" },
                ],
              },
              {
                day: 3,
                date: "March 30",
                title: "Q2 Day 1 — Launch",
                items: [
                  { agent: "EVE" as AgentName, text: "Morning briefing — 3 priorities set" },
                  { agent: "ATLAS" as AgentName, text: "Brutally honest Q1 retrospective delivered" },
                  { agent: "CIPHER" as AgentName, text: "Landing page v1 deployed to production" },
                  { agent: "MUSE" as AgentName, text: "3 tweet threads drafted for @eveosdev" },
                ],
              },
              {
                day: 4,
                date: "March 31",
                title: "Full Operations",
                items: [
                  { agent: "EVE" as AgentName, text: "Morning briefing — weekly review" },
                  { agent: "CIPHER" as AgentName, text: "Landing page v2 premium redesign shipped" },
                  { agent: "ATLAS" as AgentName, text: "X engagement pattern analysis" },
                  { agent: "CIPHER" as AgentName, text: "Google APIs + email + Twitter integration" },
                  { agent: "MUSE" as AgentName, text: "240 TikTok links sourced for YouTube shorts" },
                  { agent: "LUMEN" as AgentName, text: "12 thumbnail variants for A/B testing" },
                  { agent: "ATLAS" as AgentName, text: "Weekly growth report compiled" },
                ],
              },
            ].map((day, dayIdx) => (
              <div
                key={day.day}
                className={`relative flex flex-col sm:flex-row gap-6 sm:gap-12 mb-12 ${
                  dayIdx % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Dot on timeline */}
                <div
                  className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 z-10"
                  style={{
                    background: "#8B5CF6",
                    boxShadow: "0 0 12px rgba(139, 92, 246, 0.6), 0 0 24px rgba(139, 92, 246, 0.2)",
                    top: "1.5rem",
                  }}
                />

                {/* Content card */}
                <div
                  className={`ml-10 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    dayIdx % 2 === 0 ? "sm:text-right sm:pr-8" : "sm:text-left sm:pl-8"
                  }`}
                >
                  <span className="font-mono text-xs text-text-muted tracking-[0.2em] uppercase">
                    {day.date} — Day {day.day}
                  </span>
                  <h3
                    className="text-xl font-bold mt-1 mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {day.title}
                  </h3>
                  <div className="space-y-2">
                    {day.items.map((item, j) => {
                      const a = agentMap[item.agent];
                      return (
                        <div
                          key={j}
                          className={`flex items-start gap-2 text-sm ${
                            dayIdx % 2 === 0
                              ? "sm:flex-row-reverse sm:text-right"
                              : ""
                          }`}
                        >
                          <span className="flex-shrink-0">{a.emoji}</span>
                          <span className="text-text-secondary">
                            <span
                              className="font-mono text-[11px] font-bold mr-1"
                              style={{ color: a.color }}
                            >
                              {item.agent}
                            </span>
                            {item.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="px-4 sm:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-divider mb-8" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-[10px] font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                E
              </div>
              <span className="font-mono text-xs text-text-muted">
                EVE OS Mission Control — Built by{" "}
                <a
                  href="https://x.com/theograeser"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-violet-400 transition-colors"
                >
                  @theograeser
                </a>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://x.com/eveosdev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-text-primary transition-colors text-sm"
              >
                𝕏 @eveosdev
              </a>
              <Link href="/" className="text-text-muted hover:text-violet-400 transition-colors text-sm">
                eveos.dev
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

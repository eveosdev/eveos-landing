"use client";

import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const agents = [
  {
    name: "EVE",
    role: "Chief of Staff",
    emoji: "👁️",
    class: "agent-card-eve",
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-600",
    textColor: "text-violet-400",
    capabilities: [
      "Orchestrates all 5 agents autonomously",
      "Runs daily briefings at 7 AM",
      "Manages priorities, calendar & cron jobs",
    ],
    tag: "COORDINATOR",
  },
  {
    name: "MUSE",
    role: "Writer",
    emoji: "✍️",
    class: "agent-card-muse",
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-600",
    textColor: "text-pink-400",
    capabilities: [
      "Writes in YOUR voice — trained on your content",
      "Scripts, tweets, newsletters, captions",
      "Adapts tone for every platform",
    ],
    tag: "CONTENT",
  },
  {
    name: "CIPHER",
    role: "Builder",
    emoji: "⚡",
    class: "agent-card-cipher",
    color: "#06B6D4",
    gradient: "from-cyan-500 to-blue-600",
    textColor: "text-cyan-400",
    capabilities: [
      "Full-stack development & deployment",
      "API integrations & automations",
      "Debugging, shipping, infrastructure",
    ],
    tag: "ENGINEERING",
  },
  {
    name: "LUMEN",
    role: "Visual Editor",
    emoji: "🎬",
    class: "agent-card-lumen",
    color: "#F59E0B",
    gradient: "from-amber-500 to-orange-600",
    textColor: "text-amber-400",
    capabilities: [
      "Video editing & post-production",
      "Thumbnails & graphic design",
      "Thinks in frames and compositions",
    ],
    tag: "VISUAL",
  },
  {
    name: "ATLAS",
    role: "Analyst",
    emoji: "📊",
    class: "agent-card-atlas",
    color: "#10B981",
    gradient: "from-emerald-500 to-green-600",
    textColor: "text-emerald-400",
    capabilities: [
      "Growth analytics & content performance",
      "Competitive intelligence & trends",
      "Data-driven strategy recommendations",
    ],
    tag: "INTELLIGENCE",
  },
];

const steps = [
  {
    number: "01",
    title: "Message",
    description: "Tell EVE what you need via Telegram — voice or text. Like texting your COO.",
    icon: "💬",
  },
  {
    number: "02",
    title: "Delegate",
    description: "EVE breaks it down and assigns the right agent. MUSE writes, CIPHER builds, LUMEN edits.",
    icon: "⚡",
  },
  {
    number: "03",
    title: "Ship",
    description: "Work gets done autonomously. Review, approve, and ship — all from your phone.",
    icon: "🚀",
  },
];

const activityFeed = [
  { agent: "CIPHER", action: "deployed EVE OS landing page v2 to production", time: "Just now", color: "#06B6D4" },
  { agent: "MUSE", action: "drafted 3 tweet threads for @eveosdev launch", time: "2h ago", color: "#EC4899" },
  { agent: "EVE", action: "ran morning briefing — set 4 priorities for today", time: "07:00", color: "#8B5CF6" },
  { agent: "ATLAS", action: "analyzed X engagement — identified top content patterns", time: "Yesterday", color: "#10B981" },
  { agent: "CIPHER", action: "set up Google APIs, email integration, Twitter posting", time: "Yesterday", color: "#06B6D4" },
  { agent: "MUSE", action: "sourced 240 TikTok edit links for 26 YouTube shorts", time: "This week", color: "#EC4899" },
  { agent: "LUMEN", action: "generated 12 thumbnail variants for A/B testing", time: "This week", color: "#F59E0B" },
  { agent: "ATLAS", action: "compiled weekly growth report — engagement up 34%", time: "This week", color: "#10B981" },
];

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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function RevealDiv({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════ */

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* ===== BACKGROUND LAYERS ===== */}
      <div className="fixed inset-0 dot-grid pointer-events-none" />
      <div className="fixed inset-0 pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* ===== NAVIGATION ===== */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/30 backdrop-blur-2xl" style={{ background: 'rgba(6, 6, 14, 0.7)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-sm font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              E
            </div>
            <span className="font-semibold text-lg tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>EVE OS</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 ml-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-wider uppercase" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
              </span>
              Live
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="/dashboard" className="text-text-secondary hover:text-cyan transition-colors text-sm font-medium font-mono tracking-wide">
              Dashboard
            </a>
            <a href="https://x.com/eveosdev" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">
              𝕏
            </a>
            <a href="#early-access" className="btn-primary px-5 py-2 rounded-lg text-sm font-medium text-white">
              <span>Get Access</span>
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-8 gradient-mesh scan-line overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10 pt-16">
          {/* Status Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10" style={{ background: 'rgba(124, 58, 237, 0.08)', border: '1px solid rgba(124, 58, 237, 0.15)' }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400"></span>
            </span>
            <span className="text-sm text-text-secondary font-medium">5 agents running autonomously</span>
            <span className="text-text-muted font-mono text-xs">{currentTime}</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up-delay-1 text-[3.5rem] sm:text-[5.5rem] lg:text-[7rem] xl:text-[8rem] font-bold leading-[0.9] mb-8 tracking-[-0.04em]" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="gradient-text-hero">Your brand.</span>
            <br />
            <span className="text-text-primary">Running itself.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up-delay-2 text-lg sm:text-xl lg:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            An autonomous AI agent team that operates your personal brand —
            content, code, analytics, video — while you focus on creating.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#early-access" className="btn-primary px-10 py-4 rounded-xl text-base font-semibold text-white w-full sm:w-auto">
              <span>Get Early Access →</span>
            </a>
            <a href="#how-it-works" className="btn-secondary px-10 py-4 rounded-xl text-base font-medium text-text-secondary w-full sm:w-auto">
              How It Works
            </a>
          </div>

          {/* Built by line */}
          <div className="animate-fade-in-up-delay-4 mt-16 flex items-center justify-center gap-6 text-sm text-text-muted">
            <a href="https://x.com/theograeser" target="_blank" rel="noopener noreferrer" className="hover:text-text-secondary transition-colors">
              Built by <span className="text-text-secondary font-medium">@theograeser</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-border-light" />
            <span>5 specialized agents</span>
            <span className="w-1 h-1 rounded-full bg-border-light" />
            <span className="text-emerald-400/70">● Running 24/7</span>
          </div>
        </div>
      </section>

      {/* ===== AGENT TEAM ===== */}
      <section className="py-24 sm:py-40 px-4 sm:px-8 relative" id="team">
        <div className="section-divider mb-24 sm:mb-40" />
        <div className="max-w-7xl mx-auto">
          <RevealDiv className="text-center mb-20">
            <p className="text-cyan font-mono text-sm tracking-[0.2em] uppercase mb-4">The Team</p>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Five agents. <span className="gradient-text-subtle">One system.</span>
            </h2>
            <p className="text-text-secondary text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Each agent has their own role, skills, and personality. Specialized. Coordinated. Autonomous.
            </p>
          </RevealDiv>

          {/* Agent Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {agents.map((agent, i) => (
              <RevealDiv
                key={agent.name}
                delay={i * 100}
                className={`agent-card ${agent.class} p-7 sm:p-8 ${i === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}
              >
                {/* Top: Agent identity */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center text-2xl shadow-lg`}
                      style={{ boxShadow: `0 8px 30px ${agent.color}33` }}>
                      {agent.emoji}
                    </div>
                    <div>
                      <h3 className="font-bold text-2xl tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>{agent.name}</h3>
                      <p className="text-text-muted text-sm font-medium">{agent.role}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-md" style={{ color: agent.color, background: `${agent.color}10`, border: `1px solid ${agent.color}20` }}>
                    {agent.tag}
                  </span>
                </div>

                {/* Capabilities */}
                <div className="space-y-3 mb-6">
                  {agent.capabilities.map((cap, j) => (
                    <div key={j} className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed">
                      <span className="mt-0.5 flex-shrink-0" style={{ color: agent.color }}>▸</span>
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom: System tag */}
                <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                  <p className="font-mono text-[11px] text-text-muted tracking-wide">SYS.AGENT.{agent.tag}</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: agent.color, boxShadow: `0 0 6px ${agent.color}` }} />
                    <span className="font-mono text-[10px] text-text-muted">ONLINE</span>
                  </div>
                </div>

                {/* Bottom glow line */}
                <div className="status-line" style={{ background: `linear-gradient(90deg, transparent, ${agent.color}, transparent)` }} />
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 sm:py-40 px-4 sm:px-8 relative" id="how-it-works">
        <div className="section-divider mb-24 sm:mb-40" />
        <div className="max-w-6xl mx-auto">
          <RevealDiv className="text-center mb-20">
            <p className="text-cyan font-mono text-sm tracking-[0.2em] uppercase mb-4">How It Works</p>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Three steps. <span className="gradient-text-subtle">That&apos;s it.</span>
            </h2>
            <p className="text-text-secondary text-lg sm:text-xl max-w-xl mx-auto">
              No complex setup. No learning curve. Just message EVE like you&apos;d text a colleague.
            </p>
          </RevealDiv>

          {/* Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-0 relative">
            {/* Connector line (desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-[16.67%] right-[16.67%] h-px" style={{ background: 'linear-gradient(90deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3), rgba(124,58,237,0.3))' }} />

            {steps.map((step, i) => (
              <RevealDiv key={step.number} delay={i * 150} className="relative">
                <div className="glass-card rounded-2xl p-8 sm:p-10 text-center relative z-10">
                  {/* Step number */}
                  <div className="font-mono text-6xl sm:text-7xl font-bold mb-6 tracking-tight" style={{ color: 'rgba(124, 58, 237, 0.15)', fontFamily: 'var(--font-display)' }}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="text-4xl mb-5">{step.icon}</div>

                  {/* Content */}
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>{step.title}</h3>
                  <p className="text-text-secondary leading-relaxed text-base">{step.description}</p>
                </div>

                {/* Arrow between steps (desktop) */}
                {i < 2 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 z-20 w-6 h-6 items-center justify-center text-accent">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </RevealDiv>
            ))}
          </div>

          {/* Pipeline summary */}
          <RevealDiv delay={500} className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-mono text-sm" style={{ background: 'rgba(124, 58, 237, 0.06)', border: '1px solid rgba(124, 58, 237, 0.12)' }}>
              <span className="text-text-muted">Message</span>
              <span className="text-accent">→</span>
              <span className="text-text-muted">Delegate</span>
              <span className="text-accent">→</span>
              <span className="text-text-muted">Ship</span>
              <span className="text-text-muted ml-2">|</span>
              <span className="text-emerald-400 ml-2">All from your phone</span>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ===== ACTIVITY FEED (Terminal Style) ===== */}
      <section className="py-24 sm:py-40 px-4 sm:px-8 relative">
        <div className="section-divider mb-24 sm:mb-40" />
        <div className="max-w-4xl mx-auto">
          <RevealDiv className="text-center mb-16">
            <p className="text-cyan font-mono text-sm tracking-[0.2em] uppercase mb-4">Proof of Work</p>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              What EVE <span className="gradient-text-subtle">shipped today.</span>
            </h2>
            <p className="text-text-secondary text-lg sm:text-xl max-w-xl mx-auto">
              Real tasks. Real results. Not a demo — this is what EVE OS actually does.
            </p>
          </RevealDiv>

          <RevealDiv delay={200}>
            <div className="terminal-feed overflow-hidden">
              {/* Terminal header */}
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#FF5F56' }} />
                <div className="terminal-dot" style={{ background: '#FFBD2E' }} />
                <div className="terminal-dot" style={{ background: '#27C93F' }} />
                <span className="ml-3 font-mono text-xs text-text-muted">eveos-activity — bash</span>
                <span className="ml-auto font-mono text-xs text-text-muted">{currentTime}</span>
              </div>

              {/* Feed entries */}
              <div className="p-4 sm:p-6 space-y-0">
                {activityFeed.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 py-2.5 px-2 rounded-lg hover:bg-white/[0.02] transition-colors group">
                    <span className="font-mono text-xs text-text-muted w-20 flex-shrink-0 pt-0.5">{item.time}</span>
                    <span className="font-mono text-xs font-semibold w-16 flex-shrink-0 pt-0.5" style={{ color: item.color }}>{item.agent}</span>
                    <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors">{item.action}</span>
                  </div>
                ))}
                {/* Blinking cursor */}
                <div className="flex items-center gap-3 py-2.5 px-2">
                  <span className="font-mono text-xs text-text-muted w-20 flex-shrink-0">Now</span>
                  <span className="font-mono text-xs font-semibold w-16 flex-shrink-0" style={{ color: '#8B5CF6' }}>EVE</span>
                  <span className="font-mono text-sm text-text-muted">
                    waiting for next task<span className="animate-pulse ml-0.5">▊</span>
                  </span>
                </div>
              </div>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ===== WHY EVE OS ===== */}
      <section className="py-24 sm:py-40 px-4 sm:px-8 relative">
        <div className="section-divider mb-24 sm:mb-40" />
        <div className="max-w-6xl mx-auto">
          <RevealDiv className="text-center mb-20">
            <p className="text-cyan font-mono text-sm tracking-[0.2em] uppercase mb-4">Why EVE OS</p>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em]" style={{ fontFamily: 'var(--font-display)' }}>
              Built different.
            </h2>
          </RevealDiv>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: "A team, not a chatbot",
                desc: "5 specialized agents beat one generalist. Every time. Each agent masters their domain.",
                icon: "👥",
                accent: "#8B5CF6",
              },
              {
                title: "Runs on Telegram",
                desc: "Control everything from your phone. Voice or text. No dashboard to learn — just message EVE.",
                icon: "📱",
                accent: "#06B6D4",
              },
              {
                title: "Your voice, not AI slop",
                desc: "MUSE is trained on YOUR content. Your style, your tone, your personality. Authentic output.",
                icon: "🎯",
                accent: "#EC4899",
              },
              {
                title: "24/7 autonomous ops",
                desc: "Cron jobs, scheduled tasks, proactive monitoring. Your brand runs while you sleep.",
                icon: "⚡",
                accent: "#F59E0B",
              },
            ].map((item, i) => (
              <RevealDiv key={item.title} delay={i * 100}>
                <div className="glass-card rounded-2xl p-7 sm:p-8 group cursor-default h-full">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${item.accent}10`, border: `1px solid ${item.accent}20` }}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2 tracking-tight group-hover:text-white transition-colors" style={{ fontFamily: 'var(--font-display)' }}>{item.title}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 sm:py-40 px-4 sm:px-8 relative" id="early-access">
        <div className="section-divider mb-24 sm:mb-40" />
        <div className="max-w-3xl mx-auto">
          <RevealDiv>
            <div className="relative rounded-3xl overflow-hidden" style={{ background: 'rgba(12, 12, 29, 0.6)', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
              {/* Background effects */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]" style={{ background: 'radial-gradient(ellipse, rgba(124, 58, 237, 0.12) 0%, transparent 70%)' }} />
                <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px]" style={{ background: 'radial-gradient(ellipse, rgba(6, 182, 212, 0.06) 0%, transparent 70%)' }} />
              </div>

              <div className="relative p-8 sm:p-16 text-center">
                {/* Logo mark */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-3xl mx-auto mb-8 shadow-lg" style={{ boxShadow: '0 8px 40px rgba(124, 58, 237, 0.3)' }}>
                  👁️
                </div>

                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  Get early access.
                </h2>
                <p className="text-text-secondary text-lg sm:text-xl mb-10 max-w-lg mx-auto leading-relaxed">
                  Be the first to get EVE OS running your brand. Limited spots for the beta.
                </p>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="glow-input flex-1 px-5 py-4 rounded-xl text-sm font-medium bg-background/80 border border-border-light text-text-primary placeholder:text-text-muted focus:outline-none transition-all"
                    />
                    <button
                      type="submit"
                      className="btn-primary px-8 py-4 rounded-xl text-sm font-semibold text-white whitespace-nowrap"
                    >
                      <span>Join Waitlist →</span>
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-center gap-3 py-4 px-6 rounded-xl mx-auto" style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', maxWidth: '400px' }}>
                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium text-emerald-400">You&apos;re in. EVE will be in touch.</span>
                  </div>
                )}

                <p className="text-text-muted text-xs mt-6 font-mono tracking-wide">NO SPAM — EARLY ACCESS UPDATES ONLY</p>
              </div>
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-10 px-4 sm:px-8">
        <div className="section-divider mb-10" />
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-[10px] font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              E
            </div>
            <span className="text-sm text-text-muted">
              EVE OS — Built by agents, for humans
            </span>
          </div>
          <div className="flex items-center gap-8 text-sm">
            <a href="https://x.com/eveosdev" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors font-medium">
              @eveosdev
            </a>
            <a href="https://x.com/theograeser" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors font-medium">
              @theograeser
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

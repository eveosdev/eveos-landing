"use client";

import { useState } from "react";

const agents = [
  {
    name: "EVE",
    role: "Chief of Staff",
    emoji: "👁️",
    color: "from-violet-500 to-purple-600",
    borderColor: "hover:border-violet-500",
    glowColor: "group-hover:shadow-violet-500/20",
    description:
      "Runs operations, prioritizes tasks, coordinates the team. Your AI COO who never sleeps.",
  },
  {
    name: "MUSE",
    role: "Writer",
    emoji: "✍️",
    color: "from-pink-500 to-rose-600",
    borderColor: "hover:border-pink-500",
    glowColor: "group-hover:shadow-pink-500/20",
    description:
      "Writes in YOUR voice. Scripts, tweets, newsletters, captions. Trained on your content.",
  },
  {
    name: "CIPHER",
    role: "Builder",
    emoji: "⚡",
    color: "from-cyan-500 to-blue-600",
    borderColor: "hover:border-cyan-500",
    glowColor: "group-hover:shadow-cyan-500/20",
    description:
      "Codes, ships, debugs. Websites, automations, product development. Full-stack agent.",
  },
  {
    name: "LUMEN",
    role: "Visual Editor",
    emoji: "🎬",
    color: "from-amber-500 to-orange-600",
    borderColor: "hover:border-amber-500",
    glowColor: "group-hover:shadow-amber-500/20",
    description:
      "Video editing, thumbnails, graphics. Thinks in frames and compositions.",
  },
  {
    name: "ATLAS",
    role: "Analyst",
    emoji: "📊",
    color: "from-emerald-500 to-green-600",
    borderColor: "hover:border-emerald-500",
    glowColor: "group-hover:shadow-emerald-500/20",
    description:
      "Growth analysis, content performance, competitive intel. Data-driven decisions.",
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
    description:
      "EVE breaks it down and assigns the right agent. MUSE writes, CIPHER builds, LUMEN edits.",
    icon: "🔀",
  },
  {
    number: "03",
    title: "Ship",
    description:
      "Work gets done autonomously. Review, approve, and ship — all from your phone.",
    icon: "🚀",
  },
];

const accomplishments = [
  {
    action: "CIPHER deployed the EVE OS landing page to production",
    time: "Just now",
    agent: "CIPHER",
  },
  {
    action: "MUSE drafted 3 tweet threads for @eveosdev launch",
    time: "2 hours ago",
    agent: "MUSE",
  },
  {
    action: "EVE ran the morning briefing and set daily priorities",
    time: "7:00 AM",
    agent: "EVE",
  },
  {
    action: "ATLAS analyzed X engagement and identified top-performing content patterns",
    time: "Yesterday",
    agent: "ATLAS",
  },
  {
    action: "CIPHER set up Google APIs, email integration, and Twitter posting",
    time: "Yesterday",
    agent: "CIPHER",
  },
  {
    action: "MUSE sourced 240 TikTok edit links for 26 YouTube shorts",
    time: "This week",
    agent: "MUSE",
  },
];

const agentColors: Record<string, string> = {
  EVE: "text-violet-400",
  MUSE: "text-pink-400",
  CIPHER: "text-cyan-400",
  LUMEN: "text-amber-400",
  ATLAS: "text-emerald-400",
};

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      {/* Radial gradient overlay */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.08), transparent)'
      }} />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 backdrop-blur-xl bg-background/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">👁️</span>
            <span className="font-semibold text-lg tracking-tight">EVE OS</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/eveosdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-text-primary transition-colors text-sm"
            >
              @eveosdev
            </a>
            <a
              href="#early-access"
              className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white"
            >
              Get Early Access
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-light bg-surface/50 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-sm text-text-secondary">Live and running autonomously</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up-delay-1 text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6">
            <span className="gradient-text">Your brand.</span>
            <br />
            <span className="text-text-primary">Running itself.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up-delay-2 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
            EVE OS is an autonomous AI agent team that runs your personal brand — content, outreach, analytics, and product — while you focus on creating.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#early-access"
              className="btn-primary px-8 py-3.5 rounded-xl text-base font-medium text-white w-full sm:w-auto"
            >
              Get Early Access →
            </a>
            <a
              href="#how-it-works"
              className="btn-secondary px-8 py-3.5 rounded-xl text-base font-medium text-text-secondary w-full sm:w-auto"
            >
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="border-y border-border/50 bg-surface/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-sm">
            <a
              href="https://x.com/theograeser"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <span className="text-text-muted">Built by</span>
              <span className="font-medium text-text-primary">@theograeser</span>
            </a>
            <div className="hidden sm:block w-px h-4 bg-border-light" />
            <a
              href="https://x.com/eveosdev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <span className="text-text-muted">Live on 𝕏</span>
              <span className="font-medium text-text-primary">@eveosdev</span>
            </a>
            <div className="hidden sm:block w-px h-4 bg-border-light" />
            <div className="flex items-center gap-2 text-text-secondary">
              <span className="text-text-muted">Agents</span>
              <span className="font-medium text-text-primary">5 specialized</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-border-light" />
            <div className="flex items-center gap-2 text-text-secondary">
              <span className="text-text-muted">Status</span>
              <span className="font-medium text-emerald-400">● Running 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Team Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6" id="team">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">The Team</p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Not one AI. <span className="gradient-text-subtle">A whole team.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              Five specialized agents, each with their own role, skills, and personality. Coordinated. Autonomous. Yours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* EVE - featured card, spans full width on mobile */}
            <div className="group agent-card rounded-2xl p-6 sm:p-8 bg-surface/50 backdrop-blur-sm sm:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agents[0].color} flex items-center justify-center text-2xl`}>
                    {agents[0].emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{agents[0].name}</h3>
                    <p className="text-text-muted text-sm">{agents[0].role}</p>
                  </div>
                </div>
                <p className="text-text-secondary leading-relaxed mb-6">
                  {agents[0].description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <span className="text-accent">▸</span> Coordinates all agents
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <span className="text-accent">▸</span> Runs daily briefings at 7am
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <span className="text-accent">▸</span> Manages priorities & calendar
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <span className="text-accent">▸</span> Available via Telegram 24/7
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-border/50">
                <p className="text-xs text-text-muted font-mono">SYS.AGENT.COORDINATOR</p>
              </div>
            </div>

            {/* Other agents */}
            {agents.slice(1).map((agent) => (
              <div
                key={agent.name}
                className="group agent-card rounded-2xl p-6 bg-surface/50 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center text-xl`}>
                    {agent.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{agent.name}</h3>
                    <p className="text-text-muted text-sm">{agent.role}</p>
                  </div>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {agent.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 border-t border-border/50" id="how-it-works">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">How It Works</p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Three steps. <span className="gradient-text-subtle">That&apos;s it.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              No complex setup. No learning curve. Just message EVE like you&apos;d text a colleague.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center md:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-border mb-5 text-3xl">
                  {step.icon}
                </div>
                <div className="text-accent font-mono text-sm mb-2">{step.number}</div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-text-secondary leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Visual connector on desktop */}
          <div className="hidden md:flex items-center justify-center mt-12 gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border-light to-transparent" />
            <span className="text-text-muted text-sm font-mono px-4">Message → Delegate → Ship</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border-light to-transparent" />
          </div>
        </div>
      </section>

      {/* What EVE Did Today */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 border-t border-border/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">Proof of Work</p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              What EVE <span className="gradient-text-subtle">did today.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              Real tasks. Real results. Not a demo — this is what EVE OS actually ships.
            </p>
          </div>

          <div className="space-y-1">
            {accomplishments.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-surface/50 transition-colors group"
              >
                <div className="flex-shrink-0 w-2 h-2 mt-2.5 rounded-full bg-accent/50 group-hover:bg-accent transition-colors" />
                <div className="flex-1 min-w-0">
                  <p className="text-text-primary text-sm sm:text-base leading-relaxed">
                    <span className={`font-semibold ${agentColors[item.agent]}`}>{item.agent}</span>
                    {" "}{item.action.replace(`${item.agent} `, "")}
                  </p>
                </div>
                <span className="flex-shrink-0 text-text-muted text-xs sm:text-sm font-mono whitespace-nowrap">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 border-t border-border/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">Why EVE OS</p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Built different.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Team, not a single agent",
                desc: "Specialized agents beat one generalist. Every time.",
                icon: "👥",
              },
              {
                title: "Runs on Telegram",
                desc: "Control everything from your phone. Voice or text.",
                icon: "📱",
              },
              {
                title: "Your voice, your brand",
                desc: "MUSE is trained on YOUR content. Not generic AI slop.",
                icon: "🎯",
              },
              {
                title: "24/7 operations",
                desc: "Cron jobs, scheduled tasks, proactive monitoring. Always on.",
                icon: "🔄",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-6 rounded-xl border border-border/50 bg-surface/30 hover:border-border-light transition-colors"
              >
                <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-text-secondary text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Early Access CTA */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 border-t border-border/50" id="early-access">
        <div className="max-w-2xl mx-auto text-center">
          <div className="p-8 sm:p-12 rounded-3xl border border-border bg-surface/50 backdrop-blur-sm glow-purple relative overflow-hidden">
            {/* Subtle background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />
            
            <div className="relative">
              <span className="text-4xl mb-6 block">👁️</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Get early access.
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-md mx-auto">
                Be the first to get EVE OS running your brand. Limited spots.
              </p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded-xl bg-background border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 text-sm"
                  />
                  <button
                    type="submit"
                    className="btn-primary px-6 py-3 rounded-xl text-sm font-medium text-white whitespace-nowrap"
                  >
                    Join Waitlist →
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-center gap-2 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">You&apos;re on the list. EVE will be in touch.</span>
                </div>
              )}

              <p className="text-text-muted text-xs mt-4">No spam. Just early access updates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <span>👁️</span>
            <span>EVE OS</span>
            <span className="text-border-light">·</span>
            <span>Built by agents, for humans</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a
              href="https://x.com/eveosdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-text-primary transition-colors"
            >
              𝕏 @eveosdev
            </a>
            <a
              href="https://x.com/theograeser"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-text-primary transition-colors"
            >
              @theograeser
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

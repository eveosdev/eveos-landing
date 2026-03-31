# EVE OS — Design System v2

## Aesthetic Direction
Dark, premium, futuristic but grounded. Cyberpunk meets clean SaaS.
References: linear.app, vercel.com, stripe.com, raycast.com

## Color System

### Core Palette
- **Background**: `#06060E` (near-black, blue undertone)
- **Surface**: `#0C0C1D` (cards, elevated elements)
- **Surface Light**: `#12122A` (hover states, secondary surfaces)
- **Border**: `#1E1E3A` (subtle dividers)
- **Border Light**: `#2D2D5A` (hover borders, emphasis)

### Text
- **Primary**: `#EDEDFF` (headings, body)
- **Secondary**: `#8B8BA7` (descriptions, supporting)
- **Muted**: `#4E4E6A` (captions, timestamps)

### Accent Colors
- **Primary Violet**: `#7C3AED` (main brand)
- **Violet Light**: `#A78BFA`
- **Electric Cyan**: `#06B6D4` (secondary accent)
- **Amber/Gold**: `#F59E0B` (warm callouts)

### Agent Signature Colors
| Agent  | Primary    | Glow               | Role         |
|--------|-----------|---------------------|--------------|
| EVE    | `#8B5CF6` | `rgba(139,92,246)`  | Coordinator  |
| MUSE   | `#EC4899` | `rgba(236,72,153)`  | Writer       |
| CIPHER | `#06B6D4` | `rgba(6,182,212)`   | Builder      |
| LUMEN  | `#F59E0B` | `rgba(245,158,11)`  | Video Editor |
| ATLAS  | `#10B981` | `rgba(16,185,129)`  | Analyst      |

## Typography
- **Headlines**: `Space Grotesk` (bold, wide, attention-demanding)
- **Body**: `Inter` (clean, readable)
- **Mono**: `JetBrains Mono` (terminal, technical details)
- **Hero size**: 6rem-8rem, letter-spacing: -0.04em
- **Section headings**: 3rem-4rem, letter-spacing: -0.03em

## Signature Visual Elements
1. **Gradient mesh background**: Animated radial gradients in hero (violet + cyan)
2. **Floating orbs**: Semi-transparent gradient circles that drift slowly
3. **Grid pattern**: Subtle dot grid with radial fade from center
4. **Glassmorphism cards**: backdrop-blur-xl, semi-transparent bg, 1px border
5. **Animated gradient text**: Moving gradient on headlines (background-size animation)
6. **Scan line effect**: Subtle horizontal scan line that sweeps across hero
7. **Agent cards as "character select" panels**: Vertical orientation, glow border on hover, signature color activation

## Animations
- Scroll-triggered fade-in-up (IntersectionObserver)
- Gradient text animation (background-position shift)
- Card hover: scale(1.02), border glow in agent color, shadow spread
- Pulse on LIVE badge
- Floating orbs: slow drift with CSS transforms
- Terminal typewriter effect on activity feed
- Connector line animation (draw-on effect) for How It Works

## Section Layout
1. **Hero**: Full viewport, centered. Massive gradient text. Floating orbs behind. Status badge top. Two CTA buttons.
2. **Agent Team**: 5 cards in trading-card style. EVE centered/featured. Hover activates glow in agent color.
3. **How It Works**: Horizontal pipeline with animated connectors. Step numbers as big monospace.
4. **Activity Feed**: Terminal-style with monospace, timestamps, agent-colored prefixes. Typewriter reveal.
5. **CTA**: Full-width gradient border section. Premium input with glow focus state.

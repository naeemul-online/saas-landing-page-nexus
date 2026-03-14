# Nexus — SaaS Landing Page

A production-ready, premium SaaS landing page built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — dark-mode-first design system
- **Framer Motion** — scroll and hover micro-animations
- **TypeScript** — full type safety
- **DM Sans + DM Mono** — distinctive typography pairing

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the page.

## Project Structure

```
saas-landing/
├── app/
│   ├── globals.css         # Design tokens, noise texture, utilities
│   ├── layout.tsx          # Root layout with SEO metadata
│   └── page.tsx            # Main page assembling all sections
├── components/
│   ├── ui/
│   │   ├── Button.tsx      # Reusable button with variants
│   │   ├── Badge.tsx       # Badge/pill component
│   │   └── Section.tsx     # Section + SectionHeader wrappers
│   └── sections/
│       ├── Navbar.tsx      # Sticky nav with mobile menu
│       ├── Hero.tsx        # Full-screen hero
│       ├── TrustedBy.tsx   # Auto-scrolling logo marquee
│       ├── Features.tsx    # 6-card animated feature grid
│       ├── HowItWorks.tsx  # 3-step process
│       ├── ProductPreview.tsx  # Mock dashboard
│       ├── Benefits.tsx    # Stats / results grid
│       ├── Pricing.tsx     # 3-tier table with billing toggle
│       ├── Testimonials.tsx  # Masonry quote grid
│       ├── FAQ.tsx         # Animated accordion
│       ├── FinalCTA.tsx    # Conversion CTA
│       └── Footer.tsx      # Site footer
├── lib/
│   ├── utils.ts            # cn() helper
│   └── motion.ts           # Shared Framer Motion variants
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## Design System

| Token | Value |
|-------|-------|
| Background | `#080810` |
| Surface | `#0e0e1a` |
| Border | `#1e1e2e` |
| Accent | `#7c6af7` |
| Accent Light | `#a89bf9` |

## Customization

1. **Brand** — Change `Nexus` → your name in `Navbar.tsx`, `Footer.tsx`, `layout.tsx`
2. **Colors** — Update `tailwind.config.ts` color tokens
3. **Content** — Edit copy in each section file
4. **Fonts** — Replace DM Sans import in `globals.css`

## SEO

Metadata is configured in `app/layout.tsx`. Update `title`, `description`, `keywords`, and OG tags.

## Performance

- Fonts loaded via Google Fonts with `display=swap`
- Animations use `whileInView` with `once: true` to avoid re-triggering
- All components are client components only where animations require it

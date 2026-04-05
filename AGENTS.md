# ═══════════════════════════════════════════════════════════════════════════════
# RULES.TXT — THE COMPLETE AI FRONTEND DESIGN RULEBOOK
# ═══════════════════════════════════════════════════════════════════════════════
#
# A comprehensive set of rules compiled from research across:
# - Leonxlnx/taste-skill (taste, redesign, premium, minimalist, high-agency skills)
# - Anthropic's official frontend-design skill
# - Supanova Design Skill (Korean-optimized fork)
# - Anti-Slop pattern libraries
# - Industry analysis of AI-generated design failures
#
# PURPOSE: Eliminate "AI slop" — the generic, soulless, template-like output
# that AI coding assistants produce by default due to statistical convergence
# on the most common patterns in their training data.
#
# HOW TO USE: Drop this file in your project root. Reference it in your AI
# editor (e.g. @rules.txt in Cursor, or tell Claude/Copilot to follow it).
#
# ═══════════════════════════════════════════════════════════════════════════════


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 1: TYPOGRAPHY
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Typography

- DON'T use Inter, Roboto, Arial, Open Sans, or default system fonts. These are
  the #1 fingerprint of AI-generated design. Every AI defaults to them.
- DON'T use the same font for everything. A single font family across headings,
  body, labels, and code signals zero typographic thought.
- DON'T leave letter-spacing at browser defaults for headings. Large text with
  default tracking looks loose and amateurish.
- DON'T use line-height: 1.0 or line-height: normal on body text. It creates
  cramped, unreadable paragraphs.
- DON'T use pure black (#000000) for body text. It creates harsh contrast on
  white backgrounds that strains the eye.
- DON'T use Title Case On Every Header. It's a dead giveaway of AI-generated copy.
- DON'T make the H1 scream by only using massive scale. Controlling hierarchy
  with just size alone is lazy.
- DON'T use serif fonts on dashboard/software UIs. Serifs belong in editorial
  and creative contexts, not data-dense applications.
- DON'T converge on trendy alternatives like Space Grotesk across multiple 
  generations. Swapping one default for the same "cool" font everywhere is still
  generic.
- DON'T set body text wider than 65-75 characters per line. Long lines destroy
  readability.
- DON'T use the same font-weight for headings and body. The visual hierarchy
  collapses.
- DON'T use ALL CAPS for primary headlines. Reserve uppercase only for small
  labels and tags with wide letter-spacing.

## ✅ DO THIS INSTEAD — Typography

- DO use fonts with real character: Geist, Outfit, Cabinet Grotesk, Satoshi,
  Switzer, Plus Jakarta Sans, or General Sans for body/UI.
- DO pair a distinctive serif (Instrument Serif, Playfair Display, Newsreader,
  DM Serif Display) with a clean sans-serif for editorial/creative projects.
- DO use a monospace font for meta-data, stats, timestamps, and code: Geist Mono,
  JetBrains Mono, SF Mono, or Space Mono.
- DO apply tight tracking on display headings: letter-spacing: -0.02em to -0.04em.
  This makes large text feel intentional and premium.
- DO use off-black for body text (#111111, #1A1816, #2A2724, or #2F3437) with
  line-height: 1.6 for comfortable reading.
- DO use muted gray (#787774, #6B6560) for secondary/supporting text.
- DO use sentence case for headers. It reads as natural and confident.
- DO use dramatic font size contrast: hero headlines at clamp(3rem, 7vw, 6rem),
  body at 1.05rem, labels at 0.72rem.
- DO use different letter-spacing as a semantic signal: tight (-0.01em) for
  headings, normal for body, wide (0.05em-0.12em) for labels and tags.
- DO constrain body content width to max-w-4xl or max-w-5xl (about 65ch).
- DO load fonts via Google Fonts CDN or self-host. Never rely on system fallbacks
  as the primary design choice.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 2: COLOR & PALETTE
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Color

- DON'T use purple/blue "AI gradients." This is THE most recognizable AI design
  fingerprint. Purple-to-blue hero sections, CTA buttons, and background accents
  are strictly banned.
- DON'T use neon glows, outer-glow box-shadows, or auto-glow effects. They
  scream "AI-generated."
- DON'T use oversaturated accent colors. Vibrant neons that clash with neutral
  backgrounds look cheap and unintentional.
- DON'T use pure white (#FFFFFF) backgrounds everywhere. They feel sterile and
  clinical without warmth.
- DON'T use more than one accent color per page. Multiple accent colors create
  visual chaos and dilute emphasis.
- DON'T use gradient text (text-fill gradients) on large headers. It's an
  overused AI cliché that rarely looks premium.
- DON'T mix warm and cool grays on the same page. Inconsistent gray temperature
  makes the design feel unresolved.
- DON'T use bright primary colors (red, blue, green) for large section
  backgrounds. Reserve bold color for small, intentional moments.
- DON'T use evenly-distributed, "safe" palettes where every color gets equal
  weight. This produces timid, forgettable designs.
- DON'T use a different color palette in each section. One palette for the 
  entire page, always.

## ✅ DO THIS INSTEAD — Color

- DO use deep neutral bases: warm charcoal (#1C1A17), off-white (#FAF9F7,
  #F5F2ED), zinc-950, or slate-950.
- DO use cream/warm white (#E8E4DD, #E8E5E0) instead of pure white for text on
  dark backgrounds.
- DO limit yourself to ONE high-contrast accent color with saturation < 80%.
  Good choices: muted emerald, warm amber, patina copper, deep rose, or slate blue.
- DO use CSS custom properties (variables) for your entire color system. Define
  them once, use everywhere.
- DO tint your shadows to match the background hue. Use colored shadows (e.g.,
  dark blue shadow on blue bg) instead of pure rgba(0,0,0,x).
- DO treat color as a scarce resource. Use it only for semantic meaning, CTAs,
  or subtle accents.
- DO ensure dominant base color with sharp accent contrast. One color leads,
  everything else supports.
- DO alternate between light and dark sections with consistent tonal warmth —
  not random dark sections breaking an otherwise light page.
- DO consider dark mode as default for landing pages — they look more premium.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 3: SHADOWS, DEPTH & TEXTURE
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Shadows & Texture

- DON'T use Tailwind's default heavy drop shadows (shadow-md, shadow-lg,
  shadow-xl). They're one of the strongest AI fingerprints.
- DON'T apply the same shadow to every element (cards, buttons, badges). When
  everything has the same elevation, nothing has hierarchy.
- DON'T use pure black shadows at high opacity. They look dirty and unrefined.
- DON'T leave backgrounds completely flat with zero texture. Pure flat vectors
  and solid backgrounds feel sterile.
- DON'T use uniform linear 45-degree gradients. They're the most generic
  gradient type in existence.
- DON'T use 3D glassmorphism effects on large elements. The frosted glass trend
  is overdone beyond subtle navbar blurs.
- DON'T use inconsistent lighting direction across shadows. Different shadow
  angles on the same page suggest a lack of intentional design.

## ✅ DO THIS INSTEAD — Shadows & Texture

- DO use ultra-diffuse, tinted shadows at very low opacity (< 0.05):
  box-shadow: 0 20px 60px rgba(26,24,22,0.06).
- DO use inner borders (border or outline) instead of outer box-shadow glows
  for element definition.
- DO add subtle noise/grain texture to backgrounds using an inline SVG
  feTurbulence filter at 0.03-0.06 opacity.
- DO use radial gradients, noise overlays, or mesh gradients instead of basic
  linear gradients.
- DO add subtle full-width background imagery at very low opacity, or soft
  radial light spots (radial-gradient with warm tones at opacity: 0.03) to
  add depth without visual clutter.
- DO audit all shadows to ensure a single, consistent light source direction.
- DO vary shadow intensity by element importance: primary cards get subtle
  elevation, secondary elements get none.
- DO use background textures: subtle grain, micro-patterns, or low-opacity
  geometric line patterns to break flatness.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 4: LAYOUT & SPACING
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Layout

- DON'T use three equal columns (1fr 1fr 1fr) for everything. This is the most
  generic grid pattern AI produces.
- DON'T center everything. When EVERY section is centered text over centered
  cards, the design has zero compositional tension.
- DON'T use the same layout pattern for adjacent sections. Hero → 3-col grid →
  3-col grid → 3-col grid is lazy.
- DON'T use uniform border-radius on everything. When every card, button, image,
  and container has the same 16px radius, it's an AI tell.
- DON'T use cards with border + shadow + white background as the default
  container for everything. This triple-combo is the most generic card pattern.
- DON'T use pill-shaped (rounded-full) containers for large cards or sections.
  Reserve pill shapes for small tags and badges only.
- DON'T cram sections together with minimal padding. Sections need room to breathe.
- DON'T stack identical sections. Every adjacent section must use a DIFFERENT
  layout pattern.
- DON'T use 4-column footer link farms. They're a template fingerprint.
- DON'T use modals for everything. Popups for simple actions are lazy UX.

## ✅ DO THIS INSTEAD — Layout

- DO use asymmetric grids: 7fr 5fr, 3fr 2fr, or 2fr 1fr 1fr bento patterns.
  Intentional unevenness creates visual interest.
- DO mix left-aligned text blocks with right-aligned details. Asymmetry creates
  compositional energy.
- DO establish macro-whitespace FIRST. Use massive vertical padding between
  sections: 100px-140px minimum (py-24 or py-32 in Tailwind).
- DO vary each section's layout dramatically: Hero → Bento Grid → Marquee Strip
  → Testimonial → Full-bleed CTA. Never repeat a pattern.
- DO use crisp border-radius values: 6px-8px for cards, 4px-6px for buttons,
  or 0px for brutalist looks. Never 16px+ on large containers.
- DO use either border OR background OR spacing to define card separation — never
  all three at once.
- DO use cards with exactly border: 1px solid #EAEAEA (or equivalent hairline).
  Crisp single-pixel borders feel editorial.
- DO use overlapping elements, negative margins, or broken-grid layouts to create
  depth and visual tension.
- DO simplify footers. Focus on main navigation paths and legally required links.
- DO use inline editing, slide-over panels, or expandable sections instead of
  modals for simple actions.
- DO use internal card padding of 24px-40px. Generous inner spacing feels premium.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 5: MOTION & ANIMATION
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Motion

- DON'T animate using top, left, width, or height properties. They trigger layout
  recalculations and cause jank.
- DON'T use linear easing for interactive elements. Linear motion feels mechanical
  and robotic.
- DON'T mount lists or grids all at once. Instant appearance of many elements
  feels like a flash, not a reveal.
- DON'T add parallax effects to every section. Excessive parallax is noise, not
  design.
- DON'T use bouncy/playful animations for professional/premium brands. Springy
  bounces signal toy-like products.
- DON'T use custom mouse cursors. They're outdated and ruin performance and
  accessibility.
- DON'T animate on page load with no trigger. Elements that fly in without scroll
  context feel random.
- DON'T create animations that can't maintain 60fps on mobile devices.
- DON'T skip hover states entirely. No hover feedback makes a site feel dead.
- DON'T use the same animation timing for every element. Uniform motion feels
  robotic.

## ✅ DO THIS INSTEAD — Motion

- DO animate exclusively with transform and opacity for GPU-accelerated, smooth
  60fps animation.
- DO use spring physics (stiffness: 100, damping: 20) for interactive elements.
  Spring curves feel natural and alive.
- DO use staggered reveals: animation-delay: calc(var(--index) * 80ms) for lists
  and grids to create sequential waterfall effects.
- DO use IntersectionObserver for scroll-triggered fade-up animations:
  translateY(12px-28px) + opacity: 0, resolving over 500-700ms with
  cubic-bezier(0.16, 1, 0.3, 1).
- DO add a subtle horizontal scroll progress bar at the top of the page (1-2px
  height, accent color) that fills as the user scrolls.
- DO focus animation on high-impact moments: one well-orchestrated page load
  with staggered reveals creates more delight than scattered micro-interactions.
- DO use hover states that shift elements up 2px with a spring ease, or apply
  subtle border-color changes.
- DO add scroll-behavior: smooth to the html element for anchor links.
- DO embed perpetual micro-animations (pulse on status dots, gentle float on
  decorative elements, shimmer on loading states) when motion intensity is high.
- DO use CSS-only solutions for animations in HTML projects. Only reach for
  Framer Motion or GSAP in React projects when needed.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 6: ICONS & IMAGERY
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Icons & Images

- DON'T use Lucide, Feather, or default Heroicons exclusively. These are the
  "default AI icon choice" and are an instant fingerprint.
- DON'T use inconsistent stroke widths across icons. Mixed icon weights from
  different sets look sloppy.
- DON'T use rocketship for "Launch", shield for "Security", lightbulb for
  "Ideas." These are the most overused icon metaphors.
- DON'T use Unsplash links (they break frequently). Broken images kill credibility.
- DON'T use oversaturated stock photos. They clash with refined palettes.
- DON'T use the same avatar image for multiple users.
- DON'T use only circular avatars everywhere. It's the most generic avatar shape.
- DON'T use emojis in professional interfaces as a substitute for icons. They
  undermine visual consistency (unless the brand is explicitly playful).

## ✅ DO THIS INSTEAD — Icons & Images

- DO use Phosphor icons, Radix icons, Solar icons (via Iconify), or a custom SVG
  set that matches your design's visual weight.
- DO standardize all icons to one consistent stroke weight across the entire project.
- DO replace cliché icon metaphors with less obvious choices: bolt instead of
  rocketship, fingerprint instead of shield, spark instead of lightbulb, vault
  instead of lock.
- DO use reliable image placeholders: https://picsum.photos/seed/{context}/800/600
  or SVG UI Avatars when real assets aren't available.
- DO use high-quality, desaturated images with warm tone. Apply subtle grain
  overlays (opacity: 0.04) to blend photos into the palette.
- DO use squircle or rounded-square avatars for a less generic look.
- DO use unique, distinct assets for every person/entity in the design.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 7: COPYWRITING & CONTENT
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Copywriting

- DON'T use AI cliché words: "Elevate", "Seamless", "Unleash", "Next-Gen",
  "Game-changer", "Delve", "Tapestry", "Revolutionary", "Cutting-edge",
  "In the world of...", "Leverage", "Synergy", "Empower."
- DON'T use generic headlines: "Build the future of work", "Your all-in-one
  platform", "Scale without limits." These say nothing about the actual product.
- DON'T use placeholder company names: "Acme Corp", "Nexus", "SmartFlow",
  "TechNova", "DataFlow." These scream fake.
- DON'T use generic person names: "John Doe", "Jane Smith." They break immersion.
- DON'T use Lorem Ipsum. Ever. Write real draft copy.
- DON'T use fake round numbers: 99.99%, 50%, $100.00. Perfect numbers feel 
  fabricated.
- DON'T use exclamation marks in success messages. Be confident, not loud.
- DON'T use "Oops!" in error messages. It's infantilizing.
- DON'T use passive voice: "Mistakes were made" instead of "We couldn't save
  your changes."
- DON'T use identical dates on blog posts or content items.
- DON'T use generic testimonial quotes that could apply to any product.

## ✅ DO THIS INSTEAD — Copywriting

- DO use concrete, specific verbs. "Fixes pipeline failures in 12 seconds"
  beats "Revolutionizes your workflow."
- DO write headlines that describe the actual product or action. Specificity 
  signals confidence.
- DO invent contextual, believable brand names that fit the project's industry.
- DO use diverse, realistic-sounding names for people.
- DO use organic, messy data: 47.2%, $99.00, +1 (312) 847-1928. Real data has
  irregular numbers.
- DO write in active voice: "We couldn't save your changes" / "Connection failed.
  Please try again."
- DO randomize dates to appear real (stagger them across weeks/months).
- DO use sentence case for all headers and UI labels.
- DO write error messages that are direct and helpful, not cute.
- DO write testimonials with specific details: mention the product, the problem,
  the result, and the person's real context (neighborhood, role, company type).
- DO use short sentences. No fluff. Every word earns its place.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 8: COMPONENTS & UI PATTERNS
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Components

- DON'T use shadcn/ui, Radix, or MUI in their generic default state. Default
  component libraries are instant AI fingerprints.
- DON'T use pricing tables with 3 equal towers where only height differentiates
  the recommended plan.
- DON'T use a sun/moon toggle for light/dark mode. It's the most generic 
  implementation.
- DON'T use the generic card look (border + shadow + white bg) for every
  container.
- DON'T leave empty states blank. An empty dashboard showing nothing is a missed
  opportunity.
- DON'T use window.alert() for anything. Ever.
- DON'T use buttons that link to "#". Dead links destroy trust.
- DON'T leave navigation without an active state indicator. Users should know
  where they are.
- DON'T use the same component at the same size for every instance. Uniform
  components create monotony.
- DON'T use accordions with generic chevron icons. They all look the same.

## ✅ DO THIS INSTEAD — Components

- DO customize every component library's radii, colors, shadows, and spacing to
  match your project aesthetic before using it.
- DO highlight the recommended pricing tier with color, background, emphasis, and
  visual distinction — not just extra height.
- DO use system preference detection or integrate theme switching into settings.
- DO design composed "getting started" views for empty states — illustrations,
  onboarding steps, or contextual suggestions.
- DO use inline error messages for forms. Clear, helpful, positioned near the field.
- DO style the active nav link differently: bold weight, underline, background
  tint, or accent color.
- DO link buttons to real destinations or visually disable them with reduced
  opacity and cursor: not-allowed.
- DO use clean, sharp + and - icons for accordion toggles instead of generic
  chevrons.
- DO render keyboard shortcuts as physical <kbd> styled elements: 1px border,
  4px radius, subtle background, monospace font.
- DO use slide-over panels, inline expansion, or drawers instead of modals for
  simple interactions.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 9: CODE QUALITY & HIGH-AGENCY BEHAVIOR
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Code Behavior

- DON'T write placeholder comments like "// ... rest of the code here" or
  "// implement remaining functionality." This is the #1 lazy AI behavior.
- DON'T skip code blocks with "// similar to above" or "// repeat for other items."
  Write every line.
- DON'T leave half-finished outputs. If you start a component, finish it entirely.
- DON'T use generic variable names: data, item, thing, result, temp, info.
- DON'T add obvious comments that restate the code: "// increment counter" above
  counter++.
- DON'T over-engineer with unnecessary abstraction layers. If it needs 10 lines,
  write 10 lines — not a factory pattern.
- DON'T import libraries without checking if they're already in the project's
  dependencies.
- DON'T use deprecated methods or invent API calls that don't exist.
- DON'T add excessive try-catch blocks that silently absorb errors.
- DON'T migrate frameworks or styling libraries during a redesign unless
  explicitly asked.
- DON'T use z-index values randomly. Establish a clear z-index scale.

## ✅ DO THIS INSTEAD — Code Behavior

- DO write complete, production-ready code. Every function, every component,
  every edge case. No shortcuts.
- DO write real, specific variable and function names that describe their purpose.
- DO keep code extremely clean, well-structured, and meticulously formatted.
- DO check the project's dependency file before importing anything new.
- DO check Tailwind version (v3 vs v4) before modifying config.
- DO use semantic HTML5 tags: header, nav, main, section, article, footer.
- DO use CSS custom properties for theming and consistent values.
- DO use CSS containment (contain: layout) where appropriate for performance.
- DO use loading="lazy" and decoding="async" on all images below the fold.
- DO keep external CDN scripts to a maximum of 5. Minimize dependencies.
- DO use a restrained z-index system: nav (z-40), overlays (z-50), texture (z-60).
- DO test mentally at 375px (mobile), 768px (tablet), and 1440px (desktop).
- DO keep changes reviewable and focused when refactoring existing code.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 10: LANDING PAGE SPECIFIC PATTERNS
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Landing Pages

- DON'T use a generic hero with stock photo + vague headline + two buttons. This
  is the most common AI landing page pattern.
- DON'T use a three-equal-column feature grid with Lucide icons as the second
  section. Every AI does this.
- DON'T stack identical-looking sections. A landing page is NOT a stack of 
  uniform content blocks.
- DON'T use a logo cloud that's just static images in a row.
- DON'T use testimonials with identical card layouts and no personality.
- DON'T use a massive CTA banner with a gradient background at the end.
- DON'T default to centered layout for everything when design variance is above 4.

## ✅ DO THIS INSTEAD — Landing Pages

- DO vary hero formats: Split hero (60/40), full-bleed media hero, minimal
  statement hero (massive typography + extreme whitespace), or interactive hero
  with typewriter/cycling text.
- DO use a continuously scrolling marquee/ticker strip for social proof, features,
  or client logos (CSS animation on duplicated content, no JS needed).
- DO use a bento grid (asymmetric: 2fr 1fr 1fr) with different card heights for
  features.
- DO alternate section formats dramatically: Hero → Bento Grid → Marquee →
  Testimonial Masonry → Full-bleed CTA.
- DO use staggered testimonial cards with different heights (masonry layout).
- DO use metrics/stats with animated counting effects for social proof.
- DO make client logo clouds auto-scroll with grayscale → color on hover.
- DO use comparison tables ("Before vs After" or "Us vs Them") with dramatic
  visual difference.
- DO use one full-color section for maximum impact (e.g., an emergency CTA or
  key differentiator). Color scarcity = color impact.
- DO let typography be the hero when you don't have a product screenshot. The
  absence of a stock photo IS a design statement.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 11: NAVIGATION & FOOTER
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Navigation

- DON'T use a thick, heavy navbar with large padding and strong background color.
  It dominates the viewport.
- DON'T use hamburger menus on desktop. They hide critical navigation.
- DON'T use dropdown mega-menus unless the site genuinely has 50+ pages.
- DON'T forget to indicate the current page in navigation.
- DON'T make the navbar visually identical whether scrolled or at the top.

## ✅ DO THIS INSTEAD — Navigation

- DO use a sticky navbar with frosted glass effect (backdrop-filter: blur(18px)
  saturate(1.6)) and a semi-transparent background.
- DO add a subtle bottom border that fades in on scroll.
- DO keep nav items small (0.875rem), with generous spacing between them.
- DO style the primary CTA as a small pill-shaped button with accent background.
- DO pair a serif logo with monospace subtitle for brand contrast.
- DO show active navigation state with weight, underline, or color change.
- DO simplify footers: logo + tagline, essential nav links, contact info in
  monospace, and a thin top border. No 4-column link farms.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 12: RESPONSIVE & PERFORMANCE
# ─────────────────────────────────────────────────────────────────────────────

## ❌ DON'T DO THIS — Responsive & Performance

- DON'T only design for desktop. Many AI outputs collapse badly on mobile.
- DON'T use fixed pixel widths for containers or images.
- DON'T let horizontal scroll appear on mobile due to overflowing elements.
- DON'T load all fonts, images, and scripts eagerly. The page will be slow.
- DON'T use unoptimized hero images or videos that block first paint.
- DON'T use scroll-jacking that hijacks the native scroll behavior.

## ✅ DO THIS INSTEAD — Responsive & Performance

- DO design mobile-first. Start at 375px, scale up to 768px and 1440px.
- DO use clamp() for responsive typography: clamp(2rem, 5vw, 4rem) for headings.
- DO use CSS Grid and Flexbox that naturally collapse on smaller viewports.
- DO lazy-load all images and iframes below the fold.
- DO preconnect to font CDNs: <link rel="preconnect" href="...">.
- DO keep the DOM lean. Fewer elements = faster paint.
- DO ensure all animations run at 60fps on mobile by using transform/opacity only.
- DO test that marquee/ticker strips, horizontal layouts, and asymmetric grids
  degrade gracefully to single-column on mobile.


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 13: THE AI SLOP TEST
# ─────────────────────────────────────────────────────────────────────────────

# Before finalizing any output, run this critical quality check:
#
# "If you showed this interface to someone and said 'AI made this,' would they
#  believe you immediately?"
#
# If YES → go back and fix it. Identify which patterns are generic:
#   - Is it using Inter/Roboto?
#   - Is there a purple/blue gradient?
#   - Are all columns equal width?
#   - Are the cards border + shadow + white bg?
#   - Does the copy say "Elevate" or "Seamless"?
#   - Is every section centered?
#   - Are the icons from Lucide/Feather?
#   - Could this landing page belong to ANY product with zero changes?
#
# If NO → you've passed. The design has specificity, personality, and intent.
#
# The goal is not to add complexity. The best products — Linear, Notion,
# Stripe, Aesop — are distinctive because of RESTRAINT, not excess.
# Fewer design choices, but each one intentional and consistent.
#
# Don't overcorrect with layers of gradients, parallax on every section,
# custom cursors, and animated backgrounds. That's noise, not design.
#
# The question is never "does it look cool?" — it's "does it look INTENTIONAL?"


# ─────────────────────────────────────────────────────────────────────────────
# SECTION 14: DESIGN PHILOSOPHY — THE META RULES
# ─────────────────────────────────────────────────────────────────────────────

# 1. Specificity over generality. Every design choice should connect to the
#    project's actual context, audience, and purpose.
#
# 2. Restraint over decoration. Premium feels like subtraction, not addition.
#    The absence of noise IS the design.
#
# 3. Consistency over variety. One palette, one font system, one shadow
#    approach, one border treatment. Commit fully.
#
# 4. Asymmetry over symmetry. Perfect balance is boring. Intentional tension
#    creates interest.
#
# 5. Match complexity to vision. Maximalist designs need elaborate code.
#    Minimalist designs need surgical precision. Neither should be half-done.
#
# 6. Context over convention. A plumbing company shouldn't look like a SaaS.
#    A fintech shouldn't look like a bakery. Design FOR the thing.
#
# 7. Every design should be different. Vary themes, fonts, aesthetics, and
#    layouts across projects. Never converge on the same choices.
#
# 8. Write everything. No placeholders, no skipped blocks, no "// rest here."
#    Complete, production-ready code. Always.
#
# 9. Real content over placeholder content. Real names, real numbers, real copy.
#    Placeholders are a design failure.
#
# 10. The user's explicit request overrides any rule in this file. These are
#     defaults — if someone asks for Inter on a purple gradient, give it to them.


# ═══════════════════════════════════════════════════════════════════════════════
# END OF RULES
# ═══════════════════════════════════════════════════════════════════════════════
# Total: 200+ rules across 14 categories
# Sources: taste-skill, redesign-skill, premium-skill, minimalist-skill,
#          high-agency-skill, Anthropic frontend-design skill, Supanova skill,
#          anti-slop pattern libraries, 925Studios analysis, industry research
# ═══════════════════════════════════════════════════════════════════════════════
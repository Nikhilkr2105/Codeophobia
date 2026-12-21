# Motion System

## Motion Philosophy

Codeophobia's motion system follows a **principle-first approach**: every animation serves a functional purpose — guiding attention, communicating state changes, or providing feedback. Motion never competes with content. As a developer learning platform, clarity and readability take precedence over visual spectacle. The directive is clear: **"Do not sacrifice performance for visual effects."**

## Motion Hierarchy

| Layer | Purpose | System | Examples |
|-------|---------|--------|----------|
| **Foundation** | Standard transitions, haptics | CSS + Tailwind | Hover states, focus rings, button presses |
| **Component** | Entry/exit, state changes | Framer Motion | Modals, accordions, cards, lists |
| **Scroll** | Reveal on scroll, parallax, sync | Lenis + Framer Motion | Section reveals, hero animations |
| **Complex** | Genuinely complex scroll-driven experiences | GSAP (rare) | Interactive coding challenges, data visualizations |

## Core Motion Systems

### Framer Motion (Primary Motion System)

Framer Motion is the primary animation library for all React components. It provides:
- Declarative animation via `<motion>` components
- Variants for orchestrated entry/exit sequences
- Layout animations for shared-element transitions
- Drag gestures for interactive panels
- Spring physics for natural-feeling motion

**Usage guidelines**:
- Use `variants` for coordinated animations (e.g., page transitions, staggered lists)
- Use `layout` prop for shared-element/hero animations
- Use `initial`, `animate`, `exit` for component lifecycle
- Keep durations within the defined scale (see Motion Timing Scale below)

### Lenis (Smooth Scrolling)

Lenis handles smooth scrolling for single-page views and long-form content. It is paired with Framer Motion's `useScroll` and `useTransform` hooks for scroll-driven animations.

**Usage guidelines**:
- Apply Lenis to the main document scroll container
- Use `data-lenis` attributes on elements requiring smooth scroll
- Pair with Framer Motion scroll reveals for section entry animations
- Disable scroll-jacking — Lenis must not hijack user scroll intent

### GSAP (Complex Scroll-Driven Experiences Only)

GSAP is reserved **only** for genuinely complex scroll-driven experiences where Framer Motion + Lenis cannot achieve the effect. Examples:
- Interactive coding challenge visualizations
- Data-driven roadmap timelines with scrub-based animation
- Complex SVG path animations

GSAP must not be used for simple fades, slides, or hover states — those belong to Framer Motion or CSS.

## Motion Timing Scale

| Duration | Use Case |
|----------|----------|
| 150ms | Micro-interactions (button hover, focus rings) |
| 200-300ms | Standard transitions (modals, accordions, tabs) |
| 300-400ms | Component entry/exit (cards, dialogs) |
| 500ms | Complex animations (page transitions, hero reveals) |
| 600-800ms | Scroll-driven reveals (content-heavy sections) |

**Easing standards**:
- `cubic-bezier(0.4, 0, 0.2, 1)` — Standard ease-out for most transitions
- `cubic-bezier(0.34, 1.56, 0.64, 1)` — Spring-like for bouncy, confident interactions
- `cubic-bezier(0.76, 0, 0.24, 1)` — Smooth deceleration for scroll reveals
- `linear` — Only for scrolling/progress bar synchronization

## Reduced-Motion Handling

Codeophobia fully respects `prefers-reduced-motion`:

1. **Detect**: `useReducedMotion()` hook from Framer Motion or `window.matchMedia('(prefers-reduced-motion: reduce)')`
2. **Disable**: Non-essential animations (parallax, floating elements, decorative motion) are disabled
3. **Preserve**: Functional animations (state changes, focus indicators, error feedback) remain but are reduced to instant or near-instant transitions
4. **CSS**: Tailwind's `motion-reduce` variants and `prefers-reduced-motion` media queries in custom CSS

## Micro-Interaction Standards

| Interaction | Animation | Duration | Easing |
|-------------|-----------|----------|--------|
| Button hover | Subtle scale (1.0→1.02) | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Button press | Scale down (1.0→0.98) | 100ms | linear |
| Focus ring | Opacity fade + ring expand | 150ms | ease-out |
| Modal entry | Scale + fade (0.95→1.0, opacity 0→1) | 250ms | spring |
| Modal exit | Scale + fade reverse | 200ms | ease-in |
| Card hover | Lift (translateY -2px) + shadow increase | 200ms | ease-out |
| Accordion toggle | Height + opacity transition | 250ms | ease-out |
| Toast entry | Slide up + fade | 200ms | ease-out |
| Progress bar fill | Width animation | 500ms | ease-out |
| List item entry | Staggered fade + slide (50ms stagger) | 300ms | ease-out |

## Animation Do's and Don'ts

### ✅ Do

- Use motion to communicate state changes (loading → success → error)
- Use staggered reveals for lists to establish visual hierarchy
- Use spring physics for confident, premium-feeling interactions
- Keep all animations within the timing scale above
- Respect `prefers-reduced-motion` at every level
- Test animations at 60fps on mid-tier devices

### ❌ Don't

- Use floating blobs, gradient meshes, or decorative background animations
- Use emoji icons as animated elements
- Animate layout properties (width, height, top, left) — use transforms instead
- Add random or gratuitous animations "for delight"
- Scroll-jack or hijack native scroll behavior
- Use autoplaying video backgrounds or looping animations
- Sacrifice performance for visual effects

## Performance Guidelines

1. **Animate only transform and opacity** — these are compositor-only properties
2. **Avoid animating** `width`, `height`, `margin`, `top`, `left` — triggers layout paint
3. **Use `will-change` sparingly** — only on elements currently animating
4. **Code-split heavy motion components** — Monaco Editor, complex charts
5. **Monitor Core Web Vitals** — CLS (Cumulative Layout Shift) must remain < 0.1
6. **Lazy-load motion-heavy components** — below-the-fold animations load on scroll

## Component-Level Motion Specifications

### Page Transitions

- Fade + slight scale (0.98→1.0), 300ms, ease-out
- Staggered child entry: 50ms stagger between siblings

### Modal / Dialog

- Entry: scale 0.95→1.0, opacity 0→1, 250ms, spring
- Exit: scale 1.0→0.95, opacity 1→0, 200ms, ease-in
- Backdrop fade: opacity 0→0.5, 200ms, ease-out

### Accordion

- Height: 0→auto, 250ms, ease-out
- Chevron rotation: 0°→180°, 200ms, ease-out

### Progress Bar / XP Bar

- Width transition: 500ms, ease-out
- On completion: subtle pulse (scale 1.0→1.05→1.0), 400ms

### Code Editor (Monaco)

- Theme transitions: 300ms, ease-out (dark↔light)
- Split pane resize: linear, synchronized with drag

### AI Mentor Messages

- Message entry: fade + slide up (10px), 200ms, ease-out
- Typing indicator: pulse animation, infinite, 1.4s cycle
- Hint level transitions: color + icon swap, 200ms, ease-out

## Scroll Strategy

### Lenis Smooth Scroll

- Applied to document root scroll container
- Lerp: 0.1 (smoothness factor)
- Multi-touch and wheel events supported
- Disabled on mobile where native scroll performs better

### Scroll-Reveal Animations

- Triggered when element enters viewport (50% threshold)
- Fade + slide up (20px), 500-600ms, ease-out
- Staggered for grid items: 80ms stagger
- Respect reduced-motion: instant reveal, no slide

### Scroll-Linked Animations

- Progress bars sync with scroll position using `useTransform`
- Roadmap timeline scrubs with scroll (GSAP only if complex)
- Parallax: **not used** — conflicts with reduced-motion and performance goals

## Accessibility Considerations

- All animated elements have `aria-live` where appropriate
- Motion does not convey information not available in static form
- Focus indicators remain visible during animations
- Animation never traps keyboard focus
- Video/GIF content has pause controls
- No flashing content > 3Hz (seizure safety)

## Implementation Stack

| Tool | Role | Installation |
|------|------|--------------|
| Framer Motion | Primary motion system for React | `framer-motion` |
| Lenis | Smooth scrolling | `lenis` |
| GSAP | Complex scroll-driven experiences only | `gsap` (optional, rarely used) |
| Tailwind CSS | Transition utilities, motion-reduce variants | Already configured |
| Lucide Icons | Animated icons (morph, rotate) | `lucide-react` |

## Testing Checklist

- [ ] All animations respect `prefers-reduced-motion`
- [ ] No layout-shift-inducing properties animated (width, height, margin, top, left)
- [ ] 60fps maintained on mid-tier mobile devices
- [ ] CLS < 0.1 across all animated views
- [ ] Modal focus management works during entry/exit
- [ ] Keyboard navigation not trapped during animations
- [ ] GSAP used only for genuinely complex scroll experiences
- [ ] Lenis disabled on mobile devices
# Design System

## Brand Personality

- **Premium**: High-quality, professional appearance — consistent with developer tools like GitHub and VS Code
- **Futuristic**: Modern, forward-thinking design language that communicates intelligence and capability
- **Intelligent**: Clean, data-driven visual hierarchy that guides the learner's attention purposefully
- **Minimal**: Simplified interface with purposeful elements — no clutter, no irrelevant distractions
- **Professional**: Enterprise-grade quality without corporate sterility — approachable for learners at all levels
- **Global**: Culturally neutral design with international accessibility as a core consideration

## Visual Direction

The interface should feel like a premium developer tool rather than an educational LMS. Clean, functional, with subtle sophistication. The design communicates intelligence and capability while remaining approachable for learners at all levels.

## Color Palette

### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Navy | `#0A192F` | Primary brand color; headers, navigation, active states |
| Electric Blue | `#0EA5E9` | Accent color; interactive elements, highlights, focus states |

### Secondary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Success Green | `#10B981` | Success states, positive feedback |
| Warning Amber | `#F59E0B` | Warnings, caution states |
| Error Red | `#EF4444` | Error states, critical feedback |
| Info Cyan | `#0EA5E9` | Information highlights, links (same as Electric Blue) |

### Neutral Colors

| Color | Hex | Usage |
|-------|-----|-------|
| White | `#FFFFFF` | Background, cards |
| Gray 100 | `#F3F4F6` | Light backgrounds, subtle elements |
| Gray 200 | `#E5E7EB` | Medium backgrounds, dividers |
| Gray 300 | `#9CA3AF` | Secondary text, muted elements |
| Gray 500 | `#6B7280` | Tertiary text |
| Gray 800 | `#1E293B` | Primary text (dark mode) |
| Black | `#000000` | Primary text (light mode) |

## Light/Dark Mode Strategy

- **Default**: Dark mode (primary: `#0F172A`, secondary: `#1E293B`)
- **Light Mode**: 
  - Background: White (`#FFFFFF`)
  - Primary: Deep Navy (`#0A192F`)
  - Secondary: Electric Blue (`#0EA5E9`)
  - Text: Black (`#000000`)
  - Card Background: Gray 100 (`#F3F4F6`)
- **Transition**: Smooth 300ms CSS transition for all color properties
- **Preference**: Respect OS-level dark mode setting, allow manual toggle

## Typography

**Font Family**: 
- **Primary**: `'Inter'` (sans-serif, highly readable, modern)
- **Fallback**: `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto`

**Font Hierarchy**:

| Size | Font Weight | Letter-spacing | Line-height |
|------|-------------|----------------|-------------|
| H1: 24px | 700 | -0.02em | — |
| H2: 20px | 600 | -0.01em | — |
| H3: 16px | 600 | 0 | — |
| Body: 14px | 400 | — | 1.5 |
| Caption: 12px | 500 | — | 1.4 |
| Small: 12px | 500 | — | 1.3 |

**Font Weights**:
- Regular: 400
- Medium: 500
- Semi-bold: 600
- Bold: 700

## Spacing System

Base unit: 4px

| Unit | Px | Usage |
|------|----|-------|
| 0 | 0px | — |
| 1 | 4px | Tight spacing |
| 2 | 8px | Default spacing |
| 3 | 12px | Vertical spacing between components |
| 4 | 16px | Standard padding/margin |
| 5 | 20px | Expanded spacing |
| 6 | 24px | Section spacing |
| 7 | 28px | — |
| 8 | 32px | Section divider |

**Vertical Spacing**:
- Margin: 2-8 units (8-32px)
- Padding: 3-8 units (12-32px)

**Horizontal Spacing**:
- Gap: 2-6 units (8-24px)
- Padding: 4-8 units (16-32px)

## Grid System

- **Columns**: 12-column grid
- **Gutter**: 24px (6 units)
- **Max Width**: 1440px (120 units)

**Breakpoints**:
- Sm: ≥ 640px (mobile)
- Md: ≥ 768px (tablet)
- Lg: ≥ 1024px (desktop)
- Xl: ≥ 1440px (large desktop)

**Column Structure**:
- 1 column: 8.33%
- 2 columns: 16.67%
- 3 columns: 25%
- 4 columns: 33.33%
- 6 columns: 50%
- 8 columns: 66.67%
- 10 columns: 83.33%
- 12 columns: 100%

## Component Principles

1. **Consistency**: All components follow the same design language and spacing system
2. **Accessibility**: All interactive elements have proper ARIA labels and keyboard navigation
3. **Feedback**: Clear visual feedback for all user interactions
4. **Hierarchy**: Visual prominence reflects importance and functionality
5. **Efficiency**: Minimal elements, purposeful design
6. **Responsiveness**: Components adapt gracefully to all screen sizes

## Component Library Overview

### Buttons

#### Primary Button

- Background: Electric Blue (`#0EA5E9`)
- Text: White (`#FFFFFF`)
- Border: None
- Hover: Darker blue (`#0894C7`)
- Active: Electric Blue (`#0EA5E9`)
- Disabled: Gray 300 (`#9CA3AF`) with 50% opacity

#### Secondary Button

- Background: White (`#FFFFFF`)
- Border: Electric Blue (`#0EA5E9`)
- Text: Electric Blue (`#0EA5E9`)
- Hover: Electric Blue (`#0EA5E9`) with white text
- Active: Electric Blue (`#0EA5E9`) with white text
- Disabled: Gray 300 (`#9CA3AF`) with 50% opacity

#### Ghost Button

- Background: Transparent
- Border: Electric Blue (`#0EA5E9`)
- Text: Electric Blue (`#0EA5E9`)
- Hover: Electric Blue (`#0EA5E9`) with white text
- Active: Electric Blue (`#0EA5E9`) with white text
- Disabled: Gray 300 (`#9CA3AF`) with 50% opacity

### Cards

#### Basic Card

- Background: White (`#FFFFFF`)
- Border: Gray 200 (`#E5E7EB`)
- Shadow: 1px 2px 4px rgba(0,0,0,0.05)
- Padding: 16px (4 units)
- Radius: 4px (1 unit)

#### Elevated Card

- Background: White (`#FFFFFF`)
- Border: None
- Shadow: 4px 6px 12px rgba(0,0,0,0.1)
- Padding: 24px (6 units)
- Radius: 8px (2 units)

#### Card with Header

- Includes a header section with H3 or H4
- Header background: Gray 100 (`#F3F4F6`)
- Header padding: 12px (3 units)
- Header border-bottom: 1px solid Gray 200 (`#E5E7EB`)

### Navigation

#### Top Navigation

- Background: Deep Navy (`#0A192F`)
- Text: White (`#FFFFFF`)
- Height: 64px (16 units)
- Padding: 0 24px (6 units)
- Logo: Left-aligned, 24px height
- Links: Right-aligned, 14px (3.5 units) spacing

#### Sidebar Navigation

- Width: 240px (60 units) on desktop, collapsible to 64px (16 units) on mobile
- Background: Gray 100 (`#F3F4F6`) on desktop, Deep Navy (`#0A192F`) on mobile
- Items: 16px (4 units) vertical spacing
- Active item: Electric Blue (`#0EA5E9`) background with white text
- Hover: Gray 200 (`#E5E7EB`) background

#### Breadcrumb Navigation

- Path separator: ">" with Gray 300 (`#9CA3AF`) color
- Each segment: 12px (3 units) spacing
- Active segment: Electric Blue (`#0EA5E9`) with white text

### Dashboard Layout

**Main Layout Structure**:

- Header: 64px height, full width, Deep Navy background
- Sidebar: 240px width (collapsible to 64px on mobile), Gray 100 background
- Main Content: Flexible width, fills remaining space
- Footer: 48px height, Gray 200 background

**Dashboard Sections**:

1. **Overview Card**: Large card with key metrics, 3-column grid
2. **Learning Progress**: Horizontal progress bars with milestone indicators
3. **Upcoming Missions**: Card with mission cards in 2-column grid
4. **AI Mentor Insights**: Card with personalized recommendations
5. **Gamification**: XP bar, level indicator, achievement grid

### Learning Interface

**Lesson Layout**:

- Header: H3 title, 24px, Electric Blue
- Subheader: 14px, Gray 600
- Content Area: 24px padding, 16px line height
- Sidebar: Optional on desktop, collapsible on mobile
- Progress Indicator: Top-right corner, circular progress ring

**Interactive Elements**:

- Buttons: Primary (Electric Blue), Secondary (White with Electric Blue border)
- Input Fields: Gray 100 background, Electric Blue border on focus
- Checkboxes: Electric Blue filled circle on active, Gray 300 outline on inactive

### AI Mentor Interface

**Conversation Layout**:

- Left: User messages (White background, Gray 800 text, left-aligned)
- Right: AI messages (Light Gray 50 background, Electric Blue text, right-aligned)
- Input Area: Bottom bar with placeholder "Type your question..."

**Message Styling**:

- User Message: Rounded 8px corners, 16px padding, 2px solid Gray 200 border
- AI Message: Rounded 8px corners, 16px padding, 1px solid Electric Blue border
- Timestamp: 12px, Gray 500, right-aligned for AI, left-aligned for user

**Hint System**:

- Level 1: Subtle question mark icon, light gray background
- Level 2: Lightbulb icon, very light yellow background
- Level 3: Exclamation mark, light orange background
- Level 4: Checkmark icon, light green background

### Code Workspace Interface

**Monaco Editor**:

- Theme: Custom dark mode (primary: `#0F172A`, secondary: `#1E293B`)
- Line numbers: Gray 500
- Selection: Electric Blue background with white text
- Line Highlight: Electric Blue 20% opacity
- Find/Replace: Electric Blue background
- Search: Gray 300 background
- Gutter: Deep Navy (`#0F172A`)

**Workspace Layout**:

- Split Editor: 50/50 by default, draggable
- Side Panel: Optional, collapsible
- Terminal: Bottom panel, 80px height, Gray 100 background
- Output Panel: Right panel, 320px width, Gray 100 background

### Simulator Interface

**Mission Card**:

- Background: White
- Border: Gray 200
- Shadow: 1px 2px 4px rgba(0,0,0,0.05)
- Padding: 16px
- Radius: 4px
- Header: H4 title, Electric Blue
- Description: 14px, Gray 600
- Action Button: Primary (Electric Blue)

**Challenge Display**:

- Code Editor: Full width, 80% height
- Test Cases: Collapsible section, Electric Blue header
- Run Button: Primary (Electric Blue)
- Submit Solution: Secondary (White with Electric Blue border)

### Developer Passport Interface

**Profile Card**:

- Background: White
- Border: Electric Blue 2px
- Shadow: 4px 6px 12px rgba(0,0,0,0.1)
- Padding: 24px
- Radius: 8px

**Achievement Grid**:

- 3-column grid on desktop, 2-column on tablet, 1-column on mobile
- Each achievement: 120px square, Electric Blue border, white background
- Icon: Centered, 48px size
- Title: 14px, Electric Blue
- Description: 12px, Gray 600

## Accessibility

- **Color Contrast**: Minimum 4.5:1 for text, 3:1 for large text
- **Keyboard Navigation**: All interactive elements reachable via Tab key
- **ARIA Labels**: All interactive components have descriptive ARIA labels
- **Focus States**: 2px solid Electric Blue outline on focus
- **Text Scaling**: Support up to 200% text size without breaking layout
- **Screen Reader**: Semantic HTML structure, proper heading hierarchy

## Responsive Behavior

- **Mobile (≤ 639px)**:
  - Single-column layout
  - Collapsible sidebar (hidden by default)
  - Stacked cards and components
  - Larger touch targets (48px minimum)
- **Tablet (640-1023px)**:
  - 2-column layout for dashboard
  - Collapsible sidebar with expanded width
  - Grid-based components
- **Desktop (≥ 1024px)**:
  - Full layout with sidebar, main content, optional panels
  - Complex grid arrangements
  - Hover states for interactive elements

## Implementation Notes

1. Use Tailwind CSS with custom configuration for colors, spacing, and typography
2. Implement responsive breakpoints using Tailwind's responsive variants
3. All components should be accessible via keyboard navigation
4. Use shadcn/ui components as base with custom styling
5. Ensure consistent spacing system across all components
6. Test color contrast and accessibility at each breakpoint

## Motion and Animation Guidelines

- **Duration**: 200-300ms for standard transitions, 500ms for complex animations
- **Easing**: cubic-bezier(0.4, 0, 0.2, 1) for most transitions
- **Transitions**: Use CSS transitions for property changes; use keyframes for complex motion
- **Micro-interactions**: Subtle scale (1.05) on hover, opacity fade for modal entries
- **Respect reduced-motion**: Honor `prefers-reduced-motion` — disable non-essential animations
- **Priority**: Performance first; visual effects must not cause frame drops or accessibility issues

## Implementation Stack

- **Tailwind CSS**: Utility-first styling with custom design system configuration
- **shadcn/ui**: Base components with custom branding extensions
- **Framer Motion**: Primary motion system for React components (scale, fade, spring animations)
- **Lenis**: Smooth scrolling for single-page and long-form views
- **Lucide Icons**: Consistent icon set across all components

## Design-to-Development Handoff

- All colors, spacing, and typography mapped directly to Tailwind CSS config
- Component specs include CSS custom properties where applicable
- Motion guidelines translated to Framer Motion variants
- Accessibility requirements documented per component
- Responsive behaviors defined for all breakpoints
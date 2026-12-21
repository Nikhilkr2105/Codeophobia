# Component Library

## Design Principles

All components follow the design system principles:
1. **Consistency**: Adheres to spacing scale, color palette, and typography
2. **Accessibility**: All interactive elements have proper ARIA labels and keyboard navigation
3. **Feedback**: Clear visual states for hover, focus, active, disabled
4. **Hierarchy**: Visual prominence reflects component importance
5. **Efficiency**: Minimal elements, purposeful design
6. **Responsiveness**: Components adapt to all screen sizes

## Component Categories

### 1. Layout Components

#### Grid Container
- **Purpose**: Base grid system for responsive layouts
- **Classes**: `grid-container`, `grid-cols-12`, `gap-6`
- **Responsive**: `md:grid-cols-8`, `lg:grid-cols-10`, `xl:grid-cols-12`

#### Flex Container
- **Purpose**: Flexible horizontal/vertical layouts
- **Classes**: `flex`, `flex-col`, `justify-between`, `items-center`

### 2. Typography Components

#### Heading (H1-H6)
- **Classes**: `text-4xl`, `text-3xl`, `text-2xl`, `text-xl`, `text-lg`, `text-base`
- **Weights**: `font-bold`, `font-semibold`, `font-normal`
- **Spacing**: Uses design system spacing scale

#### Text Block
- **Classes**: `text-gray-800`, `text-gray-600`, `text-gray-400`
- **Line-height**: 1.5 (body), 1.4 (caption), 1.3 (small)
- **Responsive**: `md:text-xl`, `lg:text-2xl`

### 3. Button Components

#### Primary Button
- **State**: Default, hover, active, disabled
- **Classes**: `bg-[#0EA5E9]`, `text-white`, `hover:bg-[#0894C7]`, `active:bg-[#0EA5E9]`, `disabled:bg-gray-300/50`
- **Padding**: `p-4` (4 units)
- **Radius**: `rounded-md` (2 units)

#### Secondary Button
- **State**: Default, hover, active, disabled
- **Classes**: `bg-white`, `border-[#0EA5E9]`, `text-[#0EA5E9]`, `hover:bg-[#0EA5E9]`, `hover:text-white`, `active:bg-[#0EA5E9]`, `active:text-white`, `disabled:opacity-50`
- **Padding**: `p-3` (3 units)

#### Ghost Button
- **State**: Default, hover, active, disabled
- **Classes**: `bg-transparent`, `border-[#0EA5E9]`, `text-[#0EA5E9]`, `hover:bg-[#0EA5E9]`, `hover:text-white`, `active:bg-[#0EA5E9]`, `active:text-white`, `disabled:opacity-50`
- **Padding**: `p-4` (4 units)

### 4. Card Components

#### Basic Card
- **Classes**: `bg-white`, `border-gray-200`, `shadow-sm`, `rounded-md`, `p-6`
- **Spacing**: `m-4` (4 units)

#### Elevated Card
- **Classes**: `bg-white`, `shadow-md`, `rounded-lg`, `p-8`
- **Shadow**: `shadow-lg` (4px 6px 12px)

#### Card with Header
- **Header**: `bg-gray-100`, `p-4`, `border-b`, `text-gray-600`
- **Body**: `p-6`, `text-gray-800`

### 5. Navigation Components

#### Top Navigation
- **Classes**: `bg-[#0A192F]`, `text-white`, `p-4`, `shadow-sm`
- **Container**: `max-w-7xl`, `mx-auto`, `px-4`
- **Logo**: `h-10` (24px)

#### Sidebar Navigation
- **Width**: `w-60` (desktop), `w-16` (collapsed mobile)
- **Background**: `bg-gray-100` (desktop), `bg-[#0A192F]` (mobile)
- **Item**: `p-4`, `hover:bg-gray-200`, `active:bg-[#0EA5E9]`
- **Collapsible**: `hidden md:block` for sidebar on mobile

#### Breadcrumb
- **Classes**: `text-gray-600`, `text-sm`, `flex`, `gap-1`
- **Active**: `text-white`, `bg-[#0EA5E9]`, `text-sm`

### 6. Form Components

#### Input Field
- **Classes**: `w-full`, `p-3`, `border-gray-200`, `rounded-md`, `focus:border-[#0EA5E9]`, `focus:ring-1`, `focus:ring-[#0EA5E9]`
- **Placeholder**: `text-gray-500`
- **Error**: `border-red-500`, `text-red-600`

#### Textarea
- **Classes**: Same as input, with `min-h-16`

#### Select
- **Classes**: `w-full`, `p-3`, `border-gray-200`, `rounded-md`, `focus:border-[#0EA5E9]`
- **Option**: `p-3`, `hover:bg-gray-100`

### 7. Badge Components

#### Badge
- **Classes**: `inline-flex`, `px-2`, `py-1`, `border`, `border-gray-200`, `text-xs`, `text-gray-600`, `rounded-full`, `bg-gray-100`
- **Variants**: `success`, `warning`, `error`, `info`

### 8. Icon Components

#### Lucide Icons
- **Usage**: `<LucideIcon name="check" className="h-6 w-6" />`
- **Size**: `h-6` (24px), `h-5` (20px), `h-4` (16px)
- **Color**: Inherits text color or uses `text-[#0EA5E9]` for primary actions

### 9. Badge Components

#### Badge
- **Classes**: `inline-flex`, `px-2`, `py-1`, `border`, `border-gray-200`, `text-xs`, `text-gray-600`, `rounded-full`, `bg-gray-100`
- **Variants**: `success`, `warning`, `error`, `info`

## Implementation Guidelines

1. **Component Structure**: Each component lives in `packages/ui/src/components/`
2. **File Structure**: 
   - `Button.tsx`, `Card.tsx`, `Input.tsx`, etc.
   - Each component exports proper types and follows design system specs
3. **Tailwind Configuration**: Colors, spacing, and typography are defined in `tailwind.config.js`
4. **Testing**: All components include unit tests and visual regression tests
5. **Accessibility**: All components pass axe-core and keyboard navigation tests
6. **Responsive**: Components use Tailwind's responsive variants (md:, lg:, xl:)
7. **Documentation**: Each component has a story file in `stories/` directory

## Design System Integration

All components use:
- **Colors**: From the design system palette (`#0A192F`, `#0EA5E9`, `#F3F4F6`, etc.)
- **Spacing**: Tailwind's spacing scale (4px base unit)
- **Typography**: Inter font with specified weights and sizes
- **Motion**: Framer Motion variants for interactive elements
- **Accessibility**: All components have proper ARIA labels and keyboard navigation

## Component States

### Hover States
- Buttons: Subtle color change (primary: darker blue, secondary: border highlight)
- Links: Text color changes to Electric Blue
- Cards: Lift effect (translateY -2px) + shadow increase
- Inputs: Border highlight with focus ring

### Focus States
- All interactive elements: 2px solid Electric Blue outline
- Inputs: Border becomes Electric Blue with ring animation
- Buttons: Background becomes slightly darker
- Forms: Error states show red border with warning icon

### Disabled States
- Opacity: 50% (0.5) with desaturated colors
- Inputs: Border becomes gray-300, text becomes gray-600
- Buttons: Background becomes gray-300, text becomes gray-600
- All interactive elements: Mouse cursor remains pointer but functionality disabled

## Responsive Behavior

- **Mobile (≤ 639px)**: Single column, stacked layout, larger touch targets (48px minimum)
- **Tablet (640-1023px)**: 2-column layout, expanded sidebar, grid components
- **Desktop (≥ 1024px)**: Full layout with sidebar, complex grid arrangements, hover states

### Breakpoint-Specific Classes
- `md:` prefix for tablet (≥ 768px)
- `lg:` prefix for desktop (≥ 1024px)
- `xl:` prefix for large desktop (≥ 1440px)

## Component Variants

All components support:
- **Size variants**: `sm`, `md`, `lg` (for inputs, buttons, cards)
- **Color variants**: `primary`, `secondary`, `success`, `warning`, `error`, `info`
- **State variants**: `default`, `hover`, `active`, `focus`, `disabled`

## Implementation Stack

- **React** with **TypeScript** for all components
- **Tailwind CSS** for styling and responsive behavior
- **Framer Motion** for component-level animations
- **Lenis** for smooth scrolling
- **Lucide Icons** for consistent icon set
- **shadcn/ui** as base component library with custom extensions

## Testing Requirements

1. **Unit Tests**: 100% coverage for all components
2. **Visual Regression**: Storybook visual tests for key components
3. **Accessibility**: axe-core compliance, keyboard navigation
4. **Performance**: No layout shifts, 60fps on mid-tier devices
5. **Cross-browser**: Chrome, Firefox, Safari, Edge

This component library serves as the foundation for all UI elements in the Codeophobia platform, ensuring consistency, accessibility, and performance across the entire application.
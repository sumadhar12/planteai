# Design Guidelines: Modern Marketing Website

## Design Approach
**Reference-Based Approach** drawing inspiration from modern SaaS marketing leaders (Stripe, Linear, Vercel) - clean, sophisticated, with strategic use of color and whitespace.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 240 75% 45% (deep blue)
- Secondary: 240 10% 25% (slate gray)
- Background: 0 0% 100% (white)
- Surface: 240 10% 98% (light gray)
- Accent: 195 95% 50% (vibrant cyan)
- Text Primary: 240 15% 10%
- Text Secondary: 240 5% 45%

**Dark Mode:**
- Primary: 240 80% 60%
- Secondary: 240 10% 75%
- Background: 240 15% 8%
- Surface: 240 12% 12%
- Accent: 195 85% 55%
- Text Primary: 0 0% 98%
- Text Secondary: 240 5% 65%

### Typography
- **Headlines:** Inter or Plus Jakarta Sans (700-800 weight)
- **Body:** Inter (400-500 weight)
- **Sizes:** text-5xl/6xl (hero), text-3xl (section headers), text-xl (subheaders), text-base/lg (body)

### Layout System
**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 md:py-32
- Component spacing: gap-8 to gap-16
- Content margins: mb-6, mb-8, mb-12

### Component Library

**Navigation:**
- Fixed top navigation with blur backdrop (backdrop-blur-md bg-white/90)
- Logo left, menu items center/right
- Mobile: Hamburger menu with slide-in drawer
- Smooth scroll to sections

**Hero Section:**
- Large centered headline (max-w-4xl) with gradient text effect on key words
- Subheadline (max-w-2xl, text-xl)
- Primary CTA button (large, px-8 py-4)
- Hero image: Full-width background image with overlay gradient or large product screenshot/illustration on right side (2-column layout lg:grid-cols-2)
- Height: min-h-[600px] md:min-h-[700px]

**About Section:**
- 2-column layout (lg:grid-cols-2, gap-16)
- Left: Headline + body text (max-w-prose)
- Right: Image or stats grid (2x2)
- Background: Subtle gradient or solid surface color

**Services Section:**
- 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-8)
- Service cards: Rounded (rounded-2xl), subtle shadow, padding p-8
- Icon at top (w-12 h-12, accent color)
- Title (text-xl font-semibold)
- Description (text-secondary)
- Hover: Slight lift effect (hover:shadow-xl transition)

**Contact Section:**
- 2-column layout (lg:grid-cols-2, gap-12)
- Left: Contact form (name, email, message fields with consistent styling)
- Right: Contact information, office hours, map placeholder
- Form inputs: Dark borders, rounded-lg, focus ring with primary color
- Submit button: Full-width on mobile, auto on desktop

**Footer:**
- 3-4 column grid with links
- Newsletter signup component
- Social media icons
- Copyright and legal links
- Background: surface color with top border

### Images
**Hero Image:** Large, high-quality lifestyle or product image showing the service/product in use. Either as full-width background with centered content overlay OR as right-side element in 2-column hero layout (recommended for clarity).

**About Section:** Team photo, office space, or brand illustration conveying company culture.

**Service Cards:** Icon-based rather than photos for consistency and scalability.

### Visual Hierarchy
- Bold, large headlines with reduced letter-spacing
- Generous line-height (1.5-1.6) for readability
- Strategic use of accent color for CTAs and highlights only
- Contrast through size, weight, and color saturation
- Whitespace as a primary design element

### Responsive Behavior
- Mobile: Single column, stacked sections, full-width buttons
- Tablet: 2-column grids, adjusted spacing
- Desktop: Full multi-column layouts, maximum content width 1280px (max-w-7xl)
- Maintain 16-24px horizontal padding on all viewports

### Interactions
- Smooth scroll behavior for navigation links
- Subtle hover states on cards and buttons (scale, shadow, color shifts)
- Form validation with inline error messages
- Mobile menu slide-in animation
- Minimal, purposeful animations—no distractions
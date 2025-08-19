Aurel Transfers - Complete UI Design Instructions
IMPLEMENTATION DIRECTIVE FOR AI DEVELOPERS
IMPORTANT: This document provides complete specifications for building a luxury chauffeur transfer booking platform using Next.js (App Router), React, TypeScript, and Tailwind CSS.

Tech Stack Requirements:
Framework: Next.js with App Router
Language: TypeScript (strict mode)
Styling: Tailwind CSS with custom design tokens
UI Components: shadcn/ui component library
Forms: React Hook Form with Zod validation
State Management: React Context + useState/useReducer
Database: Supabase (PostgreSQL with RLS)
Authentication: Supabase Auth
Payments: Stripe integration
Maps: Mapbox or Google Maps Platform
Deployment: Vercel
Key Implementation Notes:
Use ONLY the specified color palette - no deviations allowed
Implement responsive design using Tailwind's breakpoint system
Follow accessibility standards (WCAG 2.2 AA compliance)
Optimize for performance (Core Web Vitals green scores)
Create reusable components following the design system
Implement proper TypeScript interfaces for all data structures
Use Tailwind's dark mode utilities with the specified color scheme
Add proper loading states and error handling throughout
Implement form validation with clear error messages
Create responsive layouts that work on mobile, tablet, and desktop
File Structure to Follow:
/app
/(marketing)
/page.tsx # Homepage
/services/page.tsx # Services overview
/fleet/page.tsx # Fleet showcase
/cities/[city]/page.tsx # City-specific pages
/(booking)
/book/page.tsx # Booking flow
/quote/page.tsx # Quote calculator
/(dashboard)
/dashboard/page.tsx # Customer dashboard
/bookings/page.tsx # Booking history
/(admin)
/admin/page.tsx # Admin dashboard
/admin/rides/page.tsx # Ride management
/components
/ui # shadcn/ui components
/forms # Form components
/layout # Layout components
/booking # Booking-specific components
/lib
/utils.ts # Utility functions
/supabase.ts # Supabase client
/validations.ts # Zod schemas
/styles
/globals.css # Global styles + design tokens
Design System Implementation:
All colors, typography, spacing, and component styles are defined below. Implement these as Tailwind custom classes and CSS custom properties in your globals.css file.

Aurel Transfers - Complete UI Design Instructions
Tailwind Configuration:
javascript
// tailwind.config.js
module.exports = {
darkMode: 'class',
content: [
'./pages/**/*.{js,ts,jsx,tsx,mdx}',
'./components/**/*.{js,ts,jsx,tsx,mdx}',
'./app/**/*.{js,ts,jsx,tsx,mdx}',
],
theme: {
extend: {
colors: {
// Dark Theme Colors
'brand-black': '#000000',
'brand-charcoal': '#1a1a1a',
'brand-gray': '#2a2a2a',
'brand-medium-gray': '#666666',
'brand-light-gray': '#cccccc',
// Electric Blue Palette
'electric-blue': '#0080ff',
'cyan-blue': '#00bfff',
'deep-blue': '#0066cc',
},
fontFamily: {
sans: ['Inter', 'system-ui', 'sans-serif'],
},
spacing: {
'18': '4.5rem',
'88': '22rem',
},
animation: {
'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
'shimmer': 'shimmer 2s infinite',
'glow': 'glow 2s infinite alternate',
},
keyframes: {
fadeInUp: {
'0%': { opacity: '0', transform: 'translateY(30px)' },
'100%': { opacity: '1', transform: 'translateY(0)' },
},
shimmer: {
'0%': { backgroundPosition: '-200% 0' },
'100%': { backgroundPosition: '200% 0' },
},
glow: {
'0%': { boxShadow: '0 0 20px rgba(0,128,255,0.2)' },
'100%': { boxShadow: '0 0 30px rgba(0,128,255,0.4)' },
},
},
backgroundImage: {
'gradient-hero': 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
'gradient-blue': 'linear-gradient(135deg, #0080ff 0%, #00bfff 50%, #0066cc 100%)',
},
},
},
plugins: [
require('@tailwindcss/forms'),
require('@tailwindcss/typography'),
],
}
Global CSS Setup:
css
/_ globals.css - Add this to your existing Tailwind imports _/
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
/_ Design System Tokens _/
--brand-black: #000000;
--brand-charcoal: #1a1a1a;
--brand-gray: #2a2a2a;
--electric-blue: #0080ff;
--cyan-blue: #00bfff;
--deep-blue: #0066cc;
}

@layer base {
html {
scroll-behavior: smooth;
}

body {
@apply bg-brand-black text-white antialiased;
}
}

@layer components {
/_ Hero Typography _/
.hero-title {
@apply text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tight;
background: linear-gradient(135deg, #ffffff 0%, #0080ff 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
}

/_ Button Components _/
.btn-primary {
@apply px-8 py-4 bg-gradient-to-r from-electric-blue to-cyan-blue text-white font-semibold rounded-lg
transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-electric-blue/25;
}

.btn-secondary {
@apply px-8 py-4 bg-transparent border-2 border-electric-blue text-electric-blue font-semibold rounded-lg
transition-all duration-300 hover:bg-electric-blue hover:text-white;
}

/_ Card Components _/
.card-dark {
@apply bg-brand-charcoal border border-brand-medium-gray/20 rounded-xl p-6
transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50;
}

.card-premium {
@apply bg-gradient-to-br from-brand-charcoal to-brand-gray border border-electric-blue/30 rounded-xl p-6
shadow-lg shadow-electric-blue/10 hover:shadow-electric-blue/25 transition-all duration-300;
}

/_ Form Components _/
.form-input {
@apply w-full px-4 py-3 bg-brand-gray border-2 border-transparent text-white rounded-lg
focus:border-electric-blue focus:ring-0 focus:outline-none transition-colors duration-200;
}

.form-input::placeholder {
@apply text-brand-medium-gray;
}

/_ Navigation _/
.nav-link {
@apply text-brand-light-gray hover:text-electric-blue transition-colors duration-200 font-medium;
}

/_ Loading States _/
.loading-shimmer {
background: linear-gradient(90deg, #2a2a2a 0%, #0080ff 50%, #2a2a2a 100%);
background-size: 200% 100%;
@apply animate-shimmer;
}
}

@layer utilities {
.text-gradient-blue {
background: linear-gradient(135deg, #0080ff, #00bfff);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
}

.glow-blue {
@apply shadow-lg shadow-electric-blue/25;
}

.container-custom {
@apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}
}
Component Architecture Examples:
When implementing components, follow these patterns:

typescript
// Example: Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
variant?: 'primary' | 'secondary' | 'ghost';
size?: 'sm' | 'md' | 'lg';
children: React.ReactNode;
}

// Example: Booking Form Step Component
interface BookingStepProps {
title: string;
subtitle?: string;
children: React.ReactNode;
onNext?: () => void;
onBack?: () => void;
isLoading?: boolean;
}

// Example: Vehicle Card Component
interface VehicleCardProps {
vehicle: {
id: string;
name: string;
category: string;
image: string;
capacity: number;
features: string[];
priceFrom: number;
};
selected?: boolean;
onSelect: (vehicleId: string) => void;
}
Responsive Implementation Guidelines:
Use Tailwind's mobile-first approach (sm:, md:, lg:, xl:, 2xl:)
Implement touch-friendly interactions on mobile (minimum 44px touch targets)
Use clamp() for fluid typography: text-[clamp(2rem,5vw,4rem)]
Ensure proper contrast ratios across all screen sizes
Test extensively on actual devices, not just browser dev tools
Performance Requirements:
Implement Next.js Image optimization for all images
Use dynamic imports for heavy components
Implement proper loading states for all async operations
Optimize bundle size by tree-shaking unused Tailwind classes
Use React.memo for expensive components
Implement proper error boundaries
State Management Pattern:
Use React Context for global state (user auth, booking flow state) and local useState/useReducer for component-specific state. Avoid prop drilling by using context providers appropriately.

This is a complete implementation guide - follow every specification exactly to achieve the premium luxury aesthetic required for this high-end chauffeur service platform.

Color Palette (Strictly Enforced)
css
/_ Primary Dark Palette _/
--black: #000000
--charcoal: #1a1a1a
--deep-gray: #2a2a2a

/_ Electric Blue Accents _/
--electric-blue: #0080ff
--cyan-blue: #00bfff
--deep-electric-blue: #0066cc

/_ Neutrals _/
--white: #ffffff
--light-gray: #cccccc
--medium-gray: #666666
Typography Scale
css
/_ Hero Typography _/
.hero-title {
font-size: clamp(3.5rem, 8vw, 6rem);
font-weight: 900;
line-height: 0.9;
letter-spacing: -0.02em;
}

/_ Heading Scale _/
.h1 { font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 700; }
.h2 { font-size: clamp(2rem, 4vw, 3rem); font-weight: 600; }
.h3 { font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 500; }

/_ Body Text _/
.body-large { font-size: 1.125rem; line-height: 1.6; }
.body-regular { font-size: 1rem; line-height: 1.6; }
Spacing System
css
/_ Use consistent spacing scale _/
--space-xs: 0.5rem
--space-sm: 1rem
--space-md: 2rem
--space-lg: 3rem
--space-xl: 4rem
--space-2xl: 6rem
--space-3xl: 8rem 2. Global Layout Rules
Container System
Max width: 1400px
Padding: clamp(1rem, 5vw, 3rem)
Always center containers
Full viewport sections for heroes
Grid System
css
/_ Responsive Grid _/
.grid-responsive {
display: grid;
gap: var(--space-md);
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

/_ Breakpoint Columns _/
@media (max-width: 768px) { /_ 1-2 columns _/ }
@media (768px - 1024px) { /_ 2-3 columns _/ }
@media (min-width: 1024px) { /_ 3-4 columns _/ } 3. Component Library
3.1 Navigation Bar
STRUCTURE:

- Fixed/sticky position
- Transparent dark background with backdrop blur
- Logo left, nav links center, CTA right
- Mobile: hamburger menu

STYLING:

- Background: rgba(0,0,0,0.8) with backdrop-filter: blur(10px)
- Height: 80px desktop, 70px mobile
- Logo: White text/image
- Nav links: Medium gray, electric blue on hover
- CTA button: Electric blue gradient

INTERACTIONS:

- Smooth 0.3s transitions
- Blue glow effect on hover
- Mobile menu slides from right
  3.2 Hero Section
  LAYOUT:
- Full viewport height (100vh)
- Centered content (flex/grid center)
- Background: Dark with gradient overlay
- Optional: Subtle particle effects or video background

CONTENT HIERARCHY:

1. Small subtitle (electric blue, uppercase, tracking-wide)
2. Main title (hero-title class, white with blue gradient)
3. Description paragraph (light gray, max 60 characters per line)
4. Primary CTA button
5. Secondary action (link or smaller button)

BACKGROUND TREATMENT:

- Dark gradient: linear-gradient(135deg, #000 0%, #1a1a1a 100%)
- Optional image with dark overlay (opacity: 0.3)
- Subtle texture or noise overlay
  3.3 Booking Engine Interface
  Quote Calculator
  LAYOUT:
- Card-based design on dark background
- Multi-step flow with progress indicator
- Sticky summary sidebar (desktop)

FORM STYLING:

- Dark inputs (#2a2a2a) with blue focus rings
- White text, placeholder in medium gray
- Autocomplete dropdowns with dark styling
- Date/time pickers with custom dark theme

STEP PROGRESSION:

1. Service Type Selection (visual cards)
2. Route & Time Input
3. Vehicle Selection (image grid)
4. Extras & Add-ons
5. Passenger Details
6. Payment & Confirmation

VISUAL FEEDBACK:

- Selected states with electric blue borders
- Loading states with blue shimmer
- Error states with red accents
- Success animations with check marks
  Vehicle Selection Cards
  DESIGN:
- 3-4 columns on desktop, 1-2 on mobile
- Aspect ratio: 4:3
- Dark background with image overlay

CONTENT:

- Vehicle image (high-quality, luxury lighting)
- Class name (bold, white)
- Capacity and features (gray text, icon grid)
- Price (prominent, electric blue)

INTERACTIONS:

- Hover: scale(1.02) + blue glow shadow
- Selected: blue border + background tint
- Disabled: opacity 0.5 + grayscale filter
  3.4 Service Pages Layout
  Fleet Showcase
  GRID LAYOUT:
- Masonry or consistent grid
- Filter bar at top (category tabs)
- Each vehicle: large image + details overlay

CARD STRUCTURE:

- Image: Dark vignette overlay
- Overlay content: vehicle name, specs, features
- Hover: lift effect + blue rim lighting
- CTA: "Book Now" button in blue
  City/Route Pages
  HERO SECTION:
- City skyline image (dark treated)
- Overlay: City name + tagline
- Service availability indicator

CONTENT SECTIONS:

- Popular routes (card grid)
- Pricing information (table or cards)
- Local information (2-column layout)
- Testimonials specific to city
  3.5 Account Dashboard
  Customer Dashboard
  SIDEBAR NAVIGATION:
- Dark background (#1a1a1a)
- Blue active state indicators
- Profile section at top

MAIN CONTENT:

- Booking history (card list)
- Quick actions (button grid)
- Recent activity feed
- Payment methods management

BOOKING CARDS:

- Timeline layout (vertical)
- Status indicators (color coded)
- Quick actions (rebook, receipt, cancel)
  Corporate Dashboard
  ADDITIONAL SECTIONS:
- Company billing overview
- Team member management
- Cost center allocation
- Monthly invoice downloads

TABLES:

- Dark theme with zebra striping
- Sortable columns with arrows
- Action dropdowns
- Export functionality
  3.6 Admin/Operations Interface
  Dashboard Overview
  LAYOUT:
- 4-column KPI grid
- Charts and graphs (dark theme)
- Recent activity feed
- Alert/notification panel

KPI CARDS:

- Large number display (white text)
- Metric label (gray)
- Trend indicator (blue/green up, red down)
- Sparkline chart (optional)

CHARTS:

- Dark backgrounds
- Electric blue data lines/bars
- Gray grid lines
- White text labels
  Ride Management Board
  VIEW OPTIONS:
- List view (table)
- Calendar view
- Kanban board by status

RIDE CARDS:

- Compact information display
- Status color coding
- Quick action buttons
- Assignment indicators

FILTERS & SEARCH:

- Date range picker
- Status multiselect
- City/driver filters
- Text search

4. Interactive Elements
   4.1 Buttons
   css
   /_ Primary Button _/
   .btn-primary {
   background: linear-gradient(135deg, #0080ff, #00bfff);
   color: white;
   padding: 1rem 2rem;
   border-radius: 8px;
   font-weight: 600;
   transition: all 0.3s ease;
   }

.btn-primary:hover {
transform: scale(1.02);
box-shadow: 0 0 30px rgba(0,128,255,0.4);
}

/_ Secondary Button _/
.btn-secondary {
background: transparent;
color: #0080ff;
border: 2px solid #0080ff;
padding: 1rem 2rem;
border-radius: 8px;
}

/_ Ghost Button _/
.btn-ghost {
background: rgba(42,42,42,0.8);
color: white;
border: 1px solid #666;
}
4.2 Form Elements
css
/_ Input Styling _/
.form-input {
background: #2a2a2a;
border: 2px solid transparent;
color: white;
padding: 1rem;
border-radius: 8px;
transition: border-color 0.3s ease;
}

.form-input:focus {
border-color: #0080ff;
box-shadow: 0 0 0 3px rgba(0,128,255,0.1);
}

/_ Select Dropdowns _/
.form-select {
/_ Same as input + custom arrow _/
background-image: url('data:image/svg...[blue arrow]');
}

/_ Checkbox/Radio _/
.form-checkbox {
accent-color: #0080ff;
}
4.3 Cards & Panels
css
.card {
background: #1a1a1a;
border-radius: 12px;
padding: 2rem;
border: 1px solid rgba(102,102,102,0.2);
transition: all 0.3s ease;
}

.card:hover {
transform: translateY(-4px);
box-shadow: 0 20px 40px rgba(0,0,0,0.6);
border-color: rgba(0,128,255,0.3);
}

.card-premium {
background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
border: 1px solid #0080ff;
box-shadow: 0 0 20px rgba(0,128,255,0.1);
} 5. Page-Specific Layouts
5.1 Homepage Structure

1. HERO SECTION

   - Full viewport height
   - Centered content with booking CTA
   - Background: Dark video or high-res image

2. SERVICES OVERVIEW

   - 3-column grid
   - Icon + title + description per service
   - Dark cards with hover effects

3. FLEET PREVIEW

   - Horizontal scrolling gallery
   - 3-4 featured vehicles
   - "View Full Fleet" CTA

4. WHY CHOOSE US

   - 2-column layout (text + visual)
   - Benefit points with icons
   - Statistics/achievements

5. TESTIMONIALS

   - 3-column grid or slider
   - Star ratings with blue styling
   - Client photos (optional)

6. CITIES/COVERAGE

   - Interactive map or city grid
   - Coverage area highlights
   - Popular routes showcase

7. FINAL CTA
   - Centered section
   - Large booking button
   - Contact alternatives
     5.2 Booking Flow Pages
     STEP 1 - SERVICE SELECTION:

- Hero with service type cards
- Visual icons for each service type
- Clear descriptions and use cases

STEP 2 - ROUTE & TIME:

- Map integration (dark theme)
- Address autocomplete
- Date/time picker (custom styled)
- Distance/duration display

STEP 3 - VEHICLE SELECTION:

- Grid of available vehicles
- Filtering options (capacity, luxury level)
- Clear pricing display
- Vehicle details modal

STEP 4 - EXTRAS:

- Checkbox list of add-ons
- Visual icons for each extra
- Price impact shown immediately
- Special requirements text field

STEP 5 - PASSENGER INFO:

- Form fields for contact details
- Saved passenger list (logged in users)
- Special instructions field
- Marketing consent checkbox

STEP 6 - PAYMENT:

- Order summary sidebar
- Payment method selection
- Secure payment form
- Terms and conditions
  5.3 Account Pages
  LOGIN/REGISTER:
- Centered form on dark background
- Social login options
- Clear field validation
- Password strength indicator

PROFILE MANAGEMENT:

- Tabbed interface
- Personal info, payment methods, preferences
- Saved locations and contacts
- Booking history with search/filter

BOOKING HISTORY:

- Timeline or card layout
- Status indicators and actions
- Receipt downloads
- Rebook functionality

6. Mobile Optimizations
   6.1 Navigation
   MOBILE MENU:

- Slide-in from right
- Full-screen overlay
- Large touch targets (44px+)
- Clear close button

STICKY ELEMENTS:

- Simplified navigation bar
- Floating booking CTA (bottom)
- Back-to-top button
  6.2 Booking Flow
  MOBILE ADAPTATIONS:
- Single column layouts
- Larger form elements
- Simplified multi-step process
- Progress indicator always visible
- Touch-friendly date/time pickers
  6.3 Content Hierarchy
  MOBILE TYPOGRAPHY:
- Reduce hero font sizes gracefully
- Increase line heights for readability
- Larger tap targets for links
- Simplified navigation menus

7. Animation & Interactions
   7.1 Page Load Animations
   css
   /_ Fade in up effect _/
   .fade-in-up {
   animation: fadeInUp 0.8s ease-out forwards;
   opacity: 0;
   transform: translateY(30px);
   }

@keyframes fadeInUp {
to {
opacity: 1;
transform: translateY(0);
}
}

/_ Stagger delays for multiple elements _/
.stagger-1 { animation-delay: 0.1s; }
.stagger-2 { animation-delay: 0.2s; }
.stagger-3 { animation-delay: 0.3s; }
7.2 Hover Effects
css
/_ Image hover overlay _/
.image-hover {
position: relative;
overflow: hidden;
}

.image-hover::after {
content: '';
position: absolute;
top: 0;
left: 0;
right: 0;
bottom: 0;
background: rgba(0,128,255,0.1);
opacity: 0;
transition: opacity 0.3s ease;
}

.image-hover:hover::after {
opacity: 1;
}
7.3 Loading States
css
/_ Blue shimmer loading _/
.loading-shimmer {
background: linear-gradient(90deg, #2a2a2a 0%, #0080ff 50%, #2a2a2a 100%);
background-size: 200% 100%;
animation: shimmer 2s infinite;
}

@keyframes shimmer {
0% { background-position: -200% 0; }
100% { background-position: 200% 0; }
} 8. Accessibility Standards
8.1 Color Contrast
White text on dark backgrounds: 21:1 ratio ✓
Electric blue on dark: 4.5:1 ratio ✓
Interactive elements: minimum 3:1 ratio
Focus indicators: 3:1 contrast with background
8.2 Keyboard Navigation
All interactive elements focusable
Visible focus indicators (blue outline)
Logical tab order
Skip links for main content
8.3 Screen Reader Support
Semantic HTML elements
Proper heading hierarchy (h1-h6)
Alt text for all images
ARIA labels for complex interactions 9. Performance Guidelines
9.1 Image Optimization
WebP format with JPEG fallbacks
Responsive images with srcset
Lazy loading for below-fold content
Dark overlays applied via CSS, not image editing
9.2 CSS Performance
Critical CSS inlined for above-fold
Non-critical CSS loaded asynchronously
CSS custom properties for theming
Minimize layout shifts during load
9.3 Animation Performance
Use transform and opacity for animations
Avoid animating layout properties
60fps target for all animations
Reduced motion media query support 10. Implementation Checklist
Phase 1 - Core Components
Design system tokens (colors, typography, spacing)
Navigation component with mobile menu
Hero section with booking CTA
Form components with validation states
Card components with hover effects
Button variants (primary, secondary, ghost)
Phase 2 - Booking Interface
Multi-step booking flow
Vehicle selection grid
Payment form integration
Success/confirmation states
Error handling and recovery
Phase 3 - Content Pages
Service detail pages
Fleet showcase
City/route pages
About and contact pages
Blog layout templates
Phase 4 - User Accounts
Login/registration forms
Dashboard layouts
Booking history interface
Profile management
Corporate account features
Phase 5 - Admin Interface
Operations dashboard
Ride management board
Fleet and driver management
Reporting interfaces
Content management system 11. Quality Assurance
Design Review Criteria
Consistent dark theme throughout
Strategic electric blue accents (not overwhelming)
Professional spacing and typography
Smooth hover and interaction effects
Responsive design across all breakpoints
High-quality, cinematic visual hierarchy
Loading states and micro-interactions
Performance optimizations implemented
Browser Testing
Chrome/Safari/Firefox latest versions
Mobile browsers (iOS Safari, Chrome Mobile)
Accessibility testing with screen readers
Performance testing with throttled connections
This design system creates a premium, sophisticated experience that matches luxury transportation services while maintaining excellent usability and accessibility standards.

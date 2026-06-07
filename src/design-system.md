# CirclePay Design System

## Brand Identity

**Product**: CirclePay - Decentralized Rotational Savings & Trust Protocol
**Industry**: Fintech/Web3/DeFi
**Target Users**: Emerging market users, crypto-savvy communities, group savers

## Color Palette

### Primary Colors
- **Green (#22c55e)**: Trust, growth, success, financial health
- **Dark Green (#15803d)**: Authority, stability, depth
- **Forest (#0f7938)**: Premium, sophisticated
- **Black (#111827)**: Neutral, professional, crypto standard

### Accent Colors
- **Mint (#00d9a3)**: Highlights, interactive elements
- **Neon Green (#39ff14)**: Calls-to-action, alerts
- **Lime (#84cc16)**: Progress, positive status
- **Gold (#fbbf24)**: Premium features, achievements

### Semantic Colors
- **Success (#10b981)**: Completed transactions, positive events
- **Warning (#f59e0b)**: Caution, pending actions
- **Danger (#ef4444)**: Errors, critical alerts
- **Info (#3b82f6)**: Information, neutral updates

## Typography

**Font Families**:
- Headers: Inter (Bold, SemiBold) - Modern, professional
- Body: Inter (Regular, Medium) - Clean, readable
- Code: IBM Plex Mono (Regular) - Technical components

**Sizes**:
- H1: 2.5rem (40px) - Page titles
- H2: 2rem (32px) - Section headers
- H3: 1.5rem (24px) - Subsection headers
- H4: 1.25rem (20px) - Card titles
- Body: 1rem (16px) - Main content
- Small: 0.875rem (14px) - Labels, captions
- Tiny: 0.75rem (12px) - Metadata

## Spacing System

8px base unit:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

## Components

### Cards
- Background: rgba(15, 23, 42, 0.8) with border
- Border: 1px solid rgba(34, 197, 94, 0.2)
- Padding: md (16px)
- Border radius: 12px
- Shadow: 0 4px 6px rgba(0, 0, 0, 0.1)
- Hover: Green glow effect

### Buttons
- Primary: Green background, white text
- Secondary: Transparent with green border
- Danger: Red background
- Loading: Pulse animation

### Inputs
- Background: rgba(31, 41, 55, 0.5)
- Border: 1px solid rgba(34, 197, 94, 0.3)
- Focus: Green glow + 2px green border
- Placeholder: rgba(156, 163, 175, 0.6)

### Badges
- Crypto token: Gray background
- Status: Color-coded (success, warning, danger)
- Amount: Monospace, bold

## Effects

### Shadows
- sm: 0 1px 2px rgba(0, 0, 0, 0.05)
- md: 0 4px 6px rgba(0, 0, 0, 0.1)
- lg: 0 10px 15px rgba(0, 0, 0, 0.2)
- green-glow: 0 0 20px rgba(34, 197, 94, 0.3)

### Animations
- Transitions: 200-300ms ease
- Hover: Smooth scale (1.02x) + subtle shadow increase
- Loading: Pulse green effect
- Success: Brief green flash + checkmark

## Layouts

### Navigation
- Fixed top navbar: Dark background with green accents
- Responsive: Hamburger menu on mobile
- Active state: Green underline or background

### Sidebar Navigation (Desktop)
- Fixed left sidebar: 280px width
- Sticky on scroll
- Icons + labels
- Collapsible on mobile

### Content Areas
- Max width: 1200px (with padding)
- Full width on mobile
- Responsive grid: 1 column mobile, 2 tablet, 3+ desktop

## Accessibility

- Minimum contrast: 4.5:1 for text
- Focus states: Visible 2px green outline
- Font sizes: 14px minimum for body
- Line height: 1.5 minimum
- Color not only indicator: Always use icons/text
- Keyboard navigation: Tab order logical

## Anti-patterns (AVOID)

- Blinking animations (use pulse instead)
- Low contrast text on green background
- Neon colors on dark background (too harsh)
- Busy gradients (max 2 colors, subtle blending)
- Oversized shadows (keep depth subtle)
- Emoji as icons (use SVG/Heroicons)

## Responsive Breakpoints

- Mobile: 375px
- Tablet: 768px
- Desktop: 1024px
- Wide: 1440px

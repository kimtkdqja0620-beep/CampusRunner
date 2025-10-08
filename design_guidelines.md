# 캠퍼스러너 Design Guidelines

## Design Approach: Reference-Based (Community + Fitness Apps)

Drawing inspiration from Nike Run Club, Strava, and Korean youth-focused platforms, creating an energetic yet approachable design that resonates with 20대 대학생 감성.

**Core Design Principles:**
- Youthful energy without overwhelming visuals
- Community-first, welcoming atmosphere
- Clear information hierarchy for quick scanning
- Mobile-optimized experience (Korean students primarily use mobile)

## Color Palette

**Light Mode:**
- Primary: 16 85% 55% (vibrant orange-red, energetic and motivating)
- Background: 0 0% 100% (clean white)
- Surface: 210 40% 98% (soft off-white for cards)
- Text Primary: 222 47% 11% (near black for readability)
- Text Secondary: 215 20% 40% (muted slate for supporting text)
- Success (Active runs): 142 76% 36% (green for active status)
- Muted: 215 16% 70% (for disabled/past runs)

**Dark Mode:**
- Primary: 16 90% 60% (slightly brighter orange-red)
- Background: 222 47% 11% (deep dark blue-grey)
- Surface: 217 32% 17% (elevated surface)
- Text Primary: 210 40% 98% (soft white)
- Text Secondary: 215 20% 65% (lighter muted)

## Typography

**Font Families:**
- Primary: 'Pretendard' (via CDN) - Korean-optimized, modern sans-serif
- Fallback: 'Inter', system-ui, sans-serif

**Type Scale:**
- Hero Headline: text-5xl md:text-6xl font-bold (landing hero)
- Section Titles: text-3xl md:text-4xl font-bold 
- Card Titles: text-xl font-semibold
- Body Text: text-base leading-relaxed
- Captions/Meta: text-sm text-secondary

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20
- Component padding: p-6 md:p-8
- Section spacing: py-16 md:py-20
- Card gaps: gap-6 md:gap-8
- Tight spacing for related items: space-y-2

**Container Strategy:**
- Max width: max-w-7xl mx-auto px-4
- Content sections: max-w-6xl
- Form containers: max-w-2xl

## Component Library

### Hero Section
- Height: min-h-[70vh] with gradient overlay
- Background: Dynamic running track/campus image with dark overlay (opacity-60)
- Content: Centered, text-white with primary CTA button
- Tagline emphasizing community: "함께 달리면 더 멀리 갈 수 있습니다"

### Running Cards (Active Listings)
- Design: Elevated cards with subtle shadow and hover lift effect
- Layout: Grid lg:grid-cols-2 xl:grid-cols-3 gap-6
- Content Structure:
  - Badge top-right: "모집중" (green badge)
  - Date/time prominent at top
  - Location with map pin icon
  - Participant count: "3/10명 참여중" style progress indicator
  - Distance/time expectations
  - Primary CTA: "참여 신청하기" button

### Forms (러닝 개설, 광고 신청)
- Style: Clean, spacious with focus states
- Input fields: Rounded-lg border-2 with focus:ring-2 focus:ring-primary
- Labels: font-medium mb-2 above each field
- Validation: Inline error messages in red-500
- Submit buttons: Full-width on mobile, auto on desktop

### "왜 함께 달려야 하는지" Section
- Design: 2-column layout on desktop (text + visual)
- Tone: Conversational, emoji-friendly (🏃‍♂️, 💪, 🎯)
- Content cards: 3 benefit cards with icons
  - "동기부여" - Motivation from peers
  - "새로운 친구" - Meet campus friends
  - "건강한 루틴" - Build healthy habits

### Admin Dashboard
- Layout: Sidebar navigation (러닝 신청 관리, 광고 신청)
- Tables: Striped rows, sticky header, responsive
- Action buttons: Small "숨김 처리" button with destructive styling
- Status indicators: Color-coded badges (모집중/취소됨)

### Footer (광고주 모집)
- Background: Subtle gradient or solid surface color
- Layout: 2-column (explanation + form) on desktop
- Form: Compact, same styling as main forms
- Trust elements: "신뢰할 수 있는 파트너십" messaging

## Visual Elements

### Images
- **Hero Image:** Wide-angle shot of students running on campus track at golden hour (warm, energetic, community feel) - Full-width with gradient overlay
- **Why Section:** Collage-style photos of diverse students running together (authentic, candid moments)
- **Card Thumbnails:** Small location thumbnails for each running listing (optional, if available)

### Icons
Use Heroicons (outline style) for:
- Calendar (러닝 날짜)
- Clock (시간)
- Map Pin (장소)
- Users (참여 인원)
- Lightning (거리/속도)
- Chat (오픈채팅)

### Animations
Minimal, purposeful only:
- Card hover: translateY(-4px) with shadow increase
- Button hover: slight scale or background darken
- Form focus: smooth ring appearance
- NO page load animations, NO scroll-triggered effects

## Responsive Behavior

**Mobile-First Breakpoints:**
- Base (mobile): Single column, stacked cards
- md (tablet): 2-column grids where appropriate
- lg (desktop): 3-column for running cards, 2-column for forms

**Touch Optimization:**
- Buttons: min-h-12 for easy tapping
- Form inputs: h-12 with text-base
- Card interactive areas: full card clickable

## Accessibility

- Contrast ratios: WCAG AA compliant
- Dark mode: Consistent across all pages including forms
- Focus indicators: Visible 2px ring on all interactive elements
- Form labels: Always visible, associated with inputs
- Status badges: Not color-only (include text/icons)

## Key UX Patterns

1. **Running Listings:** Filter logic built-in (only future + 모집중), sorted by date
2. **Join Flow:** Click card → Modal/page with details → Join button → Success message with 오픈채팅 link
3. **Create Flow:** Form submission → Success → Admin approval → Auto-publish
4. **Admin Actions:** [숨김 처리] → Confirm modal → Status update → UI refresh

This design creates an energetic, trustworthy platform that feels native to Korean university culture while maintaining clarity and usability.
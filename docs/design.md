# StudentBoard Design System & UX Principles

## Design Philosophy

StudentBoard's design reflects our mission: making professional opportunities accessible to all students. Our interface should feel:

- **Approachable:** Not intimidating or corporate
- **Efficient:** Users accomplish goals quickly
- **Modern:** Contemporary aesthetics that appeal to Gen Z
- **Inclusive:** Accessible to users of all abilities
- **Trustworthy:** Professional enough to inspire confidence

**Design Mantra:** "Simple enough for a high school student, powerful enough for career growth."

---

## UX Principles

### 1. Clarity Over Cleverness

**Principle:** Users should never wonder what to do next.

**Application:**
- Clear labels and CTAs (no jargon or ambiguity)
- Obvious navigation and wayfinding
- Plain language, not marketing speak
- Visual hierarchy guides the eye

**Example:**
- ✅ "Apply to this job"
- ❌ "Express interest" or "Engage opportunity"

### 2. Speed and Responsiveness

**Principle:** Fast interfaces feel effortless.

**Application:**
- Aim for <1 second page loads
- Optimistic UI updates (instant feedback)
- Skeleton screens for loading content
- Progressive enhancement (show content as it loads)

**Performance Budget:**
- Initial page load: <2 seconds
- Time to interactive: <3 seconds
- Lighthouse score: >90

### 3. Progressive Disclosure

**Principle:** Show what users need now, hide complexity until necessary.

**Application:**
- Simple forms with optional advanced options
- Collapsible sections for detailed information
- Tooltips for additional context
- Multi-step processes for complex tasks

**Example:**
- Basic search → Advanced filters (collapsed by default)
- Quick apply → Custom cover letter (optional)

### 4. Forgiveness and Reversibility

**Principle:** Users should feel safe to explore without fear of mistakes.

**Application:**
- Undo options for destructive actions
- Confirmation dialogs for critical operations
- Auto-save on forms
- Draft states for content creation

**Example:**
- "Delete opportunity" → "Are you sure? This can't be undone"
- Save drafts of applications automatically

### 5. Consistency

**Principle:** Similar things should look and behave similarly.

**Application:**
- Consistent component library
- Predictable navigation
- Standardized button styles and actions
- Uniform spacing and layout patterns

**Example:**
- All primary CTAs use the blue gradient button style
- All forms use the same input components

### 6. Accessibility First

**Principle:** Design for everyone, including those with disabilities.

**Application:**
- WCAG AA compliance minimum
- Keyboard navigation for all functions
- Screen reader compatibility
- Sufficient color contrast
- Focus indicators on interactive elements

**Tools:**
- axe DevTools for automated testing
- Manual keyboard navigation testing
- Screen reader testing (NVDA, JAWS, VoiceOver)

### 7. Mobile-First Design

**Principle:** Most students browse on phones. Design for mobile, enhance for desktop.

**Application:**
- Touch-friendly targets (44×44px minimum)
- Thumb-friendly navigation (bottom nav on mobile)
- Simplified layouts for small screens
- Progressive enhancement for larger screens

**Breakpoints:**
- Mobile: <640px
- Tablet: 640px - 1024px
- Desktop: >1024px
- Large Desktop: >1440px

### 8. Content-First Design

**Principle:** Content is king. Design serves content.

**Application:**
- Readable typography (16px minimum)
- Adequate white space
- Scannable content (headings, bullets)
- Focus on hierarchy and flow

---

## Visual Design System

### Color System

**Primary Colors** (from brand.md):
- Sky Blue: `#00C8FF`
- Ocean Blue: `#0066FF`
- Link Blue: `#0052CC`

**Neutrals:**
- White: `#FFFFFF`
- Gray 50: `#F5F7FA`
- Gray 100: `#E5E7EB`
- Gray 300: `#D1D5DB`
- Gray 500: `#6B7280`
- Gray 700: `#374151`
- Gray 900: `#1F2937`
- Black: `#1A1A1A`

**Semantic Colors:**
- Success: `#10B981` (green)
- Warning: `#F59E0B` (amber)
- Error: `#EF4444` (red)
- Info: `#3B82F6` (blue)

**Usage Guidelines:**

| Element | Color | Rationale |
|---------|-------|-----------|
| Primary CTA | Sky Blue → Ocean Blue gradient | Draws attention, brand identity |
| Secondary CTA | Gray 700 outline | Less prominent, still clear |
| Text (primary) | Gray 900 | High readability |
| Text (secondary) | Gray 600 | Less important info |
| Links | Link Blue | Standard web convention |
| Backgrounds | White, Gray 50 | Clean, not distracting |
| Success messages | Success Green | Universal success indicator |
| Error messages | Error Red | Universal error indicator |

### Typography System

**Font:** Inter (primary), system font stack as fallback

**Type Scale:**
```css
--font-size-xs: 0.75rem;   /* 12px */
--font-size-sm: 0.875rem;  /* 14px */
--font-size-base: 1rem;    /* 16px */
--font-size-lg: 1.125rem;  /* 18px */
--font-size-xl: 1.25rem;   /* 20px */
--font-size-2xl: 1.5rem;   /* 24px */
--font-size-3xl: 1.875rem; /* 30px */
--font-size-4xl: 2.25rem;  /* 36px */
--font-size-5xl: 3rem;     /* 48px */
```

**Font Weights:**
- Regular: 400 (body text)
- Medium: 500 (emphasis)
- Semi-Bold: 600 (subheadings, buttons)
- Bold: 700 (headings)

**Line Heights:**
- Tight: 1.25 (headings)
- Normal: 1.5 (UI text)
- Relaxed: 1.75 (long-form content)

**Usage:**
```css
/* Heading 1 */
font-size: 2.25rem; /* 36px */
font-weight: 700;
line-height: 1.25;

/* Body Text */
font-size: 1rem; /* 16px */
font-weight: 400;
line-height: 1.5;

/* Small Text */
font-size: 0.875rem; /* 14px */
font-weight: 400;
line-height: 1.5;
```

### Spacing System

**8px Grid:** All spacing is a multiple of 8px for visual consistency.

```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
```

**Usage Guidelines:**
- Small gaps (icon to text): 8px
- Component padding: 16px
- Section spacing: 32-48px
- Page margins: 16px (mobile), 32px (desktop)

### Border Radius

```css
--radius-sm: 0.25rem;  /* 4px - small elements */
--radius-md: 0.5rem;   /* 8px - cards, inputs */
--radius-lg: 0.75rem;  /* 12px - modals */
--radius-xl: 1rem;     /* 16px - large cards */
--radius-full: 9999px; /* Pills, avatars */
```

### Shadows

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

**Usage:**
- Cards at rest: shadow-sm
- Cards on hover: shadow-md
- Modals, dropdowns: shadow-lg
- Hero elements: shadow-xl

---

## Component Library

### Core Components

#### 1. Button

**Variants:**
- **Primary:** Gradient blue, white text (main actions)
- **Secondary:** Gray outline, gray text (secondary actions)
- **Tertiary:** Text only, no background (less important)
- **Danger:** Red background, white text (destructive actions)

**States:**
- Default
- Hover (darker shade or shadow)
- Active (slightly depressed)
- Disabled (50% opacity, no pointer)
- Loading (spinner inside button)

**Sizes:**
- Small: 32px height, 14px text
- Medium: 40px height, 16px text
- Large: 48px height, 18px text

**Example:**
```jsx
<Button variant="primary" size="medium">
  Apply Now
</Button>
```

#### 2. Input

**Types:**
- Text, Email, Password, Number, URL
- Textarea (multiline)
- Select (dropdown)
- Checkbox
- Radio
- File upload

**States:**
- Default
- Focus (blue border, subtle glow)
- Error (red border, error message below)
- Disabled
- Success (green border)

**Anatomy:**
- Label (above input)
- Input field
- Helper text or error message (below)
- Optional icon (inside input)

**Example:**
```jsx
<Input
  label="Email address"
  type="email"
  placeholder="you@example.com"
  error="Please enter a valid email"
/>
```

#### 3. Card

**Purpose:** Container for related content (opportunities, profiles, etc.)

**Anatomy:**
- Image or icon (optional)
- Title
- Description
- Metadata (date, location, etc.)
- CTA button

**Variants:**
- Default: White background, subtle shadow
- Hover: Shadow increases, slight scale
- Selected: Blue border

**Example:**
```jsx
<Card>
  <CardImage src="company-logo.jpg" />
  <CardTitle>Software Engineering Intern</CardTitle>
  <CardDescription>TechCorp • Madrid • Remote</CardDescription>
  <CardFooter>
    <Button variant="primary">Apply</Button>
  </CardFooter>
</Card>
```

#### 4. Modal

**Purpose:** Focus user attention on a specific task.

**Anatomy:**
- Overlay (darkens background)
- Modal container (centered, white background)
- Close button (X in top-right)
- Header with title
- Body content
- Footer with actions

**Sizes:**
- Small: 400px max-width
- Medium: 600px max-width
- Large: 800px max-width
- Full: 90% viewport (mobile)

**Accessibility:**
- Trap focus inside modal
- Escape key closes
- Click outside to close (optional)

#### 5. Navigation Bar

**Desktop:**
- Logo (left)
- Navigation links (center)
- User menu (right)
- Search bar (optional)

**Mobile:**
- Logo (left)
- Hamburger menu (right)
- Drawer from side or bottom sheet

**Sticky:** Stays at top on scroll (yes/no, test with users)

#### 6. Avatar

**Purpose:** Display user or company profile picture.

**Sizes:**
- XS: 24px
- SM: 32px
- MD: 40px
- LG: 64px
- XL: 128px

**Fallback:** Initials on colored background if no image

**Example:**
```jsx
<Avatar
  src="profile.jpg"
  alt="John Doe"
  size="md"
  fallback="JD"
/>
```

#### 7. Badge

**Purpose:** Display status, category, or count.

**Variants:**
- Default (gray)
- Primary (blue)
- Success (green)
- Warning (yellow)
- Error (red)

**Example:**
```jsx
<Badge variant="success">Accepted</Badge>
<Badge variant="primary">Internship</Badge>
```

#### 8. Toast / Notification

**Purpose:** Temporary feedback message.

**Types:**
- Success (green, checkmark icon)
- Error (red, X icon)
- Warning (yellow, alert icon)
- Info (blue, info icon)

**Behavior:**
- Slide in from top or bottom
- Auto-dismiss after 5 seconds (or user closes)
- Max 3 toasts on screen at once

#### 9. Empty State

**Purpose:** Communicate when there's no content to display.

**Anatomy:**
- Illustration or icon
- Heading ("No opportunities yet")
- Description ("Check back later or adjust your filters")
- Optional CTA button

**Tone:** Encouraging, not frustrating

#### 10. Skeleton Loader

**Purpose:** Indicate content is loading.

**Design:**
- Gray placeholder shapes mimicking content
- Subtle shimmer animation
- Match layout of actual content

---

## Page Layouts

### Landing Page

**Structure:**
1. **Hero Section:**
   - Compelling headline
   - Subheading (value proposition)
   - CTA button (Sign Up)
   - Hero image or illustration

2. **How It Works:**
   - 3-step process
   - Icons + short descriptions

3. **Features:**
   - 3-4 key features
   - Icon, title, description for each

4. **Social Proof:**
   - Testimonials or stats
   - Logos of partner companies (if any)

5. **Final CTA:**
   - Reinforce value
   - Sign Up button

6. **Footer:**
   - Links (About, Help, Terms, Privacy)
   - Social media icons
   - Copyright

**Layout:** Full-width sections with max-width container for content (1200px)

### Dashboard (Student)

**Layout:**
- Sidebar navigation (desktop) or bottom nav (mobile)
- Main content area

**Sections:**
1. Welcome message ("Hi, [Name]")
2. Profile completion reminder (if incomplete)
3. Recommended opportunities (cards grid)
4. Application status overview (cards or table)
5. Recent activity (list)

**Key Actions:**
- Search opportunities (prominent search bar)
- Quick access to profile
- Notifications badge

### Dashboard (Company)

**Sections:**
1. Welcome message
2. Posted opportunities (table or cards)
3. New applications count
4. Recent messages

**Key Actions:**
- Post new opportunity (prominent button)
- View all applicants
- Manage opportunities

### Opportunity Listing Page

**Layout:**
- Search bar (top)
- Filters sidebar (left, collapsible on mobile)
- Opportunity cards grid (main area)
- Pagination or infinite scroll (bottom)

**Filters:**
- Type (Internship, Part-time, Entry-level)
- Location (city or remote)
- Industry
- Posted date

**Sort Options:**
- Most recent
- Closing soon
- Best match (if logged in)

### Opportunity Detail Page

**Layout:**
- Company logo and name (top)
- Opportunity title
- Metadata (location, type, posted date, deadline)
- Apply button (sticky on mobile)
- Description (rich text)
- Requirements (bulleted list)
- About the company
- Similar opportunities (bottom)

**Sidebar (desktop):**
- Quick stats (applicants count, views)
- Share buttons
- Save for later button

### Profile Page

**Student Profile:**
- Profile photo (top)
- Name, university, degree
- Skills tags
- Bio
- CV download button
- Projects / portfolio (optional)
- Edit button (own profile only)

**Company Profile:**
- Logo
- Company name
- Industry, size, location
- Description
- Website link
- Open opportunities (list)

### Application Flow

**Step 1: Review Application**
- Pre-filled with profile data
- Opportunity summary
- Optional cover letter field
- Review CV (link to view)

**Step 2: Confirm**
- Summary of what will be sent
- Submit button

**Step 3: Success**
- Confirmation message
- Next steps (what to expect)
- View other opportunities CTA

---

## Interaction Patterns

### Hover States

- **Cards:** Lift slightly (translateY -4px), increase shadow
- **Buttons:** Darken background or border
- **Links:** Underline appears
- **Images:** Slight zoom or overlay

### Focus States

- **Keyboard navigation:** Blue outline (2px solid)
- **Form inputs:** Blue border, subtle shadow

### Loading States

- **Buttons:** Show spinner, disable interaction
- **Pages:** Skeleton loaders or spinner
- **Infinite scroll:** Spinner at bottom

### Error States

- **Forms:** Red border, error message below field
- **Pages:** Error message with retry button
- **Toasts:** Red toast with error message

### Success States

- **Forms:** Green checkmark, success message
- **Actions:** Green toast ("Application submitted!")

---

## Responsive Design Strategy

### Mobile (< 640px)

- Single column layouts
- Bottom navigation (tab bar)
- Full-width cards
- Collapsible filters (drawer)
- Simplified forms (fewer fields per screen)
- Touch-friendly targets (44px minimum)

### Tablet (640px - 1024px)

- 2-column grids for cards
- Side navigation or top tabs
- More content visible at once

### Desktop (> 1024px)

- 3-column grids for cards
- Sidebar navigation
- More compact spacing
- Hover interactions

### Large Desktop (> 1440px)

- Max-width container (1200-1400px)
- More white space
- 4-column grids if appropriate

---

## Animation & Motion

**Principles:**
- Purposeful, not decorative
- Fast (200-300ms typically)
- Smooth (ease-out or ease-in-out)

**Use Cases:**
- Page transitions (fade in, slide)
- Modals (fade in background, scale modal from center)
- Dropdowns (slide down with fade)
- Toasts (slide in from top or bottom)
- Button click (slight scale down)
- Card hover (lift and shadow)

**Timing:**
```css
--duration-fast: 150ms;
--duration-base: 200ms;
--duration-slow: 300ms;
--easing: cubic-bezier(0.4, 0, 0.2, 1); /* ease-in-out */
```

**Accessibility Consideration:**
- Respect `prefers-reduced-motion` media query
- Disable or minimize animations for users with motion sensitivities

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Accessibility Guidelines

### WCAG AA Compliance

**Color Contrast:**
- Normal text: 4.5:1 minimum
- Large text (18px+): 3:1 minimum
- Interactive elements: 3:1 against adjacent colors

**Keyboard Navigation:**
- All interactive elements reachable via Tab
- Logical tab order (top to bottom, left to right)
- Escape key closes modals and dropdowns
- Enter/Space activates buttons

**Screen Readers:**
- Semantic HTML (nav, main, article, aside, footer)
- ARIA labels where needed (aria-label, aria-labelledby)
- Alt text for all images
- Hidden text for icon-only buttons ("screen reader only" class)

**Forms:**
- Labels associated with inputs (for attribute)
- Error messages announced to screen readers
- Required fields marked (both visually and with aria-required)

**Focus Management:**
- Visible focus indicators (don't remove outline without replacement)
- Focus trap in modals
- Return focus after closing modal

### Testing Checklist

- [ ] Keyboard navigation works for all features
- [ ] Screen reader announces content correctly (NVDA, JAWS, VoiceOver)
- [ ] Color contrast passes WCAG AA (use axe DevTools)
- [ ] Forms are accessible (labels, errors, required fields)
- [ ] Images have alt text
- [ ] Videos have captions (if applicable)
- [ ] Page structure is semantic (headings hierarchy, landmarks)

---

## Design Workflow

### 1. Research & Discovery
- User research (interviews, surveys)
- Competitive analysis (how do similar platforms solve this?)
- Define user stories and requirements

### 2. Wireframing
- Low-fidelity sketches or wireframes (Figma, paper)
- Focus on structure and flow, not visuals
- Get feedback from team

### 3. High-Fidelity Mockups
- Apply design system (colors, typography, components)
- Design all states (default, hover, error, loading, empty)
- Design responsive variants (mobile, tablet, desktop)

### 4. Prototyping
- Interactive prototype in Figma
- Simulate user flow
- User testing with prototype

### 5. Developer Handoff
- Annotate designs with specs (spacing, sizing)
- Export assets (icons, images, logos)
- Share Figma link with inspect mode
- Communicate interactions and animations

### 6. Implementation
- Developers build using component library
- Regular check-ins with designer
- Review in staging environment

### 7. QA & Refinement
- Test on real devices
- Accessibility audit
- Visual QA (does it match design?)
- Iterate based on findings

---

## Design Tools & Resources

**Design:**
- Figma (UI design, prototyping, collaboration)
- FigJam (brainstorming, user flows)

**Icons:**
- Heroicons (free, open-source)
- Lucide (modern icon library)
- React Icons (comprehensive library)

**Illustrations:**
- unDraw (free, customizable)
- Storyset (animated illustrations)
- DrawKit (free and premium)

**Images:**
- Unsplash (free, high-quality photos)
- Pexels (free stock photos)

**Component Library:**
- shadcn/ui (copy-paste components, Radix UI primitives)
- Tailwind UI (premium components)

**Inspiration:**
- Dribbble (design inspiration)
- Behance (case studies)
- Mobbin (mobile app design patterns)
- Land-book (landing page inspiration)

---

## Design Checklist (Before Launch)

### Visual Design
- [ ] Brand colors consistently applied
- [ ] Typography follows system
- [ ] Spacing follows 8px grid
- [ ] Consistent border radius
- [ ] Shadows applied appropriately

### UX & Usability
- [ ] Navigation is intuitive
- [ ] CTAs are clear and prominent
- [ ] Forms are simple and logical
- [ ] Error messages are helpful
- [ ] Success feedback is clear
- [ ] Loading states are implemented
- [ ] Empty states are friendly

### Responsive Design
- [ ] Looks good on mobile (320px width)
- [ ] Looks good on tablet
- [ ] Looks good on desktop
- [ ] Looks good on large screens (1440px+)
- [ ] Touch targets are 44px+ on mobile

### Accessibility
- [ ] WCAG AA contrast ratios met
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Focus indicators visible
- [ ] Alt text on images
- [ ] Forms are accessible

### Performance
- [ ] Images optimized (WebP, lazy loading)
- [ ] Lighthouse score >90
- [ ] Page load <2 seconds

### Polish
- [ ] Consistent hover and focus states
- [ ] Smooth animations (respecting reduced motion)
- [ ] No placeholder content (Lorem Ipsum)
- [ ] All images have proper aspect ratios
- [ ] Footer and legal pages complete

---

## Continuous Improvement

**Post-Launch:**
- Monitor analytics (heatmaps, session recordings)
- Collect user feedback
- Run usability tests
- A/B test variations
- Iterate based on data

**Quarterly Design Review:**
- Review design system (is it still serving us?)
- Audit for consistency
- Update components as needed
- Document new patterns

---

**Document Version:** 1.0
**Last Updated:** October 2025
**Owner:** Design Lead
**Review Schedule:** Quarterly or before major redesigns

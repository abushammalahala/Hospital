# CreatorCare Clinic - Website Specification

## Project Overview
- **Project Name**: CreatorCare Clinic
- **Type**: Single-page responsive website
- **Core Functionality**: A fictional hospital website specializing in treating burnout, creative blocks, and mental health issues for content creators (YouTubers, streamers, writers)
- **Target Users**: Content creators experiencing burnout or creative blocks

## UI/UX Specification

### Layout Structure
- **Navigation**: Fixed top navbar with smooth scrolling to sections
- **Hero Section**: Full-width banner with calming visuals and tagline
- **Content Sections**: About Us, Services, Patient Portal, Blog, Contact
- **Footer**: Copyright, links, social media icons

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- Primary: #2D7D9A (Calm Teal)
- Secondary: #3AAFA9 (Soft Turquoise)
- Accent: #FF6B6B (Coral for CTAs)
- Background Light: #F7FDFC (Off-white with slight teal)
- Background Dark: #1A3A47 (Deep Teal for footer)
- Text Primary: #2C3E50 (Dark Blue-Gray)
- Text Secondary: #5D6D7E (Medium Gray)
- Success: #27AE60 (Green for positive elements)

#### Typography
- Headings: 'Poppins', sans-serif (bold, modern)
- Body: 'Open Sans', sans-serif (readable, clean)
- Hero Title: 3.5rem (desktop), 2.5rem (mobile)
- Section Titles: 2.5rem (desktop), 1.8rem (mobile)
- Body Text: 1rem
- Small Text: 0.875rem

#### Spacing System
- Section Padding: 80px vertical (desktop), 50px (mobile)
- Container Max Width: 1200px
- Card Padding: 30px
- Element Margins: 20px standard

#### Visual Effects
- Box shadows: 0 10px 30px rgba(45, 125, 154, 0.15)
- Border radius: 12px for cards, 8px for buttons
- Hover transitions: 0.3s ease
- Scroll animations: Fade-in on scroll

### Components

#### Navigation
- Logo (left): "CreatorCare Clinic" with icon
- Menu items (right): Home, About, Services, Portal, Blog, Contact
- Mobile: Hamburger menu with slide-in drawer
- Active state: Underline with primary color
- Hover: Color change to accent

#### Hero Section
- Background: Gradient from #2D7D9A to #3AAFA9 with floating shapes
- Tagline: "Recharge Your Creativity"
- Subtitle: "Where burnt-out creators come to heal their minds and spark new ideas"
- CTA Button: "Book Your Session" with hover effect
- Decorative elements: Floating creative icons (camera, pencil, stream)

#### About Us Section
- Mission statement with engaging text
- Team grid: 4 "Creative Therapists" with photos and quirky titles
- Fun facts: 3 interesting statistics with icons

#### Services Section
- 6 service cards in grid layout (2x3 on desktop, 1 column mobile)
- Each card: Icon, title, description, price, "Learn More" button
- Services:
  1. Idea Infusion ($150/session) - "Jumpstart your creative engine"
  2. Stream Therapy ($200/session) - "Recover from streaming burnout"
  3. Burnout Recovery Package ($500/3 sessions) - "Complete reset for tired creators"
  4. Writer's Block Surgery ($175/session) - "Remove mental obstacles"
  5. Collaboration Detox ($120/session) - "Find your solo creative voice"
  6. Algorithm Anxiety Relief ($180/session) - "Stop stressing about views"

#### Patient Portal Section
- Login form: Email, Password, "Remember Me" checkbox, Login button
- Signup form: Name, Email, Password, Confirm Password, Signup button
- Toggle between login/signup with tabs

#### Blog Section
- 3 article cards with:
  - Featured image placeholder
  - Category tag
  - Title
  - Excerpt (2 lines)
  - "Read More" link
- Articles:
  1. "5 Signs You're Experiencing Creator Burnout"
  2. "How to Take a Break Without Losing Your Audience"
  3. "The Science Behind Creative Blocks"

#### Contact Section
- Contact form: Name, Email, Subject, Message, Submit button
- Contact info: Phone, Email, Address
- Map placeholder
- Social media icons: Instagram, Twitter, YouTube, Discord

#### Footer
- Logo and brief description
- Quick links: Home, About, Services, Contact, Privacy Policy
- Social media icons
- Copyright: "© 2024 CreatorCare Clinic. All rights reserved."

### Accessibility Features
- ARIA labels on interactive elements
- Alt text for all images
- Keyboard navigation support
- Focus states on all form elements
- Color contrast ratio ≥ 4.5:1
- Skip to content link

## Functionality Specification

### Core Features
1. Smooth scroll navigation
2. Mobile hamburger menu toggle
3. Tab switching for Portal (Login/Signup)
4. Form validation for Contact and Portal forms
5. Scroll-triggered animations
6. Interactive hover effects

### User Interactions
- Click navigation → smooth scroll to section
- Click hamburger → toggle mobile menu
- Click portal tab → switch between login/signup forms
- Submit contact form → show success message (simulated)
- Submit portal form → show success message (simulated)
- Scroll → trigger fade-in animations

### Edge Cases
- Empty form submissions → show validation errors
- Invalid email format → show specific error message
- Very long content → proper text wrapping

## Acceptance Criteria
1. ✅ All 7 sections visible and properly styled
2. ✅ Navigation works with smooth scrolling
3. ✅ Mobile menu functions correctly
4. ✅ All forms have validation
5. ✅ Colors match specification exactly
6. ✅ Typography is consistent throughout
7. ✅ Animations are smooth and not jarring
8. ✅ All interactive elements have hover states
9. ✅ Site is fully responsive
10. ✅ Accessibility features implemented

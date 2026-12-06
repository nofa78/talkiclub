# ta!k Website — Project Context

## Project
Brand: ta!k
Site: talkiclub.com
Positioning in copy: Language training center in Kuwait City. Every level, from absolute beginner to advanced practice. Never "café," "lounge," "conversation club" — leads mistakenly assume ta!k is only for fluent speakers.
Stack: Next.js 16 App Router (static export), Tailwind CSS v4, next-intl (EN/AR), Supabase (forms — Phase 3), Cloudflare Pages
Languages: TypeScript, Arabic (RTL) + English (LTR) bilingual

## Brand Colors
Black: #000000
White: #FFFFFF
Soft Sage Green: #BFD1A0 (primary accent)
Warm Red: #B83D2D
Muted Teal: #719F9F
Soft Blush: #F4C5B9
Warm Mustard: #E8B960
Soft Yellow: #F5E184
Light Mint: #C8E6E0

## Brand Fonts
Display/Headlines: Fraunces (Google Font, weights 700 and 900)
Used for: all H1, H2, hero text, section titles, year numbers in timeline
Body/UI: Inter (Google Font, weights 400 and 500)
Used for: body text, navigation, buttons, captions, form labels
Arabic: Noto Sans Arabic (Google Font, weights 400, 500 and 700)
Used for: all Arabic text in both EN and AR versions
All fonts loaded via next/font/google with font-display: swap
Never use Tan St. Canard or Helvetica Now — not in this project

## Brand Voice
Bold, curious, human, slightly unconventional. Warm not corporate.
Never write: innovative methodology, optimal outcomes, comprehensive programs, cutting-edge, state-of-the-art, leverage, synergy, world-class
Do write: short active headlines, specific CTAs, honest human copy, specific places over abstractions
Primary EN hero line: You want to learn? Talk!
Primary AR hero line (LOCKED — exact spacing + shadda on تكلّم): تبي تتعلم ؟ تكلّم !
Secondary EN tagline for marketing use: Language is lived, not memorized
When the Arabic tagline is paired with English on a page, Arabic appears ABOVE English, always in Warm Red #B83D2D

## Primary CTA
"Know more" — leads to the enroll page where the user leaves name, email, phone, and language of interest. ta!k calls them back. Visits to the center are offered on the callback — the visit is to see the center and learn about programs, not to attend a class. Coffee is on the house during the visit. Never write "book a free class," "first class free," or "trial lesson" in the copy — those framings confused leads in the old positioning.

## Site Structure
/ — Homepage
/about — Brand story, mission, values, team, space
/method — The ta!k learning method (ta!k · play · culture)
/languages — All languages hub
/learn-italian-kuwait — SEO language page (repeat for all 8 languages)
/learn-spanish-kuwait
/learn-french-kuwait
/learn-german-kuwait
/learn-turkish-kuwait
/learn-english-kuwait
/learn-japanese-kuwait
/learn-korean-kuwait
/lifestyle — Events, workshops, cultural experiences
/community — Student stories, testimonials, Instagram feed
/pricing — Course prices and schedules
/enroll — Lead form: name, email, phone, language of interest → emails events@talkiclub.com → ta!k calls back
/contact — Location, map, WhatsApp, opening hours
/blog — Language and culture blog

## Key Technical Rules
- ALWAYS use next/image — never raw img tags
- ALWAYS use font-display: swap on all font declarations
- ALWAYS include aria-label on every icon-only button
- ALWAYS use semantic HTML: nav, main, section, article, aside, header, footer
- Arabic pages: dir=rtl on html element, body font-size 18px, line-height 1.8
- English pages: dir=ltr on html element, body font-size 16px, line-height 1.7
- WhatsApp floating button (bottom-right, fixed) present on ALL pages
- Mobile-first: build for 375px width first, then scale up
- Tailwind classes in order: base then sm: md: lg: xl:
- RTL layout: use Tailwind ps/pe instead of pl/pr for padding
- All images: descriptive alt text in both EN and AR
- Minimum tap target: 44x44px on all clickable mobile elements

## Physical Location (for SEO and contact)
Name: ta!k
Address: Sanam Tower, 30th Floor, Kuwait City, Kuwait
Phone: +965 2206 2440
Email: hello@talkiclub.com
Events / leads inbox: events@talkiclub.com
Instagram: @talkiclub
WhatsApp: +965 68887400

## Agent Team
Mark Web = UI/UX engineer and frontend developer
Linda Marcom = Brand director, visual designer, bilingual content creator AR/EN
Jim SEO = SEO strategist, schema markup, keywords, technical optimization

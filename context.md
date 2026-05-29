# VOID — Design Specification

> Alternative clothing brand website. Recreate with fidelity to aesthetic intent and corrections applied.

---

## Brand Identity

**Name:** VOID  
**Tagline:** "Less is everything."  
**Origin:** Alumínio, SP — Brazil  
**Concept:** Alternative streetwear for those who reject mainstream aesthetics. Oversized silhouettes, dark tones, clean cuts. No logos. No noise.  
**Voice:** Cold, confident, minimal. No exclamation marks in body copy. Titles can be aggressive.

---

## Visual System

### Color Palette

```css
--bg:           #0a0a0a   /* near-black background */
--surface:      #111111   /* cards, panels */
--surface-alt:  #1a1a1a   /* inputs, secondary surfaces */
--border:       #2a2a2a   /* subtle borders */
--text-primary: #f0f0f0   /* headings, main copy */
--text-muted:   #888888   /* subtitles, placeholders */
--accent:       #ffffff   /* CTAs, active states */
--accent-dim:   rgba(255,255,255,0.08) /* hover backgrounds */
Rules:

No other colors
No gradients of any kind
No colored accents — monochrome is intentional and non-negotiable
Noise / Grain Texture
Applied as a fixed ::after pseudo-element on body
Persists across scroll — does not move
Does not animate
Implementation options:
background-image: url("noise.png")
SVG feTurbulence filter
Opacity: 0.04 to 0.07 — subtle, never dominant
CSS

body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.05;
  background-image: url("noise.png");
  background-repeat: repeat;
  background-size: 200px 200px;
}
Typography
text

Display font:   "Anton" or "Oswald" — uppercase, wide, heavy (Google Fonts)
Body font:      "DM Sans" or "Sora" — clean, modern, readable (Google Fonts)
Script accent:  "Great Vibes" or "Pinyon Script" — ONLY for inline brand name "Void"
Usage rules:

Section titles → display font, uppercase, letter-spacing: 0.05em
Product names → display font, uppercase
Body copy → body font, font-weight: 400, line-height: 1.7
"Void" inline in paragraphs → script font, not bold, not italic-forced
Never use: Inter, Roboto, Arial, or any system font
Decorative Elements
Thin horizontal rules: 1px solid #2a2a2a — used as spacers and frame accents
Appear at left and right edges mid-page (~80px wide each side)
Section title borders: thin rectangular stroke around title text
border: 1px solid #ffffff
padding: 12px 32px
No drop shadows
No glow effects
No gradients
Navigation — Global (All Pages Except Login)
Top Bar
text

[Left]                            [Right]
🏠 (home icon)  ⚙ (filter icon)    🔍  👤  🛒
Position: fixed, top of page
Height: 64px
Background: transparent + backdrop-filter: blur(8px)
Icons: white SVG, 20px, no text labels
Active page icon: opacity: 1
Inactive icons: opacity: 0.5
Must be consistent across ALL pages — no hamburger menus on some pages and home icon on others
Bottom Bar (Hero page only)
text

[Left] 🏠  ⚙         [Center] •••        [Right] 𝕏  f  📷
Social icons: X (Twitter), Facebook, Instagram
Center dots: page indicator or menu trigger
Same fixed behavior, bottom of viewport
Pages
Page 1 — Hero / Home
Layout: Full viewport. Single screen. No scroll on first view.

Background:

Dark atmospheric photo: a figure in dark clothing, partially obscured, gothic aesthetic
CSS treatment: filter: grayscale(100%) brightness(0.4)
Photo fills left ~60% of viewport
If no photo available: use #0a0a0a solid with grain overlay only
Content layer:

text

[thin bordered rectangle]
        welcome                ← small caps, centered inside bordered box

VOID                           ← massive display type, ~180px, white, overlaps image

Less is everything.            ← rotated 90° clockwise, right edge, small, muted color
"welcome" box: border: 1px solid #ffffff, padding: 8px 24px, centered
"VOID": font-size: clamp(100px, 15vw, 180px), white, display font, uppercase
"Less is everything." → writing-mode: vertical-rl, transform: rotate(180deg) or rotate(0) depending on direction, font-size: 12px, color: #888888
Bottom bar: included (see Navigation)

Page 2 — Latest Drops (Product Grid)
Title block:

text

┌──────────────────────┐
│    LATEST DROPS      │   ← bordered box, centered on page
└──────────────────────┘
Spelling: LATEST — not "LASTEST"
Border: 1px solid #ffffff, padding: 12px 32px
Font: display font, uppercase, letter-spacing: 0.05em
Product Grid:

3 equal columns
gap: 1px or border: 1px solid #2a2a2a between cards
Each card:
text

┌─────────────────┐
│                 │
│  [product img]  │   ← background: #0d0d0d
│                 │
└─────────────────┘
PRODUCT NAME          ← display font, uppercase, 14px
$000.00 USD           ← body font, muted color (#888888), 13px
Card hover state:

Border: #2a2a2a → #ffffff
Image: transform: scale(1.03)
Transition: 300ms ease
Products to display:

Name	Price
MAD! BOXY T-SHIRT	$80.00 USD
STENCIL BOY HOODIE	$250.00 USD
NO EVIL LONG SLEEVE	$160.00 USD
Navigation arrows:

← and → flanking the grid
Currently decorative (no carousel logic required)
Style: thin, minimal, white, low opacity
Page 3 — Product Detail
Layout: 50/50 horizontal split, full viewport height

Left panel (50%):

Background: #000000
Product image: centered, large, no border on image itself
Grain overlay applied
Right panel (50%):

Background: #111111
Padding: 48px
Content aligned to top:
text

PRODUCT NAME          ← display font, ~52px, uppercase, line-height: 1.1
COLLECTION NAME       ← body font, uppercase, muted, letter-spacing: 0.15em, 13px

★★★★★                 ← star rating, 5 stars, dark metallic tone (~#555555)

[description text]    ← body font, 14px, muted, line-height: 1.7
                         2–4 sentences, written in Portuguese (Brazilian)

[  SIZE  ]            ← pill button, border: 1px solid #ffffff, bg: transparent
                         on click: opens size selector

$000.00 USD           ← display font, 42px, white

[ ADD TO CART ]  [⇪]  ← ADD TO CART: white bg, black text, bold uppercase, pill shape
                          ⇪ share icon: dark bg, icon only, pill shape
Rules:

No decorative extras
Whitespace does the compositional work
Stars must NOT be yellow/gold — use #555555 or similar dark metallic
Page 4 — About
Title:

text

ABOUT US
Centered, display font, uppercase, 48px
Spelling: ABOUT US — no apostrophe
Content block:

Centered on page
max-width: 640px
border: 1px solid #2a2a2a
padding: 48px
Body copy (use exactly):

Void is an alternative clothing brand born in Alumínio, SP — a quiet town where we found the space to create without compromise. We design for those who don't fit the mold: oversized silhouettes, dark tones, and clean cuts that speak louder than logos. No labels. No noise. Just Void.

Font: body font, centered, line-height: 1.9, font-size: 16px
"Void" → script font inline, not bold
Decorative horizontal lines at left and right edges of page:
width: 80px, height: 1px, background: #2a2a2a
Vertically centered with the text block
Positioned at the absolute left and right margins of the viewport
Page 5 — Feedbacks / Reviews
Title:

text

┌──────────────┐
│  FEEDBACKS   │   ← bordered box title
└──────────────┘
Spelling: FEEDBACKS — no apostrophe, not "FEEDBACK'S"
Same bordered box style as other section titles
Review layout: single card visible at a time (carousel)

text

[avatar — 80px circle, border: 1px solid #ffffff]

Reviewer Name         ← body font, 18px, white
★★★★★                 ← same dark metallic stars
[review text]         ← body font, 14px, muted, centered, max-width: 500px, line-height: 1.8
Avatar rules:

Do NOT use generic system silhouette icons
Use initials on a dark circle background (e.g. "GC" for Gustavo Cobello)
Or abstract geometric pattern unique per user
Sample review to render:

Reviewer: Gustavo Cobello
Rating: 5 stars
Avatar: "GC" initials on #1a1a1a circle
Text:
"Essa manga longa é simplesmente incrível. A estampa dos querubins com a frase 'F*CK EVIL' tem uma vibe dark e artística que eu amei, e o detalhe na manga é um diferencial e tanto. Tecido macio, confortável e com ótimo caimento. Já recebi vários elogios usando ela. Super recomendo."

Carousel navigation:

← and → arrows at card edges
Thin, minimal, white
Page 6 — Login
Layout: 50/50 horizontal split

Left panel (50%):

Full-bleed artistic photo: extreme close-up of a face or eye
Heavily grainy, desaturated: filter: grayscale(100%) brightness(0.5)
No text overlay
If no photo: #0a0a0a solid + grain
Right panel (50%):

Background: #0a0a0a
Content: vertically centered
text

HI CUSTOMER           ← display font, bold, ~64px, white, uppercase
welcome to Void       ← body font, regular, 18px, muted; "Void" in script font

[username          ]  ← pill input, bg: #1a1a1a, border: none, height: 48px
[password          ]  ← same style

                        forget your password?  ← right-aligned, muted, 12px

──────────  Or  ──────────   ← divider with label, muted

[ G  login with Google ]  ← dark pill button, Google "G" icon, border: 1px solid #2a2a2a

[ LOGIN ]             ← full-width pill, bg: #ffffff, color: #000000,
                          font-weight: 700, uppercase, height: 52px
Input states:

Default: background: #1a1a1a, border: none, border-radius: 999px
Focus: border: 1px solid #ffffff
Placeholder: color: #888888
No top/bottom navigation bar on this page.

Interaction & Motion
Element	Behavior	Duration
Page load	opacity: 0 → 1 fade in	400ms ease-out
Card hover	scale(1.02) + border #2a2a2a → #ffffff	300ms ease
Button hover	Background lightens slightly	200ms ease
Grain overlay	Static — does not animate	—
Rules:

No parallax
No scroll-jacking
No kinetic animations
Aesthetic principle: stillness with tension
CSS Custom Properties — Full Reference
CSS

:root {
  --bg:           #0a0a0a;
  --surface:      #111111;
  --surface-alt:  #1a1a1a;
  --border:       #2a2a2a;
  --text-primary: #f0f0f0;
  --text-muted:   #888888;
  --accent:       #ffffff;
  --accent-dim:   rgba(255, 255, 255, 0.08);

  --font-display: 'Anton', 'Oswald', sans-serif;
  --font-body:    'DM Sans', 'Sora', sans-serif;
  --font-script:  'Great Vibes', 'Pinyon Script', cursive;

  --nav-height:   64px;
  --radius-pill:  999px;
  --transition:   300ms ease;
}
Copywriting Rules
Titles: uppercase, display font, no punctuation except dashes
No apostrophes in plural or possessive titles
✅ FEEDBACKS — ❌ FEEDBACK'S
✅ ABOUT US — ❌ ABOUT U'S
No typos in titles
✅ LATEST — ❌ LASTEST
Body copy: Brazilian Portuguese is acceptable and preferred for product-facing text
Prices: displayed in USD — no currency switcher needed
No exclamation marks in body copy
Titles may be aggressive in tone
What to Avoid — Strict Rules
text

❌ Generic system placeholder avatars (silhouette icons)
❌ Gradients of any kind
❌ Colored accents — blue, purple, red, anything non-monochrome
❌ Drop shadows or glow effects
❌ Inconsistent navigation between pages
❌ Hamburger menu on some pages, home icon on others — pick one system and apply globally
❌ Centered text walls with no compositional intention
❌ Cards without hover interactivity
❌ Inter, Roboto, Arial, or system fonts
❌ Yellow or gold stars — use dark metallic (#555555 range)
❌ Animated grain overlay
❌ Any color outside the defined palette
Implementation Checklist
 CSS custom properties defined on :root
 Google Fonts imported: Anton/Oswald, DM Sans/Sora, Great Vibes/Pinyon Script
 Grain overlay applied as body::after, fixed, non-interactive
 Top navigation consistent across all pages except Login
 Login page has no navigation bars
 All product names in display font, uppercase
 "Void" in script font wherever it appears inline in body copy
 Stars rendered in dark metallic tone, not gold
 Avatars use initials, not silhouette icons
 All hover states implemented with correct transition timing
 Page fade-in on load implemented
 No gradients anywhere in the codebase
  Prices in USD format: $000.00 USD
  About page has decorative side lines at viewport edges
  Login inputs are fully pill-shaped with correct focus state
```

---

## Project Structure

```
/
├── index.html        # Hero / Home
├── shop.html         # Latest Drops (product grid)
├── product.html      # Product Detail
├── about.html        # About Us
├── reviews.html      # Feedbacks / Reviews
├── login.html        # Login
├── cart.html         # Shopping Cart (placeholder)
├── css/
│   └── styles.css    # Design system + all page styles
├── js/
│   └── main.js       # Interactions (carousel, cart, forms)
├── assets/
│   ├── noise.svg     # Grain texture (feTurbulence)
│   ├── icons/        # SVG icons (home, filter, search, user, cart, social)
│   └── images/       # Product & background images (PNG)
└── context.md        # This file
```

---

## Backend Scope

### Tech Stack (suggested)

| Layer      | Option                         |
|------------|--------------------------------|
| Frontend   | React / Next.js, Tailwind, TypeScript |
| Backend    | Node.js (NestJS) or Python (FastAPI)  |
| Database   | PostgreSQL                     |
| Auth       | JWT or NextAuth                |
| Payments   | PagSeguro / Mercado Pago       |
| Shipping   | Correios API (CEP)             |

### Features

#### Authentication & Users

- [ ] Register / Login (email + password, OAuth Google)
- [ ] Password recovery
- [ ] User profile (name, addresses, order history)
- [ ] Roles: admin / customer

#### Products

- [ ] CRUD products (admin only)
- [ ] Categories and subcategories
- [ ] Image upload (single + gallery)
- [ ] Product variants (size, color)
- [ ] Search & filters (name, price, category, tags)
- [ ] Featured / best-seller flags

#### Cart

- [ ] Add / remove items
- [ ] Update quantity
- [ ] Subtotal & total calculation
- [ ] Persistent cart (database)

#### Orders & Checkout

- [ ] Create order from cart
- [ ] Shipping calculation via CEP (Correios)
- [ ] Delivery address management
- [ ] Payment gateway integration (PagSeguro / Mercado Pago)
- [ ] Order status: pending → paid → shipped → delivered → cancelled
- [ ] Order history per user

#### Admin / Dashboard

- [ ] Manage products, categories, orders, users
- [ ] Basic reports (sales, orders, stock)

#### Infrastructure

- [ ] Environment variables (.env)
- [ ] Database migrations + seed data
- [ ] Input validation (Zod / Joi / Pydantic)
- [ ] Standardized error handling
- [ ] Unit + integration tests

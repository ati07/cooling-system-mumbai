# SEO Plan — Rank #1 in Mumbai for AC Services
**Site:** ziaircooling.in | **Target city:** Mumbai (Greater Mumbai + Thane + Navi Mumbai)
**Goal:** Page 1, Position 1–3 for primary AC service keywords in Mumbai within 90–180 days

---

## Where We Stand Today

### Already done ✅
- 74 SEO landing pages (city+service, brand+city, locality+service)
- JSON-LD schema on every page (LocalBusiness, Service, FAQ, BreadcrumbList)
- Mumbai-specific content — no duplicate penalty with Lucknow app
- 10 blog posts with Mumbai coastal/monsoon angles
- llms.txt for AI crawler discovery
- Canonical URLs, meta titles, meta descriptions
- FAQ accordion with structured data
- Booking form + WhatsApp CTA on every page

### Critical gaps ❌
- Google Business Profile (GBP) not yet claimed/optimised
- Zero backlinks from Indian directories
- No Google Search Console setup → Google doesn't know the site exists yet
- No real customer reviews anywhere
- No sitemap.xml submitted
- Core Web Vitals unknown
- No social proof (Instagram, Facebook)
- NAP (Name, Address, Phone) not consistent across web directories

---

## Phase 1 — Technical Foundation (Week 1–2)
*Do this first. Without it, all other work is invisible to Google.*

### 1.1 Google Search Console
- [ ] Add `ziaircooling.in` as a property in Search Console
- [ ] Submit `https://ziaircooling.in/sitemap.xml` (verify it exists and renders all 74+ pages)
- [ ] Request indexing of the homepage manually
- [ ] Confirm no crawl errors, mobile usability issues, or Core Web Vitals failures

### 1.2 Sitemap & robots.txt
- [ ] Verify `/sitemap.xml` returns all public pages (home, services, blog, FAQ, service-areas, localities, SEO landing pages)
- [ ] Verify `/robots.txt` allows Googlebot and does not accidentally block `/ac-repair/`, `/services/`, or any SEO page
- [ ] Add `Sitemap: https://ziaircooling.in/sitemap.xml` line to robots.txt

### 1.3 Core Web Vitals — target Green on mobile
Key thresholds: LCP < 2.5s, CLS < 0.1, INP < 200ms

- [ ] Run PageSpeed Insights on homepage and `/ac-repair/`
- [ ] Convert all `/public/images/*.jpg` to WebP and add `width`/`height` props on `<Image>` to eliminate CLS
- [ ] Confirm Next.js Image component is used everywhere (no raw `<img>` tags)
- [ ] Add `priority` prop to hero images only; lazy-load everything below the fold
- [ ] Use `font-display: swap` for any custom fonts

### 1.4 Schema audit
- [ ] Confirm `LocalBusiness` schema includes: `name`, `address`, `telephone`, `openingHours`, `geo`, `areaServed` (list all 28 localities), `priceRange`
- [ ] Add `aggregateRating` to LocalBusiness schema once reviews are collected (even 5 reviews)
- [ ] Confirm FAQ schema renders on `/faq/` and all service pages
- [ ] Add `HowTo` schema to the "How Our Service Works" section on the homepage

---

## Phase 2 — Google Business Profile (Week 1–2, run parallel with Phase 1)
*GBP drives 60–70% of local AC service inquiries in Mumbai via Maps.*

### 2.1 Claim and verify
- [ ] Go to `business.google.com` → claim "Ziaircooling" at Borivali (West) address
- [ ] Verify via postcard or phone call (postcard takes ~14 days)
- [ ] Set exact NAP — must match the website exactly:
  - **Name:** Ziaircooling
  - **Address:** Shop No. 5, Sai Darshan Building B, Ram Baug Lane, Near Vijay Sales, Off S. V. Road, Borivali (West), Mumbai 400092
  - **Phone:** +91-8369465357

### 2.2 Fully optimise the GBP listing
- [ ] Category: **Air Conditioning Contractor** (primary) + HVAC Contractor, Appliance Repair Service
- [ ] Service area: Set to cover all 28 localities (Andheri, Bandra, Borivali, Powai, Thane, Navi Mumbai, etc.)
- [ ] Business hours: Mon–Sun 8 AM – 9:30 PM
- [ ] Add all 13 services with descriptions and prices
- [ ] Upload 10+ photos: technician on-site, outdoor unit work, foam-jet cleaning, before/after coil shots
- [ ] Add website link: `https://ziaircooling.in`
- [ ] Write a 750-character business description using keywords naturally

### 2.3 GBP Posts (ongoing, 2×/week)
Post types that drive calls:
- **Offer post:** "Monsoon AC Deep Cleaning — ₹499 this week only. Book on WhatsApp."
- **Update post:** "Now serving Powai and Chembur. Same-day slots available."
- **Photo post:** Real job photos with location tag

### 2.4 Q&A section
- [ ] Pre-seed 5 questions yourself and answer them (Google allows this)
  - "Do you service ACs in Andheri West?" → "Yes, same-day slots available..."
  - "What is your gas refilling charge?" → "Starting ₹899 for R32..."

---

## Phase 3 — On-Page Content Depth (Week 3–4)

### 3.1 Homepage — target keyword: "AC repair Mumbai"
Current H1: "AC Repair, Installation & HVAC Service in Mumbai" ✅

Missing elements:
- [ ] Add a **trust bar** above the fold: "10,000+ ACs Serviced · 28 Mumbai Localities · Mon–Sun 8AM–9:30PM"
- [ ] Add **real job count** or **years active** (even if estimated)
- [ ] Add a **locality grid** linking to the top 8 SEO landing pages (Andheri, Bandra, Borivali, Powai, Thane, Navi Mumbai, Malad, Dadar)

### 3.2 Service pages — target keywords: "AC repair Andheri", "AC gas filling Mumbai", etc.
Each service page at `/ac-repair/`, `/ac-gas-filling/`, etc. currently shows `fullDescription` in the hero.

- [ ] Expand each service page body with 300–500 words of Mumbai-specific content covering:
  - What causes this problem in Mumbai (coastal, monsoon, high-rise angles)
  - What the technician checks step by step
  - What the price range is and what affects it
  - What warranty is given

### 3.3 Locality landing pages — target: "AC repair Andheri", "AC service Borivali West"
The app already generates 74 SEO pages. Priority localities by search volume:
1. Andheri (East + West)
2. Borivali West
3. Bandra (East + West)
4. Thane
5. Powai
6. Navi Mumbai
7. Malad
8. Dadar

- [ ] For each top 8 locality, expand the `bodyMarkdown` in the SEO page beyond the auto-generated summary — add 200+ words of locality-specific content (landmark references, building types, common AC issues in that area)
- [ ] Add a Google Maps embed on each locality page showing approximate coverage

### 3.4 Blog content calendar (Month 2 onward)
Publish 2 posts/month. Target long-tail keywords with low competition:

| Month | Title | Target keyword |
|---|---|---|
| Jan | AC not cooling in Andheri flat — 5 causes & fixes | "AC not cooling Andheri" |
| Jan | Best AC for 1 BHK flat in Mumbai: tonnage guide | "which AC for Mumbai flat" |
| Feb | How to choose an AMC plan for Mumbai apartments | "AC AMC Mumbai" |
| Feb | Daikin vs Voltas vs Blue Star — which lasts longer in Mumbai | "best AC brand Mumbai" |
| Mar | Pre-summer AC checklist for Mumbai housing societies | "AC service before summer Mumbai" |
| Mar | High-rise AC installation cost in Mumbai (2025 rates) | "AC installation cost Mumbai" |

---

## Phase 4 — Off-Page: Citations & Backlinks (Month 2)
*Domain authority drives rankings for competitive keywords.*

### 4.1 Indian business directories (NAP must match exactly)
Submit to all — these are free and each is a citation signal:

| Directory | URL | Priority |
|---|---|---|
| JustDial | justdial.com | 🔴 Critical |
| Sulekha | sulekha.com | 🔴 Critical |
| IndiaMART | indiamart.com | 🔴 Critical |
| TradeIndia | tradeindia.com | 🟡 High |
| Yelp India | yelp.com | 🟡 High |
| Hotfrog India | hotfrog.in | 🟡 High |
| Cylex India | cylex-india.in | 🟢 Medium |
| AskLaila | asklaila.com | 🟢 Medium |
| Locanto | locanto.in | 🟢 Medium |
| NearBy.com | nearby.com | 🟢 Medium |

For every listing, use the **exact same** NAP:
- Name: Ziaircooling
- Address: Shop No. 5, Sai Darshan Building B, Ram Baug Lane, Near Vijay Sales, Off S. V. Road, Borivali (West), Mumbai 400092
- Phone: +91-8369465357
- Website: https://ziaircooling.in

### 4.2 Housing society & local backlinks
- [ ] Contact 3–5 Borivali/Andheri housing society WhatsApp admins — offer a free AC check for residents in exchange for a mention in the society newsletter or website
- [ ] List on Magicpin for Borivali locality (free, drives local discovery)
- [ ] List on NoBroker service provider directory

### 4.3 Press / content backlinks
- [ ] Write a guest post for a Mumbai home improvement blog: "Monsoon AC Care Guide for Mumbai Apartments"
- [ ] Submit to MumbaiLive.com or Mid-Day home section with a press tip about AC service costs in Mumbai

---

## Phase 5 — Reviews Strategy (Month 2–3)
*Google Maps rankings are heavily influenced by review count and recency.*

### 5.1 Get the first 20 GBP reviews
- [ ] After every job, send the customer a WhatsApp message:
  > "Thank you for choosing Ziaircooling! If you're happy with the service, a 2-minute Google review helps us a lot: [short GBP review link]"
- [ ] Create a short GBP review link from your GBP dashboard (Place ID link)
- [ ] Target: 5 reviews in first 30 days, 20 by day 90

### 5.2 Respond to every review
Google rewards active GBP profiles. Respond within 24 hours to every review — positive and negative.

### 5.3 Add reviews to website
- [ ] Once you have 5+ GBP reviews, pull 3 of them into the website testimonials section in `seed-data.ts` and re-seed
- [ ] Add `aggregateRating` to the homepage JSON-LD schema (shows stars in Google results)

---

## Phase 6 — Social & WhatsApp Presence (Month 2)

### 6.1 Instagram (@ziaircooling or similar)
- Post real job photos — before/after coil cleaning, outdoor unit on a high-rise balcony, gas pressure gauges
- Use location tags: Andheri, Borivali, Bandra
- 2–3 posts/week, Stories daily
- Instagram bio links to ziaircooling.in

### 6.2 WhatsApp Business profile
- [ ] Set up WhatsApp Business (separate from personal) with Ziaircooling name, logo, address, description
- [ ] Add catalogue with 5–6 services and starting prices
- [ ] This number (+91-8369465357) is what Google shows on Maps — keep it consistent

---

## Keyword Priority Matrix

| Keyword | Monthly searches (est.) | Competition | Phase |
|---|---|---|---|
| AC repair Mumbai | 8,000–12,000 | High | Phase 1–2 |
| AC service Mumbai | 5,000–8,000 | High | Phase 1–2 |
| AC repair Andheri | 1,500–3,000 | Medium | Phase 3 |
| AC gas filling Mumbai | 1,000–2,000 | Medium | Phase 2–3 |
| AC deep cleaning Mumbai | 800–1,500 | Low–Medium | Phase 2–3 |
| AC installation Mumbai | 600–1,200 | Medium | Phase 2–3 |
| AC repair Borivali | 400–800 | Low | Phase 3 |
| AC repair Bandra | 400–800 | Low | Phase 3 |
| Daikin AC service Mumbai | 300–600 | Low | Phase 3 |
| AC AMC Mumbai | 200–400 | Low | Phase 3–4 |

---

## 90-Day Execution Timeline

| Week | Actions |
|---|---|
| Week 1 | Google Search Console setup · Sitemap submission · GBP claim |
| Week 2 | GBP fully optimised · PageSpeed audit · Schema review |
| Week 3 | JustDial + Sulekha + IndiaMART listings · Homepage trust bar |
| Week 4 | Locality page content expansion (top 8 areas) · Blog post #1 |
| Month 2 | 10 more directory citations · Instagram setup · Review collection starts |
| Month 2 | Blog post #2 and #3 · GBP posts 2×/week |
| Month 3 | Reach 20 GBP reviews · Add aggregateRating schema · Blog post #4 |
| Month 3 | Guest post backlink · Housing society outreach · Rank tracking review |

---

## Rank Tracking

Track these URLs weekly using Google Search Console or a free tool like Ahrefs Webmaster Tools:

- `ziaircooling.in` → "AC repair Mumbai"
- `ziaircooling.in/ac-repair/` → "AC repair Mumbai"
- `ziaircooling.in/ac-gas-filling/` → "AC gas filling Mumbai"
- `ziaircooling.in/ac-repair-service-center-mumbai/` → "AC repair service center Mumbai"
- `ziaircooling.in/ac-deep-cleaning/` → "AC deep cleaning Mumbai"

---

## Quick Wins (Do This Week)

1. **Submit sitemap to Search Console** — takes 10 minutes, starts indexing immediately
2. **Claim GBP listing** — single most important thing for local rankings
3. **Submit to JustDial** — free, takes 20 minutes, adds a high-DA backlink
4. **Add trust bar to homepage** — no code change needed, just update `page.tsx`
5. **Ask your first 3 real customers for a GBP review** — most businesses rank #1 with just 15–20 reviews in Tier-2 Mumbai localities

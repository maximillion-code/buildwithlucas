# BUILD WITH LUCAS — Technical Blueprint

> **Project:** BUILD WITH LUCAS (BWL)
> **Type:** International Humanitarian & Charity Organisation
> **Tagline:** Building Hope. Changing Lives. Creating a Better World.
> **Preferred Domain:** buildwithlucas.org
> **Founder:** Lucas Damien Robert
> **Headquarters:** Valencia, Spain (pending legal confirmation)
> **Status:** Pre-implementation — awaiting your approval

---

## 1. Executive Summary

BWL requires a **production-ready, full-stack international NGO website** with:
- 27 public-facing pages across 5 humanitarian programmes
- Secure donation infrastructure (Stripe, Paystack, Flutterwave) — **live payments disabled until legal/banking approval**
- Donor management system with optional accounts
- Administrative dashboard with 7 role-based permission levels
- Volunteer, country representative, partnership, and sponsorship management
- Project management with statuses: Planned / Active / Completed / Temporarily Suspended
- Annual reports, governance, safeguarding, transparency content
- Full compliance suite (privacy, cookie, terms, safeguarding, anti-fraud, financial transparency)

---

## 2. Recommended Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Frontend Framework** | React 18 + TypeScript | Component reuse, type safety, ecosystem, SEO via SSR |
| **SSR / Meta Framework** | Next.js 14 (App Router) | Server-side rendering for SEO, API routes, image optimization, static/dynamic hybrid |
| **Styling** | Tailwind CSS + shadcn/ui | Utility-first, accessible components, rapid responsive design, dark-mode ready |
| **Animation** | Framer Motion + GSAP | Smooth scroll triggers, entrance animations, 3D-style motion (complements your Three.js experiment) |
| **3D / Motion** | Three.js (lightweight scenes) | Hero background, globe elements, subtle 3D effects — optional enhancement |
| **Backend / API** | Next.js API Routes (temporary) → Node.js + Express or NestJS | Start within Next.js for speed; migrate to dedicated backend if scale demands |
| **Database** | PostgreSQL (Relational) | ACID compliance for donations, relational donor/project data, financial integrity |
| **ORM** | Prisma | Type-safe database access, migrations, seeding |
| **Authentication** | NextAuth.js (Auth.js) | Role-based access, OAuth ready, session management, admin guard |
| **File Storage** | AWS S3 (or Cloudflare R2) | Secure document uploads (CVs, project photos, receipts, annual reports) |
| **Email** | Resend or SendGrid | Donation confirmations, receipts, volunteer notifications, admin alerts |
| **Payments** | Stripe + Paystack + Flutterwave | Multi-region support (EUR/USD/GBP/NGN), hosted checkout, webhooks |
| **Search Console / SEO** | next-seo, sitemap, robots.txt, Open Graph | Full SEO readiness |
| **Deployment** | Vercel (frontend) + Railway/Render (backend + DB) | Git-connected CI/CD, preview deployments, rollback support |
| **CI/CD** | GitHub Actions | Lint, type-check, test, build on every PR |
| **Monitoring** | Sentry (errors), Vercel Analytics (performance) | Production visibility |

**Why this stack:** It balances speed-to-market with enterprise security. PostgreSQL + Prisma guarantees donation data integrity. NextAuth.js gives us the 7 permission tiers out of the box. Vercel + PostgreSQL is the fastest path to a production preview you can review before backend migration.

---

## 3. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (Browser)                   │
│  React • Next.js App Router • Tailwind • Framer Motion      │
│  • Public pages • Donation flow • Donor dashboard           │
│  • Admin dashboard • Volunteer application forms            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   API LAYER (Next.js API Routes)            │
│  • NextAuth.js (auth + roles)                               │
│  • REST/Server Actions for donations, projects, volunteers  │
│  • Webhook handlers (Stripe, Paystack, Flutterwave)         │
│  • Rate limiting, CSRF protection, input validation         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 DATA & INFRASTRUCTURE LAYER                 │
│  PostgreSQL + Prisma ORM                                    │
│  AWS S3 / Cloudflare R2 (file storage)                      │
│  Resend / SendGrid (transactional email)                    │
│  Payment providers (hosted checkout + webhooks)             │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Database Schema Design

### Core Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `users` | All system users (admin, donors, volunteers, reps) | id, email, passwordHash, role, firstName, lastName, country, phone, isActive, createdAt, updatedAt |
| `donations` | All donation transactions | id, userId (nullable), amount, currency, status (pending/completed/failed/refunded), type (one-time/recurring), programmeId (nullable), projectId (nullable), paymentProvider, paymentIntentId, transactionReference, receiptUrl, donorMessage, anonymous, createdAt |
| `donation_recurring` | Recurring subscription records | id, donationId, stripeSubscriptionId, frequency (monthly/quarterly/yearly), nextBillingDate, isActive, createdAt |
| `programmes` | 5 humanitarian programmes | id, name, slug, description, focusAreas, isActive, createdAt |
| `projects` | Individual field projects | id, programmeId, title, slug, summary, description, country, city, status (planned/active/completed/suspended), budget, expenditure, startDate, endDate, progressPercent, coverImageUrl, isFeatured, createdAt, updatedAt |
| `project_updates` | Project progress updates | id, projectId, title, content, imageUrl, publishedAt, createdAt |
| `volunteer_applications` | Volunteer intake | id, fullName, email, telephone, country, city, skills, experience, availability, areaOfInterest, motivation, cvUrl, status (pending/under-review/approved/rejected/info-required), reviewedBy, reviewedAt, createdAt |
| `country_representatives` | Regional reps | id, userId, country, city, applicationStatus, isActive, appointedAt, createdAt |
| `ambassadors` | Brand ambassadors | id, userId, tier, bio, socialLinks, isActive, createdAt |
| `partnerships` | Corporate/org partnerships | id, name, type, contactEmail, contactPhone, website, status, agreementUrl, createdAt |
| `sponsorships` | Corporate sponsorships | id, companyName, tier, amount, contactEmail, status, invoiceUrl, createdAt |
| `news_articles` | News & stories | id, title, slug, excerpt, content, featuredImageUrl, authorId, publishedAt, createdAt, updatedAt |
| `annual_reports` | Published reports | id, year, title, pdfUrl, summary, isPublished, createdAt |
| `audit_logs` | Admin action trail | id, userId, action, entityType, entityId, oldValues, newValues, ipAddress, createdAt |
| `site_content` | Editable CMS content | id, key, value, type, updatedBy, updatedAt |

### Relationships

- `users` 1:N `donations`, `volunteer_applications`, `country_representatives`, `ambassadors`, `audit_logs`
- `programmes` 1:N `projects`
- `projects` 1:N `project_updates`, `donations`
- `donations` 1:1 `donation_recurring`

### Row-Level Security (RLS) Policies

- Donors can read own donations; admins read all
- Volunteers read own applications; admins manage all
- Public reads: programmes, projects (active only), news, annual reports (published)
- Admin routes enforced server-side via NextAuth.js session role

---

## 5. Donation & Payment Infrastructure

### Supported Payment Providers

| Provider | Regions | Currencies | Use Case |
|----------|---------|------------|----------|
| **Stripe** | Global | EUR, USD, GBP | Primary international gateway |
| **Paystack** | Africa (Nigeria focus) | NGN, GBP | African donor coverage |
| **Flutterwave** | Africa / Global | NGN, EUR, USD, GBP | Multi-currency African gateway |

### Donation Flow

1. Donor selects amount (suggested: 10, 25, 50, 100, 250, 500) or custom
2. Selects currency (EUR/USD/GBP/NGN)
3. Selects donation type: one-time, monthly recurring, programme-specific, project-specific, unrestricted
4. Optional: donor message, anonymous toggle, opt-in for donor account
5. Redirects to provider hosted checkout (never store card details)
6. Webhook verifies payment → generates unique donation reference → sends digital receipt email
7. Donor redirected to confirmation page with receipt download option

### Security Controls

- **Never store card details** — hosted/tokenised checkout only
- **Verify all webhooks** with provider signatures before crediting donations
- **Idempotency keys** to prevent duplicate transactions
- **Unique donation references** (UUID + timestamp)
- **Receipts only after confirmed payment**
- **Live collection disabled** until legal status, banking, and fundraising permissions confirmed — sandbox/test mode only until then

---

## 6. Admin Dashboard — Permissions

| Role | Can View | Can Edit | Can Delete | Can Approve |
|------|----------|----------|------------|-------------|
| **Super Administrator** | Everything | Everything | Everything | Everything |
| **Executive Administrator** | All except system settings | All except system settings | All except users | All |
| **Finance Administrator** | Donations, financial reports | Donation records, refunds | Refunds only | Refund management |
| **Programme Manager** | Projects, programmes, volunteers | Projects, programmes | Archive projects | Project status changes |
| **Communications Manager** | News, content, donations (read-only) | News, site content | Archive news | Publish content |
| **Volunteer Coordinator** | Volunteer applications, reps | Volunteer status, rep applications | None | Approve/reject volunteers |
| **Country Representative** | Own country projects, own donations | Own country project updates | None | None |

### Dashboard Modules

1. **Overview** — total confirmed donations, monthly/annual trends, donation by country/programme, project expenditure, volunteer applications, partnership enquiries
2. **Donation Management** — view, filter, export, refund, receipt resend
3. **Donor Management** — donor profiles, donation history, recurring subscription management
4. **Project Management** — CRUD projects, assign programme/country, upload photos, record budget/expenditure, track progress, publish reports
5. **Programme Management** — CRUD the 5 programmes
6. **Volunteer Management** — review applications, change status, contact volunteers
7. **Country Representative Management** — appoint/manage regional reps
8. **Partnership & Sponsorship Management** — track corporate relationships
9. **News Management** — publish news & stories
10. **Annual Report Management** — upload/publish reports
11. **User Management** — create/edit users, assign roles
12. **Website Content Management** — edit homepage sections, hero text, programme descriptions
13. **Audit Logs** — view all admin actions
14. **System Settings** — super admin only: email templates, payment provider config, site config

---

## 7. Public Pages (27 Total)

### Core Pages
1. **Homepage** — Hero banner, intro, mission, programmes, featured projects, where we work, impact, why support us, volunteer opportunities, partnerships, latest news, donation CTA, newsletter, footer
2. **About Us** — Organisation overview, history, legal status
3. **Our Founder** — Lucas Damien Robert bio, vision, message
4. **Mission and Vision** — Mission statement, vision, values
5. **Our Programmes** — Overview of all 5 programmes

### Programme Pages (5)
6. **Feeding Hope** — Food assistance, hunger relief, food security
7. **Education for All** — Educational resources, scholarships, learning
8. **Healthcare for Humanity** — Healthcare access, health awareness, medical partnerships
9. **Stronger Communities** — Community empowerment, poverty alleviation, livelihood
10. **A Sustainable Tomorrow** — Environment, clean water, sustainable development

### Project & Geography Pages
11. **Our Projects** — All projects with filters (programme, country, status)
12. **Where We Work** — Africa, Europe, Asia regional pages with map

### Impact & Transparency
13. **Our Impact** — Statistics, stories, outcomes (never fabricated)
14. **Transparency and Accountability** — Financial openness, audit info
15. **Governance and Leadership** — Board, leadership structure
16. **Annual Reports** — Downloadable published reports
17. **Safeguarding** — Safeguarding & child protection policies

### Engagement Pages
18. **News and Stories** — Blog/articles
19. **Volunteer With Us** — Application form
20. **Become a Country Representative** — Rep application
21. **Become an Ambassador** — Ambassador programme
22. **Partnerships** — Partnership enquiry
23. **Corporate Sponsorship** — Sponsorship tiers & enquiry
24. **Donate** — Donation platform (secure checkout)
25. **Contact Us** — Contact form, addresses, social links

### Legal & Compliance
26. **Privacy Policy**
27. **Cookie Policy**
*(Plus: Terms of Use, Volunteer Code of Conduct, Anti-Fraud Policy, Donation & Refund Policy, Complaints Procedure — linked from footer/legal hub)*

---

## 8. Design System

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Deep Navy | `#082B59` | Primary backgrounds, headers, footer |
| Royal Blue | `#1268B3` | Primary buttons, links, accents |
| Gold | `#D9A329` | Secondary accents, highlights, "Lucas" branding |
| White | `#FFFFFF` | Text on dark backgrounds, cards |
| Humanitarian Green | `#27864B` | Success states, impact metrics, programme accents |
| Light Background | `#F5F8FC` | Page backgrounds, section alternation |

### Typography
- **Headings:** Premium serif or clean sans-serif (Inter / Playfair Display pairing)
- **Body:** Highly readable sans-serif (Inter, system-ui fallback)
- **Hierarchy:** H1 2.5rem → H2 2rem → H3 1.5rem → Body 1rem

### Visual Style
Premium international humanitarian: modern, minimalist, elegant, trustworthy, professional, human-centred, editorial design. Generous whitespace, subtle animations, high-quality humanitarian imagery, mobile-first, accessibility-compliant (WCAG AA contrast).

---

## 9. Security & Compliance

### Technical Security
- HTTPS everywhere
- Server-side validation on all inputs
- Rate limiting on API routes (especially donations, auth, contact forms)
- Spam protection (honeypot + CAPTCHA on forms)
- NextAuth.js secure sessions (HttpOnly, SameSite cookies)
- Protected admin routes with role-based middleware
- Database access policies (Prisma + RLS)
- No exposed API secrets (environment variables only)
- Secure document uploads (virus scan, file type validation, size limits, signed S3 URLs)

### Legal & Ethical Compliance (Non-Negotiable)
- ✅ **Never fabricate charity registration** — clearly mark as pending/legal confirmation
- ✅ **Never invent projects or impact statistics** — use only verified data
- ✅ **Never invent donors or partnerships**
- ✅ **Never publish unverified financial records**
- ✅ **Clearly distinguish planned activities from completed work**
- ✅ **Use consent-cleared humanitarian photography**
- ✅ **Keep fundraising disabled until legally approved**
- Privacy Policy, Cookie Policy, Terms of Use, Safeguarding Policy, Child Protection Policy, Volunteer Code of Conduct, Anti-Fraud Policy, Financial Transparency, Donation & Refund Policy, Complaints Procedure

---

## 10. SEO & Performance

- SEO-friendly URLs (slugs for all pages)
- Meta titles & descriptions per page
- XML sitemap + robots.txt
- Open Graph metadata for social sharing
- Image optimisation (Next.js Image, WebP, lazy loading)
- Accessible image descriptions (alt text)
- Fast page loading (Core Web Vitals target)
- Mobile optimisation
- Google Search Console readiness
- Privacy-conscious analytics (no personal tracking by default)

---

## 11. Development Roadmap

| Phase | Focus | Deliverables |
|-------|-------|--------------|
| **Phase 1: Architecture & Setup** | Repo, CI/CD, DB schema, auth scaffold | GitHub repo, Next.js + Tailwind + shadcn, PostgreSQL schema, Prisma migrations, NextAuth.js roles, deploy to preview |
| **Phase 2: Design System & UI Kit** | Components, tokens, theme | Design tokens (colors, typography, spacing), reusable component library (Button, Card, Modal, Form, Table, Navigation), hero/nav/footer |
| **Phase 3: Public Pages** | All 27 pages | Homepage + 26 sub-pages, responsive, SEO meta, Open Graph |
| **Phase 4: Donation Platform** | Donation flow | Donation page, provider integrations (sandbox), webhooks, receipts, donor dashboard (basic) |
| **Phase 5: Admin Dashboard** | BWL Administration Portal | All 14 modules, role-based permissions, audit logs |
| **Phase 6: Application Workflows** | Volunteer, rep, ambassador, partnership, sponsorship | Application forms, status tracking, email notifications |
| **Phase 7: Content Management** | Site content, news, annual reports | CMS for homepage sections, news publishing, report uploads |
| **Phase 8: Security, Testing & Compliance** | Pen-test, compliance, QA | Security audit, accessibility testing, donation flow testing, legal review, compliance pages |
| **Phase 9: Deployment & Handover** | Production launch | Production deployment, domain config, SSL, admin handover guide, documentation, training |

---

## 12. Next Steps (Awaiting Your Approval)

Once you approve this blueprint, Phase 2 begins:

1. **Confirm tech stack** — any changes to database, hosting, or payment providers?
2. **Confirm branding assets** — logo usage, any additional imagery or fonts?
3. **Confirm content** — do you have copy for all pages, or do we start with placeholder content marked clearly as such?
4. **Confirm legal status** — what is the current status of BWL's registration/banking? This determines when we can enable live donations.

**Please review and approve the architecture, or request changes. I will not begin coding until you sign off.**

---

*Document prepared by: Senior Software Architect & Development Partner*  
*Date: 2026-12-10*  
*Status: DRAFT — Awaiting client approval*
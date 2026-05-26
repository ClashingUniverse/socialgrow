# SocialGrow 🚀

An AI-powered Instagram growth SaaS — full-stack boilerplate built with **Next.js 14**, **Supabase**, and **Stripe**.

---

## ✨ Features

- **Landing page** — hero, features, pricing, testimonials, FAQ, CTA
- **Auth** — email/password + Google OAuth (via Supabase)
- **Dashboard** — analytics, automation controls, targeting, accounts, DM campaigns
- **Stripe billing** — checkout, customer portal, webhooks, subscription sync
- **Database** — Supabase (Postgres) with RLS, auto profile creation
- **Protected routes** — middleware-based auth guard

---

## 📁 Project Structure

```
socialgrow/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout (fonts, toast)
│   ├── globals.css                 # Design tokens + utilities
│   ├── auth/
│   │   ├── login/page.tsx          # Login page
│   │   └── signup/page.tsx         # Signup page
│   ├── dashboard/
│   │   ├── layout.tsx              # Dashboard shell (sidebar + topbar)
│   │   ├── page.tsx                # Overview / home
│   │   ├── analytics/page.tsx      # Analytics charts
│   │   ├── automation/page.tsx     # Automation controls
│   │   ├── targeting/page.tsx      # Targeting settings
│   │   ├── accounts/page.tsx       # Connected Instagram accounts
│   │   ├── messages/page.tsx       # Auto DM campaigns
│   │   └── settings/page.tsx       # Profile, password, billing
│   └── api/
│       ├── auth/callback/route.ts  # OAuth callback handler
│       ├── stripe/
│       │   ├── checkout/route.ts   # Create Stripe Checkout session
│       │   └── portal/route.ts     # Open Stripe billing portal
│       └── webhooks/
│           └── stripe/route.ts     # Stripe webhook handler
├── components/
│   ├── landing/                    # All landing page sections
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── LogoBar.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Pricing.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   ├── dashboard/
│   │   ├── Sidebar.tsx             # Left navigation
│   │   └── Topbar.tsx              # Top header bar
│   └── ui/
│       ├── Button.tsx              # Reusable button
│       ├── Input.tsx               # Reusable input
│       └── index.tsx               # Badge, Card
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser Supabase client
│   │   └── server.ts               # Server + admin Supabase clients
│   ├── stripe.ts                   # Stripe singleton
│   ├── plans.ts                    # Pricing plan definitions
│   └── utils.ts                    # cn(), formatCurrency(), getURL()
├── types/
│   └── index.ts                    # TypeScript types
├── supabase/
│   └── schema.sql                  # Database schema (run in Supabase)
├── middleware.ts                   # Auth route protection
└── .env.local.example              # Environment variable template
```

---

## 🛠️ Setup Guide

### 1. Clone & install

```bash
git clone <your-repo>
cd socialgrow
npm install
```

### 2. Supabase setup

1. Go to [supabase.com](https://supabase.com) → create a new project
2. In the SQL editor, run the entire contents of `supabase/schema.sql`
3. In **Authentication → Providers**, enable **Google** OAuth and configure your Google Cloud credentials
4. Copy your project URL and keys from **Settings → API**

### 3. Stripe setup

1. Go to [stripe.com](https://stripe.com) → create an account
2. Create 6 products (Starter Monthly, Starter Yearly, Pro Monthly, Pro Yearly, Agency Monthly, Agency Yearly)
3. Copy the **Price IDs** for each
4. Install Stripe CLI: `brew install stripe/stripe-cli/stripe`
5. Run webhooks locally: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`

### 4. Environment variables

```bash
cp .env.local.example .env.local
```

Fill in all values in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=...
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...

NEXT_PUBLIC_STRIPE_PRICE_STARTER_MONTHLY=price_...
NEXT_PUBLIC_STRIPE_PRICE_STARTER_YEARLY=price_...
NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY=price_...
NEXT_PUBLIC_STRIPE_PRICE_PRO_YEARLY=price_...
NEXT_PUBLIC_STRIPE_PRICE_AGENCY_MONTHLY=price_...
NEXT_PUBLIC_STRIPE_PRICE_AGENCY_YEARLY=price_...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Then add all `.env.local` variables in your Vercel project settings under **Settings → Environment Variables**.

For Stripe webhooks in production:
1. Go to [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Select events: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`
4. Copy the webhook signing secret → set as `STRIPE_WEBHOOK_SECRET`

---

## 🧩 Customisation tips

| What to change | Where |
|---|---|
| Brand name / logo | `Navbar.tsx`, `Footer.tsx`, `layout.tsx` |
| Colors / fonts | `tailwind.config.ts`, `globals.css` |
| Pricing plans | `lib/plans.ts` |
| Features list | `components/landing/Features.tsx` |
| Testimonials | `components/landing/Testimonials.tsx` |
| FAQ questions | `components/landing/FAQ.tsx` |
| Dashboard nav items | `components/dashboard/Sidebar.tsx` |

---

## 🔐 Auth flow

1. User signs up → Supabase creates auth user
2. `handle_new_user` trigger creates a row in `profiles`
3. Middleware checks for valid session on `/dashboard/**`
4. After checkout → Stripe webhook updates `profiles.subscription_tier`

---

## 📦 Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Auth | Supabase Auth |
| Database | Supabase (Postgres + RLS) |
| Payments | Stripe |
| Deployment | Vercel |
| Icons | Lucide React |
| Toasts | React Hot Toast |

# CalmVest (Hackathon App)

Financial planning app for first-time investors (like Linda), built with:
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase Auth + Postgres

## 1) Project setup

From the `backend` folder:

1. Install dependencies:
   - `npm install`
2. Copy env vars:
   - `cp .env.example .env.local`
3. Fill in your Supabase values in `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 2) Supabase SQL Editor script

Paste the full contents of `supabase-schema.sql` into Supabase SQL Editor and run it.

This creates:
- `profiles` table
- `onboarding_plans` table
- trigger to sync `auth.users` -> `profiles`
- Row Level Security policies so users only access their own data

## 3) Run the app

Start dev server:

`npm run dev`

Open [http://localhost:3000](http://localhost:3000).

## Product flow implemented

- Landing page with feature explanation
- Navbar on every page with logo + app name (CalmVest)
- Top-right Sign up / Sign in buttons when logged out
- Top-right profile chip with email + log out when logged in
- Onboarding form:
  - Income
  - Expense breakdown (rent, groceries, utilities, transport, debt, other)
  - Auto-calculated available-to-invest (income - total expenses)
  - Risk tolerance Likert scale (1-5)
  - Timeline input (number + weeks/months/years)
- Strategy output screen:
  - 3 strategy options (index funds + optional individual stocks)
  - Select one and save choice

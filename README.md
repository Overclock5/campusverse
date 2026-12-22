# CampusVerse

College notices, societies, study squads and senior help in one app.
React + Vite + Tailwind CSS, with Supabase for login, database and realtime.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173. Without Supabase keys the app runs in **demo mode**: sample data, saved only in your browser.

**Best way to show it in the review:** open two tabs. Tab 1: "A fresher". Tab 2: "A senior". Ask a question in tab 1, answer it in tab 2, and the notification appears in tab 1 without a refresh.

## Connect your Supabase project

1. Create a free project on supabase.com.
2. SQL Editor: run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env`. Fill in the project URL and the anon (or publishable) key. Never use the service_role or secret key here.
4. Authentication > URL Configuration: set Site URL to `http://localhost:5173` and add `http://localhost:5173/**` to Redirect URLs. After hosting, add your live address too.
5. Restart `npm run dev`, sign up, and open the link in your email.
6. Use `supabase/roles.sql` to make an admin, a class representative, or a society coordinator.

Emails: the email service built into Supabase is only for testing and has a very low limit. Before classmates try the app, add your own SMTP under Authentication > Emails. For a quick class demo you can turn off "Confirm email"; the profile is then created at sign up.

## Status: 6 of 12 modules

| # | Module | Status |
|---|---|---|
| 1 | Authentication | Done |
| 2 | Campus Feed | Done |
| 3 | Society Hub | Done |
| 4 | Skill Squads | Done |
| 5 | Mentor Match | Done |
| 6 | Q&A Board with karma | Done |
| 7 | Resource Vault | Next |
| 8 | Campus Challenges | Next |
| 9 | Campus Polls | Next |
| 10 | Events & Calendar | Next (dates already show on Home and in Feed) |
| 11 | Purpose Based Messaging | Next |
| 12 | Karma & Leaderboard | Next (points work, leaderboard page is left) |

Report button and admin page for safety are done.

## Rules in the database

- The profile is created by a trigger after the email is verified. Nobody can sign up as admin.
- 1st and 2nd year students get only their own notices.
- Only the society coordinator or squad lead can accept a join request.
- Only 2nd year students can answer, start squads and be mentors.
- Best answer: +10 karma. Helpful: +2 karma. The browser can never write karma.
- Other students can see your name and class, never your email or roll number.

Check these rules any time, no Supabase account needed:

```
npm run test:db
```

## Where things are

```
supabase/schema.sql     tables, triggers, security rules
src/lib/supabase.js     every Supabase call
src/lib/demo.js         the same functions for demo mode
src/lib/api.js          chooses one of the two
src/pages/              one file per module
src/components/ui.jsx   buttons, forms, dialogs
src/index.css           colours and fonts, taken from DESIGN.md
```

Design: `DESIGN.md` is the Figma file from opendesignmd.com. Each module has its own colour.

## Put it online

Push to GitHub and import the repo in Vercel or Netlify. Add the two values from `.env` as environment variables. The routing files are already here.

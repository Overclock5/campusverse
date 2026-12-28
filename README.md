# CampusVerse

One app for college news, societies, study groups, notes and dates. For 1st and 2nd year students of ABES Engineering College.

**The problem:** notices are spread over WhatsApp groups and posters, juniors do not know which senior to ask, and notes, papers and exam dates have no fixed place.

**The answer:** one login, and every student sees only what is meant for their year, branch and section.

## Start

You need [Node.js](https://nodejs.org) 20 or newer.

**Quick look, without installing MongoDB:**

```bash
npm install
npm run try
```

Open http://localhost:4000. The first time this downloads a small MongoDB, which can take some minutes.

**With your own MongoDB (Compass):**

```bash
npm install
npm run seed     # adds sample data to an empty database
npm start
```

Open http://localhost:5173. The data is in `mongodb://127.0.0.1:27017`, database `campusverse`. To use another address, copy `.env.example` to `.env` and change `MONGODB_URI`.

### Sample logins

The password is `campus123` for all of them.

| Email            | Who                                                 |
| ---------------- | --------------------------------------------------- |
| `aarav@demo.in`  | 1st year student                                    |
| `ishita@demo.in` | 2nd year, coordinator of Coding Club, squad lead    |
| `meher@demo.in`  | 1st year class representative, can post for a class |
| `office@demo.in` | Admin                                               |

Use sample data only for testing. A real college starts with an empty database: sign up, then run `npm run role -- YOUR_ROLL_NUMBER admin`.

## Email verification (college Outlook mail)

Verification is already built in. A sign-up is saved as _pending_ for 24 hours, the
link is emailed, and the student account is created only when the link is clicked.
Logging in before that is refused, and "forgot password" uses the same mailer.
What is missing by default is a _sending_ mailbox: with no `SMTP_` settings the
links are only printed in the server terminal.

Students sign up and verify with their college mail (for example
`vineet.25b15410017@abes.ac.in`) whatever sender you choose. To allow **only**
college addresses, set `ALLOWED_EMAIL_DOMAIN=abes.ac.in` in `.env` (existing
accounts are not affected). The two ways to send:

**A. Send from the college Outlook / Microsoft 365 mailbox itself** — needs the
college IT admin, you cannot switch this on yourself:

```dotenv
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=vineet.25b15410017@abes.ac.in
SMTP_PASS=<mailbox password>
SMTP_FROM=CampusVerse <vineet.25b15410017@abes.ac.in>
```

Port **587** (STARTTLS), not 465. The admin must enable _Authenticated SMTP_ for
the mailbox in the Microsoft 365 admin center (Users → Active users → your user →
Mail → Manage email apps). Microsoft has disabled SMTP AUTH by default in new
tenants, and basic (password) SMTP authentication is being retired by Microsoft
(disabled by default from the end of December 2026 for existing tenants, with a
final removal announced for 2027), so a long-term college setup needs OAuth /
Microsoft Graph with an admin-approved app registration, not a password.

**B. Send from a Gmail or other project mailbox (recommended for this project)** —
no college permission needed, and the verification mail still lands in the
student's Outlook inbox: use `smtp.gmail.com`, port `465`, and a Gmail
_App password_ (Google Account → Security → App passwords; needs 2-Step
Verification on). Never put your normal password, and never commit `.env`.

On your laptop: copy `.env.example` to `.env`, fill in `SMTP_*`, `APP_URL` (the
address students open — verification links are built from it) and optionally
`ALLOWED_EMAIL_DOMAIN`, then **restart** `npm start` (settings are read once at
startup). Test with a college address that has no account yet, check the Outlook
inbox _and Junk folder_, and open the link within 24 hours. Asking for a new link
invalidates the old one. The preview on port 46501 still prints links in its log
because it has no SMTP settings.

## What is switched on now

The first version has login, **Feed, Societies, Squads, Resources and Calendar**, and the admin page. The other features are built and tested, but switched off until the first ones are in use.

To bring one back, open `shared/features.js`, change its `false` to `true` and restart the app:

```js
polls: true,
```

The menu, pages, links and server addresses follow this file. Data of a feature that is off stays in the database.

## Roles and hierarchy

Power goes down in levels, and every level is checked by the server, not only hidden in the website:

| Role                      | Who                            | Can do                                                                         |
| ------------------------- | ------------------------------ | ------------------------------------------------------------------------------ |
| Admin                     | College office / project owner | Everything, including appointing and removing everyone below                   |
| Co-admin                  | 1–2 trusted students           | Admin pages, squad approvals, reports, societies and feed. Cannot change roles |
| Feed editor               | 2–3 students                   | Post college/department feed notices instantly, delete feed notices            |
| Society Head              | 2–3 per society allowed        | Edit only their own society page, accept/remove its members                    |
| Class representative (CR) | Per class                      | Post notices for their own class only                                          |
| Squad lead                | Per squad                      | Accept squad join requests (the squad itself needs approval first)             |
| Student                   | Everyone                       | Normal use                                                                     |

Appoint people in **Admin control → Students → Edit → Role** (only an admin sees role changing enabled), or from the terminal after they have verified their email:

```bash
npm run role -- ROLL_NUMBER co_admin
npm run role -- ROLL_NUMBER feed_editor
npm run role -- ROLL_NUMBER coordinator coding-club   # Society Head of Coding Club
```

A new squad is a **proposal**: a 2nd year student sends it, an admin or co-admin approves or rejects it, and only then is it public. The meeting time/place in the squad form is optional. Sample accounts: `rohan@demo.in` is co-admin, `sana@demo.in` and `kabir@demo.in` are feed editors, and every sample society has a head.

Running it well: appoint a 1st-year co-head with each senior Society Head so leadership
survives when seniors pass out (the sample data shows this pattern), and review the power
roles each semester. These limits are enforced by the server: at most **2 co-admins**,
**3 feed editors** and **3 heads per society**. Feed editors can also edit notices (marked
_Edited_), a squad proposal waiting over 7 days is auto-rejected, and every role change,
approval, edit and deletion is recorded in **Admin control → Activity**. Feed edits keep
the original time; class notices can be edited only by their CR author and admins/co-admins.

Back up before bulk changes (`npm run backup` writes a JSON copy to `backups/`, with
password/token hashes stripped; uploaded-file contents live in GridFS and are not included):

```bash
npm run backup
```

## The 12 modules

| #   | Module                  | What works                                                   | Page              | Server route    | Now          |
| --- | ----------------------- | ------------------------------------------------------------ | ----------------- | --------------- | ------------ |
| 1   | Authentication          | Sign up, email check, login, password reset                  | `Auth.jsx`        | `auth.js`       | On           |
| 2   | Campus Feed             | College, department and class notices for the right students | `Feed.jsx`        | `notices.js`    | On           |
| 3   | Society Hub             | About, requirements, join form, approval by the coordinator  | `Societies.jsx`   | `societies.js`  | On           |
| 4   | Skill Squads            | Groups of 8 to 10, started by a senior, seats, requests      | `Squads.jsx`      | `squads.js`     | On           |
| 5   | Mentor Match            | Topic and message to a senior, reply with time and place     | `Mentors.jsx`     | `mentors.js`    | Switched off |
| 6   | Q&A Board               | Questions, answers from seniors, best answer, helpful votes  | `Questions.jsx`   | `questions.js`  | Switched off |
| 7   | Resource Vault          | Notes, previous year papers and links, files up to 10 MB     | `Resources.jsx`   | `resources.js`  | On           |
| 8   | Campus Challenges       | Tasks, entries, votes, winner after the last date            | `Challenges.jsx`  | `challenges.js` | Switched off |
| 9   | Campus Polls            | Secret votes, result as a graph                              | `Polls.jsx`       | `polls.js`      | Switched off |
| 10  | Events & Calendar       | Exams, events and all last dates in one month view           | `Calendar.jsx`    | `calendar.js`   | On           |
| 11  | Purpose Based Messaging | Live chat only inside a squad, a society or a mentor request | `chats/`          | `chats.js`      | Switched off |
| 12  | Karma & Leaderboard     | Points for helping, by month or all time                     | `Leaderboard.jsx` | `karma.js`      | Switched off |

Also: live notifications, a report button on posts, and an admin page for students, societies, squads and reports.

### Karma

Best answer +10, helpful answer +2, helpful resource +2, challenge entry +5, challenge winner +20. Points go away when the vote is taken back or the post is deleted.

## How it is built

```
React website (src/)  →  Express server (server/)  →  MongoDB
        ↑ live updates (Server-Sent Events) ↓
```

- `shared/features.js` says which features are on.
- `src/lib/api.js` has every call to the server. `src/pages/` has one file or folder for each module, `src/components/` the shared parts.
- `server/routes/` has one file for each module, `server/models/` the database, `server/lib/` shared rules.
- The design rules are in `DESIGN.md`.
- Motion is plain CSS in `src/index.css` (page slide-ins, dialog pops that become bottom
  sheets on phones, toast/menu pops, vote pop, shimmer loading) and respects
  `prefers-reduced-motion`. Interactive isometric figures come from
  [`@lucasmarkes/hairline`](https://hairline.lucasmarkes.com/) (MIT): a card tray on the
  landing page, a padlock on auth pages, and a sieve in empty states. Each figure is
  imported on its own so only that drawing is bundled, and `useHairFigure` in
  `src/lib/hooks.js` mounts it defensively — a figure can never break a page.

### Security

- Every rule is checked on the server. The website only hides buttons.
- Passwords are stored as salted scrypt hashes. The login is an `HttpOnly`, `SameSite` cookie, and the database keeps only a hash of it.
- All input is checked for type and length, so MongoDB operators cannot be sent in.
- Limits against guessing passwords and flooding, and a strict Content Security Policy.
- Files are checked by their content, not only by name, and are always sent as downloads.
- No public profiles. Other students never see an email or a roll number.

### Accessibility

Works with only a keyboard, has a skip link, moves the focus to the new page, respects reduced motion, and every page is scanned with axe (WCAG 2.2 AA) on laptop and phone size.

## Tests

| Command                 | What it does                                                  |
| ----------------------- | ------------------------------------------------------------- |
| `npm test`              | Server tests on a real MongoDB and website tests              |
| `npm run test:coverage` | The same, with a coverage report and minimum values           |
| `npm run test:e2e`      | A real browser goes through the app, with accessibility scans |
| `npm run lint`          | Code rules, React hooks and accessibility                     |
| `npm run check`         | Everything above. GitHub runs this on every push              |

You do not need to start MongoDB for the tests. Before the first `test:e2e` run `npx playwright install chromium`.

## Put it online

1. Make a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and copy its address.
2. On a Node host such as Render, make a web service from this repository. Build command: `npm ci --include=dev && npm run build`. Start command: `node server/index.js`. The server also sends the website.
3. Set `MONGODB_URI`, `APP_URL` (your https address), `TRUST_PROXY=1` and the `SMTP_` settings from `.env.example`. Without SMTP the verification links are only printed in the server log.

Run one server instance: live updates are kept in its memory.

## Other commands

- `npm run role -- ROLL_NUMBER student|cr|admin` changes a role. `npm run role -- ROLL_NUMBER coordinator coding-club` adds a coordinator.
- `npm run seed -- --reset` **deletes everything** in the database and adds the sample data again.

---

FSD mini project by Vineet Sharma, CSE Data Science, Section B, ABES Engineering College.

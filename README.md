# Lead Well

A private phone app for building confidence as a dominant, safely, one small step a day.

## What's inside
- **Two sides:** at account creation each person chooses to learn to **Lead** (dominant) or **Follow** (submissive). The submissive side has its own 30-day path (Know Yourself → Find Your Voice → Trust & Letting Go → Small Scenes → Look Back), its own tasks for every dynamic, two extra Learn modules (The Submissive Mindset, Speaking Up as a Submissive), and a "For you, as the submissive" section in each dynamic module. Each day's partner task is the other half of the dominant's partner task for the same day, and every partner task card shows the other side's task. Invites go both ways: a submissive's invite opens a list worded for the dominant. Content lives in `sub.js`.
- **Joining & linking (`pair.js`):** an invite opens the app itself. The partner creates their own password-locked account, already set to the right side, dynamics and wording, and Today prompts them to complete their list and send it back. Once linked, both partners can send their lists to each other at any time (sealed with the inviter's key, which the invitee keeps). Old `partner.html` links redirect into this flow, and answers started on the old partner page are carried over.
- **My Ideal Scenes (submissive):** write dream scenes, saved privately on the phone. Each can be sent to the linked partner whenever the sub chooses, and arrives in the dominant's **Their Ideal Scenes** tool. The submissive side has no Scene Planner or Scene Timer.
- **Ideas for the submissive (`sub-ideas.js`):** 149 ideas written for the person who follows (things to offer, ask for, and experience), in the same categories. "Add to my ideal scenes" starts a scene from any idea.
- **Profile setup:** an optional name, one or more D/s dynamics, and where you are with your partner. Dynamics: Bedroom/Scene-Based, Protocol & Ritual, Service-Oriented, Caregiver/Little, Sensation & Impact, Primal/Playful, or Not Sure Yet (which stands alone). Change it any time under **Me**.
- **Setup:** after creating an account: your plan → invite your partner (their list opens pre-filled with your name and dynamics) → add to Home Screen, with a clear warning that the phone can delete data otherwise. Today shows reminders to add to the Home Screen and to back up every 30 days.
- **Backups:** locked with the account password (`safety.js`). Restore inside the app (Me), or on a new phone from the create-account page; the backup's password becomes the account password.
- **Scene Timer (Tools):** quiet check-in nudge every 15 min by default (10/20/30/off), restraint reminders at 15 min then every 10, one nudge at the planned length; keeps the screen awake; a ⏱ chip shows on every screen while it runs.
- **Discreet mode (Me):** shows as "Notes" with a notepad icon, asks for the password every time, locks after a minute away and blurs in the app switcher, tap "Notes 🔒" to lock instantly, plain backup file names, invites without your name.
- **Today:** a daily confidence check-in (1–5) and two tasks: one personal, one with your partner. Partner tasks need consent; "Not today" still lets the day count.
- **Path:** a 30-day program over 5 weeks (Know Yourself → Communicate → Presence → Lead Small Moments → Look Back). One day unlocks per calendar day. Each dynamic adds 3 personal and 3 partner tasks (learn → practice → fuller session), interleaved and spread across the flexible days when several are chosen. After Day 30, a personal and a partner practice rotate daily.
- **Ideas:** 245 hands-on activities in 11 categories (Presence & Protocol, Service, Sensation, Restraint, Impact, Caregiving, Primal, Verbal & Mind, Roleplay, Everyday & Distance, Intimate & Sexual), rated gentle / moderate / intense, each with steps and safety notes. Filter by category, by your dynamics, and by to-try / tried / favorites. Log each time you try one: how it felt for you and your partner, what went well, what to change, and whether to try again.
- **Learn:** 13 core safety and skills modules, plus one per chosen dynamic, with quiz questions, vetted online resources (NCSF, universities, Scarleteen, rope-safety sites, crisis lines), and online community suggestions (FetLife, Reddit communities, online classes) with safety tips. Links live in `content.js` (`R`, `C`, `RESOURCES`, `COMMUNITIES`).
- **Tools:** Negotiate, Scene Planner with a safety checklist, Aftercare Plan, Debrief journal, Quick Reference.
- **Negotiate:** a full limits list (136 items in 16 sections: every dynamic plus core categories such as power, verbal, sensation, restraint, impact, body areas, sexual, roleplay, exposure, and a high-risk section) with three views:
  - **My list:** phrased for the dominant ("Spanking you with my hand").
  - **Partner's list:** send your partner a link to their own list, phrased for them ("Being spanked by hand"). They answer privately on their phone and send back an encrypted reply link, which you open to import. You can also fill theirs in together on one phone.
  - **Compare:** side by side. One "No" from either of you makes an item off limits.
- **Me:** a 14-day confidence chart, streaks, your reflections, backup export/import, and erase.

**Accounts & privacy:** on first launch each person creates an account on their own phone: name, gender identity (theirs and optionally their partner's, used to word titles and lists), dynamics, and a password. All data is encrypted on the device with that password (PBKDF2 + AES-GCM) and never leaves it, except lists explicitly sent to a partner, which travel as encrypted links. There's no server, so a forgotten password can't be recovered: the only option is to erase and start over.

## Files
| File | Purpose |
|---|---|
| `index.html` | App shell and styles |
| `app.js` | Screens, navigation, storage |
| `content.js` | Learning modules + negotiation list |
| `tasks.js` | Core 30 days for the dominant (personal + partner task each), flexible-day slots, ongoing practices |
| `sub.js` | The submissive's side: 30-day path, dynamic tasks, ongoing practices, Learn modules |
| `tools.js` | Tools screens |
| `safety.js` | Home Screen reminders, locked backups, scene timer, discreet mode |
| `manifest-notes.json`, `notes*` | Neutral "Notes" name and icon used in discreet mode |
| `negotiation.js` | Full limits list with phrasing for each role, and partner-link encryption |
| `partner.html` | Redirects older invite links into the app's join flow |
| `pair.js` | Joining from an invite, partner linking, My Ideal Scenes / Their Ideal Scenes |
| `sub-ideas.js` | Ideas library for the submissive side |
| `idea-examples.js` | A real-life example for every idea, both sides |
| `styles.css` | Shared styles |
| `ideas.js` | Ideas library content; add or edit activities here |
| `dynamics.js` | Each dynamic's tasks, Learn module, negotiation items, and ongoing practices; add a new dynamic here |
| `manifest.json`, `sw.js`, `icon*` | Lets it install to a home screen and work offline |

## Getting it on a phone
Open https://foundertask.github.io/notes-app/ in Safari (iPhone) or Chrome (Android), create an account, then Share → Add to Home Screen (iPhone) or ⋮ → Install app (Android).

## Publishing an update
```bash
cd ~/Desktop/lead-well && node build/publish.mjs ~/Desktop/lead-well-site
```
```bash
cd ~/Desktop/lead-well-site && git add -A && git commit -m "Update" && git push
```

# GEMINI.md — Blog Writing & Content Guidelines

This file governs how blog content for this portfolio is planned, drafted, and edited. It does **not** authorize rushing into writing posts or generating blog content unprompted.

> **Core rule:** Write like a real builder explaining something they actually built or figured out—not like an AI summarizing a topic or writing a marketing post.

---

## 1. Workflow & Pacing

- **Do not rush content generation.** Never generate, scaffold, or publish blog posts unless explicitly requested for a specific topic.
- **Outline before drafting.** For every new post, agree on the angle, target audience, key technical points, and date **before** writing full prose.
- **Ask instead of inventing.** If you need the real reason behind a design choice, a debugging moment, a benchmark result, or an opinion, ask the user directly. Never fill gaps with plausible-sounding fiction.
- **One post at a time.** Treat each post as its own deliberate piece of writing, not batch-generated filler.

---

## 2. Dates & Metadata

Every blog post must track when it was actually written:

- Store posts under `content/<slug>.md` (plain Markdown with YAML frontmatter).
- Required frontmatter fields:
  - `title`: Plain, specific title describing what the post is actually about.
  - `date`: Actual written date in `YYYY-MM-DD` format (ISO 8601, e.g., `2026-12-20`). **Never invent, guess, backdate, or silently overwrite `date`.**
  - `summary`: 1–2 direct sentences for previews and SEO metadata.
  - `tags`: Short, lowercase array of relevant topics (e.g., `["compilers", "driftjs"]`). Strictly max 4 tags per post.
- Optional frontmatter fields:
  - `updated`: `YYYY-MM-DD`, set only when a post receives a meaningful technical revision.
  - `draft`: `true` while still in progress so unfinished posts never ship live.
- **Always display the written date** clearly in `Month Date, Year` format (e.g., `December 20, 2026`) via `Intl.DateTimeFormat` on both the `/blog` listing and the post page (and show `Updated` only when `updated` differs from `date`).
- **Storage vs display:** Store ISO `YYYY-MM-DD` in frontmatter so native JS sorting and UTC formatting work without timezone bugs or custom parsers.
- **Draft preview behavior:** `draft: true` posts appear in local `pnpm dev` for review, but are excluded from production builds. Set `draft: false` only when the post is approved to ship live.

---

## 3. Honesty & Technical Grounding

- **Ground every claim in real artifacts:** actual source code, git commits, benchmarks, PRs, configs, or notes supplied by the user.
- **Never fabricate:** fake debugging stories, made-up metrics, imaginary user feedback, or unverified comparisons.
- **Be honest about trade-offs and rough edges.** Mention what broke, what is still hacky or experimental, and what you would change next time.
- **Do not hype.** Avoid turning a weekend experiment or student project into a press release.

---

## 4. Voice & Style

- Write in a **direct, curious, first-principles developer voice**—conversational without being sloppy, technically clear without sounding like a textbook.
- Use first person (`I`, `my`) naturally when describing choices, mistakes, and lessons learned.
- Match the author's real perspective: a Final-Year Diploma Student from India building low-level and full-stack software to understand how things work under the hood.
- **Show before explaining.** Open with the concrete problem, bug, weird behavior, or design question—not a broad history lesson.
- Prefer exact names (files, functions, opcodes, errors, flags, commits) over vague descriptions.

---

## 5. Anti-AI-Slop Rules

### Avoid banned clichés & filler phrases
Do not use any of these (or close variations):
- `"In today's fast-paced world"`, `"In the ever-evolving landscape of..."`
- `"Let's dive in"`, `"Deep dive"`, `"Without further ado"`, `"In this comprehensive guide"`
- `"Game-changer"`, `"Revolutionary"`, `"Cutting-edge"`, `"Next-level"`, `"Magic"`
- `"Unlock"`, `"Leverage"`, `"Delve"`, `"Tapestry"`, `"Robust"`, `"Seamless"`, `"Holistic"`, `"Ecosystem"` (when vague)
- `"Furthermore"`, `"Moreover"`, `"Additionally"`, `"It's worth noting that"`, `"Crucially"`, `"Importantly"`
- `"In conclusion"`, `"To wrap things up"`, `"At the end of the day"`, `"Final thoughts"`
- `"Here's the kicker"`, `"The catch?"`, `"Spoiler alert:"`
- Robotic CTAs or sign-offs (`"Happy coding!"`, `"What do you think? Let me know!"`)

### Avoid recognizable AI structural habits
- **No `It's not just X — it's Y` framing.** Say what the thing actually is.
- **No forced rule-of-three lists** (`"fast, scalable, and maintainable"`).
- **No template bullet lists** where every item is `**Bold Phrase:** One tidy sentence`. Use bullets only when items are genuinely parallel or scannable.
- **No uniform paragraph rhythm.** Vary sentence lengths naturally—mix tight one-liners with longer explanatory sentences.
- **No em-dash spam (`—`).** Use commas, periods, parentheses, or colons where a normal person would.
- **No decorative emoji clutter** in headings or bullet points.
- **No throat-clearing intros or summary conclusions** that just repeat the headings you already wrote. End when the thought is finished (a short takeaway, caveat, or link to the repo is enough).

---

## 6. Post Quality Checklist

Before presenting any draft to the user, verify every item:

- [ ] `date` is the real `YYYY-MM-DD` date supplied/confirmed by the user (and not guessed).
- [ ] Frontmatter has strictly max 4 lowercase tags.
- [ ] Every technical detail, number, snippet, and story is verified from real code/notes or the user—nothing invented.
- [ ] Opens immediately with the actual problem, bug, or motivation.
- [ ] Contains zero banned clichés, fake hype, or cookie-cutter bold-colon bullet walls.
- [ ] Reads naturally aloud—varied sentence lengths, honest tone, real trade-offs.
- [ ] Ends cleanly without a generic summary paragraph or cheesy sign-off.
- [ ] Marked `draft: true` until the user explicitly reviews and approves publishing.

# Scaling Plan

This file records how the portfolio blog can grow without over-engineering it early.

## Guiding Rule

Use **symptoms**, not post counts, as the trigger to change architecture.

Do not make a structural change until at least two of these are true:

- Build time is over 60-90 seconds.
- `/blog` ships a large client payload (roughly 150-200 KB or more of post data).
- Search feels limited: no ranking, no typo tolerance, slow filtering.
- Editing Markdown becomes annoying, especially from a phone.
- Git conflicts or file sprawl make content management painful.
- You need scheduled publishing, revisions, or multiple authors.

Every new layer has a cost: secrets, migrations, webhooks, preview environments, and more debugging surface. The goal is to delay those costs until they are clearly worth paying.

## Maturity Stages

### Stage 0: Current Setup

**When:** now, and for as long as it feels smooth.

Keep:

- Markdown files in `content/`,
- file-based reading via `src/lib/blog.ts`,
- local draft preview with production draft exclusion,
- client-side search.

Cheap prep only:

- keep slugs stable forever,
- keep frontmatter consistent (`title`, `date`, `summary`, `tags`, `draft`, optional `updated`),
- add CI checks for duplicate slugs, invalid dates, and broken asset paths,
- write posts instead of adding infrastructure.

### Stage 1: 10s of Posts

**Trigger:** build slows down or `/blog` starts shipping too much data.

Actions:

- Add pagination or "Load more" to `/blog` so the whole archive is not sent to the browser.
- Generate a static search index with Pagefind or FlexSearch. The browser downloads a compact index instead of all post metadata.
- Add tag archive pages like `/tags/driftjs` so tags become real navigation.
- Keep static generation. Hundreds of pages are still fine for Next.js.
- No DB and no CMS yet.

### Stage 2: 100s of Posts

**Trigger:** editing files hurts, or build-time content reads become fragile.

Actions:

- Move content to managed Postgres (Neon, Supabase, or Vercel Postgres).
- Use a headless CMS (Sanity, Contentful, Strapi, or Notion-as-CMS) for authoring. Keep the body as Markdown so the existing renderer still works.
- Write a one-time import script to move existing Markdown into the DB.
- Replace `getPublishedPosts()` and `getPublishedPostBySlug()` with DB queries while keeping the same `BlogPostMeta` shape so the UI barely changes.
- Stop querying the DB during `next build`. Use request-time rendering with ISR or webhook-driven `revalidatePath()` / `revalidateTag()`.
- Sync posts to a search service on publish or update.

### Stage 3: 1,000s of Posts

Actions:

- Paginate via API routes with cursor-based paging.
- Use a real search engine: Meilisearch, Typesense, or Algolia.
- Cache aggressively at the edge and revalidate only what changed.
- Maintain preview DB branches for preview deployments.
- Enable backups and point-in-time recovery.
- Add monitoring for queries, revalidation, and search indexing.

## Migration Runbook

When the triggers are hit, migrate in this order:

1. Pick the content source: managed Postgres plus a CMS.
2. Define the schema: `slug`, `title`, `summary`, `tags`, `body_markdown`, `status`, `published_at`, `updated_at`.
3. Write the import script: read each file with `gray-matter`, insert one row per post, preserve slugs.
4. Keep old slugs as redirects if any must change.
5. Swap the loader functions for DB queries without changing the component-facing types.
6. Add a search-index sync step on publish and update.
7. Add a webhook that triggers revalidation so publishing does not require a redeploy.
8. Keep a Markdown export script as a backup and escape hatch.

## Deployment with a DB

The DB is provisioned separately from the app. The app connects to it with env vars.

- Store `DATABASE_URL` and a pooled URL as Vercel environment variables, never in git.
- Run `pnpm db:migrate` in CI/deploy with versioned SQL migration files.
- Use separate local, preview, and production databases with the same schema.
- Prefer runtime fetching plus ISR over build-time DB access, so a DB outage does not break deployments.
- Never expose DB credentials to client components.

## What not to do yet

- Do not add a DB.
- Do not add a CMS.
- Do not add Algolia or another search service.
- Do not add pagination until the payload actually matters.
- Do not migrate just because a post count crossed an arbitrary number.

## Review

Revisit this file when the post count doubles, or when any trigger above becomes true. Until then, the best scaling move is to keep writing.

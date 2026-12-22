---
title: "Shipping Smex Store on a 1 GB RAM, 10 GB Disk VPS"
date: "2026-12-22"
summary: "A client bought a 1 GB RAM, 10 GB disk VPS for a containerized Next.js and Fastify app right before Dhanteras. Here is what broke during deployment and what kept it running."
tags:
  - docker
  - ci-cd
  - deployment
  - smex-store
draft: false
---

> **Quick Note:** Same deal as my [DriftJS post](/blog/what-a-benchmark-taught-me-before-driftjs), this story happened before I added the blog. It's from October to November 2026, when I was building and deploying Smex Store.

Two days before Dhanteras, at 7:10 PM, the client DMed me on WhatsApp to say the VPS was bought. The problem was the spec: **1 GB RAM, 2 vCPU, and 10 GB of disk**. I had explicitly asked for at least 4 to 8 GB of RAM and 4 vCPU.

The site here I am talking about is Smex Store ([smexofficial.in](https://smexofficial.in/)), my first freelance project: a gaming tournament and account marketplace app for an MLBB clan that a friend plays with. Development had already been a Diwali rush between October 9 and October 22, and deployment dragged the headache into early November. We picked a budget cloud provider together, and then he bought the cheapest plan on the page.

## The brief Solid and Svelte panic

For a second after reading that message, I seriously thought about rewriting the frontend in Solid or Svelte. I had paid enough attention to framework benchmarks that my first reaction under tight memory limits was "lighter runtime, less pain."

Then I remembered my exams started on December 1. Rewriting a working Next.js and Fastify monorepo between Diwali and finals was obviously not going to happen, so I stayed on the stack I had and tried to make it fit. That one tiny box had to run Nginx, the Next.js server, the Fastify API, Postgres, and Redis, all in Docker. Earlier on, it ran MinIO for marketplace uploads too.

## Why a single color change took 12 to 15 minutes

The deploy loop made every small fix painful. Even tweaking a color meant waiting 12 to 15 minutes to see it live.

My deploy workflow only starts after CI passes, and CI runs everything on every push to `main`: linting, strict typechecks, backend tests against Postgres and Redis with an 80% coverage gate, schema drift checks, and frontend tests that install Chromium, WebKit, and Firefox via Playwright before building the whole monorepo. Once CI finally goes green, the deploy step rebuilds and pushes both the client and server Docker images even if I only touched CSS, then SSHs into the server to pull both images, run migrations, and restart the stack.

## The 14-minute low disk failure

One day I pushed a small color-only change and waited for the pipeline. Fourteen minutes later, the deploy failed with a low disk space error.

I was new to Docker and didn't realize it keeps old images sitting around on disk until you clear them out. On a 10 GB drive, pulling fresh Next.js and Fastify images on every deploy filled it up fast. I asked an LLM what was happening, and the root cause turned out to be the most common Docker gotcha there is: stale images.

So I added an explicit prune right before pulling new images in the deploy script (and another light cleanup after the restart):

```bash
docker image prune -af || true
docker compose -f docker-compose.prod.yml pull client server
# ... start services, run migrations, restart ...
docker image prune -f || true
```

That fixed the crashes, though it isn't free. Pruning unused images *before* pulling clears space immediately, which you basically need on 10 GB, but it wipes the previous local image you might want for a quick rollback. The old images still sit in the registry, so you can always re-pull them, just not instantly.

## Dropping MinIO to breathe a little

Pruning kept deploys from failing, though the 10 GB disk stayed tight. Later on, I dropped MinIO completely and moved marketplace uploads straight to local Fastify storage on a Docker volume so I wasn't carrying an extra service and image around. I also thought about moving Postgres to a managed database for more breathing room, though I haven't done that yet.

Smex Store is still running on that exact same 1 GB RAM, 2 vCPU, 10 GB disk VPS today with no upgrade yet. Next time I take on a client project, I'm confirming the checkout specs before anyone pays, separating client and server deploys so CSS changes don't rebuild the backend, and not installing three Playwright browsers on every push just to change a button color.

---
title: "What a JS Framework Benchmark Taught Me Before DriftJS"
date: "2026-12-21"
updated: "2026-12-22"
summary: "A keyed benchmark result, a wrong guess borrowed from interpreter design, and the compile-time reactive binding idea that actually stayed in DriftJS."
tags:
  - driftjs
  - compilers
  - virtual-machines
  - reactivity
draft: false
---

> **Quick Note:** I added the blog section much later. This story is from around April to July 2026, right before I started writing DriftJS.

While browsing [`js-framework-benchmark`](https://github.com/krausest/js-framework-benchmark), Ember caught my eye because its overall keyed performance looked rough, even slower than React in the run I checked. I had recently finished *Crafting Interpreters*, so VM architecture was still fresh in my head. My first guess was predictable: maybe Ember was slow because of a stack-VM-style design. That guess pushed me toward a plan for any framework I might build later: use a register VM instead of a stack VM.

On paper, that sounded solid. Register VMs avoid a lot of push and pop traffic, take fewer instructions for the same work, and feel closer to how CPUs work. If dispatch overhead was part of the problem, switching VM shapes looked like a reasonable fix.

## I blamed the wrong layer

When I actually looked into Ember's architecture, that theory fell apart. I don't want to overclaim implementation details I no longer remember cleanly, but what stuck with me was that Ember's slowness came down to its reactivity and update traversal (something like walking a linked-list-like structure to find what changed), not stack-vs-register dispatch.

It also changed how I think about VMs running inside V8. JavaScript is already interpreted and JIT-compiled, and either way you end up holding execution state in plain JS arrays and objects. Whether you treat an array as a stack or as registers and bytecode, the real cost in a UI framework sits somewhere else: tracking dependencies, figuring out what actually changed, and touching the DOM. The theoretical gap between stack and register dispatch still exists, just not high enough on the list to optimize first.

## What DriftJS actually kept

That wrong turn still pointed me toward the idea I built DriftJS around: do the reactive bookkeeping at compile time instead of hunting for dependents at runtime.

While compiling a component, DriftJS emits a list of bindings alongside the bytecode. Each entry looks like this:

```ts
type ReactiveBindingKind = "variable" | "property" | "derived" | "custom";

interface ReactiveBinding {
  name: string;
  type: ReactiveBindingKind;
  positions: readonly number[]; // bytecode indexes that reference it
}
```

When state changes on the client, the VM looks up the bindings for that variable and jumps straight back to those instruction positions in update mode instead of walking a runtime graph.

## Where the simple idea got messy

In my head, "variable name to bytecode index" sounded almost trivial. Real templates forced a bunch of extra bookkeeping back in.

If two variables change in the same tick and both point to the same instruction, the VM has to track which positions already ran so it doesn't touch the DOM twice. Object properties are noisier too, because mutating one field triggers bindings for the whole object name; the runtime has to remember the last value and check whether it actually changed before rewriting text or attributes. Derived values add ordering rules so cached results get invalidated and recomputed before anything reading them jumps.

And control flow broke the flat-jump model completely. Conditionals, loops, switch blocks, and async sections can't be updated by re-running a single instruction index in place, so the runtime still tracks comment-anchored regions separately (plus per-row bindings inside loops).

I kept the register VM direction in DriftJS, just for a different reason than I started with. The whole project turned into an experiment in seeing how much UI update work I can push into the compiler before the runtime has to take over anyway.

If you want to poke around the code or discuss the trade-offs, the repo is open at [github.com/driftjs-org/driftjs/](https://github.com/driftjs-org/driftjs/).

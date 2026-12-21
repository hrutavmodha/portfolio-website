---
title: "What a JS Framework Benchmark Taught Me Before DriftJS"
date: "2026-12-21"
summary: "A keyed benchmark result, a wrong assumption borrowed from interpreter design, and the compile-time reactive binding map that eventually shaped DriftJS."
tags:
  - driftjs
  - javascript
  - compilers
  - virtual-machines
  - reactivity
draft: false
---

> **Quick Note:** I added the blog section to this portfolio much later. The story in this post is from around April to July 2026, before DriftJS was even a concrete design in my head.

## The benchmark that sent me down the wrong path

The first spark came from looking at the [`js-framework-benchmark`](https://github.com/krausest/js-framework-benchmark) results. In the keyed benchmark, Ember stood out to me because its overall performance was poor, even worse than React.

At the time, I had recently read *Crafting Interpreters* and was deep in the “how programming languages work” mindset. So I made a confident-sounding assumption: maybe Ember was slow because of a stack-VM-style architecture.

That assumption mattered, because it pushed me toward a design choice for a future JavaScript framework idea: **use a register VM instead of a stack VM**.

## The assumption sounded reasonable

On paper, register VMs have nice properties. Coming from interpreter literature, the usual expectations are familiar:

- fewer stack push/pop operations,
- fewer instructions for the same work,
- and an instruction style that feels closer to CPU/register execution.

So the mental model was simple: if stack-based dispatch/execution overhead is part of the cost, a register VM should be a better foundation.

It was a neat theory. It was also not the real reason.

## What I found when I looked at Ember

I then spent time studying Ember’s architecture to understand what was actually going on.

What I took away was that the performance story was not “stack VM vs register VM.” It was Ember’s reactivity/update mechanism. I don’t want to overclaim implementation details I no longer remember precisely, but the part that stuck with me was that runtime updates involved a traversal-style mechanism (what I remember as a linked-list-like structure) to figure out what needed to change.

The important lesson was this: I had blamed the wrong layer.

## The real conclusion

That investigation changed how I thought about VM architecture in a JavaScript framework running on top of an engine like V8.

In practice, the difference between a stack VM and a register VM in this setting is much smaller than I first imagined. JavaScript is already an interpreted/JIT-compiled language, and in both designs you end up representing execution state with plain JavaScript data structures (arrays/objects) anyway. One design might use an array as a stack; another uses arrays as registers/bytecode storage.

But the bigger cost center is usually not that dispatch shape. It’s the work around UI updates:

- tracking dependencies/reactivity,
- deciding what actually changed,
- and touching the DOM.

So the “register VM vs stack VM” difference did not disappear in theory, but for this kind of system it became close enough to *not be the thing to optimize first*.

## The idea DriftJS kept

Even though the original assumption was wrong, the exploration was useful. It nudged me toward a design that ended up in DriftJS later: **resolve reactive relationships at compile time, not by expensive runtime searching**.

Drift stores a reactive binding map during compilation. The shape is basically:

```ts
type ReactiveBindings = Map<string, Array<number>>;
// key   -> variable name
// value -> bytecode instruction indexes that reference that variable
```

The compiler builds this map while emitting bytecode. Then the VM receives both:

- the bytecode stream, and
- the reactive bindings map.

When a value changes, Drift doesn’t need to walk a runtime structure to discover every dependent update site. It looks up the variable name, gets the instruction indexes, loops over them, and moves the VM instruction pointer (`IP`) to those positions so the relevant DOM-updating instructions run.

Conceptually:

```ts
function onChange(name: string, bindings: ReactiveBindings, vm: VM) {
  const instructionIndexes = bindings.get(name);
  if (!instructionIndexes) return;

  for (const ip of instructionIndexes) {
    vm.runAt(ip); // jump to the bytecode that updates the DOM for this binding
  }
}
```

This is the part I liked: the compiler does the bookkeeping once, and runtime updates become a direct lookup + execution.

## What I took from it

This was one of those useful mistakes.

I started with a benchmark observation, explained it with the wrong mental model, and picked a direction (register VM) for the wrong reason. But digging into Ember corrected the model:

- benchmark numbers are signals, not explanations,
- reactivity/update strategy often matters more than VM aesthetics,
- and compile-time knowledge can remove avoidable runtime work.

That correction changed how I thought about DriftJS. I still kept the register VM direction, but the reason shifted. DriftJS became an experiment in moving more UI update decisions to compile time.

If anything here needs clarification, or if you want to discuss the VM and reactivity trade-offs in more detail, the DriftJS repo is open for issues and discussions: [github.com/driftjs-org/driftjs/](https://github.com/driftjs-org/driftjs/).

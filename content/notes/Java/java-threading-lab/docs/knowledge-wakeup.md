# Java Multithreading Wakeup Notes

Goal: recover your concurrency context quickly after a break.

## Three-minute refresh

1. Classify the issue: atomicity, visibility, or ordering.
2. Identify the model: shared state, lock, async composition, or blocking I/O.
3. Check the common pitfalls list.
4. Run the matching lab in this project.
5. Write 1-3 conclusions.

## Core issue map

- Atomicity: one logical operation is split across threads.
- Visibility: one thread writes but another does not observe it in time.
- Ordering: reordering changes program meaning.

## Common failure categories

- Wrong result: lost updates, duplicated actions, inconsistent state.
- Performance: lock contention, too many context switches, queue backlog.
- Reliability: thread leak, dropped task, timeout cascade.
- Maintainability: callback chains and unclear exception flow.

## Tool selection

- If you can avoid shared state, do that first.
- If contention is low, `synchronized` or `ReentrantLock` is enough.
- If contention is high and the problem is counting, prefer `LongAdder`.
- If the model is task execution, use a thread pool.
- If the model is dependency composition, use `CompletableFuture`.
- If you have many blocking I/O tasks on JDK 21+, consider virtual threads.

## Common mistakes

- `volatile` does not make compound actions atomic.
- Lock scope that is too large destroys throughput.
- Default thread-pool choices are rarely production choices.
- Forgetting `finally` when unlocking creates bigger failures.
- Average latency without tail latency is misleading.
- One thread dump is usually not enough for diagnosis.

## Fast rules

- Unlock in `finally`.
- Keep critical sections short.
- Keep lock order consistent.
- Put explicit timeout on remote or async boundaries.
- Reduce shared mutable state whenever possible.

## Happens-before quick card

- Program order in one thread is preserved.
- Unlock happens-before a later lock on the same monitor.
- A `volatile` write happens-before a later read of the same field.
- `Thread.start()` happens-before actions in the started thread.
- Actions in a thread happen-before a successful `join()` return.

## Project map

- `day1`: thread creation and lifecycle
- `day2`: visibility and volatile stop flag
- `day3` or `counter`: race condition and atomicity
- `day4`: happens-before examples
- `day5`: reordering and DCL context
- `pool`: thread-pool behavior
- `logger`: async logging and graceful shutdown
- `lock`: deadlock and locking strategy
- `inventory`: oversell prevention with locks
- `leaderboard`: hot-counter update strategy
- `future`: async composition and fallback
- `virtual`: virtual-thread behavior
- `seckill`: integrated flash-sale flow

## Diagnosis template

```markdown
### Incident

Symptom:

Reproduction:

Evidence:
1.
2.
3.

Root cause:

Fix:

Regression check:

Reusable lesson:
```

## Personal section

### I already know

- [ ]
- [ ]
- [ ]

### I tend to forget

- [ ]
- [ ]
- [ ]

### I often get wrong

- [ ]
- [ ]
- [ ]

### I need next

- [ ]
- [ ]
- [ ]

## New conclusions

```markdown
### Conclusion 1
Trigger:
Evidence:
One-line memory:
```

# Java Multithreading Study Plan

Learning mode: use Codex for explanation, exercises, review, and diagnosis.

## Daily workflow

1. Ask Codex to explain the topic with only the minimum theory needed.
2. Run one lab and observe the output.
3. Change one variable and explain the behavior change.
4. Send code or output back to Codex for review.
5. Record 1-3 conclusions instead of writing a long journal.

## Prompt template

```text
You are my Java concurrency coach. Teach with minimum theory first, then code, then review.
Today is Week X Day Y. Topic: <topic>.
Output:
1) up to 5 core ideas
2) one small exercise
3) one practical exercise
4) common mistakes
5) how to self-check
```

## Weekly roadmap

## Week 1 Thread Basics and JMM

- Goal: understand atomicity, visibility, and ordering.
- Focus: `Thread`, `synchronized`, `volatile`, happens-before.
- Practice: unsafe vs synchronized vs atomic counter.

## Week 2 Thread Pools and Task Scheduling

- Goal: stop creating threads casually.
- Focus: `ExecutorService`, `ThreadPoolExecutor`, `Future`, `BlockingQueue`.
- Practice: async logging with graceful shutdown.

## Week 3 Locks and Coordination

- Goal: choose locks correctly and diagnose deadlocks.
- Focus: `ReentrantLock`, `ReadWriteLock`, `Condition`, timeout locking.
- Practice: inventory deduction with deadlock demo and fix.

## Week 4 Lock-Free and Concurrent Containers

- Goal: understand CAS and common concurrent containers.
- Focus: `Atomic*`, `LongAdder`, `ConcurrentHashMap`.
- Practice: high-concurrency leaderboard.

## Week 5 CompletableFuture

- Goal: master async composition, timeout, and exception flow.
- Focus: `supplyAsync`, `thenCompose`, `allOf`, timeout handling.
- Practice: aggregate query with degradation.

## Week 6 Virtual Threads and Structured Concurrency

- Goal: know when virtual threads help and when they do not.
- Focus: virtual threads, structured concurrency concepts.
- Practice: migrate the aggregate query lab.

## Week 7 Diagnosis and Performance

- Goal: diagnose concurrency issues with evidence.
- Focus: `jcmd`, `jstack`, JFR, JMH, jcstress.
- Practice: profiling and correctness verification.

## Week 8 Integrated Project

- Goal: build one showcase project.
- Practice: simplified flash-sale or order system.

## Project lab map

- `day1`: thread creation and lifecycle
- `day2`: visibility and `volatile` stop flag
- `day3` or `counter`: atomicity and thread-safe counters
- `day4`: happens-before rules
- `day5`: reordering and DCL context
- `pool`: thread-pool basics
- `logger`: producer-consumer async logging
- `lock`: deadlock detection and timeout locking
- `inventory`: inventory deduction with locks
- `leaderboard`: `AtomicLong` vs `LongAdder`
- `future`: async composition and degradation
- `virtual`: virtual threads
- `seckill`: integrated flash-sale flow

## Week 1 detail

## Day 1

- Topic: thread creation and lifecycle.
- Task: compare `Thread`, `Runnable`, and `Callable/FutureTask`.

## Day 2

- Topic: visibility and `volatile`.
- Task: reproduce stop-flag failure and fix it.

## Day 3

- Topic: atomicity and `synchronized`.
- Task: implement and verify a thread-safe counter.

## Day 4

- Topic: happens-before.
- Task: write three small experiments.

## Day 5

- Topic: instruction reordering.
- Task: inspect a double-checked locking case.

## Day 6

- Topic: review.
- Task: summarize the easiest mistakes this week.

## Day 7

- Topic: weekly test.
- Task: solve one practice problem and perform one full review.

## Week 2 detail

- Read `week2-thread-pools-and-logging.md`.
- Run `pool`, then run `logger`.
- Focus on pool sizing, queueing, and graceful shutdown.

## Week 3 detail

- Read `week3-locks-and-inventory.md`.
- Run `lock`, then run `inventory`.
- Focus on lock ordering, timeout, and oversell prevention.

## Week 4 detail

- Read `week4-lock-free-and-leaderboard.md`.
- Run `counter`, then run `leaderboard`.
- Focus on CAS-style thinking and hot-counter choices.

## Week 5 detail

- Read `week5-completable-future-aggregation.md`.
- Run `future`.
- Focus on timeout, fallback, and exception flow.

## Week 6 detail

- Read `week6-virtual-threads.md`.
- Run `virtual`.
- Focus on blocking workload shape and task-per-thread style.

## Week 7 detail

- Read `week7-diagnostics-and-performance.md`.
- Run `pool` or `seckill`, then inspect with `jcmd` or `jstack`.
- Focus on evidence-based diagnosis.

## Week 8 detail

- Read `week8-seckill-order-project.md`.
- Run `seckill`.
- Extend one part of the flow and write a short review.

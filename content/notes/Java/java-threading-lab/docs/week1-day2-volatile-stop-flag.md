# Week 1 Day 2 Visibility and Volatile Stop Flag

## Goal

- Understand why visibility is different from atomicity.
- Observe how a plain stop flag can delay thread shutdown.
- Use `volatile` to make the stop signal visible.

## Commands

Run from the project root:

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day2 exec:java
```

## Tasks

- [ ] Run `day2` and compare plain flag vs volatile flag output.
- [ ] Explain why the plain-flag demo may not reproduce on every run.
- [ ] Explain what `volatile` guarantees and what it does not guarantee.
- [ ] Change `RUN_BEFORE_STOP_MS` or `JOIN_TIMEOUT_MS` and observe the difference.
- [ ] Write one sentence explaining why `volatile` still cannot fix `count++`.

## Questions

1. Why can a thread miss a plain boolean stop update?
2. What does `volatile` change in this example?
3. Why is `volatile` not a replacement for all synchronization?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

# Week 1 Day 5 Reordering and DCL

## Goal

- Understand why instruction reordering matters.
- Connect reordering risk to double-checked locking.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day5 exec:java
```

## Tasks

- [ ] Run `day5` and record whether `(x=0, y=0)` was observed.
- [ ] Explain why the plain version may or may not reproduce on each run.
- [ ] Explain why the volatile version should block that outcome.
- [ ] Write one sentence explaining why DCL needs `volatile` on the singleton instance.

## Questions

1. What does `(x=0, y=0)` imply in the plain experiment?
2. Why is reordering a correctness issue rather than only a performance detail?
3. What is the relationship between this experiment and lazy singleton initialization?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

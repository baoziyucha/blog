# Week 1 Day 4 Happens-Before

## Goal

- Learn the practical meaning of happens-before.
- Recognize common visibility guarantees in code.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day4 exec:java
```

## Tasks

- [ ] Run `day4` and explain the three printed scenarios.
- [ ] Write down the difference between `start/join`, `volatile`, and monitor lock guarantees.
- [ ] Modify one scenario and predict whether visibility still holds.
- [ ] Add one sentence to `knowledge-wakeup.md` about the rule you are most likely to forget.

## Questions

1. Why does `join()` matter for visibility?
2. Why does `volatile ready=true` safely publish `payload` in this demo?
3. What is the role of unlock-then-lock on the same monitor?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

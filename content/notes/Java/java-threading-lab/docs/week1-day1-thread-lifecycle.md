# Week 1 Day 1 Thread Creation and Lifecycle

## Goal

- Distinguish `Thread`, `Runnable`, and `Callable/FutureTask`.
- Observe `NEW -> RUNNABLE -> TIMED_WAITING -> TERMINATED`.

## Commands

Run from the project root:

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day1 exec:java
```

## Tasks

- [x] Run `day1` and record thread states.
- [ ] Read `src/main/java/com/yuxiang/threading/labs/Day1ThreadBasicsLab.java`.
- [ ] Write down the pros and cons of the three thread creation styles.
- [ ] Change the `Thread.sleep(...)` values and explain the state changes.
- [ ] Change the `Callable` return type and verify the result.

## Questions

1. What is the practical difference between `Runnable` and `Callable`?
2. Why does `FutureTask` still need a `Thread` or an executor?
3. When should you avoid extending `Thread` directly?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

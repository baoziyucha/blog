# Week 6 Virtual Threads

## Goal

- Understand where virtual threads help.
- Separate task structure from OS-thread scarcity.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=virtual exec:java
```

## Tasks

- [ ] Run `virtual` and compare elapsed time between platform and virtual threads.
- [ ] Explain why this demo favors virtual threads.
- [ ] Write down at least one workload where virtual threads are not the main bottleneck fix.
- [ ] Note that structured concurrency is related, but not enabled in this project by default.

## Questions

1. Why does task-per-thread style become practical with virtual threads?
2. Why is blocking I/O the key scenario here?
3. Why should you still reason about contention even with virtual threads?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

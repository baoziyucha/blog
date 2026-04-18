# Week 4 Lock-Free and Leaderboard

## Goal

- Compare atomic counters under contention.
- Understand why `LongAdder` exists.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=counter exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=leaderboard exec:java
```

## Tasks

- [ ] Run `counter` and compare unsafe, synchronized, and atomic results.
- [ ] Run `leaderboard` and compare `AtomicLong` vs `LongAdder`.
- [ ] Explain why `LongAdder` is attractive for hot counters.
- [ ] Write down one tradeoff of `LongAdder` compared with a single atomic value.

## Questions

1. Why does high contention change the choice of counter primitive?
2. Why is top-N reading a different concern from update throughput?
3. When is a single exact atomic value still preferable?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

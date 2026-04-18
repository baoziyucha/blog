# Week 1 Day 3 Counter Atomicity

## Goal

- Understand why `count++` is not atomic.
- Compare unsafe, `synchronized`, and atomic counters.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day3 exec:java
```

## Tasks

- [ ] Run `day3` and compare `expected`, `actual`, and `lost`.
- [ ] Explain why `UnsafeCounter` loses updates.
- [ ] Explain why `volatile` alone still cannot fix `count++`.
- [ ] Change thread count or increment count and compare results.
- [ ] Write one sentence comparing `synchronized` and `AtomicLong`.

## Questions

1. Why is `value++` a read-modify-write sequence?
2. When is `AtomicLong` a better fit than `synchronized` here?
3. What tradeoff does `synchronized` make for correctness?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

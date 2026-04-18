# Week 5 CompletableFuture Aggregation

## Goal

- Compose independent remote calls safely.
- Reason about timeout, fallback, and exception flow.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=future exec:java
```

## Tasks

- [ ] Run `future` and identify which branch timed out.
- [ ] Explain why fallback is applied to each sub-call before the final combine.
- [ ] Change one latency and predict the final output.
- [ ] Explain the difference between `thenCombine` and sequential blocking calls.

## Questions

1. Why is local timeout handling important in fan-out calls?
2. What happens if one dependency fails without a fallback?
3. Why is async composition still sensitive to thread-pool choices?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

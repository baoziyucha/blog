# Week 2 Thread Pools and Async Logging

## Goal

- Stop creating threads ad hoc.
- Understand execution, queueing, and graceful shutdown.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=pool exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=logger exec:java
```

## Tasks

- [ ] Run `pool` and explain what `corePoolSize`, `maximumPoolSize`, and `workQueue` do.
- [ ] Run `logger` and explain producer-consumer handoff.
- [ ] Modify the logger queue size and observe the behavior.
- [ ] Explain why graceful shutdown matters for async logging.

## Questions

1. Why should a task queue be part of thread-pool design?
2. What happens when the producer is faster than the consumer?
3. Why is a poison message or shutdown signal needed?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

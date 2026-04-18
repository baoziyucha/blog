# Week 7 Diagnostics and Performance

## Goal

- Inspect concurrency behavior with evidence.
- Build a repeatable diagnosis routine.

## Suggested commands

Start a target lab in one terminal:

```bash
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=seckill exec:java
```

Inspect from another terminal:

```bash
jps -l
jcmd <pid> Thread.print
jcmd <pid> VM.native_memory summary
jstack <pid>
```

## Tasks

- [ ] Run `seckill` or `pool` and inspect its threads with `jcmd` or `jstack`.
- [ ] Identify worker threads, waiting threads, and blocked threads.
- [ ] Write down one observable difference between CPU-bound and waiting threads.
- [ ] Use `knowledge-wakeup.md` to record one reusable diagnosis rule.

## Questions

1. Why is a thread dump stronger evidence than guesswork?
2. What symptoms usually indicate queue buildup?
3. Why do you need before/after evidence when optimizing?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

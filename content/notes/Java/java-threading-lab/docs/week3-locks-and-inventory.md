# Week 3 Locks and Inventory

## Goal

- Understand deadlock risk and oversell prevention.
- Use locks intentionally, not mechanically.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=lock exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=inventory exec:java
```

## Tasks

- [ ] Run `lock` and explain the difference between timeout locking and deadlock detection.
- [ ] Run `inventory` and explain why the unsafe version can oversell.
- [ ] Explain why `tryLock` changes failure behavior compared with blocking lock acquisition.
- [ ] Write one sentence about lock ordering.

## Questions

1. Why does timeout locking help operationally?
2. What is the difference between correctness and liveness in these examples?
3. Why should inventory deduction protect both check and update in one critical section?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

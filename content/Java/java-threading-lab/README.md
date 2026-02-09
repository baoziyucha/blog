# Java Threading Lab

A practical base project for learning Java multithreading with runnable labs.

## Environment

- JDK 21+
- Maven 3.9+

## Quick start

```bash
mvn test
mvn -q -Dexec.mainClass=com.yuxiang.threading.App exec:java
```

## Run a specific lab

```bash
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day1 exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=counter exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=pool exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=lock exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=future exec:java
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=virtual exec:java
```

## Suggested learning workflow

1. Read one lab source file.
2. Run the lab and observe output.
3. Change one variable (thread count, queue size, timeout, task count).
4. Re-run and explain behavior changes.
5. Add a test or assertion for what you learned.

## Project layout

- `src/main/java/com/yuxiang/threading/App.java`: Lab entrypoint.
- `src/main/java/com/yuxiang/threading/labs/Day1ThreadBasicsLab.java`: Day 1 basics, thread creation and lifecycle.
- `src/main/java/com/yuxiang/threading/labs/CounterLab.java`: Race condition and safe counters.
- `src/main/java/com/yuxiang/threading/labs/ThreadPoolLab.java`: Pool sizing and queue behavior.
- `src/main/java/com/yuxiang/threading/labs/LockLab.java`: Lock ordering and deadlock detection.
- `src/main/java/com/yuxiang/threading/labs/CompletableFutureLab.java`: Async orchestration with timeouts.
- `src/main/java/com/yuxiang/threading/labs/VirtualThreadLab.java`: Virtual threads with blocking tasks.

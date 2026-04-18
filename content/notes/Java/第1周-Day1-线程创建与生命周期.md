# 第1周-Day1 线程创建与生命周期

## 今日目标

- 区分 3 种线程创建方式：`Thread`、`Runnable`、`Callable/FutureTask`。
- 观察线程状态变化：`NEW -> RUNNABLE -> TIMED_WAITING -> TERMINATED`。

## 运行命令

```bash
cd "/Users/yuxiang/Library/CloudStorage/OneDrive-个人/obsidian/Java/java-threading-lab"
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=day1 exec:java
```

## 今日任务

- [x] 运行 `day1`，记录每个阶段的线程状态。
- [ ] 阅读 `Day1ThreadBasicsLab`，写出三种创建方式各自优缺点。
- [ ] 修改 `Thread.sleep` 时长并重新运行，解释状态变化差异。
- [ ] 把 `Callable` 返回值改成你自己的结构，再运行验证。

## 必答题

1. `Runnable` 和 `Callable` 的核心差异是什么？
2. 为什么 `FutureTask` 要再包一层 `Thread` 才能启动？
3. 什么时候不建议直接继承 `Thread`？

## 我的结论

- 结论1：
- 结论2：
- 结论3：

## 今日代码定位

- `/Users/yuxiang/Library/CloudStorage/OneDrive-个人/obsidian/Java/java-threading-lab/src/main/java/com/yuxiang/threading/labs/Day1ThreadBasicsLab.java`


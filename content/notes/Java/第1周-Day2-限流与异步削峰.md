# 第1周-Day2 限流与异步削峰

## 今日场景
- 限流（ratelimit）
- 异步削峰（async）

## 关键结果摘录
- burst-1：`total=400 allowed=100 rejected=300`
- burst-2：`total=120 allowed=100 rejected=20`
- async：`accepted=162 rejected=2338 processed=162 queueDepth=0`

## 今日结论
1. 限流必须在容量上限之前触发，拒绝是保护系统而不是失败。
2. 削峰队列必须有界，否则故障会从瞬时变成持续。
3. 关键观察指标是 `rejected`、`queueDepth`、`processed`。

## 30秒答法
- 限流：按系统承载能力倒推阈值，超限快速失败并降级。
- 削峰：入口入队、后端异步消费、消费端幂等，队列满时拒绝。

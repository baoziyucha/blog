# 第1周-Day5 分布式ID与订单状态机

## 今日场景
- 分布式 ID（idgen）
- 订单状态机（order）

## 关键结果摘录
- idgen：`ids=120000 unique=120000 duplicates=0`
- order unsafe：`accepted=4 rejected=0 finalState=FINISHED`
- order safe：`accepted=2 rejected=2 finalState=CANCELED`

## 今日结论
1. Snowflake 在并发下可保证唯一，关键风险在时钟回拨与 workerId 管理。
2. 订单状态必须按状态机迁移，不能“来什么事件就写什么状态”。
3. 状态机要能拒绝非法事件并保留审计证据。

## 30秒答法
- ID：时间位+机器位+序列位，回拨要有保护策略。
- 状态机：只允许合法迁移，非法事件拒绝并记录。

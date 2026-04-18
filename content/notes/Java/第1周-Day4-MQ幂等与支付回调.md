# 第1周-Day4 MQ幂等与支付回调

## 今日场景
- MQ 幂等（mq）
- 支付回调幂等（payment）

## 关键结果摘录
- mq unsafe：`applied=600 deduplicated=0`
- mq safe：`applied=200 deduplicated=400`
- payment unsafe：`applied=540 duplicateBlocked=0 totalAmountCent=5400000`
- payment safe：`applied=180 duplicateBlocked=360 totalAmountCent=1800000`

## 今日结论
1. 至少一次投递语义下，重复消息是常态，消费端幂等是必选项。
2. 支付回调必须按回调ID/交易号幂等，否则会重复记账。
3. 幂等不仅防重复，还要配状态机防乱序推进。

## 30秒答法
- MQ：消费前幂等校验，命中即跳过，失败重试有上限。
- 支付：回调先幂等再状态推进，最后由对账兜底一致性。

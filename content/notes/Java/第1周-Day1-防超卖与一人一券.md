# 第1周-Day1 防超卖与一人一券

## 今日场景
- 防超卖（oversell）
- 一人一券（coupon）

## 实验命令
```bash
cd /Users/yuxiang/Library/CloudStorage/OneDrive-个人/obsidian/Java/seckill-coupon-lab
mvn -q -Dexec.mainClass=com.yuxiang.seckill.App -Dexec.args=all exec:java
```

## 关键结果摘录
- Oversell unsafe：`sold=5760 remaining=133 oversold=5560`
- Oversell safe：`sold=200 remaining=0 oversold=0`
- Coupon unsafe：`success=80 uniqueUsers=16 duplicateClaims=64`
- Coupon safe：`success=16 uniqueUsers=16 duplicateClaims=0`

## 今日结论
1. `if (stock > 0) stock--` 属于典型 check-then-act 竞态，会导致严重超卖。
2. 一人一券必须使用并发安全去重（如 `putIfAbsent`/`setnx`），并配合最终落库约束。
3. 判断方案是否正确，不能只看成功率，必须看 `oversold` 与 `duplicateClaims`。

## 今日可面试表达（30秒）
- 防超卖：缓存层原子扣减 + 订单层唯一约束 + 失败补偿闭环。
- 一人一券：缓存幂等键挡并发，数据库唯一索引兜底一致性。

## 明日计划
- 跑 `ratelimit` 与 `async`，分析限流阈值和队列积压。

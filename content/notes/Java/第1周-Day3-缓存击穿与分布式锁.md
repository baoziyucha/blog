# 第1周-Day3 缓存击穿与分布式锁

## 今日场景
- 缓存击穿（cache）
- 分布式锁（lock）

## 关键结果摘录
- cache unsafe：`dbLoads=64 uniqueValues=64`
- cache safe：`dbLoads=1 uniqueValues=1`
- lock unsafe：`intruderUnlock=true intruderAcquired=true`
- lock safe：`intruderUnlock=false intruderAcquired=false`

## 今日结论
1. 热点 key 失效时，不加互斥重建会把 DB 打穿。
2. 分布式锁解锁不校验 token，等同于允许“误删他人锁”。
3. 锁只能保护关键临界区，避免过度串行。

## 30秒答法
- 缓存击穿：互斥重建或逻辑过期，控制 DB 回源风暴。
- 分布式锁：加锁带过期，解锁必须 compare-and-del 原子校验 token。

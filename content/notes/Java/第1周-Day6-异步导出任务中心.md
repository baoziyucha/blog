# 第1周-Day6 异步导出任务中心

## 今日场景
- 异步导出任务（export）

## 关键结果摘录
- `requests=320 accepted=145 rejected=175 succeeded=131 failed=14 retried=28 queueDepth=0 allFinished=true`

## 今日结论
1. 导出类场景必须异步化，否则会占满请求线程。
2. 有界队列 + 重试上限 + 终态可观测，是最小可用闭环。
3. 成功率之外要看积压和重试，才能判断系统稳定性。

## 30秒答法
- 提交接口只建任务，后台执行；状态机为 `PENDING/RUNNING/SUCCESS/FAILED`，失败有重试上限与告警。

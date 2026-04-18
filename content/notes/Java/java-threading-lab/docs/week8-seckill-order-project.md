# Week 8 Seckill Order Project

## Goal

- Review the full path from request acceptance to async order creation.
- End the tutorial with one integrated concurrency flow.

## Commands

```bash
mvn -q compile
mvn -q -Dexec.mainClass=com.yuxiang.threading.App -Dexec.args=seckill exec:java
```

## Tasks

- [ ] Run `seckill` and explain `accepted`, `rejected`, `createdOrders`, and `remaining`.
- [ ] Explain why stock deduction happens before enqueueing an order.
- [ ] Explain how the order worker decouples request handling from order creation.
- [ ] Extend the lab with one feature such as duplicate-user rejection, payment timeout, or retry.

## Questions

1. Why is atomic stock deduction the first correctness boundary?
2. Why is a queue useful after the request is accepted?
3. What production risks are still missing from this simplified model?

## Notes

- Conclusion 1:
- Conclusion 2:
- Conclusion 3:

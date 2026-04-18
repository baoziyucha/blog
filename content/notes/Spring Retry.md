# 示例
开启框架
```JAVA
@SpringBootApplication
@EnableRetry  // 开启重试
public class PaymentApplication {
    public static void main(String[] args) {
        SpringApplication.run(PaymentApplication.class, args);
    }
}
```
定义重试逻辑
```JAVA
@Service
public class MyService {
    @Retryable(
        value = {SocketTimeoutException.class}, // 触发重试的异常类型
        maxAttempts = 3,                       // 最大重试次数
        backoff = @Backoff(delay = 2000, multiplier = 2) // 退避策略
    )
    public String callApi(String url) throws SocketTimeoutException {
        // 调用第三方 API 的代码（可能抛出超时异常）
    }
}
```
定义兜底逻辑@Recover，当重试耗尽后自动调用@Re'co'v
```JAVA
@Recover
public void recoverFromError(SocketTimeoutException e, String url) {
    // 记录日志、发送告警或返回默认值
    log.error("API调用失败，URL: {}", url, e);
}
```

# basic
## 退避策略
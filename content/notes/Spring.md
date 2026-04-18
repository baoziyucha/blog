# basic

## 整体架构
![Pasted image 20241207163630](/attachments/Pasted%20image%2020241207163630.png)

- Core Container核心容器
	- Core：提供IOC容器的基础实现和BeanFactory
	- Beans：用于定义和管理 Beans 的配置与生命周期。
	- Context：提供更高级的 IOC 容器功能，比如 ApplicationContext。
	- Expression：提供动态表达式语言，支持在运行时解析属性和方法调用。
- Data Access/integration数据访问层
	- **JDBC**：简化 JDBC 操作（如连接管理、异常处理）。
	- **ORM**：与 ORM 框架（如 Hibernate、JPA）的集成。
	- **Transaction**：提供声明式和编程式事务管理。
	- **Messaging**：支持与消息系统（如 RabbitMQ）的集成。
- Web
	- **Web**：提供基础 Web 支持，如多部分文件上传和初始化。
	- **Web MVC**：基于 Servlet 的 Model-View-Controller 实现。
	- **Web Websocket**：支持 WebSocket 的实时通信。
	- **Webflux**：基于响应式编程的非阻塞式 Web 框架。
- **AOP**：实现横切关注点（如事务、日志）。
- **Aspects**：Spring 提供的 AOP 支持，与 AspectJ 集成。
- **Instrumentation**：支持 JVM 的类加载时增强功能。

# Spring Framework
## IOC
Inversion Of Control 控制反转
**对象的创建、依赖关系的管理**不再由程序员手动控制，而是**交给 Spring 容器统一管理**。
- 控制
	- 创建
	- 初始化
	- 销毁
### DI 依赖注入的三种方式
dependence intercept

- 构造器注入
```JAVA
public class Car {
    private Engine engine;
    // 构造器注入
    public Car(Engine engine) {
        this.engine = engine;
    }
}
```

- Setter注入
```JAVA
public class BookService {
    private BookDao bookDao;
    // Setter 方法注入
    public void setBookDao(BookDao bookDao) {
        this.bookDao = bookDao;
    }
}
```

- 注解注入
```JAVA
@Service
public class UserService {
    @Autowired
    private UserDao userDao;
}
```
### Bean
- 创建

| 创建方式         | 适用场景                |
| ------------ | ------------------- |
| XML配置        | 遗留项目、复杂依赖、外部库集成     |
| 注解           | 现代项目、组件扫描、分层架构      |
| Java配置       | 完全注解驱动、条件化配置、第三方库集成 |
| FactoryBean  | 复杂对象创建、延迟初始化、动态代理   |
| 静态工厂方法       | 遗留代码集成、工具类创建Bean    |
| 实例工厂方法       | 非静态方法创建Bean、多例Bean  |
| @Import      | 模块化配置、引入第三方配置类      |
| @Conditional | 条件化Bean创建、多环境支持     |
| @Profile     | 多环境配置、环境隔离          |
| @Lazy        | 延迟初始化、资源优化          |
	
1. 基于XML配置
2. 

- 作用域
	- **Singleton**：默认作用域，适用于无状态、共享实例的 Bean。
	- **Prototype**：每个请求都创建新实例，适用于有状态、独立实例的 Bean。
	- **Request**：每个 HTTP 请求创建新实例，适用于与请求相关的数据。
	- **Session**：每个 HTTP 会话创建新实例，适用于与会话相关的数据。
	- **Application**：在整个 Servlet 上下文中共享，适用于与应用程序上下文相关的数据。
```JAVA
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
@Scope("session")
public class SessionBean {
    // 类实现
}
```


- 生命周期
![Pasted image 20250224162634](/attachments/Pasted%20image%2020250224162634.png)
```
[Bean 定义载入] → [Bean 实例化] → [依赖注入（依赖注入）] → [Bean 初始化] 
→ [Bean 使用] → [Bean 销毁]
```
1. Spring启动，查找并加载需要被Spring管理的Bean，进行Bean的实例化。
2. Bean实例化后对将Bean的引入和值注入到Bean的属性中。
3. 如果Bean实现了BeanNameAware接口的话，Spring将Bean的Id传递给setBeanName()方法。
4. 如果Bean实现了BeanFactoryAware接口的话，Spring将调用setBeanFactory()方法，将BeanFactory容器实例传入。
5. 如果Bean实现了ApplicationContextAware接口的话，Spring将调用Bean的setApplicationContext()方法，将Bean所在应用上下文引用传入进来。
6. 如果Bean实现了BeanPostProcessor接口，Spring就将调用他们的postProcessBeforeInitialization()方法。
7. 如果Bean实现了InitializingBean接口，Spring将调用他们的afterPropertiesSet()方法。类似的，如果Bean使用init-method声明了初始化方法，该方法也会被调用。
8. 如果Bean实现了BeanPostProcessor接口，Spring就将调用他们的postProcessAfterInitialization()方法。
9. 此时，Bean已经准备就绪，可以被应用程序使用了。他们将一直驻留在应用上下文中，直到应用上下文被销毁。
10. 如果Bean实现了DisposableBean接口，Spring将调用它的destroy()接口方法，同样，如果Bean使用了destroy-method声明销毁方法，该方法也会被调用。

### IOC容器原理（BeanFactory vs ApplicationContext）
IOC容器实际上就是spring容器，存储对象主要是bean对象。负责创建、配置和管理应用程序中的各种对象（Bean），并确保这些对象之间的依赖关系得到正确处理

ioc容器 != Bean，ioc容器是一个管理Bean的运行时环境

- Spring IoC容器核心功能
（1）Bean的实例化
容器根据配置信息（如XML配置、注解或Java配置）创建Bean实例。
支持多种方式定义Bean，包括通过类名、工厂方法、工厂Bean等方式。
（2）Bean的依赖注入
容器负责解析Bean之间的依赖关系，并通过构造器注入（Constructor Injection）或设值注入（Setter Injection）等方式将依赖注入到Bean中。
依赖注入使得对象之间的耦合度降低，便于测试和维护。
（3）Bean的生命周期管理
容器管理Bean的整个生命周期，从创建、初始化到销毁。
支持自定义初始化方法和销毁方法，通过@PostConstruct和@PreDestroy注解或配置文件中的init-method和destroy-method属性实现。
（4）Bean的配置管理
容器支持多种配置方式，包括XML配置、注解配置（如@Component、@Service、@Controller等）和基于Java的配置（如@Configuration）。
提供灵活的配置方式，使得应用程序的配置更加简洁和易于管理。

- 实现方式
1. 基于XML配置

2. 基于注解

3. 基于Java配置
### 循环依赖解决方案（三级缓存）
Spring 使用**三级缓存**来提前暴露 bean 对象引用，**解决构造过程中产生的循环依赖问题**。

| 级别   | 缓存名                     | 类型                              | 作用                            |
| ---- | ----------------------- | ------------------------------- | ----------------------------- |
| 一级缓存 | `singletonObjects`      | `Map<String, Object>`           | 存放**已完全初始化的单例 Bean**          |
| 二级缓存 | `earlySingletonObjects` | `Map<String, Object>`           | 存放**早期暴露的 Bean（半成品）**，还未填充属性  |
| 三级缓存 | `singletonFactories`    | `Map<String, ObjectFactory<?>>` | 存放**可生成早期 Bean 的工厂**，延迟暴露对象引用 |

```
1. createBean()
   ↓
2. 先从 一级缓存 查
   ↓
3. 没有 → 从 二级缓存 查（是否已有早期暴露对象）
   ↓
4. 还没有 → 从 三级缓存 取出 ObjectFactory，创建半成品 bean
   ↓
5. 将创建的 bean 放入 二级缓存，并删除 三级缓存中该工厂
   ↓
6. 注入依赖
   ↓
7. 初始化完成，放入 一级缓存，移除二级缓存中的引用

```
### 生命周期
https://mp.weixin.qq.com/s/zb6eA3Se0gQoqL8PylCPLw

## AOP
Aspect Oriented Programming 面向切面编程
在程序运行时动态添加横切逻辑，而不需要修改核心代码。由于是动态添加扩充现有类，所以需要动态代理来实现

### 动态/静态代理
和Java中动静态代理一样
### 注解
```JAVA
@Aspect 声明一个切面类
@Component
public class LogAspect { ... }

@Pointcut("execution(* com.example.service.*.*(..))") 定义一个切入点表达式，以此来确定哪些方法会被增强。切入点可以依据方法名、参数类型、类名等条件进行定义
public void serviceMethods() {}

@Before("serviceMethods()") 定义前置通知，它会在目标方法执行之前运行
public void beforeAdvice(JoinPoint joinPoint) { // 在目标方法执行前的逻辑 }

@After("serviceMethods()") 定义后置通知，不管目标方法是正常返回还是抛出异常，它都会在方法执行之后运行
public void afterAdvice(JoinPoint joinPoint) { // 在目标方法执行后的逻辑 }

@Around("serviceMethods()") 定义环绕通知，它能够在目标方法执行前后都添加增强逻辑，甚至可以决定目标方法是否执行
public Object aroundAdvice(ProceedingJoinPoint joinPoint) throws Throwable {  方法执行前的逻辑 
Object result = joinPoint.proceed(); 
执行目标方法
}

@Around("serviceMethods()") 
public Object aroundAdvice(ProceedingJoinPoint joinPoint) throws Throwable { // 方法执行前的逻辑 Object result = joinPoint.proceed(); // 执行目标方法 // 方法执行后的逻辑 return result; }

定义返回通知，它会在目标方法正常返回后运行，并且可以访问返回值
@AfterReturning(pointcut = "serviceMethods()", returning = "result") public void afterReturningAdvice(JoinPoint joinPoint, Object result) { // 处理返回值的逻辑 }

定义异常通知，当目标方法抛出异常时，它会运行，并且可以访问异常对象
@AfterThrowing(pointcut = "serviceMethods()", throwing = "ex") public void afterThrowingAdvice(JoinPoint joinPoint, Exception ex) { // 异常处理逻辑 }
```


### 实现
- 目标类
```JAVA
@Service
public class UserService {
    public void addUser(String username) {
        System.out.println("添加用户: " + username);
        // 模拟业务逻辑耗时
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
}
```
- 切面类
```JAVA
@Aspect
@Component
public class LogAspect {
    // 定义切点：拦截 UserService 中的所有方法
    @Around("execution(* com.example.service.UserService.*(..))")
    public Object logExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        //内部逻辑
        return result;
    }
}
```
## spring事务
https://www.cnblogs.com/seven97-top/p/18620630
让一组操作符合ACID要求
- 声明式事务
- **定义** ：就是通过注解（比如`@Transactional`）或者配置文件来管理事务，不需要在代码里手动控制事务的开始、提交、回滚等操作。
- **优点** ：代码简洁，业务逻辑和事务管理分离，方便维护。

- 编程式事务
- **定义** ：需要自己在代码里用 Spring 提供的事务 API（比如`TransactionTemplate`或`PlatformTransactionManager`）来手动控制事务的开始、提交、回滚等。
- **优点** ：能更灵活地控制事务，适合复杂业务场景。

- 底层原理
通过动态代理，给@Transactional标记的方法添加aop方法，使得在标记方法执行前后可以使用TransactionManager手动开启事务
```JAVA
// 模拟 Spring 事务原理：AOP + 动态代理 + 手动事务控制
// 定义UserService接口，声明创建用户的业务方法
interface UserService {
    void createUser();
}

// 实现UserService接口的类，包含具体的业务逻辑
class UserServiceImpl implements UserService {
    // 实现创建用户的方法
    public void createUser() {
        System.out.println("[业务逻辑] 创建用户");
        // 模拟异常触发回滚，实际开发中可根据业务逻辑抛出异常
        if (true) throw new RuntimeException("模拟异常");
    }
}

// 模拟事务管理器，手动控制事务的开启、提交和回滚
class TransactionManager {
    // 开启事务的方法
    void begin() {
        System.out.println("[事务] 开启事务");
    }

    // 提交事务的方法
    void commit() {
        System.out.println("[事务] 提交事务");
    }

    // 回滚事务的方法
    void rollback() {
        System.out.println("[事务] 回滚事务");
    }
}

// 定义事务代理类，使用动态代理技术实现AOP
class TransactionProxy implements InvocationHandler {
    private final Object target; // 被代理的对象
    private final TransactionManager txManager; // 事务管理器

    // 构造方法，初始化被代理对象和事务管理器
    public TransactionProxy(Object target, TransactionManager txManager) {
        this.target = target;
        this.txManager = txManager;
    }

    // 实现InvocationHandler接口的invoke方法，处理方法调用
    public Object invoke(Object proxy, Method method, Object[] args) throws Throwable {
        Object result = null;
        // 开启事务
        txManager.begin();
        try {
            // 执行被代理对象的方法
            result = method.invoke(target, args);
            // 提交事务
            txManager.commit();
        } catch (Throwable e) {
            // 捕获异常，回滚事务
            txManager.rollback();
            throw e; // 重新抛出异常，让调用者知道发生了错误
        }
        return result;
    }

    // 静态方法，创建代理对象
    public static Object createProxy(Object target, TransactionManager txManager) {
        return Proxy.newProxyInstance(
            target.getClass().getClassLoader(), // 类加载器
            target.getClass().getInterfaces(), // 被代理对象实现的接口
            new TransactionProxy(target, txManager) // 代理处理程序
        );
    }
}

// 演示类，模拟Spring事务原理
public class TransactionAOPDemo {
    public static void main(String[] args) {
        // 创建事务管理器实例
        TransactionManager txManager = new TransactionManager();
        // 创建业务逻辑实现类实例
        UserService userService = new UserServiceImpl();

        // 创建代理对象，将业务对象和事务管理器传入
        UserService proxy = (UserService) TransactionProxy.createProxy(userService, txManager);

        try {
            // 通过代理对象调用业务方法
            proxy.createUser();
        } catch (Exception e) {
            // 捕获异常并打印异常信息
            System.out.println("[异常捕获] " + e.getMessage());
        }
    }
}
```

- @Transactional的底层逻辑
```
调用业务方法
     ↓
Spring AOP 拦截 @Transactional 方法
     ↓
事务切面（TransactionInterceptor）介入
     ↓
获取事务管理器（如 DataSourceTransactionManager）
     ↓
开启事务（getConnection + setAutoCommit(false)）
     ↓
执行目标方法（业务逻辑）
     ↓
→ 成功：提交事务（commit）
→ 异常：回滚事务（rollback）
```
### @Transactional用法
### 事务传播行为
事务传播类型，指的是怎么处理事务与事务之间的调用关系。例如：在事务方法 A 中调用事务方法 B，当事务方法 B 失败回滚时，事务方法 A 应该如何操作？这就是事务传播类型
本质上是事务需要遵守ACID约束从而产生的冲突

- 关键点
1. 子事务与父事务的关系，是否会启动一个新的事务？
2. 子事务异常时，父事务是否会回滚？
3. 父事务异常时，子事务是否会回滚？
4. 父事务捕捉异常后，父事务是否还会回滚？

https://www.cnblogs.com/chanshuyi/p/head-first-of-spring-transaction.html

```JAVA
@Transactional(propagation = Propagation.XXX)
```

| 传播级别          | 当前**有**事务时   | 当前**无**事务时 |
| ------------- | ------------ | ---------- |
| REQUIRED      | 加入当前事务       | 创建新事务      |
| REQUIRES_NEW  | 挂起当前事务，创建新事务 | 创建新事务      |
| SUPPORTS      | 加入当前事务       | 以非事务方式执行   |
| NOT_SUPPORTED | 挂起当前事务，非事务执行 | 以非事务方式执行   |
| MANDATORY     | 加入当前事务       | **抛异常**    |
| NEVER         | **抛异常**      | 以非事务方式执行   |
| NESTED        | 创建嵌套事务       | 创建新事务      |
### 事务隔离
事务隔离类似多线程带来的线程安全问题，都是从可见性、原子性、指令有序性三个角度出发，处理并发操作对共享资源的访问冲突
#### 事务隔离级别
```JAVA
@Transactional(Isolation = Isolation.XXX)
```

1. DEFAULT
含义：使用数据库默认的事务隔离级别。不同的数据库默认隔离级别可能不同，例如：
    MySQL默认使用REPEATABLE_READ。
    PostgreSQL默认使用READ_COMMITTED。
适用场景：当不确定具体需求时，可以使用默认隔离级别，让数据库自行处理事务隔离。
优点：简单，无需额外配置。
缺点：无法针对具体需求进行优化。

2. READ_UNCOMMITTED 读不提交

含义：最低的隔离级别，允许一个事务读取另一个事务未提交的数据（脏读）。这种隔离级别下，事务之间的隔离性最弱。
适用场景：适用于对数据一致性要求不高，且对性能要求极高的场景。
优点：性能最高，因为几乎不进行锁控制。
缺点：可能出现脏读、不可重复读和幻读等问题。

3. READ_COMMITTED 读已提交
含义：一个事务只能读取另一个事务已经提交的数据，可以避免脏读，但可能会出现不可重复读和幻读。
适用场景：适用于大多数业务场景，尤其是那些对数据一致性有一定要求，但可以容忍不可重复读的场景。
优点：避免了脏读，同时性能相对较高。
缺点：可能出现不可重复读和幻读。

4. REPEATABLE_READ
含义：保证在同一个事务中，多次读取同一数据的结果是一致的，可以避免脏读和不可重复读，但可能会出现幻读。
适用场景：适用于对数据一致性要求较高的场景，例如金融交易系统。
优点：避免了脏读和不可重复读。
缺点：可能出现幻读，性能比READ_COMMITTED稍低。

5. SERIALIZABLE 可序列化
含义：最高的隔离级别，事务之间完全隔离，可以避免脏读、不可重复读和幻读。事务串行执行，就像在单线程环境中一样。
适用场景：适用于对数据一致性要求极高的场景，例如银行转账系统。
优点：数据一致性最强。
缺点：性能最低，因为锁的开销最大，可能导致并发性能下降。
### @Transactional失效场景
失效：事务无法正常提交和回滚

- **访问权限问题** - 只有public方法才生效
- **内部方法调用** - 自身调用不经过代理，最常见的问题
```JAVA
// ❌ 错误：直接调用
this.methodWithTransaction();

// ✅ 正确：通过代理调用
((UserService)AopContext.currentProxy()).methodWithTransaction();
```
- **异常处理不当** - 异常被捕获或不是RuntimeException
- **数据库引擎不支持** - MyISAM不支持事务
- **传播行为配置错误** - 选择了不合适的传播级别
- **多线程环境** - 异步方法在新线程中执行
- **代理失效** - 类被final修饰或没有被Spring管理
- **配置问题** - 缺少事务管理器配置
## 事件机制
在我们平时的项目业务系统开发过程中，一个需求功能的业务逻辑经常出现主线业务和副线业务之分。比如，在当下移动端电商app进行注册账号操作，注册成功之后会发送短信、邮箱、站内信等通知，发放红包活动抵用券，推送用户注册信息给大数据系统进行数据分析以便后期个性化推荐等等。
基于观察者模式实现

- 事件
- 事件发布
- 事件监听器
### 基本用法
- 基础类
```JAVA
@Data
@Builder
public class User {
    private Long id;
    private String userNo;
    private String nickname;
    private String email;
    private String phone;
    // 其他字段...
}
```
- 自定义注册事件：封装事件触发时的业务数据，作为消息载体传递到监听器
```JAVA
@Getter
public class UserRegisteredEvent extends ApplicationEvent {
    private final User user; // 核心数据
    
    public UserRegisteredEvent(Object source, User user) {
        super(source);
        this.user = user;
    }
}
```
- 自定义事件监听器：处理副线业务逻辑，每个监听器专注一个独立任务，实现模块解耦
```JAVA
@Component
public class NotificationListener {
    @EventListener
    public void sendSmsAndEmail(UserRegisteredEvent event) {
        User user = event.getUser();
        // 发送短信、邮件、站内信
        System.out.println("发送短信至: " + user.getPhone());
        System.out.println("发送邮件至: " + user.getEmail());
    }
}

@Component
public class CouponListener {
    @EventListener
    @Async // 异步执行
    public void grantCoupon(UserRegisteredEvent event) {
        User user = event.getUser();
        // 发放红包和优惠券
        System.out.println("用户 " + user.getNickname() + " 获得新人红包");
        System.out.println("用户 " + user.getNickname() + " 获得抵用券");
    }
}
```
- 事件发布：在主线业务完成后发布事件，触发副线业务执行
```JAVA
@Service
public class UserService {
    @Autowired
    private ApplicationEventPublisher eventPublisher; // Spring 内置事件发布器

    public void registerUser(User user) {
        // 1. 主线业务：保存用户数据
        System.out.println("用户注册成功: " + user.getUserNo());
        
        // 2. 发布事件（副线业务解耦）
        eventPublisher.publishEvent(new UserRegisteredEvent(this, user));
    }
}
```

用户注册（主线业务）
    │
    ▼
UserService 保存用户数据 → 发布 UserRegisteredEvent
    │
    ▼
Spring 事件机制自动路由事件
    │
    ├───▶ NotificationListener → 发送短信、邮件（同步执行）
    ├───▶ CouponListener → 发放优惠券（异步线程池）
    └───▶ DataPushListener → 推送大数据（异步线程池）
## 自省机制 Introspection
Spring 框架通过反射机制来检查和操作 Java 类的属性、方法和构造函数，从而实现依赖注入和各种配置功能。

## SPI机制
SPI（Service Provider Interface）是Java提供的一种服务发现机制。它允许第三方为某个接口提供实现，而无需修改使用该接口的代码或重新编译代码。简单来说，SPI提供了一种在运行时动态加载实现类的方式。

```JAVA
定义服务接口
public interface MyService {
    String sayHello();
}
服务接口实现
public class MyServiceImpl implements MyService {
    @Override
    public String sayHello() {
        return "Hello from MyServiceImpl!";
    }
}

org.springframework.boot.autoconfigure.EnableAutoConfiguration=\
com.example.MyServiceAutoConfiguration

动态加载
List<MyService> myServices = SpringFactoriesLoader.loadFactories(
    MyService.class,
    Thread.currentThread().getContextClassLoader()
);
for (MyService service : myServices) {
    System.out.println(service.sayHello());
}
```

- **模块化**：服务提供者的实现可以分布在不同的模块或 JAR 包中，SPI 机制使得这些实现能够轻松被发现和加载。
- **扩展性**：应用程序可以通过添加新的服务提供者来扩展现有功能，而无需修改客户端代码。
- **解耦**：服务接口和具体实现之间是完全解耦的，调用方只需要知道接口，而无需关心具体的实现类。
- **动态性**：通过 SPI 机制，服务实现可以在运行时动态加载，这使得应用程序可以灵活地应对变化或增加新功能。

## EL表达式
**Spring EL（Expression Language）** 是一种表达式语言，用于在 Spring 框架中动态获取值、调用方法和操作对象。Spring EL 表达式通常用于注解中，例如 `@Value` 注解，来动态注入值。
# Spring MVC核心机制


# skill
## 常用注解
### @Scheduled

```java
@Component
public class MyTask {
    // 每5秒执行一次
    @Scheduled(fixedRate = 5000)
    public void task1() {
        System.out.println("定时任务执行: " + new Date());
    }
    @Scheduled(cron = "0 15 10 * * ?")
}
```
### @Async
@Async注解用于实现方法的异步执行
需要现在线程池配置类中添加@EnableAsync
```java
@Configuration
@EnableAsync
public class AsyncConfig {

    @Bean("taskExecutor") // Bean 名称，用于 @Async("taskExecutor") 指定
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        // 核心线程数（长期保留的线程）
        executor.setCorePoolSize(5);
        // 最大线程数（队列满后新增线程的上限）
        executor.setMaxPoolSize(10);
        // 队列容量（核心线程满后，任务进入队列等待）
        executor.setQueueCapacity(100);
        // 线程名前缀（方便日志追踪）
        executor.setThreadNamePrefix("Async-Thread-");
        // 拒绝策略（队列和最大线程都满时的处理方式）
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        // 初始化线程池
        executor.initialize();
        return executor;
    }
}
```

- 使用时指定线程池名称
```JAVA
@Async("cpuIntensiveExecutor")
public void heavyCalculation() { ... }

@Async("ioIntensiveExecutor")
public void saveToDatabase() { ... }
```

补充：
- 处理异步方法异常
实现AsyncConfigurer接口自定义异常处理器
```JAVA
@Configuration
@EnableAsync
public class AsyncConfig {

    @Bean("taskExecutor") // Bean 名称，用于 @Async("taskExecutor") 指定
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        // 核心线程数（长期保留的线程）
        executor.setCorePoolSize(5);
        // 最大线程数（队列满后新增线程的上限）
        executor.setMaxPoolSize(10);
        // 队列容量（核心线程满后，任务进入队列等待）
        executor.setQueueCapacity(100);
        // 线程名前缀（方便日志追踪）
        executor.setThreadNamePrefix("Async-Thread-");
        // 拒绝策略（队列和最大线程都满时的处理方式）
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        // 初始化线程池
        executor.initialize();
        return executor;
    }
}
```

- 传递线程上下文
```JAVA
@Bean("taskExecutor")
public Executor taskExecutor() {
    ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
    // ... 其他参数配置

    // 设置 TaskDecorator 传递上下文
    executor.setTaskDecorator(runnable -> {
        // 获取当前线程的上下文（如 SecurityContext）
        SecurityContext context = SecurityContextHolder.getContext();
        return () -> {
            try {
                // 将上下文设置到新线程
                SecurityContextHolder.setContext(context);
                runnable.run();
            } finally {
                // 清理线程上下文
                SecurityContextHolder.clearContext();
            }
        };
    });

    executor.initialize();
    return executor;
}
```

- 也可以都定义在一起
```JAVA
@Configuration
@EnableAsync
public class AsyncConfig implements AsyncConfigurer {

    // 自定义默认线程池
    @Bean("taskExecutor")
    @Override
    public Executor getAsyncExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(10);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("Default-Async-");
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        executor.initialize();
        return executor;
    }

    // 自定义异常处理器
    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return (ex, method, params) -> {
            Logger.error("异步方法 {} 执行失败，参数: {}", method.getName(), Arrays.toString(params), ex);
        };
    }

    // 可选：配置 TaskDecorator 传递上下文
    @Bean
    public TaskDecorator contextDecorator() {
        return runnable -> {
            RequestAttributes attributes = RequestContextHolder.getRequestAttributes();
            return () -> {
                try {
                    RequestContextHolder.setRequestAttributes(attributes);
                    runnable.run();
                } finally {
                    RequestContextHolder.resetRequestAttributes();
                }
            };
        };
    }
}
```
## 自定义注解
https://juejin.cn/post/7262737716852293690

### 注解使用方法
- 标记注解：简单地用来标记某个类或方法，不需要提供任何参数。例如，@Component、@Service、@Controller等注解用于标记组件。

- 值注解：带值的注解
```JAVA 
@RestController
@RequestMapping(value = "/api")
public class MyController {

    @RequestMapping(value = "/hello")
    public String sayHello() {
        return "Hello, World!";
    }
}
```

- 元注解：自定义注解
```JAVA
@Target(ElementType.METHOD) // 指定注解只能应用于方法
@Retention(RetentionPolicy.RUNTIME) // 指定注解在运行时可用
public @interface MyCustomAnnotation {
    String value() default "";
}
```

- 注解处理器：用于在编译时处理注解，生成相应的代码或进行其他操作。例如，可以编写自定义注解处理器来生成根据注解生成文档、进行代码检查等。
```JAVA
@SupportedAnnotationTypes("com.example.GenerateDoc")
@SupportedSourceVersion(SourceVersion.RELEASE_8)
public class DocProcessor extends AbstractProcessor {

    @Override
    public boolean process(Set<? extends TypeElement> annotations, RoundEnvironment roundEnv) {
        for (Element element : roundEnv.getElementsAnnotatedWith(GenerateDoc.class)) {
            // 生成文档的逻辑
            System.out.println("Generating documentation for: " + element.getSimpleName());
        }
        return true;
    }
}
```

### 注解处理器的实现
1. 定义注解
使用Java的元注解（如@Target和@Retention）来定义自定义注解，指定其应用的位置和生命周期等。
2. 编写注解处理器类
创建一个类，实现javax.annotation.processing.AbstractProcessor类，该类是Java注解处理器的基类
3. 重写注解处理器方法
在注解处理器类中，重写process()方法。该方法会被注解处理工具调用，并提供有关使用了特定注解的元素的信息。
4. 注册注解处理器

5. 使用注解处理器


### 自定义注解
- 注解定义
```java
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface DemoSite {
    String value() default ""; // 限制的描述信息
}

```

- 目标方法
```JAVA
@DemoSite("This operation is restricted to demo site.")
public void updateMemberStatus(List<String> memberIds, Boolean disabled) {
    // 方法逻辑
}

```
- 切面
```JAVA
@Component  
@Aspect  
public class DemoInterceptor {  
  
    @Autowired  
    private SystemSettingProperties systemSettingProperties;  
  
	@Before("@annotation(demoSite)")
	public void doAfter(DemoSite demoSite) {
	    String restrictionMessage = demoSite.value(); // 获取注解中的描述信息
	    if (systemSettingProperties.getIsDemoSite()) {
	        throw new ServiceException(ResultCode.DEMO_SITE_EXCEPTION, restrictionMessage);
	    }
	}
}
```

# doc
## @Transactional和synchronized


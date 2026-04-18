# Basic
## 是什么
Spring Boot 是基于 Spring 生态的​**​开箱即用框架​**​，旨在通过 ​**​“约定优于配置”​**​ 原则简化 Spring 应用的初始搭建、配置和部署。它通过自动化配置（Auto-Configuration）和起步依赖（Starter POMs）减少开发者手动配置的负担，支持快速构建独立、生产级的应用
## 主要优势
- **极简配置​**​：自动根据依赖库（如 JDBC、Web）配置 Bean 和组件，减少 XML 或 Java 显式配置
- ​**​内嵌服务器​**​：默认集成 Tomcat/Jetty，应用可打包为 ​**​独立 JAR 文件​**​，通过 `java -jar` 一键运行
- ​**​生产就绪​**​：内置 Actuator 模块提供健康检查（`/actuator/health`）、指标监控等运维功能
- ​**​高效开发​**​：支持热部署（DevTools）、CLI 工具，与 Spring Cloud 无缝集成，适合微服务架构
## 特性
### 自动装配
在传统的 Spring 中，开发者在引入第三方依赖（如数据库连接池、消息队列等）后，需要手动通过 XML 或 Java 配置类注册 Bean，配置大量参数，才能使用这些组件。

而在 Spring Boot 中，基于“自动装配”的机制，只要在项目中引入对应的 starter 依赖，Spring Boot 会根据类路径中的内容自动推断并注册所需的 Bean，开发者只需要在 `application.properties` 或 `application.yml` 中进行少量配置，就可以直接使用，大大简化了开发流程。
#### 自动装配过程
1. **组件扫描（Component Scanning）**：Spring Boot 使用组件扫描来查找和注册标有特定注解的 bean。默认情况下，Spring Boot 将扫描主应用程序类所在的包及其子包下的所有类。标有 `@Component`、`@Service`、`@Repository` 和 `@Controller` 注解的类将被注册为 bean。
2. **条件化的 bean 注册（Conditional Bean Registration）**：Spring Boot 使用条件化的 bean 注册来根据条件自动注册特定的 bean。这些条件可以基于环境属性、系统属性、类路径是否包含特定类等。当条件满足时，相应的 bean 将被注册到 Spring 的应用程序上下文中。
3. **自动配置（Auto-Configuration）**：Spring Boot 基于类路径中的 jar 包和已配置的条件自动配置应用程序上下文。Spring Boot 提供了大量的自动配置类，这些类负责根据条件注册特定的 bean，以及设置应用程序的默认配置。这样，开发人员就无需手动配置大部分常见的 bean 和配置，而是可以依赖于 Spring Boot 的自动配置。
#### 工作原理
- **`@EnableAutoConfiguration`**：这个注解会告诉 Spring Boot 根据类路径中的依赖来自动配置项目。例如，如果类路径中包含 `spring-boot-starter-web`，Spring Boot 会自动配置一个嵌入式的 Tomcat 服务器和 Spring MVC。
- **`spring.factories` 文件**：Spring Boot 的自动装配功能依赖于 `META-INF/spring.factories` 文件。这个文件定义了需要自动装配的类。例如，`spring-boot-autoconfigure` 模块中的 `spring.factories` 文件定义了各种自动装配类。
- **条件注解**：自动装配类使用条件注解（如 `@ConditionalOnClass`、`@ConditionalOnMissingBean` 等）来决定是否应用某个配置。这些条件注解允许 Spring Boot 根据特定条件动态地启用或禁用某些配置。
## 常用注解
1. **@SpringBootApplication**：这是一个组合注解，相当于同时使用了 `@Configuration`、`@EnableAutoConfiguration` 和 `@ComponentScan` 注解。它标记了主应用程序类，并告诉 Spring Boot 开始组件扫描、自动配置和装配。
2. **@EnableAutoConfiguration**：该注解用于启用 Spring Boot 的自动配置功能。它会根据应用程序的依赖关系和当前环境，自动注册所需的 bean。
3. **@ComponentScan**：该注解用于启用组件扫描，以便 Spring Boot 可以自动发现和注册标有 `@Component`、`@Service`、`@Repository` 和 `@Controller` 注解的类。
4. **@ConditionalOnClass** 和 **@ConditionalOnMissingClass**：这两个条件化注解用于根据类路径上是否存在特定的类来决定是否注册 bean。`@ConditionalOnClass` 在类路径上存在指定类时生效，而 `@ConditionalOnMissingClass` 在类路径上不存在指定类时生效。
5. **@ConditionalOnBean** 和 **@ConditionalOnMissingBean**：这两个条件化注解用于根据是否存在特定的 bean 来决定是否注册 bean。`@ConditionalOnBean` 在容器中存在指定的 bean 时生效，而 `@ConditionalOnMissingBean` 在容器中不存在指定的 bean 时生效。
6. **@ConditionalOnProperty**：该条件化注解用于根据配置属性的值来决定是否注册 bean。它可以根据配置文件中的属性值来决定是否启用或禁用特定的 bean。
### 约定由于配置
springboot很多配置是有默认值的，也就是很多地方你不需要手动配置，


3. **Spring Boot的启动流程**
   - Spring Boot应用的启动流程是怎样的？
   - SpringApplication.run()方法的作用是什么？
   - 如何理解Spring Boot的启动类（@SpringBootApplication）？
4. **Spring Boot的依赖管理**
   - Spring Boot如何管理依赖？
   - 什么是Starters？常见的Starters有哪些？
   - 如何解决依赖冲突？


# 高级特性
1. **Spring Boot的事务管理**
   - Spring Boot如何配置事务管理？
   - @Transactional注解的作用是什么？
   - 如何处理事务传播行为？
2. **Spring Boot的异步编程**
   - 如何实现异步任务？
   - 如何处理异步任务的回调？
   - 如何监控异步任务的执行？
3. **Spring Boot的消息队列**
   - Spring Boot如何整合RabbitMQ？
   - 如何实现消息的生产者和消费者？
   - 如何处理消息的确认机制？
4. **Spring Boot的缓存**
   - Spring Boot如何整合缓存？
   - 如何使用@Cacheable、@CachePut、@CacheEvict注解？
   - 如何自定义缓存管理器？

# 部署与运维
1. **Spring Boot的打包与部署**
   - 如何使用Maven或Gradle打包Spring Boot应用？
   - 如何部署Spring Boot应用到服务器？
   - 如何实现热部署？
2. **Spring Boot的性能优化**
   - 如何优化Spring Boot应用的性能？
   - 如何分析Spring Boot应用的性能瓶颈？
   - 如何优化数据库访问性能？
3. **Spring Boot的日志管理**
   - Spring Boot如何配置日志？
   - 如何使用SLF4J和Logback？
   - 如何实现日志的异步输出？

# 常见问题与解决方案
1. **Spring Boot的常见错误及解决方法**
   - 如何解决Bean创建失败的问题？
   - 如何解决自动配置冲突的问题？
   - 如何解决跨域问题？
# basic
## 上转型和下转型
## 基本数据类型缓存池
基本类型的包装类型，如Integer的创建方法
```java
Interger a = new Interger(1) 
Interger b = new Interger(1)
a = b false

Integer z = Integer.valueOf(300); 
Integer k = Integer.valueOf(300); 
System.out.println(z == k); false
```
基本数据类型的包装类除了 Float 和 Double 之外，其他六个包装器类（Byte、Short、Integer、Long、Character、Boolean）都有常量缓存池。
- Byte：-128~127，也就是所有的 byte 值
- Short：-128~127
- Long：-128~127
- Character：\u0000 - \u007F
- Boolean：true 和 false
拿 Integer 来举例子，Integer 类内部中内置了 256 个 Integer 类型的缓存数据，当使用的数据范围在 -128~127 之间时，会直接返回常量池中数据的引用，而不是创建对象，超过这个范围时会创建新的对象。

18 在 -128~127 之间，300 不在。
## 对象引用
12. 强引用：普通的对象引用关系。即使内存空间不足，垃圾回收器也不会回收这个对象。
13. 软引用：用于维护一些可有可无的对象。只有在**内存不足时，系统则会回收软引用对象**，如果回收了软引用对象之后仍然没有足够的内存，才会抛出内存溢出异常。
14. 弱引用：维护的对象要比软引用更无用，生命周期更短，当 JVM 进行垃圾回收时，**无论内存是否充足**，都会回收被弱引用关联的对象。
15. 虚引用：无法通过虚引用直接获取到被引用的实例对象。主要用来**跟踪对象被垃圾回收**的过程，并在对象回收后执行清理操作。

## 关键字
### this
关键字 `this` 代表当前对象的引用。当前对象指的是调用类中的属性或方法的对象
关键字 `this` 不可以在静态方法中使用。静态方法不依赖于类的具体对象的引用
### final
final类不能被继承
final方法可以被子类继承，但是不能被子类重写
final变量一旦被赋值后，不能被重新赋值


- 所有的final修饰的字段都是编译期常量吗?
编译器常量：使用final+static修饰，使用常量显示声明
- 如何理解private所修饰的方法是隐式的final?因为private修饰的对象也是不可再继承的
- 说说final类型的类如何拓展? 比如String是final类型，我们想写个MyString复用所有String中方法，同时增加一个新的toMyString()的方法，应该如何做?
- final方法可以被重载吗? 可以
- 父类的final方法能不能够被子类重写? 不可以
- 说说final域重排序规则?
- 说说final的原理?
- 使用 final 的限制条件和局限性?
### 权限修饰符
public：不论是否在一个包中，可以被其他任何类访问
private：只能在所在类的内部访问，不能被其他类或子类访问，即使是同一个包中
protected：可以在所在类的内部访问，也可以被不同包中的子类访问
### default
- 当你没有定义构造函数时，默认提供的那个构造函数是default的
- Java8以上，接口中定义。接口中不能有实体方法，但是可以有default代替，实现改接口的类可以覆盖这个方法，可以直接使用默认实现。
```JAVA
public interface MyInterface {
	default void myMethod() {
		System.out.println("x x");
	}
}
```
### native
JNI(java native interface) 使用java和本地已编译的代码进行交互，比如C/C++
native 用来修饰方法，用 native 声明的方法表示该方法的实现在外部定义，可以用任何语言去实现它，比如说 C/C++。 简单地讲，一个 native Method 就是一个 Java 调用非 Java 代码的接口。
### volatile
1. 保证内存可见性：被volatile修饰的变量，JMM会把该线程在本地内存中的变量强制刷新到主内存中区
2. 禁止指令重排：与被volatile修饰的变量，存在依赖关系的代码，会被禁止重排序。

volatile只保证可见性，但不保证复合操作的原子性。如果还想保证原子性，可以采用
1. synchronized
```java
public class VolatileTest1 {
    public int inc = 0;
    public synchronized void increase() {
        inc++;
    }
    // ...
}
```
2. lock
```JAVA
public class VolatileTest2 {
    public int inc = 0;
    Lock lock = new ReentrantLock();
    public void increase() {
        lock.lock();
        try {
            inc++;
        } finally {
            lock.unlock();
        }
    }
    // ...
}
```
### synchronize
1. 原子性：保证在同一个时刻，只有一个线程可以执行某个方法或者某个代码块(主要是对方法或者代码块中存在共享数据的操作)
2. 可见性：保证一个线程的变化(主要是共享数据的变化)被其他线程所看到

锁都是重量级的，线程上下文切换、用户态与内核态的切换，都很耗时

```JAVA
同步方法
public synchronized void function(){}
同步静态方法
public static synchronized void function(){}
同步代码块
public void function(){
	synchronized(lock){
		return count;
	}
}
```

synchronized有四种锁状态，由轻到重依次是：无锁、偏向锁、轻量级锁、重量级锁

- 缺点
1. 被synchronized标记的资源，一次只能由一个线程执行，即使是读操作
2. synchronized无法知道线程有没有成功获取到锁

- 和lock的区别
1. synchronized是关键字，lock是接口


### transient
被 transient 关键字修饰的成员变量在反序列化时会被自动初始化为默认值，例如基本数据类型为 0，引用类型为 null。
在序列化的时候，一些安全
```JAVA
class User implements Serializable {
	private transient String passwd;
}
```
1. 成员变量被transient修饰后不再是对象持久化的一部分，该变量的值在序列化后无法访问
2. transient关键字只能修饰字段，不能修饰方法和类
3. 一个被static修饰的静态变量，不管是否被transient修饰，都不能被序列化

## 抽象类和接口
### 抽象类
- 只有抽象类能定义抽象方法
- 抽象类的子类必须实现父类中所有抽象方法
- 可以有成员和非抽象方法
### 接口
- 接口中定义的变量会在编译的时候自动加上访问修饰符
- 没有使用private、default、static关键字修饰的方法是隐式抽象的。在编译的时候会自动加上public abstract修饰符。
- java8以后，允许接口中有static/default方法
- 不能使用访问修饰符修饰接口
- 接口的变量是隐式public static final

## 注解
注解继承
**“注解本身只是元数据，真正的功能由配套的处理工具在编译期或运行期读取并执行”**。  
其底层依赖 **Java 反射 + 编译器 API + 字节码增强** 三套机制，具体分三个阶段实现：

### 自定义注解
@interface
定义注解​（Annotation）的关键字，用于声明元数据。注解本身不包含逻辑，而是为代码添加附加信息，供编译器、框架或运行时工具解析
```java
@interface
public @interface PreventDuplicateSubmissions {
    long expire() default 3;          // 元数据属性1：过期时间配置
    boolean userIsolation() default false; // 元数据属性2：用户隔离策略
}
```

### @Inherited
子类或实现类自动获取父类或接口上的注解

```JAVA
@Inherited
@Retention(RetentionPolicy.RUNTIME)
public @interface MyAnnotation {}
```

## 异常处理
### exception和error
exception：可控范围内的问题
error：会导致程序崩溃的问题
### checked和unchecked
![Pasted image 20241015155510](/attachments/Pasted%20image%2020241015155510.png)
checked：在源代码里必须显式地捕获或者抛出，否则编译器会提示你进行相应的操作
unchecked：运行时异常，通常是可以通过编码进行规避的，并不需要显式地捕获或者抛出。
### throw和throws
- throw：在代码中实际的抛出一个异常
- throws：在方法中声明该方法可能会抛出的异常
```JAVA
public static int divide(int numerator, int denominator) throws ArithmeticException,SQLException {
	throw new java ArithmeticException("分母不能为零。");
}
```
### try-with-resources（java7以后）
try-catch-finally遇到的问题：如果在`catch`块和`finally`块中都抛出了同一个异常，那么`finally`块中的异常将会覆盖`catch`块中的异常。这是因为`finally`块总是会被执行，无论`try`块或`catch`块中是否发生异常。如果`finally`块中抛出了异常，那么这个异常将会成为最终被抛出的异常，而`catch`块中的异常则会被忽略。

try-with-resources：确保在try中代码执行完之后，无论是否发生异常，资源都能被正确关闭
```JAVA
try (FileReader reader = new FileReader("file.txt")) {
    // 使用资源
} catch (IOException e) {
    e.printStackTrace();
}
```
## 注解
### 生命周期策略
1）SOURCE：在源文件中有效，被编译器丢弃。
2）CLASS：在编译器生成的字节码文件中有效，但在运行时会被处理类文件的 JVM 丢弃。
3）RUNTIME：在运行时有效。这也是注解生命周期中最常用的一种策略，它允许程序通过反射的方式访问注解，并根据注解的定义执行相应的代码。

### 自定义注解
```JAVA
// 自定义注解 JsonField
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface JsonField {
    String value() default "";
}

class User {
    @JsonField("user_name")
    private final String username;

    @JsonField
    private final String email;

    private final int age;
    private final String phone;

    private User(Builder builder) {
        this.username = builder.username;
        this.email = builder.email;
        this.age = builder.age;
        this.phone = builder.phone;
    }

    public static class Builder {
        private String username;
        private String email;
        private int age;
        private String phone;

        public Builder username(String username) {
            this.username = username;
            return this;
        }

        public Builder email(String email) {
            this.email = email;
            return this;
        }

        public Builder age(int age) {
            this.age = age;
            return this;
        }

        public Builder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public User build() {
            return new User(this);
        }
    }

    @Override
    public String toString() {
        return "User{" +
                "username='" + username + '\'' +
                ", email='" + email + '\'' +
                ", age=" + age +
                ", phone='" + phone + '\'' +
                '}';
    }
}

public class TransactionAOPDemo {
    public static void main(String[] args) {
        // 使用 Builder 构建一个 User 实例
        User user = new User.Builder()
                .username("张三")
                .email("zhangsan@example.com")
                .age(28)
                .phone("13800000000")
                .build();

        System.out.println(user);
    }
}
```

## 断言
断言某个条件必须为真，否则程序存在错误
```JAVA
assert condition;
assert condition : errorMessage;
```
默认情况下jvm禁用断言

## 反射机制
[https://zhuanlan.zhihu.com/p/405325823](https://zhuanlan.zhihu.com/p/405325823)

动态获取信息以及在程序运行时操作类的属性、方法等元素的机制。本质是JVM得到class对象之后，**再通过class对象进行反编译，从而获取对象的各种信息。**

Java属于先编译再运行的语言，程序中对象的类型在编译期就确定下来了，而当程序在运行时可能需要动态加载某些类，这些类因为之前用不到，所以没有被加载到JVM。通过反射，可以在运行时动态地创建对象并调用其属性，**不需要提前在编译期知道运行的对象是谁。**

使用情景：编译不知道类或对象的具体信息时，如值和属性放在XML文件中
```JAVA
obj：当前方法所属的对象的名字

args：当前方法的参数列表
public class MyClass {
    public void printMessage(String message) {
        System.out.println("Message: " + message);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        MyClass obj = new MyClass();
        Method method = MyClass.class.getMethod("printMessage", String.class);
        method.invoke(obj, "Hello, World!");
    }
}
```
### 工作过程
正常的类加载过程：
2.JVM从本地磁盘找到Student.class文件并加载到JVM内存中。 
3.Student.class文件加入内后，创建一个class对象

反射过程：2.得到class对象后，反向获取Student对象的各种信息
### 反射的缺点
1. 反射会导致性能下降：反射调用方法或访问字段时，JVM无法进行内联优化，需动态解析，导致执行速度显著慢于直接调用。
2. **忽略访问权限**：通过反射，可以访问和调用那些通常因为访问权限限制而无法访问的方法。这可能包括对象的私有方法或字段。
3. **破坏封装性**：如果反射被滥用，它可能会破坏对象的封装性，因为封装的目的就是为了防止外部代码直接访问或修改对象的内部状态。
4. **安全问题**：由于反射可以绕过正常的访问控制，它可能会被用来访问或修改敏感数据，或者执行不应该被外部代码执行的操作。这可能导致安全漏洞，如未经授权的数据访问、数据泄露、或者代码注入攻击。

### 为什么反射会导致性能下降？
反射调用方法与直接调用方法有本质区别，**破坏了内联优化的条件**，具体原因如下：
#### **(1) 动态性破坏确定性**
- **反射调用是动态的**：  
  反射通过字符串名称查找方法（如 `method.invoke(obj, args)`），JVM 在编译时无法确定具体调用哪个方法，因此无法进行内联优化。

- **示例对比**：  
  ```java
  // 直接调用：JVM 明确知道调用的是 User.getName()
  String name = user.getName();

  // 反射调用：方法名是动态字符串，可能调用任何方法
  Method method = user.getClass().getMethod("getName");
  String name = (String) method.invoke(user);
  ```

#### **(2) 额外的运行时开销**
反射调用需要以下额外步骤（均无法被内联优化）：  
1. **查找方法元数据**：通过字符串在类中查找方法（`getMethod`）。  
2. **访问权限检查**：检查方法是否可访问（如私有方法需调用 `setAccessible(true)`）。  
3. **参数封装与解封**：将参数封装为 `Object[]`，调用时再解封为实际类型。  
4. **动态类型检查**：确保传入参数的类型与方法签名匹配。

这些步骤涉及大量的动态解析和类型转换，性能远低于直接调用。
#### **(3) 干扰 JIT 优化**
- **无法触发热点编译**：  
  反射调用通常分散在代码各处，无法形成稳定的“热点”（高频调用路径），导致 JIT 无法针对性地优化。

- **无法内联**：  
  即使反射调用的方法本身很简单，JVM 也无法将其内联到调用处。
### 如何缓解反射性能问题？
1. **缓存反射对象**：  
   将 `Method`、`Field` 对象缓存起来，避免重复查找。  
   ```java
   private static final Method GET_NAME_METHOD = User.class.getMethod("getName");
   ```
2. **使用高性能反射库**：  
   如 Spring 的 `ReflectionUtils` 或 `MethodHandle`（比传统反射快 2~3 倍）。
```JAVA
class Calculator {
    public int add(int a, int b) {
        return a + b;
    }
}
public class MethodHandleDemo {
    public static void main(String[] args) throws Throwable {
        // 1. 获取 Lookup 对象
        MethodHandles.Lookup lookup = MethodHandles.lookup();
        // 2. 定义方法类型 (int, int) → int 入参和返回参数都要定义
        MethodType type = MethodType.methodType(int.class, int.class, int.class);
        // 3. 查找 add 方法的句柄
        MethodHandle addHandle = lookup.findVirtual(Calculator.class, "add", type);
        // 4. 调用方法
        Calculator calc = new Calculator();
        int result = (int) addHandle.invokeExact(calc, 5, 3); // 输出：8
    }
}

参数使用VarHandle获取
class User {
    private String name; // 实例变量
    public static int age; // 静态变量
}
public class VarHandleDemo {
    public static void main(String[] args) throws NoSuchFieldException, IllegalAccessException {
        // 1. 获取 Lookup 对象
        MethodHandles.Lookup lookup = MethodHandles.lookup();
        // 2. 创建 VarHandle（实例变量）
        VarHandle nameHandle = lookup.findVarHandle(User.class, "name", String.class);
        // 3. 创建 VarHandle（静态变量）
        VarHandle ageHandle = lookup.findStaticVarHandle(User.class, "age", int.class);
        // 4. 操作变量
        User user = new User();
        nameHandle.set(user, "Alice"); // 设置实例变量
        ageHandle.set(28);             // 设置静态变量
        System.out.println(nameHandle.get(user)); // 输出：Alice
        System.out.println(ageHandle.get());      // 输出：28
    }
}
```
- ​**​绕过反射栈​**​：直接通过方法句柄调用目标方法，避免了传统反射的`Method.invoke()`底层JNI调用和运行时安全检查
- ​**​类型严格匹配​**​：`invokeExact`要求参数类型与目标方法完全一致（如`double.class`），JVM可进行内联优化，性能接近直接调用
- ​**​预编译缓存​**​：`findSetter`在初始化阶段生成方法访问路径，后续调用无需重复解析类元数据

## 动态代理
在运行时创建目标类，可以调用和拓展目标类的方法。是反射机制的一种应用
### 应用场景
1. AOP编程：动态代理可以在不改变原有代码的情况下，对方法的调用进行拦截和增强，从而实现AOP编程，比如对方法的性能统计、事务管理、日志记录等。
2. RPC远程调用：在分布式系统中，服务提供者和消费者通常不在同一个进程中，需要通过网络进行通信。通过动态代理可以对服务接口进行封装，将接口的调用转换成远程调用，从而实现RPC远程调用。
3. 懒加载：动态代理可以在需要使用对象时再进行实例化，从而实现懒加载的效果，可以避免不必要的资源浪费。
4. 缓存代理：在访问一些需要频繁访问的数据时，可以通过动态代理实现缓存代理，将数据缓存在内存中，从而提高数据的访问效率。
5. 安全检查：通过动态代理可以实现对方法的安全检查，例如对调用者的权限进行检查等。
### 基于接口的jdk动态代理
基于接口的动态代理：通过反射机制实现代理类，在运行时动态生成代理类的字节码，并加载进JVM中。动态代理类必须实现一个或多个接口，而被代理的类必须实现接口。
### 基于类的cglib动态代理
基于类的动态代理：在运行时动态生成代理类的字节码，代理类继承被代理类，因此不需要被代理类必须实现接口。CGLIB通过动态生成一个目标类的子类来实现代理，子类重写了目标类中所有非final的方法，并在代理中调用这些方法。性能较低。
## 泛型
在编译的时候可以确保类型安全，使用时不必频繁的类型转换。
- 常用符号
```
T：任意类型type

E：集合中元素的类型element

K：key-value形式的key

V：key-value形式的value

U：用于成员前

上界通配符 <? extends T>

限制泛型类型必须是指定类型'T'或者是T的子类

下界通配符 <? super T>

使用下界通配符可以限制泛型类型必须是指定类型 `T` 或其父类
```
### 泛型擦除
泛型擦除（Generics Erasure）是Java编译器在编译阶段对泛型类型进行的一种处理机制。它的主要目的是为了保持与Java早期版本的二进制兼容性，并允许泛型代码与非泛型代码进行互操作。

也就是在编译后的字节码中，泛型类型参数T会被擦除，编译器会自动插入类型转换代码。大部分情况下，泛型类型都会以 Object 进行替换，而有一种情况则不是。那就是使用到了extends和super语法的有界类型，需要注意的是，对于有限定边界的泛型类型，擦除后的类型会被替换为其边界的第一个类型
```java
public class Caculae<T extends String> {
	private T num;
}

这种情况num会被替换为string
如果只是从方法的形参集合获取值，使用 <? extends T>
如果只是从方法的形参中写入值，那么使用<? super T>
```

### 伪泛型
[https://blog.csdn.net/weixin_40757920/article/details/105400842](https://blog.csdn.net/weixin_40757920/article/details/105400842)
真实泛型：泛型无论在源码、编译后还是运行期都是真实存在
也就是说在使用重载时，如果出现如下代码，则会编译失败
```JAVA
public class GenericTypes{
    public static void method(List<String> list){
        System.out.println("invoke method(List<String> list)");
    }
    public static void method(List<Integer> list){
        System.out.println("invoke method(List<Integer> list)");
    }
}
```
### 泛型继承
存在继承关系的一对泛型类，子类可以选择保留泛型也可以选择指定泛型类型
```JAVA
 class Father<T1, T2> {
 }
 
 /**
  * 定义泛型子类Son
  * 情况一：继承泛型父类后不保留父类的泛型
  */
 //1.没有指明类型  擦除
 class Son1<A, B> extends Father {//等价于class Son1 extends Father<Object,Odject>{}
 }
 
 //2.指定具体类型
 class Son2<A, B> extends Father<Integer, String> {
 }
 
 /**
  * 定义泛型子类Son
  * 情况二：继承泛型父类后保留泛型类型
  */
 //1.全部保留
 class Son3<T1, T2, A, B> extends Father<T1, T2> {
 }
 
 //2.部分保留
 class Son4<T2, A, B> extends Father<Integer,T2>{
 }
```
### 桥方法
[https://zhuanlan.zhihu.com/p/379353856](https://zhuanlan.zhihu.com/p/379353856)

桥方法（Bridge Method）是为了在泛型类或接口继承中解决类型擦除带来的问题而引入的特殊方法。桥方法的主要作用是在泛型类或接口中保持继承关系，并确保在运行时正确地调用相应的方法。

## SPI机制
Service Provider Interface 是JDK内置的一种 服务提供发现机制，可以用来启用框架扩展和替换组件，主要是被框架的开发人员使用
# 集合框架
![Pasted image 20240824114659](/attachments/Pasted%20image%2020240824114659.png)

## concurrent
适用高并发读写（如任务队列、实时数据处理），特点是集合是线程安全的
实现线程安全的机制
1. ​**​无锁算法与细粒度锁​**​  
    Concurrent集合通过​**​分段锁​**​（如 `ConcurrentHashMap` 的锁分段技术）或​**​CAS（Compare-And-Swap）原子操作​**​（如 `ConcurrentLinkedQueue`）实现线程安全，避免了传统集合（如 `Collections.synchronizedMap`）的全局锁竞争问题
    - `ConcurrentHashMap` 将数据划分为多个段（Segment），每个段独立加锁，允许多线程同时访问不同段的数据
    - `ConcurrentLinkedQueue` 使用无锁的链表结构，通过循环CAS操作实现并发入队和出队
2. ​**​非阻塞式操作​**​  
    Concurrent集合的方法（如 `TryAdd()`、`TryTake()`）以​**​非阻塞​**​方式返回操作结果（布尔值），而非直接抛出异常或阻塞线程。例如，`ConcurrentQueue` 的 `TryDequeue()` 方法在队列为空时返回 `false`，而非等待或抛出异常
## CopyOnWrite
读多写少（如配置管理、事件监听器列表）
写时复制：延迟复制操作直到数据被修改
1. ​**​延迟复制直到修改发生​**​
    - ​**​共享原始数据​**​：所有线程初始共享同一份只读数据，读操作无需加锁
    - ​**​写操作触发复制​**​：当线程尝试修改数据时，集合会复制原始数据生成新副本，修改完成后将引用指向新副本，原数据仍可供其他线程读取
    - ​**​透明性​**​：未参与修改的线程感知不到副本的存在，继续访问原数据
2. ​**​读写分离设计​**​
    - ​**​读操作无锁​**​：直接访问原始数组，性能接近普通集合（如 `ArrayList` 的 `get()`）
    - ​**​写操作加锁​**​：通过 `ReentrantLock` 或 `synchronized` 保证同一时间只有一个线程修改数据
## Collection
1. 线程是否安全
2. 底层实现
3. 扩容机制
4. 类的特性

### 阻塞队列

#### ArrayList
- 和array区别

- 扩容机制
1. **检查容量**：当尝试添加元素到`ArrayList`时，首先检查内部数组是否有足够的空间。
2. **需要扩容**：如果空间不足，`ArrayList`会创建一个新的数组，其容量通常是原数组的1.5倍（这是为了平衡内存使用和性能）。
3. **复制元素**：将原数组中的所有元素复制到新数组中。
4. **更新引用**：`ArrayList`的内部数组引用指向新的更大的数组。
5. **添加新元素**：在新数组中添加新元素。
6. **返回**：扩容操作完成后，继续执行添加操作。
#### Vector
特点是线程安全

## Map
### HashMap
`HashMap` 线程不安全的根本原因是：
基础操作缺少线程同步机制，尤其在扩容和插入过程中，容易造成链表错乱、环形结构、数据丢失等问题


```JAVA
//默认容量
final int DEFAULT_CAPACITY = 16;
//负载因子
final float LOAD_FACTOR = 0.75f;
//HashMap的大小
private int size;
//桶数组
Node<K, V>[] buckets;
```
get就是普通的遍历查找，没什么可说的
- PUT方法
```JAVA
public void put(K key, V value) {
	//判断是否需要进行扩容
	if (size >= buckets.length * LOAD_FACTOR) resize();
	putVal(key, value, buckets);
}

private void putVal(K key, V value, Node<K, V>[] table) {
	//获取位置
	int index = getIndex(key, table.length);
	Node node = table[index];
	//插入的位置为空
	if (node == null) {
		table[index] = new Node<>(key, value);
		size++;
		return;
	}
	//插入位置不为空，说明发生冲突，使用链地址法,遍历链表
	while (node != null) {
		//如果key相同，就覆盖掉
		if ((node.key.hashCode() == key.hashCode())
				&& (node.key == key || node.key.equals(key))) {
			node.value = value;
			return;
		}
		node = node.next;
	}
	//当前key不在链表中，插入链表头部
	Node newNode = new Node(key, value, table[index]);
	table[index] = newNode;
	size++;
}
```

- 底层结构
jdk 1.7:数组和链表结合的链表散列。如果相同的话，直接覆盖，不相同就通过拉链法解决冲突。扩容翻转时顺序不一致使用头插法会产生死循环，导致cpu100%
jdk 1.8:底层数据结构上采用了数组＋链表＋红黑树，通过散列映射来存储键值对数据

扩容
​默认的负载因子是0.75，如果数组中已经存储的元素个数大于数组长度的75%，将会引发扩容操作。
1. 创建一个长度为原来数组长度**两倍的新数组**

![Pasted image 20240311000202](/attachments/Pasted%20image%2020240311000202.png)

```JAVA
/**
 * 扩容
 */
private void resize() {
	//创建一个两倍容量的桶数组
	Node<K, V>[] newBuckets = new Node[buckets.length * 2];
	//将当前元素重新散列到新的桶数组
	rehash(newBuckets);
	buckets = newBuckets;
}

/**
 * 重新散列当前元素
 *
 * @param newBuckets
 */
private void rehash(Node<K, V>[] newBuckets) {
	//map大小重新计算
	size = 0;
	//将旧的桶数组的元素全部刷到新的桶数组里
	for (int i = 0; i < buckets.length; i++) {
		//为空，跳过
		if (buckets[i] == null) {
			continue;
		}
		Node<K, V> node = buckets[i];
		while (node != null) {
			//将元素放入新数组
			putVal(node.key, node.value, newBuckets);
			node = node.next;
		}
	}
}

```
### ConcurrentHashMap
- 线程安全优化
**JDK1.7的 ConcurrentHashMap** 底层采⽤ 分段的数组+链表 实现；采用 **分段锁**（Sagment） 对整个桶数组进⾏了分割分段(Segment默认16个)，每⼀把锁只锁容器其中⼀部分数据，多线程访问容器⾥不同数据段的数据，就不会存在锁竞争，提⾼并发访问率。
**JDK1.8的 ConcurrentHashMap** 采⽤的数据结构跟HashMap1.8的结构⼀样，数组+链表/红⿊树；摒弃了Segment的概念，因为Segment成为了限制性能的瓶颈，⽽是直接⽤ Node 数组+链表+红⿊树的数据结构来实现，通过并发控制 **synchronized 和CAS**来操作保证线程的安全。

- ​**分段锁与细粒度锁**：
    在JDK1.7及之前，ConcurrentHashMap通过**分段锁（Segment）​**将整个哈希表划分为多个Segment，每个Segment独立加锁，不同线程可同时操作不同Segment。而在JDK1.8后，进一步优化为对单个哈希桶（Node）​加锁（使用synchronized和CAS），锁粒度更细，减少了锁竞争
- ​**无锁化操作**：  
    ConcurrentHashMap在读取操作（如`get()`）中完全无锁，通过`volatile`关键字保证可见性；写入操作仅在哈希冲突时加锁，非冲突场景通过CAS（Compare-And-Swap）实现原子更新
# IO
## basic

- 传输方式划分-字符流和字节流
字节流和字符流区别
- 字节流一般用来处理图像、视频、音频、PPT、Word等类型的文件。字符流一般用于处理纯文本类型的文件，如TXT文件等，但不能处理图像视频等非文本文件。用一句话说就是：字节流可以处理一切文件，而字符流只能处理纯文本文件。
- 字节流本身没有缓冲区，缓冲字节流相对于字节流，效率提升非常高。而字符流本身就带有缓冲区，缓冲字符流相对于字符流效率提升就不是那么大了。

- 操作对象划分
![Pasted image 20240902005126](/attachments/Pasted%20image%2020240902005126.png)


## 多路复用
多路复用（multiplexing）是一种允许单个线程或进程同时处理多个输入/输出（I/O）源的技术。在网络编程中，多路复用允许服务器同时监听多个客户端连接，并对这些连接上的事件（如数据到达、连接请求等）做出响应。
### 传统IO模型

### Reactor事件驱动模型



# AOP
1. **切面（Aspect）**：切面是封装横切关注点的模块，例如日志记录、事务管理、安全性等。
2. **连接点（Join Point）**：在程序的执行过程中，可以插入切面的特定点，通常是方法的调用或方法执行的前后。
3. **切点（Pointcut）**：切点是定义在何处插入切面的规则，它匹配了一组特定的连接点。
4. **通知（Advice）**：通知是切面在切点上实际执行的代码。它定义了在切点处应该执行的动作，如“在方法执行前执行什么”或“在方法执行后执行什么”。
5. **织入（Weaving）**：织入是将切面应用到目标对象并创建一个被通知（增强）的对象的过程。
6. **引入（Introduction）**：引入也称为“内联”，是一种在不修改代码的情况下为类添加新方法或属性的技术。

优点
- **减少重复代码**：将横切关注点从业务逻辑中分离出来，减少代码重复。
- **提高模块化**：通过将横切关注点模块化，可以独立于业务逻辑进行开发和维护。
- **增加灵活性**：AOP 允许开发者在不影响业务逻辑的情况下，轻松地添加或修改横切关注点。

实现方式
- 代理模式
- 编译时增强（AspectJ编译器）
- 运行时增强（Spring AOP）

# 多线程
## basic

### 为什么需要多线程
CPU、内存、IO硬件设备运行速度是有极大差异的
1. CPU增加了缓存，以平衡和内存的速度差异=》可见性
2. 操作系统采用了线程、进程、时分复用CPU，均衡CPU和IO设备的速度差异=》原子性
3. 编译程序优化指令执行次序，使缓存能更加合理的利用=》有序性
### 多线程引发的问题
#### 线程安全
并发是为了提高程序运行效率，但会引起3个最基本的问题
- 可见性：就是多线程可能会带来幻读等问题，多线程对共有区数据操作引发，多线程有自己的缓存副本
- 原子性：分时复用引起，一个代码块如果执行一半就阻塞了，中间穿插其他线程运行，对于已有数据操作出现了问题。
- 有序性：重排序引起。编译程序会优化代码执行次序，可以看作字节码层面，线程内的原子性问题

可见性问题是从内存数据出发的，原子性是从线程执行的代码块出发的

#### 活跃性问题
- 死锁：多个线程形成环形的等待锁造成阻塞
- 活锁：多个线程由于某个条件没有达成不断进行尝试操作，
- 饥饿：一个或多个线程因为无法获取必要的资源或条件而长时间无法执行，甚至永远无法执行的情况

#### 性能问题
多线程的开销主要来源于创建线程和切换上下文

- 减少上下文切换的方法
1.  无锁并发编程：可以参照 [ConcurrentHashMap](https://javabetter.cn/thread/ConcurrentHashMap.html) 锁分段的思想，不同的线程处理不同段的数据，这样在多线程竞争的条件下，可以减少上下文切换的时间。
2. CAS 算法，利用 [Atomic](https://javabetter.cn/thread/atomic.html) + [CAS](https://javabetter.cn/thread/cas.html) 算法来更新数据，采用乐观锁的方式，可以有效减少一部分不必要的锁竞争带来的上下文切换。
3. 使用最少线程：避免创建不必要的线程，如果任务很少，但创建了很多的线程，这样就会造成大量的线程都处于等待状态。
4. 协程：在单线程里实现多任务的调度，并在单线程里维持多个任务间的切换。
## 基础概念
### 进程Process-线程Thread-协程Coroutine
进程是应用程序在内存中分配的空间，也就是正在运行的程序。存在内存隔离，数据是分开的。一个进程崩溃不会影响其他进程
线程是cpu任务调度的最小执行单位，每个线程拥有自己独立的程序计数器、虚拟机栈、本地方法栈。线程间相互依赖，一个线程崩溃会影响整个程序的稳定性
- 线程和进程的本质区别：是否单独占有内存地址空间及其它系统资源（比如I/O）
![Pasted image 20240314004459](/attachments/Pasted%20image%2020240314004459.png)

![Pasted image 20241016112803](/attachments/Pasted%20image%2020241016112803.png)

| 方法                 | 作用                                                    | 区别         |
| ------------------ | ----------------------------------------------------- | ---------- |
| start()            | 启动线程，由虚拟机自动调度执行run()方法                                | 线程处于就绪状态   |
| run                | 线程逻辑代码块处理，JVM调度执行                                     | 线程处于运行状态   |
| sleep(long 休眠毫秒数)  | 让当前正在执行的线程休眠（暂停执行）                                    | 不释放锁       |
| wait(long timeout) | 使得当前线程等待                                              | 释放同步锁      |
| notify             | 唤醒在此对象监视器上等待的单个线程                                     | 唤醒单个线程     |
| notifyAll          | 唤醒在此对象监视器上等待的所有线程                                     | 唤醒多个线程     |
| yiled()            | 当前线程放弃当前执行机会，让其他线程运行。但不一定放弃，要看线程调度器怎么安排。              | 用Thread类调用 |
| join               | 当前线程等待另一个线程执行完成，进入阻塞状态，直到该线程完成。a.join()当前线程会等待线程a执行完毕 | 用线程对象调用    |

 ![Pasted image 20240314004552](/attachments/Pasted%20image%2020240314004552.png)



协程（Coroutine）是一种程序组件，它允许挂起和恢复执行，通常用于异步编程和非阻塞操作。协程提供了一种更轻量级的并发机制，相比于传统的线程，它们在创建、销毁和切换上下文时的开销更小。
### 守护线程
一种线程种类
Java中垃圾回收是用守护线程实现的

1. 当所有用户进程都结束的时候，JVM会自动退出，守护进程也会随之结束。
2. 守护进程常用于执行后台任务，如垃圾回收、监控、日志记录等，这些任务通常对用户不可见
3. 守护线程的生命周期不会影响JVM的停止。如果所有用户线程都已完成，JVM会忽略剩余的守护线程并终止。
```JAVA
Thread daemonThread = new Thread(new Runnable() {
    public void run() {
        // 守护线程执行的代码
        while (true) {
            // 执行一些服务性质的任务
        }
    }
});

// 将线程设置为守护线程
daemonThread.setDaemon(true);

// 启动线程
daemonThread.start();
```

### 线程组
每个 Thread 必然存在于一个 ThreadGroup 中，Thread 不能独立于 ThreadGroup 存在。执行`main()`方法的线程名字是 main，如果在 new Thread 时没有显式指定，那么默认将父线程（当前执行 new Thread 的线程）线程组设置为自己的线程组。
1. ThreadGroup可以包含多个线程和子hreadGroup，是标准的向下引用的树状结构，也就是单向向下的。每个 `ThreadGroup` 对象都向下引用它所包含的线程和子 `ThreadGroup`，但不会向上引用父 `ThreadGroup`
2. 由于是树状结构，避免了线程间相互引用导致GC无法回收

### 锁
作用：
1. 确保线程安全
2. 实现线程间的互斥和协调（所以锁需要进行线程间的通讯）
3. 保证可见性和有序性
![Pasted image 20241121170114](/attachments/Pasted%20image%2020241121170114.png)
#### 获取锁/退出锁
1. **进入同步块（加锁）时​**​
    - ​**​触发操作​**​：强制从​**​主内存​**​读取共享变量的最新值到当前线程的​**​工作内存​**​，确保线程获取的是最新数据。
    - ​**​实际行为​**​：
        - 清空工作内存中的旧变量副本（如缓存中的过时值）
        - 重新从主内存加载变量的最新值到工作内存
    - ​**​目的​**​：避免线程基于本地缓存中的旧数据操作共享变量。
2. ​**​退出同步块（解锁）时​**​
    - ​**​触发操作​**​：将当前线程​**​工作内存​**​中对共享变量的修改强制刷新到​**​主内存​**​，使其他线程可见。
    - ​**​实际行为​**​：
        - 将工作内存中修改后的变量值写入主内存
        - 其他线程下次访问该变量时，必须重新从主内存加载最新值
    - ​**​目的​**​：确保线程对共享变量的修改对其他线程立即可见。

#### 对象监视器 monitor
确保同一时刻只有一个线程可以访问受保护的代码段
#### 乐观锁/悲观锁
从“线程是否给需要同步的资源上锁”角度
- 乐观锁：认为自己在使用数据时不会有别的线程修改数据，所以不会添加锁，当出现线程冲突时，使用CAS保证安全性。不加锁，适合读多的场景


- 悲观锁：认为自己在使用数据的时候一定有别的线程来修改数据，因此在获取数据的时候会先加锁。synchronized、lock。加锁保证一致性，适合写多的场景

##### CAS
compare and swap 比较并替换，CAS是一种系统原语，具有原子性
V var 要更新的变量；E expected 预期值；N new 新值

- 实际操作
```
if V == E
	V = N
else
	说明已经有其他线程更新了
	当前线程放弃更新
```

- 存在问题
1. 对于值的变化A->B->A，CAS无法识别是否存在这个变化
变量+版本号/时间戳
2. 长时间自旋：由于不加锁，线程冲突的情况会比较多，在并发量比较大的情况下会出现大量线程冲突，导致CAS失败，导致长时间自旋（失败后稍微等待，不断尝试获取锁资源）

3. 多个共享变量的原子操作

#### 自旋锁
从“线程是否给需要同步的资源上锁”角度

- 自旋锁：线程会在一个循环中反复检查锁的状态，直到它能够获取到锁
- 适应性自旋锁
#### 无锁/偏向锁/轻量级锁/重量级锁
从”多个线程竞争同步资源的流程细节区别“角度

随着锁竞争同步资源的激烈程度，由低到高
- 无锁：
- 偏向锁
	- 锁不存在多线程竞争，且总是由同一个线程多次获取
	- 偏向锁会偏向于上一个访问锁的线程，如果在接下来的运行过程中，该锁没有被其他的线程访问，则持有偏向锁的线程将永远不需要触发同步
- 轻量级锁
	- 存在多个线程在不同时间段获取同一把锁，但不存在锁竞争的情况
	- 轻量级锁通过CAS更好的加锁和解锁，不会有上下文的切换
	- 锁的自旋：不断尝试去获取锁
- 重量级锁：

| 锁    | 优点                                | 缺点                        | 适用场景               |
| ---- | --------------------------------- | ------------------------- | ------------------ |
| 偏向锁  | 加锁和解锁不需要额外的消耗，和执行非同步方法比仅存在纳秒级的差距。 | 如果线程间存在锁竞争，会带来额外的锁撤销的消耗。  | 适用于只有一个线程访问同步块场景   |
| 轻量级锁 | 竞争的线程不会阻塞，提高了程序的响应速度。             | 如果始终得不到锁竞争的线程使用自旋会消耗 CPU。 | 追求响应时间。同步块执行速度非常快。 |
| 重量级锁 | 线程竞争不使用自旋，不会消耗 CPU。               | 线程阻塞，响应时间缓慢。              | 追求吞吐量。同步块执行时间较长。   |

- 锁的升级
```mermaid
  flowchart TB
      A("流程获取共享资源") --> B{"MarkWord有
      当前ThreadId"}
      B --> |是|C["当前线程是偏向锁"]
      B --> |否|D["锁升级"]
      
```

每一个线程在准备获取共享资源时： 第一步，检查 MarkWord 里面是不是放的自己的 ThreadId ,如果是，表示当前线程是处于 “偏向锁” 。

第二步，如果 MarkWord 不是自己的 ThreadId，锁升级，这时候，用 CAS 来执行切换，新的线程根据 MarkWord 里面现有的 ThreadId，通知之前线程暂停，之前线程将 Markword 的内容置为空。

第三步，两个线程都把锁对象的 HashCode 复制到自己新建的用于存储锁的记录空间，接着开始通过 CAS 操作， 把锁对象的 MarKword 的内容修改为自己新建的记录空间的地址的方式竞争 MarkWord。

第四步，第三步中成功执行 CAS 的获得资源，失败的则进入自旋 。

第五步，自旋的线程在自旋过程中，成功获得资源(即之前获的资源的线程执行完成并释放了共享资源)，则整个状态依然处于 轻量级锁的状态，如果自旋失败 。

第六步，进入重量级锁的状态，这个时候，自旋的线程进行阻塞，等待之前线程执行完成并唤醒自己
#### 公平锁/非公平锁
从”多线程竞争时是否排队“角度

- 公平锁：先到先得FIFO
- 非公平锁
#### 可重入锁/非可重入锁
从”多线程竞争时是否排队“角度
- 重入
	- 允许同一个线程多次获得同一个锁，而不会因为已经持有该锁而被阻塞
	- 由于锁会被获取 n 次，那么只有锁在被释放同样的 n 次之后，该锁才算是完全释放成功。

- 可重入锁：支持重入的锁，ReentrantLock和synchronized都是可重入锁
- 非可重入锁

##### ReentrantLock
reentrantlock是lock接口的具体实现

- 和synchronized的不同
1. ReentrantLock是一个类，synchronized是关键字
2. **`ReentrantLock` 提供了更灵活的线程等待与唤醒机制，因为它可以绑定多个 `Condition` 对象，从而实现更精细的控制，而 `synchronized` 的 `wait` 和 `notify/notifyAll` 是单一条件的通知机制**。
3. ReentrantLock必须手动释放锁，通常需要在finally块中调用unlock方法以保证锁被正确释放。synchronized 会自动释放锁，当同步块执行完毕时，由 JVM 自动释放，不需要手动操作。


#### 排他锁/共享锁
从”多线程竞争时是否排队“角度
- 独享锁/排他锁
- 共享锁

##### ReentrantReadWriteLock
ReentrantReadWriteLock是读写锁，允许多个读操作同时进行，但写操作是排他的。

锁降级
```JAVA
ReentrantReadWriteLock lock = new ReentrantReadWriteLock();
ReentrantReadWriteLock.WriteLock writeLock = lock.writeLock();
ReentrantReadWriteLock.ReadLock readLock = lock.readLock();

writeLock.lock(); // 获取写锁
try {
    // 执行写操作
    readLock.lock(); // 获取读锁
} finally {
    writeLock.unlock(); // 释放写锁
}

try {
    // 执行读操作
} finally {
    readLock.unlock(); // 释放读锁
}
```
#### 分布式锁
分布式锁是一种跨进程、跨机器的同步机制，适用于分布式系统环境。当多个节点需要访问同一资源（如数据库记录、文件或业务逻辑）时，分布式锁通过互斥性控制，确保资源在同一时间仅被一个节点持有和操作，**客户端内部的多个线程默认可以并发访问共享资源​**​，除非客户端自身额外实现线程同步机制

例如，在微服务架构中，多个服务实例可能同时调用同一接口，分布式锁可防止重复执行关键操作（如库存扣减），保障数据一致性
- ​**​互斥性​**​：同一时刻只能有一个客户端持有锁，这是分布式锁的基本要求
- ​**​容错性​**​：即使部分节点故障，锁服务仍能正常运行，例如通过Redis集群或ZooKeeper的高可用机制实现
- ​**​锁失效机制​**​：通过自动超时释放锁（如Redis的`EX`参数设置过期时间）或临时节点（如ZooKeeper的临时节点），防止死锁
- ​**​可重入性​**​：同一线程多次获取同一锁时应能成功（需通过计数器等机制实现）
- ​**​高性能​**​：加锁和解锁操作需低延迟，避免成为系统瓶颈

### ThreadLocal
`ThreadLocal` 的核心不是解决“共享变量加锁”问题，而是把变量变成“线程私有”。每个线程在自己的 `ThreadLocalMap` 中维护一份副本，避免多个线程竞争同一份状态。

```java
ThreadLocal<String> formatter = ThreadLocal.withInitial(() -> "");
```

#### 基本结构
`ThreadLocalMap` 可以近似理解成 `<ThreadLocal, Object>` 的哈希表，其中：
1. `key` 是 `ThreadLocal` 的弱引用
2. `value` 是线程私有数据的强引用

```mermaid
graph LR
    C[业务代码] --> TL[ThreadLocal 对象]
    TH[Thread 线程] --> MAP[ThreadLocalMap]
    MAP --> E["Entry"]
    E --> K["key -> 弱引用指向 ThreadLocal"]
    E --> V["value -> 强引用指向业务对象"]
```

#### 为什么 `key` 设计成弱引用
核心目标是降低长生命周期线程带来的内存滞留风险，尤其是线程池场景。

如果 `key` 也是强引用，会出现下面的链路：
`Thread -> ThreadLocalMap -> Entry -> ThreadLocal`

此时即使业务代码已经不再持有这个 `ThreadLocal`，线程内部的 `ThreadLocalMap` 仍然会把它强引用住，导致：
1. `ThreadLocal` 对象本身无法回收
2. 关联的 `value` 也会继续存活
3. 在线程池中，这种残留可能持续很久

把 `key` 设计成弱引用后，只要外部没有强引用再指向这个 `ThreadLocal`，GC 就可以回收它，不会让 `ThreadLocalMap` 永远把这个 `ThreadLocal` 吊住。

#### 为什么弱引用不能彻底解决内存泄漏
弱引用只解决了 `key` 的回收问题，没有直接解决 `value` 的回收问题。

当 `ThreadLocal` 被 GC 后，`Entry` 可能会变成 `key == null` 的脏槽位，但只要线程还活着，`value` 仍然可能暂时留在 `ThreadLocalMap` 中，直到后续触发 `get()`、`set()`、`remove()` 等操作时才被顺带清理。

```mermaid
graph LR
    TH[线程池中的长生命周期线程] --> MAP[ThreadLocalMap]
    MAP --> E["Entry"]
    E --> K["key = null<br/>ThreadLocal 已被 GC 回收"]
    E --> V["value 仍然被强引用<br/>例如用户上下文 连接 大对象"]
```

所以结论是：
1. `key` 用弱引用，是为了让 `ThreadLocal` 对象本身更容易被回收
2. 真正避免泄漏，仍然要依赖业务代码主动 `remove()`

#### 正确使用姿势
在线程池场景下，`ThreadLocal` 用完一定要清理，最好放在 `finally` 里：

```java
private static final ThreadLocal<String> TRACE_ID = new ThreadLocal<>();

public void handle() {
    try {
        TRACE_ID.set("trace-123");
        // 业务处理
    } finally {
        TRACE_ID.remove();
    }
}
```

#### 适用场景
1. 保存线程上下文信息，如请求 ID、用户信息、租户信息
2. 在线程内复用资源，如数据库连接、事务上下文
3. 避免在同步调用链中层层透传公共参数
4. 保存线程独享的非线程安全对象，如早期的 `SimpleDateFormat`

#### 不适用场景
1. 线程池中使用后不清理
2. 在异步、并行流、响应式编程中依赖 `ThreadLocal` 传递上下文，因为执行线程可能切换
3. 跨线程共享数据，`ThreadLocal` 本身就不是为共享设计的

#### 面试高频点
1. `ThreadLocal` 弱引用的是 `key`，不是 `value`
2. 弱引用不是万能解法，线程池场景仍然要手动 `remove()`
3. `ThreadLocal` 适合线程上下文，不适合跨线程传值
### 抽象队列同步器 AQS
Abstract Queued Synchronizer 一个抽象类
用于构建锁和同步器的框架，使用 AQS 能简单且高效地构造出应用广泛的同步器，比如ReentrantLock、ReentrantReadWriteLock、FutureTask
AQS的数据结构是一个先进先出FIFO的双向链表
由于多线程间共享资源的方式不同
- 独占模式 Exclusive：资源是独占的，一次只能有一个线程获取
- 共享模式 Share：资源可以由多个线程获取，具体个数由参数指定
同步的方式也不同，主要有两种

```JAVA
public abstract class AbstractQueuedSynchronizer extends AbstractOwnableSynchronizer implements java.io.Serializable {
	...
	/**
	 * The synchronization state.
	 */
	private volatile int state;
	/**
     * Wait queue node class.
     **/
     static final class Node {
		...
	}
	...
}
```

### 并发容器
在多线程环境中高效访问和操作的数据结构，并发容器通过内部的同步机制实现了线程安全，比如ConcurrentHashMap、阻塞队列和CopyOnWrite
```JAVA
public class TestVector {
	private Vector<String> vector;
	//该函数不具有原子性
	public  Object getLast(Vector vector) {
	    int lastIndex = vector.size() - 1;
	    return vector.get(lastIndex);
	}

	//synchronized保证原子性
	public  Object getLastSysnchronized(Vector vector) {
		synchronized(vector){
			int lastIndex = vector.size() - 1;
			return vector.get(lastIndex);
		}
	}
}
```

#### 并发Map
- ConcurrentMap接口
- ConcurrentHashMap
- ConcurrentSkipListMap

##### ConcurrentHashMap
#### 并发Queue
ConcurrentLinkedDeque
#### 并发Set
ConcurrentSkipListSet
#### 阻塞队列
BlockingQueue

#### 写时复制容器CopyOnWrite
当我们往容器中新增元素时，不直接将元素添加到该容器中，而是将当前容器进行 copy，复制出来一个新的容器，然后向新容器中添加我们需要的元素，最后将原容器的引用指向新容器。
这样做的好处在于，我们可以在并发的场景下对容器进行"读操作"而不需要"加锁"，从而达到读写分离的目的。
##### CopyOnWriteArrayList

### 线程池
- 池化
1. **资源复用**：池化的核心思想是资源复用。如果一个系统中存在某种资源（如数据库连接、线程、对象等）被多次复用，而不是每次都创建和销毁，那么很可能采用了池化技术。
2. **预创建和存储**：池化通常涉及预先创建一定数量的资源，并将这些资源存储在一个池中。如果一个系统中存在预先创建并存储的资源池，那么可以判断采用了池化技术。

线程池（Thread Pool）是一种基于池化思想管理线程的工具，经常出现在多线程服务器中。通过复用已创建的线程，**降低资源损耗**、线程可以直接处理队列中的任务**加快响应速度**、同时便于**统一监控和管理**。

线程池解决的核心问题就是资源管理问题。在并发环境下，系统不能够确定在任意时刻中，有多少任务需要执行，有多少资源需要投入。这种不确定性将带来以下若干问题：
1. 频繁申请/销毁资源和调度资源，将带来额外的消耗，可能会非常巨大。
2. 对资源无限申请缺少抑制手段，易引发系统资源耗尽的风险。
3. 系统无法合理管理内部的资源分布，会降低系统的稳定性。
为解决资源分配这个问题，线程池采用了“池化”（Pooling）思想。池化，顾名思义，是为了最大化收益并最小化风险，而将资源统一在一起管理的一种思想。

https://tech.meituan.com/2020/04/02/java-pooling-pratice-in-meituan.html

线程池默认使用LinkedBlockingQueue作为阻塞队列、默认使用AbortPlicy作为拒绝策略
#### 工作流程
![Pasted image 20241023172721](/attachments/Pasted%20image%2020241023172721.png)
- 线程池
	- 核心线程数 corePoolSize：规定线程池中始终保持的线程数量，即使这些线程处于空闲状态
	- 最大线程数
```JAVA
execute 线程提交任务
if 当前线程数 < 核心线程数 corePoolSize
	新建线程执行任务，核心线程数+1
	任务执行完成，从阻塞队列中再次获取任务
else if 当前线程数 >= 核心线程数
	if 阻塞队列不满
		将当前任务放入阻塞队列
	else if 阻塞队列满了 && 当前线程数 < 最大线程数
		创建非核心线程
		执行任务
	else if 当前线程数已经达到最大线程数，线程池满了
		执行拒绝策略	
```

#### 创建线程池
创建线程
- Runnable
- Callable 有返回值
- Thread继承
- Feature 异步


可以看出Executor是对ThreadPoolExecutor的封装
	ThreadPoolExecutor
->AbstractExecutorService
->ExecutorService
->Executor
创建线程池（创建-提交任务到线程池-关闭线程池）
- Executors提供的方法（不推荐。newFixedThreadPool和newSingleThreadExecutor，允许的请求队列长度为Integer.MAX_VALUE，可能会堆积大量的请求，从而导致OOM；newCachedThreadPool和newScheduledThreadPool，允许的创建线程数量为Integer.MAX_VALUE，可能会创建大量的线程，从而导致OOM）
	- newCachedThreadPool：创建一个可缓存的线程池，若线程数超过处理所需，缓存一段时间后会回收，若线程数不够，则新建线程。
	- newFixedThreadPool：创建一个固定大小的线程池，可控制并发的线程数，超出的线程会在队列中等待。
	- newScheduledThreadPool：创建一个周期性的线程池，支持定时及周期性执行任务
	- newSingleThreadExecutor：创建一个单线程的线程池，可保证所有任务按照指定顺序(FIFO, LIFO, 优先级)执行。
```java
// 创建固定大小的线程池
ExecutorService fixedThreadPool = Executors.newFixedThreadPool(3);
for (int i = 0; i < 5; i++) {
	fixedThreadPool.submit(() -> {
		System.out.println("任务正在执行：" + Thread.currentThread().getName());
	});
}
fixedThreadPool.shutdown(); // 关闭线程池
```

- ThreadPoolExecutor 自定义
```java
public class Main {
    public static void main(String[] args) {
        // 创建自定义线程池
        ThreadPoolExecutor threadPool = new ThreadPoolExecutor(
                2, // 核心线程数
                4, // 最大线程数
                60, // 空闲线程存活时间
                TimeUnit.SECONDS, // 时间单位
                new ArrayBlockingQueue<>(3) // 任务队列
        );
        for (int i = 0; i < 10; i++) {
            threadPool.submit(() -> {
                System.out.println("任务正在执行：" + Thread.currentThread().getName());
            });
        }
        threadPool.shutdown(); // 关闭线程池
    }
}
```

#### 线程池构造参数
1. corePoolSize：线程池中用来工作的核心线程数量。(核心线程池：规定线程池中始终保持的线程数量，即使这些线程处于空闲状态)
2. maximumPoolSize：最大线程数，线程池允许创建的最大线程数。
3. keepAliveTime：超出 corePoolSize 后创建的线程存活时间或者是所有线程最大存活时间，取决于配置。
4. unit：keepAliveTime 的时间单位。
5. workQueue：任务队列，是一个阻塞队列，当线程数达到核心线程数后，会将任务存储在阻塞队列中。
6. threadFactory ：线程池内部创建线程所用的工厂。
7. handler：拒绝策略；当队列已满并且线程数量达到最大线程数量时，会调用该方法处理任务。

| 参数                       | 作用                                                                           |     |
| ------------------------ | ---------------------------------------------------------------------------- | --- |
| corePoolSize             | 核心线程池大小。(核心线程池：规定线程池中始终保持的线程数量，即使这些线程处于空闲状态)                                 |     |
| maximumPoolSize          | 最大线程池大小，线程池允许创建的最大线程数。                                                       |     |
| keepAliveTime            | 超出 corePoolSize 后创建的线程存活时间或者是所有线程最大存活时间                                      |     |
| TimeUnit                 | keepAliveTime 时间单位                                                           |     |
| workQueue                | 阻塞任务队列                                                                       |     |
| threadFactory            | 新建线程工厂                                                                       |     |
| RejectedExecutionHandler | 拒绝策略。当提交任务数超过 maxmumPoolSize+workQueue 之和时，任务会交给RejectedExecutionHandler 来处理 |     |


#### 线程空闲存活时间/时间单位
Keep Alive Time：线程空闲存活时间，每次线程重新获取任务是不会刷新这个时间的，也就是每次从线程结束任务变为空闲，到线程重新获取任务，都会消耗一部分这个时间。

实际线程空闲时间 = keep alive time x 时间单位
#### 拒绝策略
- Abort Policy 默认拒绝：丢弃任务，抛出运行时异常
- Caller Runs Policy 调用者运行策略：由提交任务的线程来执行任务
- Discard Policy 丢弃策略：丢弃这个任务，但是不抛出异常
- Discard Oldest Policy 丢弃最旧策略：从队列中剔除最先进入队列的任务，然后再次提交任务

#### 阻塞队列
用的就是JUC BlockingQueue的子类

#### 线程池回收
- 当线程池中的线程数量超过 `corePoolSize` 时，多余的非核心线程会在 `keepAliveTime` 时间内被回收。
- 如果 `allowCoreThreadTimeOut` 为 `true`，则核心线程也会在 `keepAliveTime` 时间内被回收。
在线程池中，`keepAliveTime` 是一个固定的时间值，不会根据线程的工作情况动态调整。当线程进入空闲状态时，`keepAliveTime` 的计时器就开始运行。如果线程在空闲期间被分配了新任务，计时器不会重置，而是继续计时。

虽然每次线程获取任务时刷新 `keepAliveTime` 看起来是一个合理的想法，但在实际应用中，它可能会导致线程池中的线程长时间处于活动状态，从而浪费资源。
### 阻塞和等待的区别
1. **触发方式​**​
    - ​**​阻塞（Blocked）​**​：​**​被动触发​**​，由外部锁竞争导致（如尝试进入`synchronized`代码块时锁被其他线程持有）
    - ​**​等待（Waiting）​**​：​**​主动触发​**​，由线程自身调用`Object.wait()`、`Thread.join()`或`LockSupport.park()`等方法进入
2. ​**​锁的释放​**​
    - ​**​阻塞​**​：​**​不释放锁​**​，线程未持有锁（如正在竞争`synchronized`锁），因此无需释放
    - ​**​等待​**​：​**​主动释放已持有的锁​**​（如调用`wait()`前必须持有锁），并进入等待队列
### wait()和sleep()的区别
- wait 方法必须在 synchronized 保护的代码中使用，而 sleep 方法并没有这个要求。
- wait 方法会主动释放 monitor 锁，在同步代码中执行 sleep 方法时，并不会释放 monitor 锁。
- wait 方法意味着永久等待，直到被中断或被唤醒才能恢复，不会主动恢复，sleep 方法中会定义一个时间，时间到期后会主动恢复。
- wait/notify 是 Object 类的方法，而 sleep 是 Thread 类的方法。
### 阻塞到唤醒过程
#### 阻塞
2. 线程触发阻塞
3. 线程被放置到对该Object的请求等待队列中
4. 让出当前对object所拥有的所有同步请求
5. 线程停止所有线程调度，直到其他线程调用该Object的notify/notifyAll
#### 唤醒
6. 线程请求等待队列中移除
7. 该线程和其他线程以常规的方式竞争对象的同步请求
8. 恢复之前所有的线程调度，在之前停止的地方继续运行下去


### demo
线程池配置类
```JAVA
// ThreadPoolConfig.java
@Configuration
@EnableAsync
public class ThreadPoolConfig {

    @Bean(name = "customExecutor")
    public Executor customExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(10);      // 核心线程数
        executor.setMaxPoolSize(50);       // 最大线程数
        executor.setQueueCapacity(1000);   // 队列容量
        executor.setKeepAliveSeconds(60);  // 线程空闲最大时间
        executor.setThreadNamePrefix("async-task-"); // 线程名前缀
        executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy()); // 拒绝策略
        executor.initialize();
        return executor;
    }
}
```

异步方法使用
```JAVA
// AsyncService.java
@Service
public class AsyncService {

    @Async("customExecutor")
    public void runAsyncTask(String taskId) {
        System.out.println("线程：" + Thread.currentThread().getName() + " 执行任务：" + taskId);
        try {
            Thread.sleep(3000); // 模拟耗时任务
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
```

使用异步方法
```JAVA
// SomeController.java
@RestController
@RequestMapping("/async")
public class SomeController {

    private final AsyncService asyncService;

    public SomeController(AsyncService asyncService) {
        this.asyncService = asyncService;
    }

    @GetMapping("/run")
    public String runAsync() {
        for (int i = 0; i < 5; i++) {
            asyncService.runAsyncTask("任务-" + i);
        }
        return "任务提交完成";
    }
}
```
## 线程安全
一段操纵共享数据的代码能够保证在同一时间内被多个线程执行而仍然保持其正确性的

线程安全类
9. vector、hashtable：使用synchronized修饰方法保证
10. CopyOnWriteArrayList：**写时加锁，使用了一种叫写时复制**的方法；读操作是可以不用加锁的
### 安全失败
安全失败是指在迭代集合的过程中，即使集合的结构发生变化，迭代器也不会抛出异常，而是尽可能地继续迭代。这种策略的目的是在并发环境下提供一种安全的方式来遍历集合，即使集合在迭代过程中被修改也不会导致程序崩溃。安全失败通常是通过在迭代开始时创建一个集合的副本来实现的，然后迭代器在副本上进行迭代，因此不会受到原集合修改的影响。

需要注意的是，由于安全失败迭代器是在集合的副本上进行迭代的，因此它无法访问到在原集合上进行的修改操作。此外，创建集合的副本需要额外的内存开销，因此在处理大型集合时可能会受到性能限制。

### 快速失败
快速失败是指在迭代集合的过程中，如果集合的结构发生变化（例如添加、删除元素），则迭代器会立即抛出`ConcurrentModificationException`异常。这种策略的目的是迅速检测并报告并发修改的错误，以避免出现不确定的行为或难以调试的问题。快速失败通常是通过在迭代过程中检查集合的修改次数来实现的，如果修改次数与迭代器预期的修改次数不一致，就会抛出异常。

需要注意的是，快速失败并不能保证在所有情况下都能检测到并发修改，它只是一种尽最大努力的策略。此外，快速失败迭代器通常只能检测到它自己的修改操作，而不能检测到其他迭代器的修改操作。

## 内存模型JMM
多个线程间是如何进行通信与同步的？
JMM (Java Memory Model) 最重要的作用是确保在多线程环境中，不同线程之间的操作能够正确同步，使得每个线程都能看到其他线程对共享数据的最新更改。
JMM 是抽象的，他是用来描述一组规则，通过这个规则来控制各个变量的访问方式，围绕原子性、有序性、可见性等展开。

|          | 如何通信                             | 如何同步                   |
| -------- | -------------------------------- | ---------------------- |
| 消息传递并发模型 | 线程之间没有公共状态，线程间的型号必须通过发送消息进行通信    | 发送消息天然同步，发送消息总是在接收消息之前 |
| 共享内存并发模型 | 线程间之间共享程序的公共状态通过读写内存中的公共状态进行隐式通信 | 必须显式指定某段代码需要在线程之间互斥执行  |
Java采用的是共享内存并发模型，共享的数据区是：方法区和堆
**线程对共享变量的所有操作都必须在自己的本地内存中进行，不能直接从主存中读取**。
**JMM 通过控制主存与每个线程的本地内存之间的交互，来提供内存可见性保证**
### 重排序
指令重排序，CPU采用流水线技术不断执行指令，指令重排序可以减少流水线中断的情况

### 顺序一致性模型
Java 内存模型（JMM）对于正确同步多线程程序的内存一致性做了以下保证：**如果程序是正确同步的，程序的执行将具有顺序一致性**。即程序的执行结果和该程序在顺序一致性模型中执行的结果相同。

重排序和顺序一致性存在一定冲突，即性能与一致性之间的冲突，JMM优先性能

### happens-before规则
happens-before 是 Java 内存模型（JMM）定义的一组规则，用于确保在并发程序中，内存操作的可见性和顺序性。它规定了哪些操作在内存中看起来是“先于”其他操作的，从而帮助开发者理解和预测多线程程序的行为。
只要遵循 happens-before 规则，那么我们写的程序就能保证在 JMM 中具有强的内存可见性。
常见的happens-before规则有
11. 程序顺序规则：在单个线程内，程序中的每个操作happens-before于其后续操作。



## 原子类

## Unsafe类
用于执行低级、不安全的操作，如直接进行内存操作、绕过 jvm 的安全检查创建对象
不能使用new创建，被final修饰

# JUC
| 队列类                     | 特点                                           |
| ----------------------- | -------------------------------------------- |
| `ArrayBlockingQueue`    | **有界**、数组结构，FIFO 队列，必须指定容量                   |
| `LinkedBlockingQueue`   | 默认是**无界**（最大为 `Integer.MAX_VALUE`），链表结构，FIFO |
| `PriorityBlockingQueue` | **无界**、支持自定义优先级，不保证 FIFO                     |
| `DelayQueue`            | **无界**，元素必须实现 `Delayed` 接口，支持定时任务            |
| `SynchronousQueue`      | **容量为0**，每个 `put` 必须等待一个 `take`，常用于线程间直接传递   |
| `LinkedTransferQueue`   | 无界链表结构，支持生产者等待消费者处理（`transfer()` 方法）         |
| `LinkedBlockingDeque`   | 双端阻塞队列，支持从两端插入/移除元素                          |
# jvm
## 结构
https://cloud.tencent.com/developer/article/2182654
![Pasted image 20240304000515](/attachments/Pasted%20image%2020240304000515.png)
![Pasted image 20240904164014](/attachments/Pasted%20image%2020240904164014.png)
### 类加载器
加载.class类文件，负责将字节码文件加载到内存中，主要会经历加载->连接->实例化这三个阶段
### 运行时数据区
存放了字节码信息以及程序执行过程的数据
#### 栈（线程私有）
HotSpot虚拟机实现中是把本地方法栈和虚拟机栈合二为一的
#### PC程序计数器（线程私有）
PC，指的是存放下一条指令的位置的一个指针。它是一块较小的内存空间，且是**线程私有**的。由于线程的切换，CPU在执行的过程中，需要记住原线程的下一条指令的位置，所以每一个线程都需要有自己的PC。

#### 虚拟机栈（线程私有）
虚拟机栈用于存储局部变量、方法调用和操作数栈。
1、线程私有；
2、方法执行会创建栈帧，存储（局部变更量表、操作数栈、动态链接、返回地址）
3、随线程而生，随线程而灭； 
4、该区域不会有GC回收。

![Pasted image 20240904182448](/attachments/Pasted%20image%2020240904182448.png)

**StackOverflowError**：如果线程请求的栈深度大于虚拟机所允许的深度，抛出
**OutOfMemoryError**：虚拟机栈动态扩展时无法申请到足够的内存

- 局部变量表：**局部变量表是一组变量值存储空间，用来存放方法参数**、方法内部定义的**局部变量**。底层是变量槽（variable slot）
- 操作数栈：是用来记录一个方法在执行的过程中，字节码指令向操作数栈中进行入栈和出栈的过程。大小在编译的时候已经确定了，当一个方法刚开始执行的时候，操作数栈中是空发的，在方法执行的过程中会有各种字节码指令往操作数栈中入栈和出栈。
- 动态链接：**因为字节码文件中有很多符号的引用，这些符号引用一部分会在类加载的解析阶段**或**第一次使用**的时候转化成**直接引用**，这种称为**静态解析**；另一部分会**在运行期间**转化为直接引用，称为**动态链接**。
- 返回地址：

#### 堆（线程共享）
堆、元空间（方法区）是线程共享的；其他区域是线程私有的

16. 分配对象实例与数组内存
17. 线程共享的一块区域；
18. 虚拟机启动时创建；
19. 虚拟机所管理的内存中最大的一块区域；
20. 存放所有实例对象或数组； 
21. GC垃圾收集器的主要管理区域；
22. 可分为新生代、老年代； 
23. 无法再扩展
##### 新生区
- 类诞生和成长，直到死亡的地方
- ​ 所有的对象都在伊甸园区new出来
##### 老年区
当新生代经历**15次轻GC**后还存在引用的，则被转移到老年代
##### 永久区(java8以前存在)
​ 永久区常驻内存，用来存放JDK自身携带的Class对象，interface元数据，存储的是Java运行的一些环境，这个区域不存在垃圾回收。关闭虚拟机时，释放这个区域的内存。
Jdk1.8以后取消了方法区这个概念，称之为元空间（MetaSpace）；

当应用中的 Java 类过多时，比如 **Spring 等一些使用动态代理的框架生成了很多类**，如果占用空间超出了我们的设定值，就会发生**元空间溢出**

#### 元空间（线程共享，java7以后出现）
Class 对象中包含了与类相关的很多信息，如类的名称、类的父类、类实现的接口、类的构造方法、类的方法、类的字段等等。这些信息通常被称为元数据（metadata）。
元数据存在元空间中
#### 本地方法栈（线程私有）
服务Native方法

### 执行引擎
将字节码指令编译为对应平台上的本地机器指令
#### 解释器
读取字节码，然后执行指令。因为它是一行一行地解释和执行指令，所以它可以很快地解释字节码，但是执行起来会比较慢（毕竟要一行执行完再执行下一行）
#### 即时编译器JIT
just in time 即时编译器，加速代码运行
执行引擎首先按照解释执行的方式来执行，随着时间推移，即时编译器会选择性的把一些热点代码编译成本地代码。执行本地代码比一条一条进行解释执行的速度快很多，因为本地代码是保存在缓存里的。

- 内联优化
JVM 的内联优化（Inlining Optimization）是 JIT（Just-In-Time）编译器在运行时对代码进行的一种关键性能优化手段。它的核心思想是将方法调用替换为方法本身的代码，从而减少方法调用的开销。

每次方法调用都需要压栈、跳转、返回等操作。对于简单的小方法（如 `getter/setter`），这些开销可能比方法本身的逻辑更耗时。  
  **内联优化**会将小方法的代码直接“嵌入”到调用处，避免方法调用的额外开销。

- **示例**：  
  ```java
  // 原始代码
  public int add(int a, int b) {
      return a + b;
  }
  int result = add(x, y);

  // 内联优化后（伪代码）
  int result = x + y;
  ```

- 内联优化的条件
- **方法简单**：代码逻辑简短（如不超过 JVM 设定的阈值，默认通常为 35 字节码指令）。  
- **高频调用**：方法被频繁执行，触发 JIT 的热点编译。  
- **确定性调用路径**：JVM 能确定具体调用哪个方法（如非虚方法、`final` 方法等）。
#### 垃圾回收器
用来回收堆内存中的垃圾对象
JVM中的垃圾回收器（GC）根据算法、分代策略和适用场景的不同，可以分为多个类型。以下是目前主流的垃圾回收器及其核心特点：
### 本地方法接口
调用非Java代码（如C/C++库），通过本地方法栈管理Native方法执行
## 机制

### 类加载机制
类加载机制是 Java 虚拟机（JVM）的一个核心功能，它负责将 `.class` 文件加载到 JVM 的内存中，并将其转换为一个 `java.lang.Class` 实例。类加载机制确保了 Java 程序能够动态加载和运行。
```
[类加载请求] → [双亲委派模型] → [字节码加载为class对象] → [链接] → [初始化]
```
1. **类加载请求：** 程序运行时触发类加载请求。
2. **双亲委派：** 类加载器将加载请求逐层委派给父类加载器，直到顶层的启动类加载器。
3. **加载：** 从文件系统或网络读取字节码，并将字节码转换为 `Class` 对象。
4. **链接：** 包括验证（检查字节码合法性）、准备（分配内存）、解析（符号引用转为直接引用）。
5. **初始化：** 执行静态代码块和静态变量初始化，完成类加载。
### 双亲委派机制
如果一个类加载器收到了类加载的请求，它首先不会自己去尝试加载这个类，而是把这个请求委派给父类加载器去完成。 每一个层次的类加载器都是如此，因此所有的加载请求最终都应该传送到最顶层的启动类加载器中。只有当上一层类加载器反馈自己无法完成这个加载请求（它的搜索范围中没有找到这个类）时，下一层类加载器才会尝试自己去加载。

优点
- ​ 确保安全，避免核心类库被修改
- ​ 避免重复加载
- ​ 保证类的唯一性。

双亲委派模型可以被打破，需要自定义类加载器，继承ClassLoader类，重写LoadClass方法。

### tomcat的类加载机制
WebAppClassLoader 加载类的时候，故意**打破了JVM 双亲委派机制**，绕开了 AppClassLoader，直接先使用 ExtClassLoader 来加载类。


### GC垃圾回收机制
GC的算法：
24. 标记清除法 `不需要额外内存空间，两次扫描，浪费时间，产生内存碎片` 
25. 标记压缩
26. 复制算法（新生代、伊甸园区 ）`伊甸园区和to区为空`
27. 引用计数器：给对象添加一个引用计数器，每当由一个地方引用它时，计数器值就加1；当引用失效时，计数器值就减1；任何时刻计数器为0的对象就是不可能再被使用的。
28. 可达性分析法
29. 两次标记过程
新生代垃圾回收器一般采用的是复制算法，复制算法的优点是效率高，缺点是内存利用率低；老年代回收器一般采用的是标记-整理的算法进行垃圾回收。

### 堆内存分配
## 周期
#### 创建一个对象的步骤
创建对象的主要目的是在堆内存中为类的实例分配空间，并初始化这个实例的字段
30. 类加载检查：虚拟机遇到 new 指令时，⾸先去检查是否能在常量池中定位到这个类的符号引⽤，并且检查这个符号引⽤代表的类是否已被加载过、解析和初始化过。如果没有，那必须先执⾏相应的类加载过程。
31. 分配内存：堆中
32. 初始化零值
33. 设置对象头：从虚拟机的视⻆来看，⼀个新的对象已经产⽣了，但从Java 程序的视⻆来看， ⽅法还没有执⾏，所有的字段都还为零。所以⼀般来说（除循环依赖），执⾏ new 指令之后会接着执⾏ ⽅法，这样⼀个真正可⽤的对象才算产⽣出来。
34. 执行init方法
#### 类加载周期
类加载的主要目的是将类的二进制数据加载到JVM中，为后续的类使用（例如创建对象、访问静态变量等）做准备。
35. 加载：类加载器
36. 验证：验证加载后的字节流
	1. 文件格式验证（是否符合Class文件格式的规范，并且能被当前版本的虚拟机处理）
	2. 元数据验证（对字节码描述的信息进行语意分析，以保证其描述的信息符合Java语言规范要求）
	3. 字节码验证（保证被校验类的方法在运行时不会做出危害虚拟机安全的行为）
37. 准备：类变量赋予默认初始值
38. 解析：把符号引用翻译为直接引用
39. 初始化：new
40. 使用：对用对象
41. 卸载
![Pasted image 20240309140038](/attachments/Pasted%20image%2020240309140038.png)
#### 生命周期


### 垃圾收集器
### 调优指令

### 内存溢出和内存泄漏


## 实战
https://zhuanlan.zhihu.com/p/200802910
https://blog.csdn.net/u200814342A/article/details/132667575
### 常见报错
OutOfMemoryError
# 切换jdk版本
## Windows
https://www.cnblogs.com/jaxu/p/14972722.html

# java本地缓存解决方案
https://blog.csdn.net/u010953880/article/details/113658394
# 大量if-else优化
https://www.cnblogs.com/coderacademy/p/17994553

# 历代LTS重大更新
| 版本      | 发布时间    | 重大更新内容                                                 |
| ------- | ------- | ------------------------------------------------------ |
| Java 8  | 2014-03 | 引入了Lambda表达式、Stream API、Optional类、日期时间API（java.time）等。 |
| Java 11 | 2018-09 | 新增HTTP Client API、本地变量类型推断、字符串和集合的加强、ZGC垃圾回收器等。        |
| Java 17 | 2021-09 | 引入密封类、增强伪随机数生成器、新的macOS渲染管道、删除实验性的AOT和JIT编译器等。         |
| Java 21 | 2023-09 | 引入了结构化并发、虚拟线程、模式匹配的增强、外部函数和内存API的正式版等。                 |
## Java 8
- **Lambda表达式**：允许以更简洁的方式编写函数式代码，常用于事件处理、集合操作等场景，如对集合进行过滤、映射和归约操作。
```java
public class Java8Demo {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "David");
        List<String> longNames = names.stream()
		        // 使用Lambda表达式和Stream API过滤出名字长度大于4的
                .filter(name -> name.length() > 4)
                .collect(Collectors.toList());
        System.out.println(longNames);
    }
}
```

- **Stream API**：为集合框架提供了一种高效、声明式的数据处理方式，可以进行各种复杂的聚合操作，如过滤、映射、排序等，能够显著减少代码量并提高代码可读性。
```java
public class StreamAPIDemo {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        // 使用Stream API计算偶数的平方和
        int sumOfSquares = numbers.stream()
                .filter(n -> n % 2 == 0)
                .mapToInt(n -> n * n)
                .sum();
        System.out.println(sumOfSquares);
    }
}
```

- **Optional类**：用于解决空指针异常问题，提供了一种更安全的方式来处理可能为null的值，避免了显式的null检查。
```java
public class OptionalDemo {
    public static void main(String[] args) {
        String name = null;
        // 使用Optional包装可能为null的值
        Optional<String> optionalName = Optional.ofNullable(name);
        // 安全地获取值，如果值不存在则返回默认值
        String userName = optionalName.orElse("Guest");
        System.out.println(userName);
    }
}
```
## Java 11
- **HTTP Client API**：提供了更现代、更易于使用的HTTP客户端，支持同步和异步操作，简化了HTTP请求的发送和响应的处理。
```java
public class HTTPClientDemo {
    public static void main(String[] args) {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://jsonplaceholder.typicode.com/posts/1"))
                .build();
        // 同步发送请求并获取响应
        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            System.out.println("Response status code: " + response.statusCode());
            System.out.println("Response body: " + response.body());
        } catch (Exception e) {
            e.printStackTrace();
        }
        // 异步发送请求
        CompletableFuture<HttpResponse<String>> asyncResponse = client.sendAsync(request, HttpResponse.BodyHandlers.ofString());
        asyncResponse.thenApply(HttpResponse::body)
                .thenAccept(System.out::println)
                .join();
    }
}
```

- **局部变量类型推断（var）**：允许使用`var`关键字声明局部变量，由编译器自动推断变量的类型，减少了代码冗余，使代码更简洁易读。
```java
public class LocalVariableTypeInferenceDemo {
    public static void main(String[] args) {
        // 使用var声明局部变量
        var name = "John Doe";
        var age = 30;
        var list = List.of("Apple", "Banana", "Orange");
        System.out.println(name + " is " + age + " years old.");
        System.out.println("Fruits: " + list);
    }
}
```

- **ZGC垃圾回收器**：一种低延迟的垃圾回收器，适用于需要低延迟的大内存应用场景，能够显著减少垃圾回收的停顿时间，提高应用程序的响应速度。

## Java 17
- **密封类（Sealed Classes）**：限制类的继承和实现关系，允许类的作者控制哪些类可以继承或实现它，增强了封装性和安全性。
```java
// 定义一个密封类
public sealed class Shape permits Circle, Rectangle {
}

// 定义Circle类实现Shape密封类
final class Circle extends Shape {
    private final double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    public double getRadius() {
        return radius;
    }
}

// 定义Rectangle类实现Shape密封类
final class Rectangle extends Shape {
    private final double width;
    private final double height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    public double getWidth() {
        return width;
    }

    public double getHeight() {
        return height;
    }
}

public class SealedClassDemo {
    public static void main(String[] args) {
        Shape circle = new Circle(5.0);
        Shape rectangle = new Rectangle(4.0, 6.0);
        // 根据密封类的不同子类类型执行不同的操作
        if (circle instanceof Circle c) {
            System.out.println("Circle area: " + Math.PI * c.getRadius() * c.getRadius());
        } else if (circle instanceof Rectangle r) {
            System.out.println("Rectangle area: " + r.getWidth() * r.getHeight());
        }
    }
}
```
## Java 21
- **虚拟线程（Virtual Threads）**：一种轻量级的线程实现，由操作系统线程（Carrier Threads）承载多个虚拟线程，可以显著减少线程的创建和切换开销，提高并发性能，适用于高并发场景。
```java
public class VirtualThreadDemo {
    public static void main(String[] args) {
        // 创建一个虚拟线程
        var vt = Thread.ofVirtual().start(() -> {
            System.out.println("Virtual thread is running: " + Thread.currentThread());
            try {
                Thread.sleep(1000); // 模拟长时间运行的任务
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        });
        // 等待虚拟线程完成
        try {
            vt.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
}
```

- **结构化并发（Structured Concurrency）**：支持将多个并发任务组合在一起，以结构化的方式管理并发，使并发代码更容易编写、阅读和调试，避免了传统并发编程中的一些复杂性和错误。
```java
public class StructuredConcurrencyDemo {
    public static void main(String[] args) {
        // 使用结构化并发执行多个任务
        try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
            Future<Integer> result1 = scope.fork(() -> {
                // 模拟任务1
                System.out.println("Task 1 started");
                Thread.sleep(1000);
                System.out.println("Task 1 completed");
                return 42;
            });
            Future<String> result2 = scope.fork(() -> {
                // 模拟任务2
                System.out.println("Task 2 started");
                Thread.sleep(2000);
                System.out.println("Task 2 completed");
                return "Hello, Java 21!";
            });
            // 等待所有任务完成
            scope.join();
            // 获取任务结果
            System.out.println("Result 1: " + result1.resultNow());
            System.out.println("Result 2: " + result2.resultNow());
        } catch (InterruptedException | ExecutionException e) {
            System.err.println("Structured concurrency scope failed with exception: " + e.getMessage());
        }
    }
}
```

- **模式匹配的增强（Pattern Matching Enhancements）**：对现有的模式匹配功能进行了扩展，使其在`instanceof`、`switch`语句等场景中更加强大和灵活，减少样板代码，提高代码的表达能力和可维护性。
```java
public class PatternMatchingDemo {
    public static void main(String[] args) {
        Object value = "Hello, Java 21!";
        // 使用模式匹配的instanceof
        if (value instanceof String s) {
            System.out.println("The value is a string: " + s.toUpperCase());
        } else if (value instanceof Integer i) {
            System.out.println("The value is an integer: " + i * 2);
        }
        // 使用模式匹配的switch表达式
        var result = value instanceof String s ? "String: " + s.length() :
                     value instanceof Integer i ? "Integer: " + i :
                     value instanceof Double d ? "Double: " + d :
                     "Unknown type";
        System.out.println(result);
    }
}
```

- **外部函数和内存API的正式版（Foreign Function & Memory API - FFM）**：允许Java程序直接调用外部函数（如系统本地函数）和安全地访问外部内存，提高了Java与原生代码交互的性能和灵活性，适用于需要与系统底层交互或与其他编程语言代码集成的场景。
```java
public class ForeignFunctionDemo {
    public static void main(String[] args) {
        try {
            // 加载C标准库中的puts函数
            CLinker cLinker = CLinker.systemCLinker();
            Addressable putsAddr = cLinker.downcallHandle("puts", FunctionDescriptor.of(CLinker.C_INT, CLinker.C_POINTER));
            MemorySegment message = MemorySegment.ofArray("Hello, Java 21!".getBytes());
            // 调用外部的puts函数
            int result = (int) putsAddr.invokeExact(message);
            System.out.println("puts returned: " + result);
        } catch (UnsatisfiedLinkError | DowncallHandler.UnsatisfiedLinkError e) {
            System.err.println("Failed to call external function: " + e.getMessage());
        } catch (Throwable e) {
            e.printStackTrace();
        }
    }
}
```

# 对比java
## 基本结构
```C#
using System;
namespace HelloWorldApplication{
	class HelloWorld{
		static void Main(string[] args){
			...主程序内容
		}
	}
}
```
package变成了namespace，import变成了using。其他改变不大
## 数据类型

值类型
1. 布尔型：bool
2. 字符：byte 8位无符号整数；char 16位Unicode字符
3. 数字：decimal 128位精准的十进制；double 64位双精度浮点型；float 32位单精度浮点型；int 32位有符号整数型类型；long 64位有符号整数类型；sbyte 8位有符号整数类型；short 16位有符号整数类型
4. 其他：ulong 64无符号整数类型；ushort 16位无符号整数类型

双精度/单精度

引用类型
不包含存储在变量中的实际数据，指向一个内存位置。
和java类似的，c#也有装箱拆箱，所有类型的基类也是object。

动态Dynamic类型
可以存储任何类型的值在动态数据类型变量中。object的类型检查是在编译时发生的，dynamic类型变量的类型检查是在运行时发生的。
```C#
dynamic <variable_name> = value;
```
# c sharp基础
## 关键字
c#中对关键字和基本数据类型的大小写不敏感

partial 部分的
partial class A 说明当前代码是类A的一部分
### 访问修饰符
public 所有对象都可以访问
private 被修饰对象本身在对象内部可以访问
protected 只有该类对象及其子类对象可以访问，允许子类访问它的基类的成员变量和成员函数。
internal 同一个程序集的对象可以访问
protected internal 访问限于当前程序集或派生自包含类的类型
### 修饰符
#### await

#### async

#### using
**using** 关键字表明程序使用的是给定命名空间中的名称。例如，我们在程序中使用 **System** 命名空间，其中定义了类 Console。我们可以只写：
```c#
Console.WriteLine("hello");
```
也可以写完全名称
```c#
System.Console.WriteLine("hello");
```
使用 **using** 命名空间指令，这样在使用的时候就不用在前面加上命名空间名称。该指令告诉编译器随后的代码使用了指定命名空间中的名称。

## 运算符重载
重定义或重载 C# 中内置的运算符
重载运算符是具有特殊名称的函数，是通过关键字 **operator** 后跟运算符的符号来定义的。与其他函数一样，重载运算符有返回类型和参数列表。
一元运算符只带有一个操作数，二元运算符只带有两个操作数，比较运算符。这三个可以重载，其他都不行

## 引用传递
https://www.cnblogs.com/shanfeng1000/p/15043795.html
- 对象作为传参时，会创建一个副本，对副本的操作不会影响到原对象

### ref
ref作为参数修饰符时，表示参数通过引用传递，但参数必须是一个变量。使用前需要初始化
### in
1. 在泛型接口和委托的泛型参数中使用in关键字作为逆变参数
in作为参数修饰符表示参数通过引用传递，但是参数是只读的
### out
out作为参数修饰符表示参数通过引用传递，但是参数必须是一个变量，且在方法中必须给这个变量赋值，但是在调用方法时无需初始化
## namespace
**命名空间**的设计目的是提供一种让一组名称与其他名称分隔开的方式。在一个命名空间中声明的类的名称与另一个命名空间中声明的相同的类的名称不冲突。
命名空间可以嵌套

namespace a.b 和namespace a.c不在一个命名空间，namespace a.b和namespace a在一个命名空间。一个命名空间只能有一个主函数。
## 预处理执行器
[https://www.runoob.com/csharp/csharp-preprocessor-directives.html](https://www.runoob.com/csharp/csharp-preprocessor-directives.html)

## 异步

## 泛型
- 类
```C#
public class MyGenericClass<T>
{
    private T _value;

    public MyGenericClass(T value)
    {
        _value = value;
    }

    public T GetValue()
    {
        return _value;
    }
}
MyGenericClass<int> intClass = new MyGenericClass<int>(10);
```
- 方法
```C#
public T Max<T>(T a, T b) where T : IComparable<T>
{
    return a.CompareTo(b) > 0 ? a : b;
}
string maxString = Max<string>("apple", "banana");
```
- 接口
```c#
public interface IRepository<T>
{
    void Add(T entity);
    void Delete(T entity);
    T GetById(int id);
}
```
- 约束：约束泛型参数类型
```c#
public class MyClass<T> where T : class
{
    // 在这里可以安全地使用 T，因为它是引用类型
}
```
# 高级特性
## 特性 attribute
`Attribute` 是一个基类，它是用于创建自定义 Attribute 特性的基础类。在 C# 中，所有的 Attribute 特性都必须继承自 `Attribute` 基类
1. 代码注释和描述
2. 控制编译和运行时行为：通过 Attribute，你可以标记代码的某些部分，然后在编译时或运行时根据标记来执行不同的行为。
3. 元数据传递
4. 自定义行为和特性：你可以创建自己的自定义 Attribute 类，用来在代码中添加特定的功能或行为。比如，你可以创建一个自定义 Attribute 来标记需要记录日志的方法，然后在方法执行时记录日志。

简单说，一个反射相关的东西，类似java上的annotation注解。
元数据 MetaData：类中所有的成员属性

### 既然有了反射，为什么还要attribute
![pic](/attachments/pic.jpg)
## 反射 reflection
在代码运行过程中，动态的获取代码的值。如果没有反射，你想获取一个对象的地址，一个对象或它的属性是否为空都是做不到的，有了反射就行了。

## 属性 property

相当于java中把成员变量的声明和get/set函数放到一块了。
abstract 抽象属性。类似java中的抽象函数，因为c#中set/get方法是和成员变量写到一块的，自然在抽象类中的set/get也要在子类中实现。
这种被写在一起的形式被称为访问器 Accessors
## 索引器 indexer
java中有数组，但是存取都是写死的，即存a[2] = 2取出来也是2。如果你想要在存取时加一些动作，就要写get和set函数。类似成员变量的set/get
c#中的处理和属性类似，都是整合到一起
```c#
element-type this[int index] 
{
   // get 访问器
   get 
   {
      // 返回 index 指定的值
   }

   // set 访问器
   set 
   {
      // 设置 index 指定的值 
   }
}
```
### 重载索引器

挺神奇，一个具有多态的索引器，好像什么都能存进去
```c#
using System;
namespace IndexerApplication
{
   class IndexedNames
   {
      private string[] namelist = new string[size];
      static public int size = 10;
      public IndexedNames()
      {
         for (int i = 0; i < size; i++)
         {
          namelist[i] = "N. A.";
         }
      }
      public string this[int index]
      {
         get
         {
            string tmp;

            if( index >= 0 && index <= size-1 )
            {
               tmp = namelist[index];
            }
            else
            {
               tmp = "";
            }

            return ( tmp );
         }
         set
         {
            if( index >= 0 && index <= size-1 )
            {
               namelist[index] = value;
            }
         }
      }
      public int this[string name]
      {
         get
         {
            int index = 0;
            while(index < size)
            {
               if (namelist[index] == name)
               {
                return index;
               }
               index++;
            }
            return index;
         }

      }

      static void Main(string[] args)
      {
         IndexedNames names = new IndexedNames();
         names[0] = "Zara";
         names[1] = "Riz";
         names[2] = "Nuha";
         names[3] = "Asif";
         names[4] = "Davinder";
         names[5] = "Sunil";
         names[6] = "Rubic";
         // 使用带有 int 参数的第一个索引器
         for (int i = 0; i < IndexedNames.size; i++)
         {
            Console.WriteLine(names[i]);
         }
         // 使用带有 string 参数的第二个索引器
         Console.WriteLine(names["Nuha"]);
         Console.ReadKey();
      }
   }
}
```
## 事件 event
c#中使用事件机制实现线程间的通信
事件在类中声明且生成，且通过使用同一个类或其他类中的委托与事件处理程序关联。包含事件的类用于发布事件。这被称为 **发布器（publisher）** 类。其他接受该事件的类被称为 **订阅器（subscriber）** 类。事件使用 **发布-订阅（publisher-subscriber）** 模型。

### 发布器 publisher
是一个包含事件和委托定义的对象。事件和委托之间的联系也定义在这个对象中。发布器（publisher）类的对象调用这个事件，并通知其他的对象。

### 订阅器 subscriber
是一个接受事件并提供事件处理程序的对象。在发布器（publisher）类中的委托调用订阅器（subscriber）类中的方法（事件处理程序）。

## 泛型 generic
和java不同，c#是真泛型。
具体使用基本相同

## 匿名方法
## 条件编译指令

## 委托 Delegate
**是一个引用类型，其实是一个类型，保存方法的指针，指向的一个方法，当我们调用委托这个方法的时候，指向的这方法就立即会被执行。**
### 基本委托
```C#
delegate void HelloDelegate(String msg); // 定义委托

// 创建委托实例
HelloDelegate helloDelegate = new HelloDelegate(Hello); // 方法1
HelloDelegate helloDelegate = Hello; // 方法2

public static void Hello(String str) { // 定义一个被他指向的方法
Console.WriteLine(str);
}
```
声明：定义的委托定为方法指针
总结：1.被方法指针指向的方法，要和方法指针声明的返回类型和接受类型一致。
可以看出，方法指针只声明，但不实现具体方法体，也就是间接调用被指向的方法。
### 泛型委托
定义委托时将数据类型定位泛型即可，更加方便，也不会出现和指向的函数接收类型不一致的情况。
```c#
delegate void GenericDelegate<T>（T t);
```
官方定义的委托有Action和Func

### 多播委托
在C#中，多播委托是一种特殊类型的委托，它可以持有对多个方法的引用，并且可以将这些方法一起调用。多播委托可以用于将一个委托与另一个委托连接在一起，形成一个委托链。
```c#
public static void Main(string[] args)
        {
            // 声明的方法指针指向method1
            Delegate02.MyDelegate delegate1 = Delegate02.MultipleDelegate.Method1;
            // 多播委托，不断增加指向方法
            delegate1 += Delegate02.MultipleDelegate.Method2;
            delegate1 += Delegate02.MultipleDelegate.Method3;

            // 调用委托链条，注入函数。执行顺序从1到3
            delegate1("hello, delegates");
            // 删除method2，执行1，3
            delegate1 -= Delegate02.MultipleDelegate.Method2;
            delegate1("after removing method2");
        }
```

在调用委托链时，c#自动检查每个委托是否为空
使用场景：多播委托在事件处理、观察者模式等场景中非常有用。它允许多个订阅者注册事件处理方法，然后一次性调用这些方法。

## 匿名方法 Anonymous methods



## 多线程
## LINQ
Language Integrated Query 语言整合查询，可以查询内存集合和自定义数据源
#### 类SQL写法
关键字比SQL还少一些。查询表达式必须以from子句开头，以select或group子句结束。第一个from子句和最后一个select子句或group子句之间，可以包含一个活多个where子句、let子句、join子 句、orderby子句和group子句，甚至还可以是from子句。
1. from
2. select
3. where
4. let：引入用来临时保存查询表达式中的字表达式结果的范围变量
5. order by
6. group by
7. into：提供一个临时标识符。join子句、group子句或select子句可以通过该标识符引用查询操作中的中坚结果。
8. join

#### 链式函数写法

# 类
## Task
不返回值
## Task\<TResult\>
一个可以返回值的异步操作
## EnumDbConnection

# .net core SDK
## dotnet run

# 仍需探索
internal--
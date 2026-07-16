---
title: "Java #1 基础"
excerpt: Java 学习笔记
author: Louis Liang
tags: [Java,Technology]
category_bar: true
index_img: /img/pt/java.svg
date: 2024-10-10 10:00:00
---

# 一、历史



## 1.1 历史版本



1. **JDK Alpha 和 Beta**

2. **JDK 1.0**

   > **Released: January 23, 1996**

3. **JDK 1.1**

   > **Released: February 19, 1997**

4. **J2SE 1.2**

   > **Released: December 8, 1998**
   >
   > **Codename: Playground**
   >
   > The release on December 8, 1998 and subsequent releases through J2SE 5.0 were rebranded retrospectively **Java 2** and the version name "J2SE"  replaced JDK to distinguish the base platform from J2EE and J2ME. 
   >
   > This was a very significant release of Java as it tripled the size of the Java platform to 1520 classes in 59 packages.

5. **J2SE 1.3**

   > **Released: May 8, 2000**
   >
   > **Codename: Kestrel**

6. **J2SE 1.4**

   > **Released: February 6, 2002**
   >
   > **Codename: Merlin**

7. **J2SE 5.0**

   > **Released: September 30, 2004**
   >
   > **Codename: Tiger**
   >
   > The release on September 30, 2004 was originally numbered 1.5, which is still used as the internal version number. 
   >
   > The number was changed to "better reflect the level of maturity, stability, scalability and security of the J2SE"
   >
   > Both version numbers "1.5.0" and "5.0" are used to identify this release of the Java 2 Platform Standard Edition. 
   >
   > Version "5.0" is the product version, while "1.5.0" is the developer version. 
   >
   > 
   >
   > This correspondence continued through later releases (Java 6 = JDK 1.6, Java 7 = JDK 1.7, and so on).

8. **Java SE 6**

   > **Released: November 11, 2006**
   >
   > **Codename: Mustang**
   >
   > As of the version released on December 11, 2006, Sun replaced the name "J2SE" with **Java SE** and dropped the ".0" from the version number.
   >
   > Internal numbering for developers remains 1.6.0.

9. **Java SE 7**

   > **Released: July 28, 2011**
   >
   > **Codename: Dolphin**
   >
   > Lambda (Java's implementation of lambda functions), Jigsaw (Java's implementation of modules), and part of Coin were dropped from Java 7, and released as part of Java 8 

10. **Java SE 8**

    > **Released: March 18, 2014**
    >
    > Java 8 was released on March 18, 2014, and included some features that were planned for Java 7 but later deferred.





# 二、基础



## 2.1 基本类型

> [!NOTE]
>
> 从 Java 7 开始，可以给数字字面量加下划线，编译器会去除这些下划线。

Java 有**8**种基本类型（primitive type）

- **整型**
  
  1. int
  2. long
  3. short
  4. byte
  
- **浮点型**
  
  1. float
  2. double
  
- **字符型**
  - char
  
    > [!NOTE]
    >
    > 转义序列 `\u` 除了可以出现在单双引号内，还可以出现在其外，Unicode 转义序列会在解析代码之前得到处理
  
    
  
- **布尔型**
  - boolean
  
    > [!WARNING]
    >
    > C++ 中值 0 相当于 false，非 0 值相当于 true
    >
    > ```java
    > if( x=0 )
    > ```
    >
    > C++ 可以通过编译运行，而 Java 中整型表达式不能转换成布尔值
  
    



## 2.2 字符串


Java 没有提供内置的字符串数据类型，但是标准库提供了一个预定义类 `String` ，每一个用双引号引起来的字符串都是该类的一个对象。



字符串字面量被放入**字符串常量池**

**字符串常量池**：是 JVM 中专门存储字符串字面量和部分字符串对象引用的池，当创建相同字符串时，JVM 会优先复用池中已有对象。



**子串**

String 类提供了一个方法 `substring`，第二个参数是不想复制的第一个位置，优点是容易计算子串长度。



**拼接**

1. 静态方法 `String.join()`：将多个字符串用界定符拼接起来
2. 实例方法 `repeat()`：重复拼接字符串该实例，由 Java 11提供



**不可变字符串**

> [!IMPORTANT]
>
> 优点：编译器可以让字符串共享，在复制一个字符串变量时，原始字符串和复制字符串共享相同的字符

> [!NOTE]
>
> ANSI C++ 定义了 String 类型，也可以自动进行内存分配和回收，但可以修改字符串中的单个字符。



**检测字符串是否相等**

1. 实例方法 `equals()`，判断两个字符串是否相等
2. 忽略大小写 `equalsIgnoreCase()`
3. 实例方法 `compareTo()`



> [!WARNING]
>
>  `==` 只能确定两个字符串是否放在同一位置上，事实上，只有字符串字面量是共享的
>
> `+` 和 `substring` 得到的都不是共享的
>
> 但在 c++ 中，重载了运算符 `==`，可以用它进行相等性测试

> [!NOTE]
>
> C 程序员用 `==` 进行字符串内容相等性检测，而是用 `strcmp()` 函数，java 的 `compareTo` 方法完全类似于它。



**构建字符串**

每次字符串拼接时，都会构建一个新的 `String` 对象，既耗时，又费空间

`StringBuilder` 类（在 Java 5 引入）可以避免这个问题

```java
StringBuilder builder=new StringBuilder();
builder.add(ch);
builder.add(str);
String completedString=builder.toString();
```



转换

`Integer.parseInt([字符串])`：将字符串转换为 `Integer` 



## 2.3 输入输出流





## 2.4 抽象类

|                | 抽象类         | 接口                 |
| -------------- | -------------- | -------------------- |
| 本质           | 父类模板       | 行为规范             |
| 关键字         | abstract class | interface            |
| 是否有成员变量 | 可以           | 只能常量             |
| 是否有构造器   | 可以           | 没有                 |
| 是否有普通方法 | 可以           | Java8 后可以 default |
| 继承数量       | 只能一个       | 多个                 |



## 2.5 集合类

Collection 架构：

<img style="background-color: white; width: 800px" src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Java.util.Collection_hierarchy.svg/1280px-Java.util.Collection_hierarchy.svg.png" alt="Java.util.Collection hierarchy.svg">



Map 架构图：

<img style="background-color: white; width:800px" src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Java.util.Map_hierarchy.svg/1280px-Java.util.Map_hierarchy.svg.png" alt="Java.util.Map hierarchy.svg">



## 2.6 访问控制修饰符

| 修饰符                            | 类          | 方法 | 字段 | 构造器 | 访问范围    |
| --------------------------------- | ----------- | ---- | ---- | ------ | ----------- |
| `public`                          | ✅           | ✅    | ✅    | ✅      | 所有地方    |
| `protected`                       | ❌（顶级类） | ✅    | ✅    | ✅      | 同包 + 子类 |
| 默认（无修饰符）`package-private` | ✅           | ✅    | ✅    | ✅      | 同一个包    |
| `private`                         | ❌（顶级类） | ✅    | ✅    | ✅      | 当前类内部  |



## 2.7 非访问控制修饰符

| 修饰符         | 可修饰对象                     | 核心作用                          | 典型用途                       | 示例                         |
| -------------- | ------------------------------ | --------------------------------- | ------------------------------ | ---------------------------- |
| `static`       | 类、方法、字段、代码块、内部类 | 表示属于类，不属于对象            | 工具方法、共享变量、静态初始化 | `static int count;`          |
| `final`        | 类、方法、字段、局部变量、参数 | 表示不可改变                      | 常量、防止继承、防止重写       | `final String NAME="Java";`  |
| `abstract`     | 类、方法                       | 表示抽象，不能直接实例化/必须实现 | 抽象类、模板设计模式           | `abstract class Animal{}`    |
| `synchronized` | 方法、代码块                   | 保证线程同步                      | 多线程共享资源保护             | `synchronized void add(){}`  |
| `volatile`     | 字段（变量）                   | 保证变量可见性                    | 多线程状态标记                 | `volatile boolean flag;`     |
| `transient`    | 字段                           | 序列化时忽略该字段                | 密码、临时数据                 | `transient String password;` |
| `native`       | 方法                           | 方法由本地代码实现                | JNI 调用 C/C++                 | `native void sleep();`       |



## 2.8 接口

让不同类型的对象，有统一的调用方式



接口方法默认`public`

```java
interface UserService {

    void save();

}
```

等价于

```java
interface UserService {

    public abstract void save();

}
```



## 2.9 多态

同一个接口或父类引用，在运行时可以指向不同的子类对象，并表现出不同的行为。



多态实现的三个条件：

| 条件                 | 说明                 |
| -------------------- | -------------------- |
| 继承或实现关系       | 存在父子类或接口实现 |
| 方法重写             | 子类重新定义父类方法 |
| 父类引用指向子类对象 | 向上转型             |



## 2.10 包装类

创建方法

- 构造器（Deprecated）
- 静态工厂方法/自动装箱

注：String 没有自动装箱机制，因为没有对应的基本类型



Java 5 引入：

- Autoboxing：编译器自动调用装箱方法

- Unboxing：编译器自动调用拆箱方法



| 包装类    | 自动装箱方法        | 缓存                 | 自动拆箱方法           |
| --------- | ------------------- | -------------------- | ---------------------- |
| Byte      | Byte.valueOf()      | ✅ 全部 byte 范围     | Byte.byteValue()       |
| Short     | Short.valueOf()     | ✅ -128~127           | Short.shortValue()     |
| Integer   | Integer.valueOf()   | ✅ -128~127（可扩展） | Integer.intValue()     |
| Long      | Long.valueOf()      | ✅ -128~127           | Long.longValue()       |
| Character | Character.valueOf() | ✅ 0~127              | Char.charValue()       |
| Boolean   | Boolean.valueOf()   | ✅ 两个对象           | Boolean.booleanValue() |
| Float     | Float.valueOf()     | ❌ 无                 | Float.floatValue()     |
| Double    | Double.valueOf()    | ❌ 无                 | Double.doubleValue()   |



# 三、包机制

是命名空间，用于组织和管理类的机制

Java 要求包名与目录结构保持一致



Java 默认导入了 **java.lang.*** 包，包含

- String 
- Object 
- System 
- Thread 
- Math 
- Integer 
- Exception



如果要使用其他包下的类，使用 `import` 关键字导入包名

```java
import java.util.*
```

如果不使用 `import` 关键字，则使用全限定类名 **Fully Qualified Class Name**

```java
java.util.ArrayList<String> list = new java.util.ArrayList<>();
```



关键字 `package` 声明该类所属的包

```java
package com.example.demo
```





# 四、类加载机制



**三个类加载器**

- Bootstrap ClassLoader：由 C/C++ 实现，无法获取其实例，负责加载 **Java 核心类库**
- Platform ClassLoader：负责加载由 **JDK 平台提供，但不属于基础核心类库**的模块（从 JDK 9 取代了 Extension ClassLoader）
- Application ClassLoader：也称 System ClassLoader，负责加载处于 classpath 下的模块



（1）Bootstrap

- java.lang.*
- java.util.*
- java.io.* 
- java.net.* 
- java.math.* 
- java.nio.* 
- java.time.* 
- javax.crypto.*



（2）Platform

- jdk.* 
- java.sql.* 
- java.xml.* 
- java.desktop.* 
- java.management.* 
- java.logging.*



（3）Application

- Spring



**双亲委派机制（Parent Delegation Method）**

在 Application ClassLoader 收到类加载请求后，先委派给 Platform ，再委派给 Bootstrap，以确保核心类库不会被窜改

若已有，则返回 Class 实例；若无法加载，则自己再加载





# 五、继承机制

Java 普通类是单继承的，为了避免棱形问题（Diamond Problem）



# 六、虚拟机

JVM 虚拟机是标准规范，HotSpot 是的 JDK 的虚拟机标准实现



HotSpot 会监视**热点代码**（重复执行），并将热点代码，给 **JIT 编译器**翻译成机器代码，再去执行（首次执行时解释执行）



**内存结构（5个概念）：Runtime Data Area**

- 线程共享
  - 堆（Heap）：最大区域，存放**对象实例和数组**，是垃圾回收器主要管理的对象
  - 方法区（Method Area）：存放已被虚拟机加载的类相关信息、常量、静态变量、CodeCache，是 JVM 的规范，逻辑分区，实现有永久代、元空间
- 线程私有
  - 本地方法区（Native Method Area）：与 VM Stack 类似，是 C/C++ 函数调用栈
  - 虚拟机栈（VM Stack）：Java 函数调用栈
  - 程序计数器（PC）
- 直接内存



堆又被分为新生代和老年代

新生代又被分为：Eden、From Survivor、To Survivor







# 七、打包



jar 常用命令

| 命令                       | 作用           |
| -------------------------- | -------------- |
| `jar cf app.jar ...`       | 创建 JAR       |
| `jar tf app.jar`           | 查看内容       |
| `jar xf app.jar`           | 解压 JAR       |
| `jar uf app.jar ...`       | 更新 JAR       |
| `jar cfe app.jar 主类 ...` | 创建可执行 JAR |
| `java -jar app.jar`        | 运行可执行 JAR |



# 八、JDK 常用工具





# 九、Maven

Maven 是一个命令行工具，用于管理 Java 项目的依赖、编译、测试、打包和发布等工作



Maven 项目结构

- src
  - main
    - java
    - resources
  - test
    - java
- pom.xml
- target



| 命令                         | 功能                                            |
| ---------------------------- | ----------------------------------------------- |
| `mvn clean`                  | `target` 被删除                                 |
| `mvn validate`               | 验证项目结构和 `pom.xml` 是否正确               |
| `mvn compile`                | 下载依赖，并编译 `src/main/java`，生成 `target` |
| `mvn test`                   | 编译测试代码，执行 `src/test/java` 测试类       |
| `mvn package`                | 在 `target` 下生成 `jar` 或 `war`               |
| `mvn dependency:resolve`     | 只下载依赖                                      |
| `mvn dependency:tree`        | 查看依赖树                                      |
| `mvn -f <your_pom_name>.xml` | 指定自定义 pom 文件 （默认 `pom.xml`）          |
| `mvn -DskipTests`            | 跳过测试环节                                    |



pom.xml

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"> 
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.example</groupId>
    <artifactId>demo</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging> 
    <properties> 
        <java.version>21</java.version>
    </properties> 
    <dependencies>
        <dependency> 
            <groupId>org.junit.jupiter</groupId> 
            <artifactId>junit-jupiter</artifactId> 
            <version>5.13.0</version>
            <scope>test</scope> 
        </dependency> 
    </dependencies> 
</project>
```


---
title: Java开发架构
date: 2026-07-09 17:40:44
tags:
---



# 二、常用工具



## Lombok

Lombok 是一个基于 Java 注解处理器（Annotation Processor）的**编译期**代码生成库，它通过注解自动修改 Java 源代码的抽象语法树（AST），在编译阶段生成 getter、setter、构造方法、equals、hashCode、toString 等重复代码，从而减少样板代码。



| 注解                       | 作用                    | 自动生成代码                                                 | 常用场景              |
| -------------------------- | ----------------------- | ------------------------------------------------------------ | --------------------- |
| `@Getter`                  | 生成 getter 方法        | `getXxx()`                                                   | Entity、DTO           |
| `@Setter`                  | 生成 setter 方法        | `setXxx()`                                                   | Entity、DTO           |
| `@Data`                    | 综合注解                | getter + setter + `toString()` + `equals()` + `hashCode()` + 构造方法 | 实体类、DTO（最常用） |
| `@ToString`                | 生成 `toString()`       | `toString()`                                                 | 日志打印对象          |
| `@EqualsAndHashCode`       | 生成比较方法            | `equals()`、`hashCode()`                                     | 对象比较、集合使用    |
| `@NoArgsConstructor`       | 生成无参构造方法        | `User(){}`                                                   | ORM 实体类            |
| `@AllArgsConstructor`      | 生成全参构造方法        | `User(id,name)`                                              | DTO、测试对象         |
| `@RequiredArgsConstructor` | 生成 final 字段构造方法 | `UserService(UserMapper mapper)`                             | Spring 构造器注入     |
| `@Builder`                 | 生成建造者模式          | `User.builder().name().build()`                              | 创建复杂对象          |
| `@Value`                   | 创建不可变类            | final 字段 + getter                                          | 配置类、VO            |
| `@Slf4j`                   | 自动生成日志对象        | `private static final Logger log`                            | 日志打印              |
| `@NonNull`                 | 参数非空检查            | 自动生成 null 判断                                           | 方法参数校验          |
| `@Cleanup`                 | 自动关闭资源            | try-with-resources                                           | 文件流、IO            |
| `@SneakyThrows`            | 简化异常处理            | 自动抛出 checked exception                                   | 特殊场景              |



其中 `@Data` 等价于

```java
@Getter
@Setter
@ToString
@EqualsAndHashCode
@RequiredArgsConstructor
public class User {

    private Long id;

    private String name;
}
```


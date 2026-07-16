---
title: Spring 笔记
excerpt: Spring 学习笔记
author: Louis Liang
tags: [Spring,Technology]
category_bar: true
index_img: /img/pt/spring.svg
date: 2024-5-8 10:00:00
---
# 一、装配

定义

- 创建应用组件之间协作的行为，通常称为**装配（wiring）**

装配之后,



## 1. XML 显式装配



## 2. 配置类显式装配

通过 **@Configuration**  注解声明一个 **Spring 配置类**。



**组件命名**

1. 通过 **@Component( beanID )** 注解给组件设置 ID
2. 通过 **@Named( beanID )** 注解设置组件 ID (这个 @Named 注解是在 **Java 依赖注入规范**中定义的，不是 Spring 框架特有的)。
3. 通过 **@Bean( name="")** 注解的 name 属性设置组件 ID

 

**JavaConfig** 配置类中，**bean** 的ID默认与 **@Bean** 注解的方法名一致。

```java
@Bean(name="test")			
public Knight knight(){	
 	return new Knight()
}
```

**JavaConfig** 实现注入

```java
//若 Quest依赖 Knight,则借助 @Bean 注解方法 knight 实现注入
@Bean
public Quest quest(){
	return new Quest(knight())
}
```



## 3. 隐式装配

启用**组件扫描**的配置方式

（1）通过注解，启动组件扫描

隐式装配 Config 类需要使用 **@ComponentScan** 注解，**@ComponentScan** 默认会扫描与配置类相同的包，在这个包及其子包下，查找带有**@Component** 注解的类，并且会在 Spring 中自动为其创建一个 Bean

```java
@Configuration
@ComponentScan
public class Config{
}
```

同时，可以通过 **@ComponentScan( packageName )** 注解，设置组件扫描的**基础包**。

如果需要配置多个**基础包**，则设置 **@ComponentScan( basePackages={"","",""})** 的属性 basePackages 的值为一个包名数组。

然而，由于 basePackages 值为**String** 类型，显然，只是类型不安全的 (not type safe)。

可以通过设置 **basePackageClasses** 属性，传入一个或多个 **Class** 对象，基础包将被设置为这些类所在的包。



（2）通过配置 XML，启动组件扫描

```xml
<context:component-scan base-package="...."/>  
```



## 4. 依赖注入

通过 **@Autowired** 注解，修饰字段，或者成员方法、构造器，将声明的所需依赖，在 bean 实例化时，自动装配。

`@Autowired` ⚔️ `@Resource`

- `@Autowired`：Spring 原生注解，默认**按类型**注入，通常配合 `@Qualifier`，并推荐用于构造器注入。

- `@Resource`：Jakarta EE 标准注解，默认**按名称**注入，可通过 `name` 属性指定 Bean，主要用于字段或 Setter 注入。

多个 Bean 时区别最明显



字段注入 ⚔️ 构造器注入

| 对比项          | 字段注入                       | 构造器注入                            |
| --------------- | ------------------------------ | ------------------------------------- |
| 代码简洁        | ✅ 最简洁                       | 略长一些                              |
| 依赖是否必须    | 不直观，可能在对象创建后才注入 | ✅ 创建对象时必须提供                  |
| 支持 `final`    | ❌ 不方便                       | ✅ 支持                                |
| 单元测试        | 较麻烦，通常依赖 Spring 或反射 | ✅ 可直接传入 Mock 对象                |
| 暴露依赖数量    | 容易隐藏过多依赖               | ✅ 构造器参数会直接反映类的复杂度      |
| Spring 官方推荐 | 不推荐作为默认方式             | ✅ 推荐，且单构造器可省略 `@Autowired` |





## 5. 单例性

Spring 中的 **Bean** 都是单例的。

Spring 会拦截对 **@Bean 注解方法** 的调用，确保返回的是 **Spring** 所创建的 **Bean**，也就是 Spring 在调用 **@Bean 注解方法** 时所创建的实例



# 二、Spring 架构

<img src="https://docs.spring.io/spring-framework/docs/3.2.x/spring-framework-reference/html/images/spring-overview.png"/>

| 模块       | Maven Artifact      | 作用                             |
| ---------- | ------------------- | -------------------------------- |
| Core       | `spring-core`       | 核心工具类、资源加载、反射等     |
| Beans      | `spring-beans`      | IoC、BeanFactory                 |
| Context    | `spring-context`    | ApplicationContext、事件、国际化 |
| Expression | `spring-expression` | SpEL 表达式                      |
| AOP        | `spring-aop`        | 面向切面编程                     |
| JDBC       | `spring-jdbc`       | JDBC 封装                        |
| TX         | `spring-tx`         | 声明式事务                       |
| ORM        | `spring-orm`        | Hibernate、JPA 集成              |
| Web        | `spring-web`        | Web 基础能力                     |
| MVC        | `spring-webmvc`     | Spring MVC                       |
| WebFlux    | `spring-webflux`    | 响应式 Web                       |
| Test       | `spring-test`       | 单元测试支持                     |





# 三、Controller

> 若 Controller 方法返回自定义对象，会默认以`Content-Type=application/json`的形式返回数据。



## 2.1 @RestController

被注解修饰的类是一个**RESTful**风格的**Controller**。主要用于**前后端分离项目**。返回纯数据。

= @Controller + @ResponseBody



## 2.2 @RequestMapping

这个注解修饰一个**控制器方法**，默认参数**value**为该方法的**路由路径**，**method**参数指明该方法的接受的**请求类型**。



## 2.3 @RequestParam

这个注解修饰**控制器方法的参数**，作用是**将该参数映射到前端请求路径中**的一个具体字段，默认参数值为请求路径中的字段名。



## 2.4 @RequestBody

这个注解修饰**控制器方法的参数**，作用是**将被修饰的参数（通常是一个对象）的字段与请求体中的`application/json`数据建立一一映射关系**。

当请求体的数据是`x-www-urlencoded`形式时，**@RequestBody**会将整个body的数据映射到它修饰的参数上面。

当请求体的数据是`multipart/form-data`形式时，**@RequestBody**映射会报错。



## 2.5 @PathVariable

这个注解修饰**控制器方法的参数**，作用是**动态获取请求路径中的参数，使之映射到同名的方法参数。**

```java
@GetMapping("/user/{id}")
public String getUser( @PathVariable int id){
    return "根据ID获取用户";    
}
```



# 四、Spring-Boot-Devtools

这是一个Spring Boot提供的**开发时**组件。



## 3.1 解决什么问题

在实际的项目开发调试过程中，会频繁地修改后台类文件，导致需要重新编译，重新启动，整个过程十分麻烦，影响开发效率。



## 3.2 基本实现

spring-boot-devtool会监听 **classpath** 下的文件变动，触发 **Restart** 类加载器重新加载该类，从而实现类文件和属性文件的热部署。



## 3.3 基本配置

```properties
#热部署生效
spring.devtools.restart.enable=true
#设置重启目录
spring.devtools.restart.additional-paths=src/main/java
#设置classpath下的WEB-INF目录下的修改不重启
spring.devtools.restart.exclude=static/**
```


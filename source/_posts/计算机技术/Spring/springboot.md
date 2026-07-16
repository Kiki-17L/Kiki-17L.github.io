---
title: springboot
date: 2026-07-08 16:11:57
tags:
---





# 一、启动类

```java
package com.example.demo

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication{
    
    public static void main(String[] args){
		    SpringApplication.run(DemoApplication.class,args);
	}
}
```



`@SpringBootApplication`

等价于

`@SpringBootConfiguration`

`@EnableAutoConfiguration`

`@ComponentScan`




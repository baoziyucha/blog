# 多模块jdk版本设置
![Pasted image 20241213150418](/attachments/Pasted%20image%2020241213150418.png)
project 设置基础jdk
modules设置模块jdk
但是会有换了还不生效的，需要在pom中手动指定jdk版本
```XML
<build>  
    <plugins>        <plugin>            <groupId>org.springframework.boot</groupId>  
            <artifactId>spring-boot-maven-plugin</artifactId>  
        </plugin>        <plugin>            <groupId>org.apache.maven.plugins</groupId>  
            <artifactId>maven-compiler-plugin</artifactId>  
            <configuration>                <source>11</source>  
                <target>11</target>  
            </configuration>        </plugin>    </plugins></build>
```

# 本地切换jdk，但项目还没切换
![Pasted image 20241213150714](/attachments/Pasted%20image%2020241213150714.png)
![Pasted image 20241213150731](/attachments/Pasted%20image%2020241213150731.png)
Environment variables中手动更改

# mvn clean install失败
新项目用了很多jdk17的语法，但是mvn clean install一直报错，最后定位到jdk、mvn使用jdk版本都没问题，但是mvn在执行时由于某些依赖锁了jdk8导致里面一个模块安装依赖失败


# 安装
```
sudo apt install docker.io docker-compose
```
# docker file
基于基于镜像构筑容器，再复制用于下一步中。这样分布基于镜像构建，最终创建
https://cloud.tencent.com/developer/article/2333698
```dockerfile
# 使用官方Java镜像作为构建环境
FROM maven:3.6.3-jdk-11 AS build

# 复制项目文件到容器中
COPY . /home/app

# 在容器中构建项目
RUN mvn -f /home/app/pom.xml clean package

# 使用官方Java镜像作为运行环境
FROM openjdk:11-jre-slim

# 从构建环境中复制构建好的jar文件到运行环境
COPY --from=build /home/app/target/*.jar /usr/local/lib/yourapp.jar

# 暴露端口
EXPOSE 8080

# 启动Spring Boot应用
ENTRYPOINT ["java", "-jar", "/usr/local/lib/yourapp.jar"]
```

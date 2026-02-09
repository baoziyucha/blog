# Windows源码部署

jar包调好后，npm包有问题，目前定位到本地没有git账号
## MySQL

## 添加conf文件
opt/dataease/conf/

## kettle
https://weiku.co/article/431/ Pentaho Kettle 8.3 源码编译打包及 Debug 调试运行(图文教程)
## WSL

## 源码
https://zhuanlan.zhihu.com/p/427737868 源码解析

## 问题
https://zhuanlan.zhihu.com/p/671987255
### nginx转发问题
默认的vue.config.js没有生效，本来除了login以外的请求都会自动转发到后端，在nginx实现自动转发即可
### 打包

### 数据源中文乱码
运行jar包时设置utf
```
java -Dfile.encoding=UTF-8 -jar backend-1.18.16.jar
java -Dfile.encoding=UTF-8 -jar backend-1.18.16.jar & //后台运行
```

### 非SSL 建立的连接不是安全的
![9b97735aa6bfe3413e85582f299efa6](/attachments/9b97735aa6bfe3413e85582f299efa6.png)
访问了一个前端的静态资源文件，结果nginx转到后端连接去了，请求这个链接需要权限认证。


## idea调试前端项目

# 部署到服务器

# v1

# v2
缺少依赖，无法部署
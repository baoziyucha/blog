# 安装
## docker
https://blog.csdn.net/BThinker/article/details/123507820
## 直接安装
https://cloud.tencent.com/developer/article/1874977

https://www.cnblogs.com/2324hh/p/17531884.html
# basic
## nginx.conf
### 全局块
设置一些影响 nginx 服务器整体运行的配置指令，主要包括配 置运行 Nginx 服务器的用户（组）、允许生成的 worker process 数，进程 PID 存放路径、日志存放路径和类型以及配置文件的引入等。

```
user nginx; 定义运行 Nginx 进程的用户和用户组。这通常用于控制进程权限和服务器性能。
worker_processes auto;  设置 Nginx 工作进程的数量，通常设置为 CPU 核心数。
error_log /var/log/nginx/error.log;  配置错误日志的文件路径和级别。
pid /run/nginx.pid; 指定存储 Nginx 进程 PID（进程标识符）的文件路径。

/usr/share/doc/nginx/README.dynamic. include /usr/share/nginx/modules/*.conf;

```
### events块
events {}中的内容
定义连接的配置，如每个工作进程的最大连接数。


### http块
包含所有的 HTTP 服务器配置，如文件服务器、代理服务器、SSL 设置等。

```yml
http {
    include       /etc/nginx/mime.types; 允许引入其他配置文件，以模块化配置。
    default_type  application/octet-stream;
    access_log  /var/log/nginx/access.log  main;
    sendfile        on; # 是否开启高效文件传输
    #tcp_nopush     on; # 防止网络拥塞

    keepalive_timeout  65;
	server {
		listen 80; # http监听端口号
		server_name xxx; # 域名
		location (path) {
			proxy_pass ip:port; #配置代理服务器，将请求转发到指定地址
			proxy_set_header xxx; #设置代理时的http头部信息
			root html; # 定义服务器的根目录
			index index.html index.htm; #默认首页
		}
	}
}
```
可以多个不同的server_name监听同一个端口，根据不同域名请求的不同进行不同的反向代理处理
# 其他方式部署运行
## nohup
```BASH
nohup command > output.txt 2>&1 &

sudo nohup java -jar backend-1.18.16.jar > output.log 2>&1 &
```
- command：我希望执行的命令或程序
- >：重定向操作符，将 `command` 的标准输出重定向到 `output.txt` 文件。
- - `2>&1`：将标准错误也重定向到同一个文件。这里 `2` 表示文件描述符 2，即标准错误（stderr），而 `&1` 表示将 stderr 重定向到与 stdout（标准输出，文件描述符 1）相同的位置。
- `&`：将命令放入后台执行。

```BASH
ps -ef | grep [your-command-name] # 查看所有情况

sudo ss -tunlp | grep :8081 # 查看任务运行情况

kill -9 process-id 

ps -p <PID>
```

# 实践
## 反向代理
反向代理（Reverse Proxy）方式是指以代理服务器来接受 internet 上的连接请求，然后将请求转发给内部网络上的服务器，并将从服务器上得到的结果返回给 internet 上请求连接的客户端，此时代理服务器对外就表现为一个反向代理服务器。
### 前端

### 后端
## 负载均衡

## 动静分离
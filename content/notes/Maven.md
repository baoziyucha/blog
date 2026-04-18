自动化项目构筑和依赖管理工具
1. 自动下载jar包
2. 多项目编译
3. 项目测试运行
4. 打包部署

# 项目构建过程
执行一个阶段，会自动执行该阶段前面的所有阶段
## 清理
删除上次编译结果
## 编译
将.java文件编译成.class文件
## 测试
针对项目中的关键点进行测试
## 报告
每次测试后以标签的格式记录和展示测试结果
## 打包
将项目生成jar包或war包

## 安装
jar包下到仓库
## 部署
jar包部署到私服


# basic
## POM
project object model 项目对象模型
## 约定的目录结构
测试和开发分开
project
	main
		src
		resources
	test
	pom
## 坐标的命名规范
groupId：公司或组织的域名倒序+当前项目名称 
artifactId：当前项目的模块名称 
version：当前模块的版本
## 生命周期
项目构建过程的各个阶段

## 仓库
https://shuyi.tech/archives/quick-start-of-maven-pull

# idea
## Lifecycle
Maven 的生命周期就是对所有构建过程进行抽象和统一，包含了项目的清理、初始化、编译、测试、打包、集成测试、验证、部署、站点生成等几乎所有的构建步骤。
## Plugins
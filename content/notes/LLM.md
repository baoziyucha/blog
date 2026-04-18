# ChatGLM3-6B
https://juejin.cn/post/7355383157555724327
https://cloud.baidu.com/qianfandev/topic/268093
https://zhuanlan.zhihu.com/p/672738555

## 环境配置
https://blog.csdn.net/Innocence_0/article/details/132352785
### Ananconda安装
```cmd
#创建虚拟环境
conda create -n your_env_name(虚拟环境的名字) python==X.X(3.8、3.11等)

#如果需要删除虚拟环境
conda env remove --name your_env_name(虚拟环境的名字)

#进入虚拟环境
conda activate your_env_name(虚拟环境的名字)

#如果需要退出虚拟环境
conda deactivate
```
#### Linux中安装
https://developer.aliyun.com/article/988482

#### anaconda中找不到nvcc
不是以管理员模式启动的anaconda，使用的环境变量是用户的path，所以找不到anaconda，因为你没在用户环境中设置。

#### pip SSL错误
关闭网络代理

### CUDA安装
#### CUDA Tookit安装

##### 没有NVIDIA GPU Computing Toolkit文件夹
https://blog.csdn.net/qq_43523725/article/details/104184944

#### cuDNN安装
https://blog.csdn.net/anmin8888/article/details/127910084

#### pytorch-gpu安装
##### Could not find a version that satisfies the requirement torch\==1.10.2+cu113
python 3.11无法下载，需要切换3.9

##### torch.cuda.is_available()输出false
pytorch版本和CUDA不匹配

# langchain

# dify
https://blog.csdn.net/qq_43692950/article/details/131345124 初上手练习
# 接入模型
gpt由于是外网不能用

# coze

# link ai

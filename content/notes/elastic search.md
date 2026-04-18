# 安装
### docker部署
https://www.cnblogs.com/baoshu/p/16128127.html#%E5%AE%89%E8%A3%85es
https://www.cnblogs.com/nesn/p/15898123.html

# IK分词器
https://blog.csdn.net/weixin_44364444/article/details/125758975
IK是es的一个插件，需要安装到es/plugins文件夹下
# kibana
https://developer.aliyun.com/article/923755
## 5601端口，Kibana server is not ready yet
通常是kibana.yml文件中esIP:port配置有误
# basic

|     | 关系型       | elastic search |
| --- | --------- | -------------- |
|     | database  | index          |
|     | table     | type 6.0废弃     |
|     | row       | document       |
|     | column    | field          |
|     | schema表结构 | mapping        |
|     | SQL       | DSL            |

## DSL
### Query Context和Filter Context
- Query Context
	查询上下文用于计算文档的相关性得分。在这个上下文中，Elasticsearch会根据查询条件对文档进行评分，并根据相关性得分对结果进行排序。查询上下文通常用于全文搜索或者需要排序的查询场景。
- Filter Context 
	过滤上下文用于过滤文档，而不计算相关性得分。在这个上下文中，查询条件只用于确定文档是否匹配，不影响文档的得分。过滤上下文通常用于布尔查询中的`filter`部分，或者用于聚合查询中，以减少数据集。
```json
GET /my_index/_search
{
  "query": {
    "bool": {
      "must": [
        {
          "match": {
            "title": "Elasticsearch"
          }
        }
      ],
      "filter": [
        {
          "term": {
            "status": "published"
          }
        },
        {
          "range": {
            "publish_date": {
              "gte": "2022-01-01"
            }
          }
        }
      ]
    }
  }
}

```

### 查询

####  分页查询 from+size

#### 指定字段查询 match

#### 查询段落匹配 match_phrase

#### 多条件查询 bool

#### 查询条件 query or filter

### 索引
#### 索引管理
####  索引模板
### 聚合
#### 简单聚合

#### 嵌套聚合

#### 对聚合结果排序
#### term
字段上查询是否包含这个值
```json
GET /pigg/_search
{
  "query": {
    "term": {
      "age": 32//mapping中字段
    }
  }
}

```

#### terms
类似term，判断文档的某个字段是否包含某一个或多个确定的值

#### terms_set

#### ids

#### exists

#### range

#### prefix
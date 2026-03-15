# redis
remote dictionary server
- nosql
- 完全基于内存，速度快
- 网络层使用epoll，能解决高并发
- 单线程模型，避免不必要的上下文切换
- 数据结构简单
## 安装
### docker安装无法远程登陆
https://www.cnblogs.com/junyi-bk/p/15056343.html
像这种需要提前设置配置文件的，好像数据卷无法解决
https://blog.csdn.net/dengdai123654/article/details/96105878
### Ubuntu
https://blog.csdn.net/weixin_45207751/article/details/126033258
## 为什么选择redis
| 特性/数据库     | Redis                         | Memcached                 |
| ---------- | ----------------------------- | ------------------------- |
| **数据类型**   | 支持字符串、列表、集合、有序集合、散列等多种数据结构    | 仅支持简单的键值对                 |
| **持久化**    | 支持RDB和AOF两种持久化方式              | 不支持持久化，数据在重启后丢失           |
| **性能**     | 读写性能高，可达10w/s                 | 读写性能高，简单操作可能更快            |
| **事务**     | 支持事务                          | 不支持事务                     |
| **内存管理**   | 支持虚拟内存，可将不常用数据交换到磁盘           | 所有数据存储在内存中                |
| **分布式**    | 支持主从复制和哨兵系统                   | 支持分布式，但需要客户端或代理实现         |
| **数据安全性**  | 支持数据备份和自动故障恢复                 | 无自动故障恢复机制                 |
| **配置和维护**  | 需要适当配置持久化策略                   | 相对简单，但故障恢复需要手动处理          |
| **容量限制**   | 受限于物理内存大小，但可通过虚拟内存扩展          | 受限于物理内存大小且单个value大小有限制    |
| **重启加载时间** | 重启时需要加载数据到内存，可能耗时             | 重启后数据丢失，加载速度快             |
| **适用场景**   | 适合读写效率要求高、数据处理复杂、对数据安全性要求高的场景 | 适合读多写少、大数据量、对数据持久性要求不高的场景 |
- Redis 基于内存，内存的访问速度比磁盘快很多；
- Redis的网络IO和键值对读写是由一个线程来完成的
- Redis 基于 Reactor 模式设计开发了一套高效的事件处理模型，主要是单线程事件循环和 IO 多路复用（Redis 线程模式后面会详细介绍到）；
- Redis 内置了多种优化过后的数据类型/结构实现，性能非常高。
- Redis 通信协议实现简单且解析高效。
## redis作为消息队列的隐患
虽然redis可以作为消息队列，并且较新的redis也提供了stream用于消息队列实现。但是使用redis作为消息队列还是存在较多隐患

使用Redis作为消息队列虽然具备高性能和灵活性，但也存在以下核心问题，需结合具体场景权衡其适用性：

​**​一、可靠性问题​**​
1. 消息丢失风险  
    • 持久化不足：Redis默认内存存储，依赖RDB快照或AOF日志持久化。若未合理配置（如AOF未启用`fsync everysec`），宕机时可能丢失未落盘的消息。
    • 主从同步延迟：主节点故障时，从节点可能未同步最新数据，导致切换后部分消息丢失。
    • 消费者故障：原生队列（如List）缺乏消息确认机制，若消费者崩溃，已取出的消息无法重入队列。
    
2. 事务无法回滚  
    • Redis事务中某条命令失败时，已执行的命令不会回滚，导致部分操作生效而整体逻辑不一致。例如：库存扣减失败但消息已入队，需额外补偿机制修复。
​**​二、功能局限性​**​
3. 缺乏高级消息队列特性  
    • 不支持优先级队列、延迟消息、死信队列等专业功能，需自行实现逻辑，增加开发复杂度。
    • 原生Pub/Sub模式无持久化，消息仅发送给在线消费者，离线后消息丢失。
4. 消息顺序与消费一致性  
    • 分布式场景下无法严格保证消息顺序，多消费者并发处理可能导致业务逻辑混乱。
    • 无原生幂等性支持，需业务层处理重复消费问题。
​**​三、性能与扩展性瓶颈​**​
5. 单线程模型限制  
    • Redis单线程处理命令，高并发场景下吞吐量受限于CPU单核性能，尤其处理大消息时延迟显著增加。
    • 内存容量有限，海量消息场景易导致内存溢出，需频繁分片或淘汰策略。
6. 网络与资源消耗  
    • 高频网络请求可能引发延迟，跨机房部署时尤为明显。
    • 内存占用高，长期运行需监控资源，避免影响其他服务。
​**​四、运维复杂度​**​
7. 配置与管理成本高  
    • 需手动维护持久化策略、哨兵集群、故障转移等，复杂度高于Kafka/RabbitMQ。
    • 监控工具支持有限，排查消息积压或消费延迟需依赖外部组件。
8. 依赖性强  
    • Redis故障可能导致整个队列不可用，需通过多副本和灾备方案降低风险。
​**​五、改进建议​**​
9. 增强可靠性  
    • 启用AOF+定期RDB，配置`appendfsync everysec`平衡性能与持久化。
    • 使用Stream类型替代List，通过`XACK`和消费者组实现消息确认与重试。
10. 补偿机制设计  
    • 结合Lua脚本实现原子操作（如先校验库存再入队）。
    • 引入备份队列（BRPOPLPUSH）和死信队列，失败消息人工干预或自动重试。
11. 混合架构  
    • 核心业务用Kafka/RabbitMQ保障事务，非关键任务用Redis处理实时需求。

​**​总结​**​  
Redis适合轻量级、高吞吐但对可靠性要求宽松的场景（如日志采集、实时统计）。若需强一致性、复杂功能或海量消息，建议选择专业消息中间件。决策时需综合性能、开发成本及业务容忍度，必要时通过混合架构扬长避短。
## 数据结构
redis中所有的key都是字符串，这里的数据结构主要指数据的存储类型

| 结构类型      | 结构存储的值             | 结构的读写能力                                                              |
| --------- | ------------------ | -------------------------------------------------------------------- |
| string字符串 | 字符串、整数、浮点数         |                                                                      |
| list列表    | 链表，链表上每个结点都包含一个字符串 |                                                                      |
| set无序集合   | 包含字符串的无序集合         |                                                                      |
| hash散列表   | 包含键值对的无序散列表        |                                                                      |
| zset有序集合  |                    | 字符串成员与浮点数分数之间的有序映射；元素的排列顺序由分数的大小决定；包含方法有添加、获取、删除单个元素以及根据分值范围或成员来获取元素 |
### string
```bash
get key
set key value
del key
incr key 将键存储的值+1
decr key
incrby key amount 将键存储的值+amount
decrby key amount
```
### list
```CMD
rpush key value
lpush key value
rpop key
lpop key
lrange key start end 获取列表在给定范围上所有的值
lindex key index 根据索引获取对应值
	-n 代表列表的倒数第n个元素
```
### set
```CMD
sadd key value
scard key 获取集合的成员数
smembers key member 返回集合中的所有成员
sismember key member 判断 member 元素是否是集合 key 的成员
```

### hash
```CMD
hset hash-key sub-key1 value1
hget hash-key key1
hgetall hash-key
hdel hash-key sub-key1
```
有趣的是使用hgetall命令会返回所有的key和value，看起来他们是一个类型的值，但是可以使用命令做映射
### zset
```CMD
zadd zset-key 178 member1 将一个带有分值的成员添加到有序集合中
zrange zset-key 0-1 withccores 根据成员在有序集合中的位置，从有序集合中获取多个元素
zrem zset-key member1 如果给定元素成员存在有序集合中，那么就移除这个元素
```
压缩列表

跳跃表
### HyperLogLogs 基数统计

### Bitmap 位存储
位图数据结构，操作二进制来进行记录，只有0和1两个状态
### geospatial 地理位置
经纬度
### stream
设计出来是为了支持多播可持久化的消息队列，

- 结构
消费组：一个消费组有多个消费者
游标：每个消费组会有一个游标，任意一个消费者读取了消息都会使游标向前移动
消费者的状态变量：记录了当前已被客户端读取的消息，但是还没有ack，如果客户端没有ack，这个变量里面的消息ID会越来越多，一旦某个消息被ack，它就开始减少。
消息ID：消息ID的形式是timestampInMillis-sequence，例如1527846880572-5，它表示当前的消息在毫米时间戳1527846880572时产生，并且是该毫秒内产生的第5条消息。消息ID可以由服务器自动生成，也可以由客户端自己指定，但是形式必须是整数-整数，而且必须是后面加入的消息的ID要大于前面的消息ID。

```bash
XADD stream_name * [key value] #添加消息到末尾
`*`：这是Redis stream的ID前缀，使用`*`告诉Redis使用当前时间作为消息的ID。这个时间通常是一个毫秒级的时间戳。
XADD codehole 1624287359-0 name laoqian age 30

XTRIM #对流进行修建，限制长度
XDEL sream_name info_id #删除特定的消息条目
XLEN stream_name #获取包含的元素数量，即消息长度
XRANGE stream_name - + #获取消息列表，会自动过滤已经删除的消息 -表示最小值，+表示最大值
XREVRANGE #反向获取消息列表，ID从大到小
XGROUP #CREATE 创建消费者组
```

#### 独立消费
没有定义消费组时，可以进行独立消费

```
XREAD #以阻塞或非阻塞方式获取消息列表
XREAD [count number] [block milliseconds] streams stream_name key id
count 可选参数，用于限制返回的消息数量
block 可选参数，用于设置阻塞等待新消息的超时时间（毫秒）。如果设置为 `0`，则表示非阻塞。
id 从哪个消息 ID 开始读取消息。使用特殊值 `$` 可以表示读取最新消息。

xread count 2 streams codehole 0-0 #返回2条消息，从最早的开始
`0`：这是消息ID的时间戳部分，表示时间戳为0，即最早的时间点。
`-0`：这是消息ID的序列号部分，`-0`表示在这个时间戳内的第一个消息。

XREAD STREAMS mystream 1624000000000-0 1625000000000-0
返回1624000000000-0到1625000000000-0所有的消息
```

#### 为什么redis不能代替消息队列？
redis模拟消息队列的方法
1. PUB/SUB，订阅发布模式：无法持久化，如果出现网络断开、redis宕机等，消息会被丢失
2. 基于List LPUSH+BRPOP或者基于Sorted-Set的实现：支持持久化，但不支持多播、分组消费等
#### 消费组消费
```BASH
XGROUP CREATE - 创建消费者组
XREADGROUP GROUP - 读取消费者组中的消息
XACK - 将消息标记为"已处理"
XGROUP SETID - 为消费者组设置新的最后递送消息ID
XGROUP DELCONSUMER - 删除消费者
XGROUP DESTROY - 删除消费者组
XPENDING - 显示待处理消息的相关信息
XCLAIM - 转移消息的归属权
```
#### 信息监控
```bash
XINFO - 查看流和消费者组的相关信息；
XINFO GROUPS - 打印消费者组的信息；
XINFO STREAM - 打印流信息
```

## redis对象与底层数据结构
### 对象机制
https://pdai.tech/md/db/nosql-redis/db-redis-x-redis-object.html
![Pasted image 20240816135946](/attachments/Pasted%20image%2020240816135946.png)
简单说就是由于不同基本类型的底层实现和编码规则不同，所以需要创建的redisObject带有类型信息

- redisObject对象
```c
typedef struct redisObject {
	usigned type:4;
	unsigned encoding:4;//编码方式
	unsigned lru:LRU_BITS;//记录了对象最后一次被命令程序访问的时间
	int refcount;//对象被引用次数的计数
	void *ptr;//指向底层数据结构实例
}


```
- 基于redisObject对象的类型检查
由于不同类型的底层执行不同，所以需要对类型进行检查
![Pasted image 20240824150652](/attachments/Pasted%20image%2020240824150652.png)

- 对象共享
redis一般会把一些常见的值（基本只有字符串对象）放到一个共享对象中，这样可使程序避免了重复分配的麻烦，也节约了一些CPU时间。和字符串常量池很像。

- 对redisObject 进行分配、共享和销毁的机制
每个redisObject结构都带有一个refcount属性，指示这个对象被引用了多少次；
当新创建一个对象时，它的refcount属性被设置为1；
当对一个对象进行共享时，redis将这个对象的refcount加一；
当使用完一个对象后，或者消除对一个对象的引用之后，程序将对象的refcount减一；
当对象的refcount降至0 时，这个RedisObject结构，以及它引用的数据结构的内存都会被释放。
### 底层数据结构

#### 简单动态字符串sds
**simple dynamic string,SDS**:这是一种用于存储二进制数据的一种结构, 具有动态扩容的特点

- 结构
头部 | 数据 | \\0
#### 压缩列表 zip list
特殊编码的双向链表，可以存储字符串或者整数

#### 快表 quick list

#### 字典/哈希表 dict

#### 整数集 int set

#### 跳表 zskip list

## 事务
Redis 的事务机制是一种**批量执行命令的机制**，通过三个核心命令 `MULTI`、`EXEC` 和 `WATCH` 实现，**并不等同于传统数据库事务的 ACID 特性**。

1. MULTI:开启一个事务，会将之后的命令放入队列中，暂不执行。
2. EXEC:提交事务，将事务队列中的所有命令一次性顺序执行。
3. DISCARD:放弃事务，清空事务队列。
4. WATCH key1 key2 ...:在执行 MULTI 前，监视某些 key，若事务期间 key 被其他客户端修改，EXEC 时将失败（即事务被放弃）。

- 满足原子性
- 没有回滚机制
- 命令按顺序执行
- 不像MySQL一样支持if等逻辑判断

### redis事务实现乐观锁解决超卖问题
```java
// 优化后的抢单方法：增强事务一致性和异常处理
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.RedisOperations;
import org.springframework.data.redis.core.SessionCallback;
import org.springframework.data.redis.core.StringRedisTemplate;
import java.util.HashMap;

public class OrderService {
    private final StringRedisTemplate redisTemplate;
    private final OrderDao orderDao;

    public OrderService(StringRedisTemplate redisTemplate, OrderDao orderDao) {
        this.redisTemplate = redisTemplate;
        this.orderDao = orderDao;
    }

    public String acceptNewOrder(long driverId, long orderId) {
        String redisKey = "order#" + orderId;

        // Redis中不存在订单，视为抢单失败
        if (!redisTemplate.hasKey(redisKey)) {
            return "抢单失败";
        }

        // 使用 Redis 事务机制 + 乐观锁保证并发一致性
        Boolean success = (Boolean) redisTemplate.execute(new SessionCallback<Object>() {
            @Override
            public Object execute(RedisOperations operations) throws DataAccessException {
	            //获取新订单记录的version
                operations.watch(redisKey);
                Object currentValue = operations.opsForValue().get(redisKey);
                if (currentValue == null) {
                    operations.unwatch();
                    return false;
                }
				//本地缓存redis
                operations.multi();
                //把新订单缓存的value设置成抢单司机的ID
                operations.opsForValue().set(redisKey, String.valueOf(driverId));
                //执行redis
                return operations.exec() != null;
            }
        });

        if (Boolean.FALSE.equals(success)) {
            return "抢单失败，订单已被他人抢走";
        }

        // 删除 Redis 中订单缓存，防止其他司机再抢
        redisTemplate.delete(redisKey);

        // 持久化订单更新
        HashMap<String, Object> param = new HashMap<>();
        param.put("driverId", driverId);
        param.put("orderId", orderId);

        int rows = orderDao.acceptNewOrder(param);
        if (rows != 1) {
            throw new HxdsException("接单失败，无法更新订单记录");
        }

        return "接单成功";
    }
}

interface OrderDao {
    int acceptNewOrder(HashMap<String, Object> param);
}

class HxdsException extends RuntimeException {
    public HxdsException(String message) {
        super(message);
    }
}
```

## lua脚本
Redis的Lua脚本是一种在Redis服务器内部执行的脚本，它允许用户编写自定义的逻辑并由Redis原子性地执行

优点
1. **原子性操作**：Redis会将整个脚本作为一个整体执行，中间不会被其他请求插入，这有助于避免竞态条件。
2. **降低网络开销**：可以通过脚本的形式一次发送多个请求，减少了网络的时延。
3. **脚本复用**：客户端发送的脚本可以永久存在Redis中，其他客户端可以复用这一脚本，而不需要使用代码完成相同的逻辑

### 适用场景
- **限流（Rate Limiting）**：在高并发场景下，可以使用Lua脚本实现限流功能，比如限制某个IP或用户在一定时间内的请求次数。通过Lua脚本的原子性操作，可以确保在单位时间内的访问次数不超过预设的阈值
-  **防止超卖（Overselling Prevention）**：在秒杀或限量抢购活动中，Lua脚本可以用来防止超卖现象。通过检查库存键的值，并在脚本中进行原子性地减少库存操作，可以确保商品不会被超卖。

### 实战
```lua
local c
c = redis.call('get',KEYS[1])
-- 调用不超过最大值，则直接返回
if c and tonumber(c) > tonumber(ARGV[1]) then
    return c;
end
-- 执行计算器自加
c = redis.call('incr',KEYS[1])
if tonumber(c) == 1 then
-- 从第一次调用开始限流，设置对应键值的过期
    redis.call('expire',KEYS[1],ARGV[2])

end

return c;
```
## 持久化
|        | RDB                                                             | AOF    |
| ------ | --------------------------------------------------------------- | ------ |
| 性能     | 高。RDB在保存时是将内存中的数据生成快照并写入磁盘，这个过程中Redis会fork出一个子进程来处理，避免了对主进程的影响。 | 低      |
| 数据恢复速度 | 快                                                               | 大      |
| 数据完整性  | 好                                                               | 慢      |
| 数据安全性  | 丢数据                                                             | 根据策略决定 |
RDB（快照）

**优点**:
1. **性能高**：RDB在保存时是将内存中的数据生成快照并写入磁盘，这个过程中Redis会fork出一个子进程来处理，避免了对主进程的影响。
2. **恢复速度快**：RDB文件是二进制格式，恢复速度快于AOF。
3. **数据完整性好**：由于是周期性地保存整个内存的数据，所以不会有命令丢失的问题。
**缺点**:
1. **数据安全性低**：如果Redis服务器发生故障，你可能会丢失最后一次快照之后的所有数据。
2. **配置复杂**：需要配置快照的频率和文件大小。

AOF（追加文件）
**优点**:
1. **数据安全性高**：AOF记录每次写操作命令，因此即使Redis服务器崩溃，也只会丢失少量的数据（最后一次命令写入之后的数据）。
2. **易用性**：AOF是默认开启的，配置简单。
**缺点**:
1. **性能开销**：AOF在每次写操作时都要写入文件，可能会引入延迟。
2. **文件体积大**：由于记录了每一个写操作，AOF文件可能会变得非常大。
3. **恢复速度慢**：AOF文件需要重放所有的写操作命令，恢复速度慢于RDB。

默认是AOF
### RDB
redis database 快照
由于redis是基于内存的，如果出现断电的情况会丢失数据，所以需要进行持久化
在指定时间间隔后，将内存中的数据集快照写入数据库 ；在恢复时候，直接读取快照文件，进行数据的恢复 ；
默认情况下， Redis 将数据库快照保存在名字为dump.rdb的二进制文件中。文件名可以在配置文件中进行自定义。
#### 工作原理
在进行 RDB 的时候，redis 的主线程是不会做 io 操作的，主线程会 fork 一个子线程来完成该操作；

1. Redis 调用forks。同时拥有父进程和子进程。
2. 子进程将数据集写入到一个临时 RDB 文件中。
3. 当子进程完成对新 RDB 文件的写入时，Redis 用新 RDB 文件替换原来的 RDB 文件，并删除旧的 RDB 文件。
写时复制
#### 触发机制
手动触发
save命令：阻塞当前Redis服务器，直到RDB过程完成为止，对于内存 比较大的实例会造成长时间**阻塞**，线上环境不建议使用
bgsave命令：Redis进程执行fork操作创建子进程，RDB持久化过程由子 进程负责，完成后自动结束。阻塞只发生在fork阶段，一般时间很短

自动触发：
- redis.conf中配置`save m n`，即在m秒内有n次修改时，自动触发bgsave生成rdb文件；
- 主从复制时，从节点要从主节点进行全量复制时也会触发bgsave操作，生成当时的快照发送到从节点；
- 执行debug reload命令重新加载redis时也会触发bgsave操作；
- 默认情况下执行shutdown命令时，如果没有开启aof持久化，那么也会触发bgsave操作；

#### RDB bgsave是怎么保证数据一致性的？
写时读不可避免的要考虑数据一致性
从fork一个子线程处理RDB快照到完成快照期间，这段时间发生的数据变化会以副本的方式存放在另一个新的内存区域，待快照操作结束后才会同步到原来的内存区域。
（说白了就是在做一份copy，改到一致为止）
#### 生成快照期间，发生服务崩溃怎么办？
如果出现了服务崩溃的情况，将以上一次完整的RDB快照文件作为恢复内存数据的参考。也就是说，在快照操作过程中不能影响上一次的备份数据。Redis服务会在磁盘上创建一个临时文件进行数据操作，待操作成功后才会用这个临时文件替换掉上一次的备份。
#### 快照间隔如何取舍？
全量快照+增量快照
### AOF
append only file 追加文件，先执行命令操作，后计入日志
将所有命令都记录下载，恢复的时候重新执行一遍命令
```
appendonly no
appendfilename "appendonly.aof" 默认文件名
```
#### 工作原理
redis单个写命令可拆分为  执行命令-》aof_buf-》aof文件
1. 命令追加 append：服务器在执行完一个写命令，会以协议格式将被执行的命令追加到服务器的aof_buf缓冲区
2. 文件写入 write
3. 文件同步 sync
## 布隆过滤器
**布隆过滤器（Bloom Filter）** 是一种**空间效率极高的概率型数据结构**，通过哈希函数和位数组（bit array：以二进制位0或1为基本单元存储数据的底层结构，将内存空间划分为连续的“位”来存储信息，每个位仅占用1比特（bit）空间，因此​**​空间效率极高**）实现快速过滤，用于快速判断一个元素是否属于某个集合。它的核心特点是：
- **高效**：查询速度快，时间复杂度为 O(k)，其中 k 是哈希函数的数量。
- **节省空间**：相比传统的哈希表，布隆过滤器占用的内存空间更小。
- **概率性**：存在一定的误判率（False Positive），即可能将不属于集合的元素误判为存在，但不会将属于集合的元素误判为不存在。


## 批量存取

## 异步消息队列

## 延迟队列
## 发布与订阅
处理大量网络IO

## redis事务
事务的本质是一组命令集合

事件机制让Redis能够以非阻塞和高效的方式处理客户端请求和内部任务，这个机制基于Reactor模式

- **文件事件**(file event)：用于处理 Redis 服务器和客户端之间的网络IO。
- **时间事件**(time eveat)：Redis 服务器中的一些操作（比如serverCron函数）需要在给定的时间点执行，而时间事件就是处理这类定时操作的。

## 一致性问题
### 缓存击穿
- 问题来源
用户查询的数据在数据库中不存在，因此缓存中也没有对应的数据。当这个查询请求到达Redis时，Redis发现没有缓存该数据，于是去后端数据库查询，发现数据库中也没有这个数据，然后返回空结果。如果这个不存在的数据被频繁查询，就会对数据库造成压力，因为每次请求都要到数据库去查询，而数据库中又没有这个数据，这就是所谓的“缓存穿透”。

- 解决方案
优化查询策略
1. **空值缓存**：当查询数据库发现数据不存在时，仍然将这个不存在的结果缓存起来，通常设置一个较短的过期时间。这样，下次相同查询条件的请求可以直接在缓存中获取结果，避免了对数据库的查询。
2. **布隆过滤器**：在查询数据库之前，先通过布隆过滤器判断数据是否存在。布隆过滤器是一种空间效率很高的数据结构，可以判断一个元素是否在一个集合中。如果布隆过滤器认为某个元素不存在，那么就可以避免对数据库的查询。
3. **缓存过期策略**：合理设置缓存的过期时间，避免缓存数据过时导致数据库压力。

- 实施方案
互斥锁+缓存过期：

缓存查找
	找到更新缓存
获取互斥锁
数据库查找

### 缓存雪崩
- 问题来源
缓存中数据大批量到过期时间，而查询数据量巨大，引起数据库压力过大甚至死机。

- 解决方案
增大redis的负荷能力（分布），将大批量拆解
### 缓存污染/占满
- 问题来源
缓存中不长被访问到的数据或被访问一次后再也不会被访问到的数据，一直存在在缓存中

- 更新缓存模式
1. 不淘汰：noeviction
2. 对设置了过期时间的数据进行淘汰
3. 全部数据进行淘汰
## 缓存执行策略
这类策略决定​**​如何从缓存中读取数据​**​，核心目标是​**​减少数据库压力​**​并提升响应速度。常见的策略包括：
### ​**​1. 缓存旁路（Cache-Aside）​**​
- ​**​流程​**​：
    1. 读操作：应用先查缓存，命中则返回；未命中则查数据库，并将结果写入缓存。
    2. 写操作：直接更新数据库，然后​**​失效或更新缓存​**​（通常采用失效缓存，避免并发写入导致脏数据）。
- ​**​特点​**​：
    - ​**​灵活性高​**​：应用完全控制缓存逻辑，适合复杂业务场景。
    - ​**​数据不一致风险​**​：若更新数据库后未及时失效缓存，可能读到旧数据
- ​**​适用场景​**​：读多写少、对一致性要求适中的场景（如用户信息查询）。
### ​**​2. 读取穿透（Read-Through）​**​
- ​**​流程​**​：应用仅与缓存交互。若缓存未命中，​**​缓存系统自动从数据库加载数据​**​并写入缓存。
- ​**​特点​**​：
    - ​**​简化应用逻辑​**​：无需应用处理缓存未命中逻辑。
    - ​**​首次延迟高​**​：首次加载需访问数据库，可能影响用户体验。
- ​**​适用场景​**​：数据更新频率低、读一致性要求高的场景（如静态配置数据）。

### ​**​3. 写穿透（Write-Through）​**
侧写缓存​
- ​**​流程​**​：写操作​**​同步更新数据库和缓存​**​。
- ​**​特点​**​：
    - ​**​强一致性​**​：确保缓存与数据库实时一致。
    - ​**​写入延迟高​**​：每次写操作需两次持久化（缓存+数据库）。
- ​**​适用场景​**​：对一致性要求极高（如金融交易系统）。

### ​**​2. 写回（Write-Back）​**​
- ​**​流程​**​：写操作​**​仅更新缓存​**​，异步批量写入数据库。
- ​**​特点​**​：
    - ​**​高吞吐量​**​：适合写入密集型场景（如日志收集）。
    - ​**​数据丢失风险​**​：若缓存故障，未落盘数据可能丢失。
## 一致性解决方案

### ​**​1. 延迟双删（Cache-Aside变种）​**
延迟到（数据库更新完成后）再二次删除缓存​
- ​**​流程​**​：
    1. 先失效缓存 → 更新数据库 → 再次失效缓存（应对并发读导致的脏数据）。
- ​**​特点​**​：
    - ​**​降低不一致窗口期​**​：需结合消息队列或异步任务实现。

### 2.监听并读取binlog异步删除缓存
## redis集群

### 主从复制
- 配置多节点集群
- 从主节点向从节点传输数据


### 哨兵模式
通过发送命令，让redis服务器返回监控其运行状态，包括主服务器和从服务器
当哨兵检测到master宕机，会自动将slave切换为master，然后通过发布订阅模式

- 单哨兵
- 多哨兵
### cluster模式
最少6节点（3主3从）

## 连接池
| 比较项             | Lettuce                   | Jedis                   |
| --------------- | ------------------------- | ----------------------- |
| **线程模型**        | 异步 + 响应式 + 非阻塞（Netty 实现）  | 同步 + 阻塞                 |
| **线程安全**        | 是，多个线程可共用一个连接实例           | 否，每个线程需独立连接或使用连接池       |
| **集群/哨兵支持**     | 支持更完善，主流项目优先支持            | 支持但对主从切换恢复不如 Lettuce 稳定 |
| **性能表现**        | 更适合高并发、大量连接的环境            | 单线程连接较多时容易成为瓶颈          |
| **Spring 默认支持** |  Spring Boot 默认集成 Lettuce | 需额外配置连接工厂               |
## Redission
分布式锁
### 可重入锁
### 锁重试
当一个线程尝试获取锁但失败时，Redisson不会立即返回失败，而是会进入一个重试流程。这个流程的核心逻辑如下：
- **首次尝试获取锁**：线程首先尝试获取锁，如果成功，则直接返回。如果失败，会计算剩余的等待时间。
- **订阅锁释放通知**：如果首次获取锁失败，线程会订阅锁释放的通知。一旦锁被释放，Redisson会通过Pub/Sub机制通知所有订阅者。
- **等待锁释放**：线程进入等待状态，等待锁释放的通知。等待时间是动态调整的，基于锁的剩余过期时间和线程的最大等待时间。
- **重试获取锁**：一旦收到锁释放的通知，线程会再次尝试获取锁。如果成功，则返回；如果失败，则重复上述过程，直到超过最大等待时间。
### 看门狗watchDog机制
看门狗机制的工作原理
1. **自动续期**：
    - 当一个线程成功获取分布式锁后，Redisson会为该锁设置一个初始的有效期（例如30秒）。
    - 一旦锁被持有，Redisson的看门狗机制会启动一个后台线程，定期（通常是锁有效期的一半时间）发送命令给Redis，以自动延长锁的过期时间。
    - 这样，只要持有锁的线程仍在运行且未显式释放锁，锁的有效期将被持续延长，防止锁过期导致其他线程误以为锁已经释放。
2. **锁释放**：
    - 当持有锁的线程完成其任务后，应该显式地调用`unlock`方法释放锁。
    - 释放锁后，看门狗将停止续期，不再对锁的有效期进行管理。
3. **异常情况处理**：
    - 如果持有锁的线程因为异常或其他原因终止，看门狗不会再续期锁的有效期，锁将在其原始有效期到期后自动释放，避免死锁的发生。
### 多重锁
`MultiLock`是一种联锁机制，允许将多个锁组合在一起，只有当所有锁都成功获取时，才认为加锁操作成功。这种方式可以有效解决在Redis主从架构中，因主节点故障导致锁信息丢失的问题。
2. **加锁过程**
- **锁集合**：`MultiLock`将多个锁对象存储在一个集合中。
- **尝试加锁**：
    - 每个锁都会尝试获取锁，加锁过程是并行的。
    - 如果所有锁都成功获取，则认为加锁成功。
    - 如果任何一个锁加锁失败，则会释放已经获取的所有锁，并重新尝试加锁。
- **超时机制**：加锁操作有一个总超时时间，通常是锁的数量乘以1500毫秒。如果在超时时间内未能成功获取所有锁，则加锁失败。

3. **解锁过程**
- **逐个解锁**：在`MultiLock`中释放锁时，会依次调用集合中每个锁的`unlock`方法。
- **同步等待**：解锁操作是同步的，只有所有锁都释放完毕后，才会返回。

4. **主从一致性问题的解决**
在Redis主从架构中，主节点将锁信息同步到从节点时可能会出现延迟。如果主节点在锁信息同步完成前宕机，新的主节点可能没有锁信息，导致锁丢失。`MultiLock`通过在多个独立的Redis节点上加锁，确保只有所有节点都成功加锁后才认为加锁成功，从而避免了主从一致性问题。
## question
### CPU飙高
1. 复杂命令导致：keys, hgetall, mget等

2. 热key
部分key的访问显著的超越了其他key

3. 大value数据

4. 频繁建立短链接
5. 正在进行AOF落盘
### 实现幂等
幂等性（Idempotent）是指一次请求和多次请求的结果是一样的，不会因为重复操作而产生副作用。

使用 Redis 的 **SETNX**（Set if Not Exists）命令或者原子指令 `SET key value NX EX 秒数` 来标记某个请求是否已经处理。

1. 使用请求唯一标识 + Redis SETNX

2. 结合 Lua 脚本实现原子性控制
```
-- Lua 脚本
if redis.call("SETNX", KEYS[1], ARGV[1]) == 1 then
    redis.call("EXPIRE", KEYS[1], ARGV[2])
    return 1
else
    return 0
end
```
3. 幂等 Token 机制（防止重复提交）
	 - 前端请求页面时，后端生成一个唯一 Token 存入 Redis 和页面
	- 用户提交表单时携带 Token
	- 后端验证 Token 是否存在，并立即删除它
	- 若存在：处理请求；否则：提示重复提交
```
// 生成 token
String token = UUID.randomUUID().toString();
redis.set(token, "1", 5, TimeUnit.MINUTES);
return token;

// 校验 token
if (redis.del(token) == 1) {
    // 处理请求
} else {
    // 重复提交
}

```
### 实现分布式锁
利用 Redis 的原子操作 `SET key value NX EX` 实现加锁。

加锁
```java
String key = "lock:order:123";
String value = UUID.randomUUID().toString(); // 唯一标识
boolean success = redisTemplate.opsForValue().setIfAbsent(key, value, 10, TimeUnit.SECONDS);

if (success) {
    // 获取锁成功，执行业务逻辑
} else {
    // 获取锁失败，稍后重试或返回
}
```
释放锁
```JAVA
String script =
    "if redis.call('get', KEYS[1]) == ARGV[1] then " +
    "  return redis.call('del', KEYS[1]) " +
    "else " +
    "  return 0 " +
    "end";

redisTemplate.execute(
    new DefaultRedisScript<>(script, Long.class),
    Collections.singletonList(key),
    value
);
```

# Oracle
## 问题
### 链接找不到SID任务名
```SQL
select INSTANCE_NAME from v$instance;
```
## 分析
### Execution Plan
#### 创建一个表来存储执行计划
```SQL
-- 创建默认的执行计划表
CREATE TABLE my_plan_table AS SELECT * FROM table(dbms_xplan.display(NULL, NULL, 'BASIC'));
```
#### 设置执行计划
```SQL
EXPLAIN PLAN FOR
WITH info AS (
    SELECT "work_order_id", COUNT("tray_no") AS "tray_no_num" 
    FROM NW_CENTER_SN_INFO 
    WHERE "tray_no" IS NOT NULL
    GROUP BY "work_order_id"
)
SELECT 
    work."STANDARD_MODEL" AS "产品大类",
    detail."station_name" AS "测试工序",
    SUM(DECODE(UPPER(detail."test_result"), 'XXXX', 0, 1)) AS "测试数量",
    info."tray_no_num" AS "包装数量",
    SUM(DECODE(UPPER(detail."test_result"), 'PASS', 1, 0)) AS "PASS数量",
    SUM(DECODE(UPPER(detail."test_result"), 'PASS', DECODE(detail."test_total_times", '1', 1, 0), 0)) AS "一次PASS数量",
    ROUND(SUM(DECODE(UPPER(detail."test_result"), 'PASS', DECODE(detail."test_total_times", '1', 1, 0), 0)) / 
    NULLIF(SUM(DECODE(UPPER(detail."test_result"), 'XXXX', 0, 1)), 0), 4) * 100 AS "一次直通率%",
    SUM(DECODE(UPPER(detail."test_result"), 'FAIL', 1, 0)) AS "FAIL数量",
    ROUND(SUM(DECODE(UPPER(detail."test_result"), 'FAIL', 1, 0)) / 
    NULLIF(SUM(DECODE(UPPER(detail."test_result"), 'XXXX', 0, 1)), 0), 4) * 100 AS "不良率%",
    TO_DATE('2023-01-01 00:00:00', 'YYYY-MM-DD HH24:MI:SS') AS "测试时间"
FROM NW_CENTER_WORK_ORDER work
JOIN NW_CENTER_STATION_DETAIL detail 
    ON work."work_order_id" = detail."work_order_id" 
    AND detail."test_start_time" BETWEEN TO_DATE('2024-09-28 00:00:00', 'YYYY-MM-DD HH24:MI:SS') 
    AND TO_DATE('2024-10-01 00:00:00', 'YYYY-MM-DD HH24:MI:SS')
    AND detail."station_name" = '模组写号'
JOIN info ON info."work_order_id" = work."work_order_id"
GROUP BY work."STANDARD_MODEL", detail."station_name", info."tray_no_num";
```
#### 执行Explain Plan
```SQL
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);

-- 更详细的执行计划
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY('my_plan_table', NULL, 'ALL'));
```
#### 分析结果

![Pasted image 20241104161512](/attachments/Pasted%20image%2020241104161512.png)
- **Id**：操作的唯一标识符，通常用于表示操作的层级结构。数字越小表示操作越早执行。带\*表示该操作是一个过滤器或连接条件，而不是一个独立操作
- **Operation**：具体执行的操作类型，比如 `SELECT STATEMENT`、`HASH JOIN`、`TABLE ACCESS FULL` 等。
- **Name**：操作所涉及的对象名称，如表名、索引名等。
- **Rows**：Oracle 预计返回的行数，给出一个粗略的估计。
- **Bytes**：预计处理的字节数。
- **Cost**：执行此操作的预估成本，通常是基于 I/O 和 CPU 时间的综合估算。
- **Time**：预计的执行时间

Predicate Information 提供额外关于过滤条件的信息

## 游标变量
游标变量是在PL/SQL中用来处理查询结果集的一种特殊类型的变量。它可以被认为是一个指针，用来指向查询结果集中的当前行，并且可以通过对游标变量的操作来访问和处理这些行。
## 自定义函数
```sql
create or replace function 函数名(parm1 模式 类型)
return 返回值类型
as
变量1 变量类型;
begin
	content
end 函数名
```
参数模式（默认为in）
1. in：只读模式, 在函数中, 参数的值只能被引用, 不能被改变
2. out：只写模式, 只能被赋值, 不能被引用
3. in out：可读可写

as定义了局部变量

### 循环控制
LOOP
### 条件控制


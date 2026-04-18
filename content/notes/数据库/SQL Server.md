# SQL Server

## 问题
### jdbc连接出错
```

```
https://yafeiz.com/2021/08/28/The%20server%20selected%20protocol%20version%20TLS10%20is%20not%20accepted%20by%20client%20preferences%20[TLS12]/
## 注意事项
SQL server中单引号和双引号有区别。很多地方使用双引号会报错
直接执行SQL，对单引号转义的方法为
```sql
EXEC sp_GetRecordsFromSupplierImportOA ' 1 = 1  and Header.ProcessFolio LIKE ''%-339352''',1,1, 1, 1
```
但是如果在后端动态添加条件语句，则不需要对单引号进行转义
```c#
if (!string.IsNullOrWhiteSpace(processInstanceNumber))
{
    whereSql = whereSql + string.Format(" and Header.ProcessFolio LIKE '%-{0}'",processInstanceNumber);
}
```
## 窗口函数
窗口函数是一类特殊的 SQL 函数，它能在查询结果集的特定窗口（一组行）上执行计算，而不是整个数据集。窗口函数通常与 `OVER` 关键字一起使用，用于定义计算的范围。
### over

## 聚合函数
聚合函数用于对整个数据集执行计算，并返回一个单一的结果
### 类型转换
- cast
```
SELECT CAST(YourColumnName AS FLOAT) AS NewColumnName FROM YourTableName;
```
- convert
```
SELECT CONVERT(FLOAT, YourColumnName) AS NewColumnName FROM YourTableName;
```

## 事务
事务是单个工作单元。 如果某一事务成功，则在该事务中进行的所有数据修改均会提交，成为数据库中的永久组成部分。 如果事务遇到错误且必须取消或回滚，则所有数据修改均被清除。
### 类型
显示事务：每个事务均以 BEGIN TRANSACTION 语句显式开始，以 COMMIT 或 ROLLBACK 语句显式结束。

隐式事务：在前一个事务完成时新事务隐式启动，但每个事务仍以 COMMIT 或 ROLLBACK 语句显式完成。

自动提交事务：SQL server的默认方式，每条单独的SQL语句被视为一条事务

### 基本用法
```SQL
use StudentManager
go
declare @errorSum int
set @errorSum=0
begin transaction #开始事务
    begin
    。。。update/insert/delete语句
    update CardAccount set CurrentMoney = CurrentMoney-1000 where StudentId = 100001
    set @errorSum=@errorSum+@@ERROR
    update CardAccount set CurrentMoney = CurrentMoney+1000 where StudentId=100002
    set @errorSum=@errorSum+@@ERROR
        if(@errorSum>0)
            rollback transaction #回滚事务
        else
            commit transaction #提交事务
    end
go
```

### 事务隔离级别
在并发执行的多个事务之间，数据库管理系统为了保证数据的一致性和事务的隔离性所采取的一系列措施
1. 读未提交（Read Uncommitted）：最低的隔离级别，允许一个事务读取另一个事务尚未提交的数据。这可能导致脏读（读取到未提交的数据）、不可重复读和幻读问题。
2. 读已提交（Read Committed）：允许事务只能读取已经提交的数据，避免了脏读。但是在同一事务中，两次读取同样的数据可能会得到不同的结果，因为其他事务可能会在事务执行期间提交新的数据。
3. 可重复度（Repeatable Read）：在一个事务中，保证多次读取同一数据时得到相同的结果，即使其他事务对该数据进行了修改或插入操作。但是在该隔离级别下，仍然可能出现幻读问题。
4. 串行化（Serializable）：最高的隔离级别，通过对事务进行串行化来避免并发问题。它可以防止脏读、不可重复读和幻读，但是会对数据库的并发性能产生较大影响。
## 存储过程
https://www.cnblogs.com/selene/p/4483612.html
### 创建
```SQL
CREATE PROCEDURE GetPagedData
(
    @PageNumber INT,
    @PageSize INT
)
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @Offset INT, @Rows INT;
    SET @Offset = (@PageNumber - 1) * @PageSize;
    SET @Rows = @PageSize;
    SELECT *
    FROM YourTable
    ORDER BY YourColumn
    OFFSET @Offset ROWS FETCH NEXT @Rows ROWS ONLY;
END;
```
```sql
create procedure sp_GetAllRecordsFromSupplierImportOA
(
   @SQLwhere nvarchar(3000), --查询条件
   @TotalPage int output, --总页数输出
   @TotalCount int output, --总记录数输出
   @PageSize int, --单页大小
   @pageIndex int --起始下标

	wheresql中
	--流程主题
	--流程实例编号 支持模糊查询
	--发起人 支持模糊查询
	--发起时间
	--状态
)
as
begin
   declare @SqlText nvarchar(max) --声明返回值
   根据formid查content和header，只差状态
   由FlowSerialNo查到对应的Folio，再"流程名-Folio"查到对应的状态
   状态查表Status
   set @SqlText=N'
   select * 
   from [aZaaS.Framework].[dbo].[ProcessFormHeader]
   join on [aZaaS.Framework].[dbo].[]' + @SQLwhere + ''
   set @TotalCount = 1
   set @TotalPage = 1
exec sp_GetAllRecordsFromSupplierImportOA @SqlText --执行创建的存储过程并指定返回值
end;
```

### 运行
在使用刚创建的存储过程前，要先声明存储过程中所需要的参数
```SQL
DECLARE @SQLwhere NVARCHAR(3000)
SET @SQLwhere = ''

DECLARE @TotalPage INT
DECLARE @TotalCount INT
DECLARE @PageSize INT = 10  -- 设置你需要的单页大小
DECLARE @PageIndex INT = 1  -- 设置你需要的起始下标

-- 执行存储过程
EXECUTE sp_GetRecordsFromSealedSample @SQLwhere, @TotalPage OUTPUT, @TotalCount OUTPUT, @PageSize, @PageIndex;

-- 查看输出结果
SELECT @TotalPage AS TotalPage, @TotalCount AS TotalCount;
```
### 删除
```sql
DROP PROCEDURE sp_GetProductRequirManageCountList;
```

## 记录 record
定义一个符合数据类型，通常用于返回复杂结构
```ORACLE
DECLARE
    TYPE EmployeeRecord IS RECORD (
        employee_id NUMBER,
        employee_name VARCHAR2(100),
        department_id NUMBER
    );

DECLARE
    emp_info EmployeeRecord;

emp_info.employee_id := 1001;
emp_info.employee_name := 'John Doe';
emp_info.department_id := 10;

```


## 分页查询

## 临时视图、表、表变量
|        | 存在方式 | 生命周期 | 效率 | 在存储过程使用时 |
| ------ | -------- | -------- | ---- | ---------------- |
| 临时表 | 磁盘     | sql服务存在期间     |   2   |     高             |
| 视图   | 内存     | 不删除一直存在      |   3速度最慢但是节省I/O操作   |  一般|                |
| 表变量 | 内存     |          |   1      |                  |
```sql
create view ##[view_name] as [select expression] --视图
create table #[table_name] (coluns...) --临时表，仅在当前数据库连接可见
declare @tmp table --声明表变量


```

## 测试SQL语句执行时间


## 索引

|                     | 简介                           |
| ------------------- | ---------------------------- |
| 唯一索引(UNIQUE)        | 每一行的索引值都是唯一的                 |
| 主键索引                | 当创建表指定的主键列，会自动创建主键索引         |
| 聚集索引(CLUSTERED)     | 类似拼音查找，聚集索引在物理上是连续的          |
| 非聚集索引(NONCLUSTERED) | 类似首部查找，非聚集索引逻辑上是连续的，物理上是不连续的 |

## CDC(Change Data Capture)

## 触发器
```sql
CREATE TRIGGER tr_DeleteFromSupplierImportOA
ON [K2].[ServerLog].[ProcInst] -- 指定触发器作用的表
AFTER INSERT -- 触发时机，可以根据需要更改为其他时机
AS
BEGIN
    SET NOCOUNT ON;
    -- 在这里编写触发器的逻辑
    IF EXISTS (
        SELECT 1
        FROM inserted
        WHERE [PorcessFolio] = '%供应商导入审批流程%'
    )
    BEGIN
        DELETE FROM [aZaaS.Framework].[dbo].[SupplierImportOA]
    END;
END;
```

## 对json字段值进行条件判断
2012支持对XML进行查询

## 查询
### 通配符
- '\%'  匹配任意字符
- "\_" 匹配任意单个字符
- ”\[\]"   指定字符集合


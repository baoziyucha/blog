# 递归转化为非递归
# KMP
https://zq99299.github.io/dsalg-tutorial/dsalg-java-hsp/14/04.html#%E9%83%A8%E5%88%86%E5%8C%B9%E9%85%8D%E8%A1%A8%E6%98%AF%E5%A6%82%E4%BD%95%E4%BA%A7%E7%94%9F%E7%9A%84
类似编译原理中的自动机
待匹配串s：ABCDABE ....
匹配串t：    ABCDABD
最基础的字串匹配，如果0位置相等，判断1位置，迭代判断完字串。当判断到E时，出现不匹配的情况，如果是最基础的情况，再从B开始判断。。
1.该回退到哪里？部分匹配表i位置的值=i位置以前的字串最长相同前缀和后缀的长度。也就是第一个A和第二个A之间不必再次判断了，直接从最长后缀的首位开始判断，那么 移动位数=已匹配的字符串数 - 部分匹配表的当前值
2.这里还存在递归关系。对于部分匹配表next，next[i]<=next[i+1]
for i in t.lenth; j 已出现的相同前后缀长度
next[0]=0, if next[i] == next[j], t[j] = 最长相同前缀最后一个字符


## 部分匹配
1. **填充pi数组**：填充pi数组的过程是一个动态规划的过程。对于每个索引i，我们尝试找到最长的相同前缀和后缀。这个过程可以分为两种情况：
    
    - **情况1**：如果当前字符P[i]与前面的某个字符P[pi[i-1]]匹配，那么我们可以尝试增加匹配的长度。具体来说，如果P[i] == P[pi[i-1] + 1]，那么我们可以将pi[i]设置为pi[i-1] + 1。这是因为P[0...pi[i-1]]是P[0...i-1]的后缀，如果P[i]与P[pi[i-1] + 1]匹配，那么P[0...pi[i]]就是P[0...i]的后缀。
    - **情况2**：如果P[i]不与P[pi[i-1]]匹配，我们需要找到一个j，使得j = pi[j-1]，并且P[j]不等于P[i]。这里的j是pi数组的一个有效索引，它表示在P[0...i-1]中，最长的相同前缀和后缀的长度。我们需要找到一个j，使得P[0...j-1]是P[0...i-1]的后缀，并且P[i]不等于P[j]。这样，我们可以将pi[i]设置为j。
pi[i-1]是P[0..i-1]的最长相同前后缀字串长度

next[] 部分匹配表
char[] t 匹配字符
t中的后缀相同字串可能会变，但前缀一定是t[0...i]
```JAVA
int[] build(Char[] s){
	int j = 0;//当前最长相同前后缀长度
	int[] next = new int[s.length()];//部分匹配表数组
	for (int i=1;i<s.length();i++){//元素个数为1时没有前后字串
		if (s[i] == s[j]){
			//当前字符 == 当前最长相同前后缀子串的最后一个字符
			j++
			next[i] = j;
		}else{
			//需要找到它的最小字串
			while (j > 0 && s[i] != s[j]){
				j--;
			}
			next[i] = j;
		}
	}
	return next;
}
```

## 搜索子串

```java
int confirmLen = 0;
public boolean isSubsequence(String s, String t) {
	build();
	for (int i=0;i<s.length();i++){
		if (s[i] == t[confirmLen]){
			confirmLen++;
		}else{
			//根据部分匹配表，i移位
			i += (t.length() - next[confirmLen]);
			confirmLen = 0;
		}
		if (confirmLen == t.length()){
			return true;
		}
	}
	return false;
}

int confirmLen = 0;//已匹配子串长度
public boolean isSubsequence(String s, String t) {
	for(int i=0;i<s.length;i++){
		int ti = 0;
		while (ti < t.length){
			if (t[ti] == s[i]){
				ti++;
			}else{
				int move = confirmLen - next[ti - 1];
				i += move;
			}
		}
		return true;
	}
}
```

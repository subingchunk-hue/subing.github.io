---
title: Codeforces Round 1112整理
date: 2025-07-27 9:00:00
categories: [codeforce竞赛]
tags: [codeforce竞赛, 编程, 竞赛]
---

[题目列表](https://codeforces.com/contest/2250)

### A. Threshold Movement

**位置移动类**

题目描述：给定 $n+2$ 个位置（$0$ 到 $n+1$），其中 $1$ 到 $n$ 位置上初始各有权值为 $w_i$ 的元素，两端为空。选定整数 $k$ 后所有元素同时移动：若 $w_i < k$ 移到 $i-1$，若 $w_i > k$ 移到 $i+1$，若 $w_i = k$ 则失败。判断是否存在一个完美整数 $k$，使得移动不失败且最终 $1$ 到 $n$ 每个位置恰好包含一个元素。

思路：

```c++
#include <bits/stdc++.h>
using namespace std;
 
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> w(n + 1);
        for (int i = 1; i <= n; ++i) cin >> w[i];
        set<int> candidates;
        int mn = *min_element(w.begin() + 1, w.end());
        int mx = *max_element(w.begin() + 1, w.end());
        candidates.insert(mn - 1);
        candidates.insert(mx + 1);
        for (int i = 1; i <= n; ++i) {
            candidates.insert(w[i] - 1);
            candidates.insert(w[i] + 1);
        }
 
        bool ok = false;
        for (int k : candidates) {
            bool equal = false;
            for (int i = 1; i <= n; ++i) {
                if (w[i] == k) {
                    equal = true;
                    break;
                }
            }
            if (equal) continue;
            vector<int> cnt(n + 2, 0); 
            bool fail = false;
            for (int i = 1; i <= n; ++i) {
                int pos;
                if (w[i] < k) pos = i - 1;
                else pos = i + 1;
 
                if (pos < 1 || pos > n) {
                    fail = true;
                    break;
                }
                cnt[pos]++;
            }
            if (fail) continue;
 
            bool good = true;
            for (int i = 1; i <= n; ++i) {
                if (cnt[i] != 1) {
                    good = false;
                    break;
                }
            }
            if (good) {
                ok = true;
                break;
            }
        }
        cout << (ok ? "YES" : "NO") << '\n';
    }
    return 0;
}
```

### B. String Construction

**构造题**：建立段的概念，如果存在相邻相同字符对要立刻反应到连续段数，段与段之间必然是字符交替的。先满足结构（段数）再调整数量，同时必须注意边界和 特判。

题目描述：给定整数 $n$ 和 $k$，要求构造一个长度为 $n$ 的二进制串，满足 `'0'` 和 `'1'` 的数量差最多为 $1$，且恰好有 $k$ 个相邻相等的字符对（即 $s_i = s_{i+1}$）。无解时输出 `-1`。

思路：

```c++
#include <iostream>
#include <string>
#include <vector>
using namespace std;
 
int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
 
        if (k == n - 1) {
            cout << -1 << '\n';
            continue;
        }
 
        int seg = n - k;       
        int cnt0 = n / 2;      
        int cnt1 = n - cnt0;     
 
        char first;
        int s0;  
        if (seg % 2 == 0) {
            first = '0';
            s0 = seg / 2;
        } else {
            if (cnt0 >= cnt1) {
                first = '0';
                s0 = (seg + 1) / 2;
            } else {
                first = '1';
                s0 = seg / 2;
            }
        }
        int s1 = seg - s0;      
 
        int extra0 = cnt0 - s0; 
        int extra1 = cnt1 - s1;
 
        int first0_idx = -1, first1_idx = -1;
        char cur = first;
        for (int i = 0; i < seg; ++i) {
            if (cur == '0' && first0_idx == -1) first0_idx = i;
            if (cur == '1' && first1_idx == -1) first1_idx = i;
            cur = (cur == '0') ? '1' : '0';
        }
 
        vector<int> lens(seg, 1);
        if (first0_idx != -1) lens[first0_idx] += extra0;
        if (first1_idx != -1) lens[first1_idx] += extra1;
 
        string ans;
        cur = first;
        for (int i = 0; i < seg; ++i) {
            ans.append(lens[i], cur);
            cur = (cur == '0') ? '1' : '0';
        }
 
        cout << ans << '\n';
    }
    return 0;
}
```

### C. Rank Subsequence

题目描述：给定 $n$ 个元素，每个元素有左 rank 限制范围 $[l_i, r_i]$ 和右 rank 限制范围 $[u_i, v_i]$。求从中选择一个子序列（长度为 $m$），使得留在子序列中的每个元素在子序列中的左 rank 和右 rank 都不在其对应的限制区间内。求最大可能的子序列长度 $m$。

思路：

```c++
#include <bits/stdc++.h>
using namespace std;
 
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
 
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> l(n+1), r(n+1), u(n+1), v(n+1);
        for (int i = 1; i <= n; ++i) {
            cin >> l[i] >> r[i] >> u[i] >> v[i];
        }
 
        int ans = 0;
        for (int m = 1; m <= n; m++) {
            int pos = 1; 
            for (int i = 1; i <= n && pos <= m; i++) {
                if (pos < l[i] || pos > r[i]) {        
                    int rightRank = m - pos + 1;
                    if (rightRank < u[i] || rightRank > v[i]) { 
                        pos++;  
                    }
                }
            }
            if (pos > m) {
                ans = m;  
            }
        }
        cout << ans << '\n';
    }
    return 0;
}
```

### D. Permutation Cuts

笛卡尔树 / 分治结构 + 计数 DP

题目描述：给定长度为 $n-1$ 的数组 $a$，要求统计长度为 $n$ 的排列 $p$ 的个数，使得每个切分位置 $i$ 的 $v_i = \min(\max_{1 \le j \le i} p_j, \max_{i+1 \le j \le n} p_j)$ 等于 $a_i$。输出答案对 $998244353$ 取模。

思路：

```c++
#include <bits/stdc++.h>
using namespace std;
const int N = 1000000;
const int mod = 998244353;
int n;
int a[N + 10], vis[N + 10];
bool pre[N + 10], suf[N + 10];

void work() {
    cin >> n;
    for (int i = 1; i < n; ++i) cin >> a[i];
    a[n] = 0;

    // 规则 1：如果 a[i] 中出现了 n，说明无解，输出 0
    for (int i = 1; i < n; ++i) {
        if (a[i] != n) continue;
        cout << 0 << '\n';
        return;
    }

    // 预处理：pre[i] 表示从头到 i 是否单调不降
    pre[0] = 1;
    for (int i = 1; i < n; ++i) pre[i] = pre[i - 1] && a[i] >= a[i - 1];
    
    // 预处理：suf[i] 表示从 i 到尾部是否单调不增
    suf[n] = 1;
    for (int i = n - 1; i >= 1; --i) suf[i] = suf[i + 1] && a[i] >= a[i + 1];

    long long ans = 0;
    // 枚举每一个可能的切割分界点 cut
    for (int cut = 0; cut < n; ++cut) {
        // 检查左边是否非递减，右边是否非递增
        if (!pre[cut] || !suf[cut + 1]) continue;
        // 相邻相等的点不能作为内部边界
        if (cut > 0 && cut < n - 1 && a[cut] == a[cut + 1]) continue;

        // 提取左半部分和右半部分
        vector<int> l, r;
        for (int i = 1; i <= cut; ++i) l.push_back(a[i]);
        for (int i = cut + 1; i < n; ++i) r.push_back(a[i]);
        reverse(r.begin(), r.end()); // 右半部分反转，方便双指针归并

        // 初始化归并计数变量
        memset(vis, 0, sizeof(int) * (n + 1));
        int x = 0, y = 0, used = 0;
        long long ways = 1;

        // 双指针归并左右两个有序序列
        while (x < (int)l.size() || y < (int)r.size()) {
            int w;
            if (x == (int)l.size()) w = r[y++];
            else if (y == (int)r.size()) w = l[x++];
            else if (l[x] < r[y]) w = l[x++];
            else if (l[x] > r[y]) w = r[y++];
            else {
                // 如果左右两边同时出现了相同且不合法的冲突值，方案数为 0
                cout << 0 << '\n';
                return;
            }

            // 核心计数逻辑
            if (!vis[w]) {
                vis[w] = 1; // 第一次出现，数值被强制固定为 w
            } else if (w < used) {
                ways = 0;   // 如果需要的数比已经用掉的还小，矛盾，方案数为 0
            } else {
                ways = ways * (w - used) % mod; // 重复出现，乘上可选的自由度
            }
            ++used; // 已使用的数字个数 +1
        }

        ans = (ans + ways) % mod; // 累加当前 cut 的合法方案数
    }

    cout << ans % mod << '\n';
}

int main() {
    ios::sync_with_stdio(0); cin.tie(0); cout.tie(0);
    int T; cin >> T;
    while (T--) work();
    return 0;
}
```

### E. Double-Rift Dial

圆盘序列 + 区间合并

题目描述：一个长度为 $n$ 的排列 $p$ 写在圆盘上，选择一个起点 $s$ 顺时针读一圈得到序列 $q$。要求对于 $q$ 的任意非空前缀，其构成的数值集合 $S$ 的连续整数段（blocks）数量最多为 $2$。求有多少个合法的起点 $s$。

思路：

```c++
#include <bits/stdc++.h>
using namespace std;

const int N = 200000;
const int inf = 1000000000;
int n;
int p[N + 10], last[N + 10];
int mx[4 * N + 10], lazy[4 * N + 10];

void apply(int u, int v) {
	mx[u] += v;
	lazy[u] += v;
}

void push(int u) {
	if (!lazy[u]) return;
	apply(u << 1, lazy[u]);
	apply(u << 1 | 1, lazy[u]);
	lazy[u] = 0;
}

void add(int u, int l, int r, int ql, int qr, int v) {
	if (ql <= l && r <= qr) {
		apply(u, v);
		return;
	}

	push(u);
	int mid = (l + r) >> 1;
	if (ql <= mid) add(u << 1, l, mid, ql, qr, v);
	if (qr > mid) add(u << 1 | 1, mid + 1, r, ql, qr, v);
	mx[u] = max(mx[u << 1], mx[u << 1 | 1]);
}

void add(int l, int r, int v) {
	if (l <= r) add(1, 1, n, l, r, v);
}

int find_bad(int u, int l, int r) {
	if (l == r) return l;

	push(u);
	int mid = (l + r) >> 1;
	if (mx[u << 1] > 2) return find_bad(u << 1, l, mid);
	return find_bad(u << 1 | 1, mid + 1, r);
}

void del(int u, int l, int r, int x) {
	if (l == r) {
		mx[u] = -inf;
		lazy[u] = 0;
		return;
	}

	push(u);
	int mid = (l + r) >> 1;
	if (x <= mid) del(u << 1, l, mid, x);
	else del(u << 1 | 1, mid + 1, r, x);
	mx[u] = max(mx[u << 1], mx[u << 1 | 1]);
}

void work() {
	cin >> n;
	for (int i = 1; i <= n; ++i) cin >> p[i];

	memset(last, 0, sizeof(int) * (n + 2));
	memset(mx, 0, sizeof(int) * (4 * n + 5));
	memset(lazy, 0, sizeof(int) * (4 * n + 5));

	int ans = n;
	for (int r = 1; r < 2 * n; ++r) {
		int L = max(1, r - n + 1), R = min(r, n);
		int x = p[(r - 1) % n + 1];

		add(L, R, 1);
		if (x > 1 && last[x - 1] >= L) add(L, min(R, last[x - 1]), -1);
		if (x < n && last[x + 1] >= L) add(L, min(R, last[x + 1]), -1);
		last[x] = r;

		while (mx[1] > 2) {
			int x = find_bad(1, 1, n);
			del(1, 1, n, x);
			--ans;
		}
	}

	cout << ans << '\n';
}

int main() {
	ios::sync_with_stdio(0); cin.tie(0); cout.tie(0);

	int T; cin >> T;
	while (T--) work();

	return 0;
}
```

### F. Xor Permutation Matrix

矩阵构造 + 异或代数性质

题目描述：给定整数 $n$ 和 $x$。构造一个 $n \times n$ 的矩阵 $A$，满足：元素范围在 $[0, n-1]$，每一行和每一列都是 $0$ 到 $n-1$ 的排列（Latin Square），且任意相邻 $2 \times 2$ 子方格的四角异或和恒等于 $x$。若无解输出 `-1`。

思路：

```c++
#include <bits/stdc++.h>
using namespace std;

const int N = 2500;
int n, x;
int vis[N + 10], in_o[N + 10], e[N + 10], o[N + 10], a[N + 10];
pair<int, int> p[N + 10];

// 检查 n 是否为 2 的幂
bool check(int v) {
    return (v & (v - 1)) == 0;
}

void work() {
    cin >> n >> x;

    // 无解判定：n 不是 2 的幂，或者当 n = 2 且 x > 0 时无解
    if (!check(n) || (x && n < 4)) {
        cout << -1 << '\n';
        return;
    }

    // x = 0 时的标准构造
    if (!x) {
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                cout << (i ^ j) << (j + 1 == n ? '\n' : ' ');
            }
        }
        return;
    }

    // 初始化全局数组
    for (int i = 0; i <= n; ++i) vis[i] = in_o[i] = e[i] = o[i] = a[i] = 0;

    // 将 0 到 n-1 按 (i, i ^ x) 配对
    int cnt = 0;
    for (int i = 0; i < n; ++i) {
        if (vis[i]) continue;
        int j = i ^ x;
        vis[i] = vis[j] = 1;
        p[++cnt] = {i, j};
    }

    // 选取前 n/4 个对放入集合 O
    for (int i = 1; i <= n / 4; ++i) {
        in_o[p[i].first] = in_o[p[i].second] = 1;
    }

    // 分离 E (Even) 和 O (Odd) 集合
    int ec = 0, oc = 0;
    for (int i = 0; i < n; ++i) {
        if (in_o[i]) o[++oc] = i;
        else e[++ec] = i;
    }

    // 组合成置换数组 a，奇数位放大 O 元素，偶数位放 E 元素
    ec = oc = 0;
    for (int i = 0; i < n; ++i) {
        if (i & 1) a[i] = o[++oc];
        else a[i] = e[++ec];
    }

    // 生成并输出最终的 n * n 矩阵
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
            int v = a[i] ^ a[j];
            if ((i & 1) && (j & 1)) v ^= x; // 仅在行列皆为奇数时异或 x
            cout << v << (j + 1 == n ? '\n' : ' ');
        }
    }
}

int main() {
    ios::sync_with_stdio(0); 
    cin.tie(0); 
    cout.tie(0);

    int T; 
    cin >> T;
    while (T--) {
        work();
    }

    return 0;
}
```


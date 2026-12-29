# 概率论与数理统计练习题

下面基于成惠资料整理了概率论练习册作业/答案、真题/答案，还有 PJY 发的补充作业的题目和解答。每题前面有对应的资料原图和教材知识点对应，对于参考资料有错或改动较大的地方见 [[#答案调整表]] 的记录。

## 第一章 概率论的基本概念

###### E1-1 随机试验的样本空间:

> **Bo**:
>
> - 原题 @[ps-ex, p.2 左栏](attachment/ps-ex.pdf#page=2)
> - 参考答案 @[ps-ex, p.26](attachment/ps-ex.pdf#page=26)

> **To**: 教材 @[§1.1 样本空间与随机变量，p.3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)

*题目*：

> [!cite] 第一章 ∙ 第 1 题
> 写出下列随机试验的样本空间。
>
> 1. 同时抛三颗色子，记录三颗色子的点数之和。
> 2. 将一枚硬币抛三次，
>     1. 观察各次正反面出现的结果。
>     2. 观察正面总共出现的次数。
> 3. 对一目标进行射击，直到命中 $5$ 次为止，记录射击次数。
> 4. 将一单位长的线段分成 $3$ 段，观察各段的长度。
> 5. 袋中装有 $4$ 个白球和 $5$ 个红球，不放回地依次从袋中每次取一球，直到首次取到红球为止，记录取球情况。

*答案*：

> [!cite] 第一章 ∙ 第 1 题
> 1. $\Omega=\{3,4,\ldots,18\}$。
> 2. 记 $H$ 为正面，$T$ 为反面。
>     1. $\Omega=\{TTT,TTH,THT,THH,HTT,HTH,HHT,HHH\}$。
>     2. $\Omega=\{0,1,2,3\}$。
> 3. $\Omega=\{5,6,\ldots\}$。
> 4. $\Omega=\{(x,y,z)\mid x+y+z=1,\ x,y,z>0,\ x,y,z\in\mathbb R\}$。
> 5. $\Omega=\{\text{红},\text{白红},\text{白白红},\text{白白白红},\text{白白白白红}\}$。

*解析*：

> [!example]- 解答
> 1. 三颗色子的点数之和最小为 $3$，最大为 $18$，其间各整数都可取到。
> 2. 观察各次正反面出现的结果时有 $2^3$ 种情况。观察正面总共出现的次数时，只有 $0,1,2,3$ 四种情况。
> 3. 命中 $5$ 次至少要射击 $5$ 次，未命中的次数可以是任意非负整数。
> 4. 三段长度均为正数，且总和为 $1$。
> 5. 首次取到红球即停止，在此之前最多取到 $4$ 个白球。

###### E1-2 用交、并、补表示事件:

> **Bo**:
>
> - 原题 @[ps-ex, p.2 左栏](attachment/ps-ex.pdf#page=2)
> - 参考答案 @[ps-ex, p.26](attachment/ps-ex.pdf#page=26)

> **To**:
>
> - 教材 @[§1.1 事件的关系与运算，p.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
> - 教材 @[§1.1 事件运算律，p.7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=23)

*题目*：

> [!cite] 第一章 ∙ 第 2 题
> 设 $A,B,C$ 为随机试验的三个随机事件，试将下列各事件用 $A,B,C$ 表示出来。
>
> 1. 仅仅 $A$ 发生。
> 2. 三个事件都发生。
> 3. $A$ 与 $B$ 均发生，$C$ 不发生。
> 4. 至少有一个事件发生。
> 5. 至少有两个事件发生。
> 6. 恰有一个事件发生。
> 7. 恰有两个事件发生。
> 8. 没有一个事件发生。
> 9. 不多于两个事件发生。

*答案*：

> [!cite] 第一章 ∙ 第 2 题
> 1. $A\bar B\bar C$。
> 2. $ABC$。
> 3. $AB\bar C$。
> 4. $A\cup B\cup C$。
> 5. $AB\cup BC\cup AC$。
> 6. $A\bar B\bar C\cup\bar A B\bar C\cup\bar A\bar B C$。
> 7. $AB\bar C\cup A\bar B C\cup\bar A BC$。
> 8. $\bar A\bar B\bar C$。
> 9. $\overline{ABC}$。

*解析*：

> [!example]- 解答
> 用 $AB$ 表示 $A$ 与 $B$ 同时发生，用 $\bar A$ 表示 $A$ 不发生。
>
> 1. 仅 $A$ 发生，故 $B,C$ 都不发生。
> 2. 三个事件同时发生，取三个事件的交。
> 3. $A,B$ 同时发生，还要与 $\bar C$ 取交。
> 4. 至少有一个发生，取三个事件的并。
> 5. 至少有两个发生，包括三个都发生，故取 $AB,BC,AC$ 的并。
> 6. 分别列出仅 $A$、仅 $B$、仅 $C$ 发生的情形，再取并。
> 7. 分别列出仅 $C$、仅 $B$、仅 $A$ 不发生的情形，再取并。
> 8. 三个事件都不发生，取各自对立事件的交。
> 9. “不多于两个事件发生”是“三个事件都发生”的对立事件。

###### E1-3 乘客下车的站点分配:

> **Bo**:
>
> - 原题 @[ps-ex, p.2 左栏](attachment/ps-ex.pdf#page=2)
> - 参考答案 @[ps-ex, p.26](attachment/ps-ex.pdf#page=26)

> **To**: 教材 @[§1.2 古典概率，p.9](attachment/概率论与数理统计教材%28第四版%29.pdf#page=25)

*题目*：

> [!cite] 第一章 ∙ 第 3 题
> 一辆公共汽车出发前载有 $5$ 名乘客，每位乘客独立在 $7$ 个站中的任意一站离开，求下列事件的概率
>
> 1. 第 $7$ 站恰有两位乘客离去。
> 2. 没有两位及两位以上乘客在同一站离去。

*答案*：

> [!cite] 第一章 ∙ 第 3 题
> 1. $P(A)=\dfrac{C_5^2\cdot6^3}{7^5}\approx0.1285$。
> 2. $P(B)=\dfrac{C_7^5\cdot5!}{7^5}\approx0.1499$。

*解析*：

> [!example]- 解答
> 设 $A=\{\text{第七站恰有两位乘客离去}\}$，$B=\{\text{没有两位及两位以上乘客在同一站离去}\}$。  
> $5$ 名乘客独立地在七个站中的任一个站离开，基本事件的总数为 $7^5$。
>
> 1. 第七站恰有两位乘客离去的方法数 $m=C_5^2\cdot6^3$。
> 2. 没有两位及两位以上乘客在同一站离去的方法数 $m=C_7^5\cdot5!$。
>
> 故
>
> $$
> P(A)=\frac{C_5^2\cdot6^3}{7^5}\approx0.1285,\qquad
> P(B)=\frac{C_7^5\cdot5!}{7^5}\approx0.1499.
> $$

###### E1-4 按等级不放回抽取元件:

> **Bo**:
>
> - 原题 @[ps-ex, p.2 右栏](attachment/ps-ex.pdf#page=2)
> - 参考答案 @[ps-ex, p.26](attachment/ps-ex.pdf#page=26)

> **To**: 教材 @[§1.2 古典概率与组合计数，p.11](attachment/概率论与数理统计教材%28第四版%29.pdf#page=27)

*题目*：

> [!cite] 第一章 ∙ 第 4 题
> 一元件盒中有 $50$ 个元件，其中 $25$ 件一等品，$15$ 件二等品，$10$ 件次品，从中任取 $10$ 件，求
>
> 1. 恰有两件一等品、两件二等品的概率。
> 2. 恰有两件一等品的概率。
> 3. 没有次品的概率。

*答案*：

> [!cite] 第一章 ∙ 第 4 题
> 1. $\dfrac{C_{25}^2\cdot C_{15}^2\cdot C_{10}^6}{C_{50}^{10}}$。
> 2. $\dfrac{C_{25}^2\cdot C_{25}^8}{C_{50}^{10}}$。
> 3. $\dfrac{C_{40}^{10}}{C_{50}^{10}}$。

*解析*：

> [!example]- 解答
> 从 $50$ 个元件中任取 $10$ 件，共有 $C_{50}^{10}$ 种取法。
>
> 1. 一等品、二等品各取 $2$ 件，其余 $6$ 件从 $10$ 件次品中取。
> 2. 一等品取 $2$ 件，其余 $8$ 件从 $15+10=25$ 件二等品和次品中取。
> 3. 从 $25+15=40$ 件一等品和二等品中取 $10$ 件。

###### E1-5 三球入四盒的最大占用数:

> **Bo**:
>
> - 原题 @[ps-ex, p.2 右栏](attachment/ps-ex.pdf#page=2)
> - 参考答案 @[ps-ex, p.27](attachment/ps-ex.pdf#page=27)

> **To**: 教材 @[§1.2 古典概率，p.9](attachment/概率论与数理统计教材%28第四版%29.pdf#page=25)

*题目*：

> [!cite] 第一章 ∙ 第 5 题
> 将 $3$ 个球随机地放入 $4$ 个盒子中去，求盒子中球的最大个数分别为 $1,2,3$ 的概率。

*答案*：

> [!cite] 第一章 ∙ 第 5 题
> $$
> P(A_1)=\frac38,\qquad P(A_2)=\frac9{16},\qquad P(A_3)=\frac1{16}.
> $$

*解析*：

> [!example]- 解答
> 设 $A_i=\{\text{盒子中球的最大个数为 }i\}$。$3$ 个球随机放入 $4$ 个盒子共有 $4^3$ 种放法。
>
> 1. 盒子中最大个数为 $1$，相当于 $4$ 个盒子中分别有 $1,1,1,0$ 个球，这种情形的放法共有 $C_4^1\,3!$ 种 (选一个空盒有 $4$ 种选法，剩下的每盒有一个球相当于全排列)。故 $P(A_1)=\dfrac{C_4^1\,3!}{4^3}=\dfrac38$。
> 2. 盒子中最大个数为 $3$，相当于 $4$ 个盒子中有一个盒子中有 $3$ 个球，其余 $3$ 个盒子中没有球。它的放法共有 $C_4^1$ 种 (选一个盒子，放入 $3$ 个球)。故 $P(A_3)=\dfrac{C_4^1}{4^3}=\dfrac1{16}$。
> 3. 盒子中球的最大个数是 $2$，相当于排除以上 $2$ 种情况而剩下来的情形。
>     $$
>     P(A_2)=1-P(A_1)-P(A_3)=1-\frac38-\frac1{16}=\frac9{16}.
>     $$

###### E1-6 差事件的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.2 右栏](attachment/ps-ex.pdf#page=2)
> - 参考答案 @[ps-ex, p.27](attachment/ps-ex.pdf#page=27)

> **To**: 教材 @[§1.2 概率的单调性与差事件，p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)

*题目*：

> [!cite] 第一章 ∙ 第 6 题
> 设 $A,B$ 是试验 $E$ 的两个事件，且 $P(A)=1/3$，$P(B)=1/2$。在以下各种情况下计算 $P(B\bar A)$。
>
> 1. $A\subset B$。
> 2. $A$ 与 $B$ 互不相容。
> 3. $P(AB)=1/8$。

*答案*：

> [!cite] 第一章 ∙ 第 6 题
> 1. $\dfrac16$。
> 2. $\dfrac12$。
> 3. $\dfrac38$。

*解析*：

> [!example]- 解答
> 利用等式 $P(B\bar A)=P(B)-P(AB)$。
>
> 1. $P(B\bar A)=P(B)-P(A)=\dfrac12-\dfrac13=\dfrac16$。
> 2. 因为 $A\cap B=\varnothing$，所以 $P(B\bar A)=P(B)=\dfrac12$。
> 3. $P(B\bar A)=P(B)-P(AB)=\dfrac12-\dfrac18=\dfrac38$。

###### E1-7 交、并事件的概率排序与取等条件:

> **Bo**:
>
> - 原题 @[ps-ex, p.3 左栏](attachment/ps-ex.pdf#page=3)
> - 参考答案 @[ps-ex, p.27](attachment/ps-ex.pdf#page=27)

> **To**:
>
> - 教材 @[§1.2 概率的单调性，p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)
> - 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)

*题目*：

> [!cite] 第一章 ∙ 第 7 题
> 设 $P(A)>0$，$P(B)>0$，将下列四个数
>
> $$
> P(A),\quad P(AB),\quad P(A\cup B),\quad P(A)+P(B)
> $$
>
> 用“$\leqslant$”连接它们，并指出在什么情况下等号成立。

*答案*：

> [!cite] 第一章 ∙ 第 7 题
> $$
> P(AB)\leqslant P(A)\leqslant P(A\cup B)\leqslant P(A)+P(B).
> $$
>
> 1. 当且仅当 $P(A\bar B)=0$ 时，第一个等号成立。
> 2. 当且仅当 $P(\bar A B)=0$ 时，第二个等号成立。
> 3. 当且仅当 $P(AB)=0$ 时，第三个等号成立。

*解析*：

> [!example]- 解答
> 1. 当 $AB=A$ 时，第一个等号成立。
> 2. 当 $A\cup B=A$ 时，第二个等号成立。
> 3. 当 $A,B$ 互不相容时，第三个等号成立。
>
> 一般地，依次计算相邻两项之差，得
>
> $$
> \begin{aligned}
> P(A)-P(AB)&=P(A\bar B),\\
> P(A\cup B)-P(A)&=P(\bar A B),\\
> P(A)+P(B)-P(A\cup B)&=P(AB).
> \end{aligned}
> $$
>
> 各差均非负，差为零时相应的等号成立。

###### E1-8 两套报警系统同时有效与仅一套有效:

> **Bo**:
>
> - 原题 @[ps-ex, p.3 左栏](attachment/ps-ex.pdf#page=3)
> - 参考答案 @[ps-ex, p.27](attachment/ps-ex.pdf#page=27)

> **To**: 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)

*题目*：

> [!cite] 第一章 ∙ 第 8 题
> 现有两种报警系统 $A$ 与 $B$，每种系统单独使用时，系统 $A$ 有效的概率是 $0.92$，系统 $B$ 为 $0.93$。两种系统装置在一起后，至少有一个系统有效的概率是 $0.988$，求
>
> 1. 两个系统均有效的概率。
> 2. 两个系统中仅有一个有效的概率。

*答案*：

> [!cite] 第一章 ∙ 第 8 题
> 1. $0.862$。
> 2. $0.126$。

*解析*：

> [!example]- 解答
> 由题知 $P(A)=0.92$，$P(B)=0.93$，$P(A\cup B)=0.988$。
>
> 1. $P(AB)=P(A)+P(B)-P(A\cup B)=0.862$。
> 2. $P((A\cup B)\setminus AB)=0.988-0.862=0.126$。

###### E1-9 三个事件全不发生的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.3 左栏](attachment/ps-ex.pdf#page=3)
> - 参考答案 @[ps-ex, p.27](attachment/ps-ex.pdf#page=27)

> **To**: 教材 @[§1.2 三个事件的加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)

*题目*：

> [!cite] 第一章 ∙ 第 9 题
> 已知 $P(A)=P(B)=P(C)=1/4$，$P(AB)=0$，$P(AC)=P(BC)=1/16$，计算 $A,B,C$ 全不发生的概率。

*答案*：

> [!cite] 第一章 ∙ 第 9 题
> $P(\bar A\bar B\bar C)=\dfrac38$。

*解析*：

> [!example]- 解答
> $$
> \begin{aligned}
> P(\bar A\bar B\bar C)&=P(\overline{A\cup B\cup C})\\
> &=1-P(A\cup B\cup C)\\
> &=1-\bigl[P(A)+P(B)+P(C)\\
> &\qquad-P(AB)-P(BC)-P(AC)+P(ABC)\bigr].
> \end{aligned}
> $$
>
> 因为 $ABC\subseteq AB$，所以 $0\leqslant P(ABC)\leqslant P(AB)=0$，即 $P(ABC)=0$。
>
> $$
> P(\bar A\bar B\bar C)=1-\left(\frac34-\frac2{16}\right)=\frac38.
> $$

###### E1-10 逐件检查中的正次品顺序:

> **Bo**:
>
> - 原题 @[ps-ex, p.3 右栏](attachment/ps-ex.pdf#page=3)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**:
>
> - 教材 @[§1.3 乘法公式，p.16](attachment/概率论与数理统计教材%28第四版%29.pdf#page=32)
> - 教材 @[§1.3 多个事件的乘法公式，p.17](attachment/概率论与数理统计教材%28第四版%29.pdf#page=33)

*题目*：

> [!cite] 第一章 ∙ 第 10 题
> $10$ 件产品中有 $6$ 件正品，$4$ 件次品，对它们逐一进行检查，求下列事件的概率
>
> 1. 第 $4$ 次才发现第一个次品。
> 2. 第 $1,3,5$ 次抽到正品，第 $2,4$ 次抽到次品。

*答案*：

> [!cite] 第一章 ∙ 第 10 题
> 1. $\dfrac2{21}$。
> 2. $\dfrac1{21}$。

*解析*：

> [!example]- 解答
> 设 $A_i=\{\text{第 }i\text{ 次抽到正品}\}$，$i=1,2,3,4,5$。
>
> 1. 第 $4$ 次才发现第一个次品。
>     $$
>     \begin{aligned}
>     &P(A_1A_2A_3\bar A_4)\\
>     &\quad=P(A_1)P(A_2\mid A_1)P(A_3\mid A_1A_2)\\
>     &\qquad{}\cdot P(\bar A_4\mid A_1A_2A_3)\\
>     &\quad=\frac6{10}\cdot\frac59\cdot\frac48\cdot\frac47=\frac2{21}.
>     \end{aligned}
>     $$
>
> 2. 第 $1,3,5$ 次抽到正品，第 $2,4$ 次抽到次品。
>     $$
>     \begin{aligned}
>     &P(A_1\bar A_2 A_3\bar A_4 A_5)\\
>     &\quad=P(A_1)P(\bar A_2\mid A_1)P(A_3\mid A_1\bar A_2)\\
>     &\qquad{}\cdot P(\bar A_4\mid A_1\bar A_2 A_3)\\
>     &\qquad{}\cdot P(A_5\mid A_1\bar A_2 A_3\bar A_4)\\
>     &\quad=\frac6{10}\cdot\frac49\cdot\frac58\cdot\frac37\cdot\frac46=\frac1{21}.
>     \end{aligned}
>     $$
>
> 注意，此题用古典概率做对也算对。

###### E1-11 三次内拨对电话号码末位:

> **Bo**:
>
> - 原题 @[ps-ex, p.3 右栏](attachment/ps-ex.pdf#page=3)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**: 教材 @[§1.3 乘法公式，p.16](attachment/概率论与数理统计教材%28第四版%29.pdf#page=32)

*题目*：

> [!cite] 第一章 ∙ 第 11 题
> 某人忘记电话号码的最后一个数字，他仅记得最后一位是偶数。现在他试着拨最后一个号码，求他拨号不超过三次而接通电话的概率。

*答案*：

> [!cite] 第一章 ∙ 第 11 题
> $p=\dfrac35$。

*解析*：

> [!example]- 解答
> 设 $A_i=\{\text{第 }i\text{ 次接通电话}\}$，$i=1,2,3$。已拨错的号码不再拨。
>
> $$
> \begin{aligned}
> p&=P(A_1\cup A_2\cup A_3)\\
> &=P(A_1\cup\bar A_1 A_2\cup\bar A_1\bar A_2 A_3)\\
> &=P(A_1)+P(\bar A_1)P(A_2\mid\bar A_1)\\
> &\quad+P(\bar A_1)P(\bar A_2\mid\bar A_1)
> P(A_3\mid\bar A_1\bar A_2)\\
> &=\frac15+\frac45\cdot\frac14+\frac45\cdot\frac34\cdot\frac13=\frac35.
> \end{aligned}
> $$

###### E1-12 至少一封信放对的概率\*:

> **Bo**:
>
> - 原题 @[ps-ex, p.3 右栏](attachment/ps-ex.pdf#page=3)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**: 教材 @[§1.2 加法公式与容斥原理，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)

*题目*：

> [!cite] 第一章 ∙ 第 12 题
> 将 $n$ 封信随机地放入 $n$ 个信封，每个信封最多放入一封信。求至少有一封信放对的概率。

*答案*：

> [!cite] 第一章 ∙ 第 12 题
> $$
> P(A)=1-\sum_{k=0}^{n}\frac{(-1)^k}{k!}.
> $$

*解析*：

> [!example]- 解答
> 设 $A=\{\text{至少有一封信放对}\}$，则 $P(A)=1-P(\bar A)$。  
> 没有一封信放对是完全错排问题，其排列数公式为
>
> $$
> \begin{aligned}
> D_n&=n!\left(1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\cdots+(-1)^n\frac1{n!}\right)\\
> &=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}.
> \end{aligned}
> $$
>
> $n$ 封信随机地放入 $n$ 个信封，每个信封最多放入一封信，总共有 $n!$ 种放法，所以
>
> $$
> P(A)=1-P(\bar A)=1-\frac{D_n}{n!}=1-\sum_{k=0}^{n}\frac{(-1)^k}{k!}.
> $$

###### E1-13 三家供货商的显像管正常工作率:

> **Bo**:
>
> - 原题 @[ps-ex, p.4 左栏](attachment/ps-ex.pdf#page=4)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**: 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)

*题目*：

> [!cite] 第一章 ∙ 第 13 题
> 某型号的显像管主要由三个厂家供货，甲、乙、丙三个厂家的产品概率分别占总数的 $25\%,50\%,25\%$。甲、乙、丙三个厂家的产品在规定时间内能正常工作的概率分别是 $0.1,0.2,0.4$。求一个随机选取的显像管能在规定时间内正常工作的概率。

*答案*：

> [!cite] 第一章 ∙ 第 13 题
> $P(B)=0.225$。

*解析*：

> [!example]- 解答
> 设 $A_i=\{\text{选出的显像管为 }i\text{ 厂的产品}\}$，$i=\text{甲、乙、丙}$，$B=\{\text{选取的显像管在规定的时间内能正常工作}\}$。
>
> $$
> \begin{aligned}
> P(B)&=P(A_{\text{甲}})P(B\mid A_{\text{甲}})+P(A_{\text{乙}})P(B\mid A_{\text{乙}})\\
> &\quad+P(A_{\text{丙}})P(B\mid A_{\text{丙}})\\
> &=0.25\times0.1+0.5\times0.2+0.25\times0.4\\
> &=0.225.
> \end{aligned}
> $$

###### E1-14 已售两台后买到正品照相机的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.4 左栏](attachment/ps-ex.pdf#page=4)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**: 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)

*题目*：

> [!cite] 第一章 ∙ 第 14 题
> 某超市销售一批照相机共 $10$ 台，其中有 $3$ 台次品，$7$ 台正品。某顾客去选购时，超市已售出 $2$ 台，该顾客从剩下的 $8$ 台中任选一台，求该顾客购买到正品的概率。

*答案*：

> [!cite] 第一章 ∙ 第 14 题
> $P(A)=\dfrac{21}{30}=\dfrac7{10}$。

*解析*：

> [!example]- 解答
> 设 $A=\{\text{该顾客买到正品}\}$，$B_i=\{\text{已售出的 2 台相机中有 }i\text{ 台次品}\}$，$i=0,1,2$。
>
> $$
> \begin{aligned}
> P(A)&=\sum_{k=0}^2P(B_k)P(A\mid B_k)\\
> &=\frac{C_7^2}{C_{10}^2}\cdot\frac58
> +\frac{C_3^1\cdot C_7^1}{C_{10}^2}\cdot\frac68
> +\frac{C_3^2}{C_{10}^2}\cdot\frac78\\
> &=\frac{21}{30}.
> \end{aligned}
> $$

###### E1-15 检验合格后确为合格品的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.4 左栏](attachment/ps-ex.pdf#page=4)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**: 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)

*题目*：

> [!cite] 第一章 ∙ 第 15 题
> 已知一批产品中 $96\%$ 是合格品，用某种检验方法辨认出合格品为合格品的概率为 $0.98$，而误认废品是合格品的概率为 $0.05$，求检查合格的一件产品确系合格的概率。

*答案*：

> [!cite] 第一章 ∙ 第 15 题
> $P(A\mid B)\approx0.9979$。

*解析*：

> [!example]- 解答
> 设 $A=\{\text{选出一件产品为合格品}\}$，$B=\{\text{检查一件产品为合格品}\}$。  
> $P(A)=0.96$，$P(B\mid A)=0.98$，$P(B\mid\bar A)=0.05$。
>
> $$
> \begin{aligned}
> P(A\mid B)&=\frac{P(A)P(B\mid A)}
> {P(A)P(B\mid A)+P(\bar A)P(B\mid\bar A)}\\
> &=\frac{0.96\times0.98}{0.96\times0.98+0.04\times0.05}
> \approx0.9979.
> \end{aligned}
> $$

###### E1-16 已索赔客户属于易发类的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.4 右栏](attachment/ps-ex.pdf#page=4)
> - 参考答案 @[ps-ex, p.28](attachment/ps-ex.pdf#page=28)

> **To**: 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)

*题目*：

> [!cite] 第一章 ∙ 第 16 题
> 某保险公司把汽车保险客户分为“易发”和“偶发”两类。该公司的统计资料表明，“易发”客户占 $30\%$，一年内索赔的概率为 $50\%$，“偶发”客户占 $70\%$，一年内索赔的概率为 $10\%$。假设现有一客户向保险公司索赔，求该客户属于“易发”客户的概率。

*答案*：

> [!cite] 第一章 ∙ 第 16 题
> $P(B\mid A)=\dfrac{15}{22}\approx0.682$。

*解析*：

> [!example]- 解答
> 设 $A=\{\text{客户索赔}\}$，$B=\{\text{客户为“易发”客户}\}$。
>
> $$
> \begin{aligned}
> P(B\mid A)&=\frac{P(B)P(A\mid B)}
> {P(B)P(A\mid B)+P(\bar B)P(A\mid\bar B)}\\
> &=\frac{0.3\times0.5}{0.3\times0.5+0.7\times0.1}
> =\frac{15}{22}\approx0.682.
> \end{aligned}
> $$

###### E1-17 由命中数求坠毁概率与反推命中数:

> **Bo**:
> 
> - 原题 @[ps-ex, p.4 右栏](attachment/ps-ex.pdf#page=4)
> - 参考答案 @[ps-ex, p.29](attachment/ps-ex.pdf#page=29)

> **To**:
> 
> - 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
> - 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)
> - 教材 @[§1.4 相互独立，p.23](attachment/概率论与数理统计教材%28第四版%29.pdf#page=39)

*题目*：

> [!cite] 第一章 ∙ 第 17 题
> 设甲、乙、丙三导弹向同一敌机射击，甲、乙、丙击中敌机的概率分别为 $0.4,0.5,0.7$。如果只有一弹击中，飞机坠毁的概率为 $0.2$。如两弹击中，飞机坠毁的概率为 $0.6$。如三弹击中，飞机坠毁的概率为 $0.9$。
>
> 1. 求飞机坠毁的概率。
> 2. 若飞机已经坠毁，问飞机最有可能是被几颗导弹击中的？

*答案*：

> [!cite] 第一章 ∙ 第 17 题
> 1. $P(A)=0.444$。
> 2. 飞机最有可能是被 $2$ 颗导弹击中的。

*解析*：

> [!example]- 解答
> 设 $A=\{\text{飞机坠毁}\}$，$B_k=\{\text{恰有 }k\text{ 弹击中飞机}\}$，$k=0,1,2,3$，$B_0,B_1,B_2,B_3$ 构成完备事件组。  
> 假定三发导弹击中飞机是相互独立的，有
>
> $$
> \begin{aligned}
> P(B_0)&=(1-0.4)(1-0.5)(1-0.7)=0.09,\\
> P(B_1)&=0.4(1-0.5)(1-0.7)\\
> &\quad+(1-0.4)\times0.5(1-0.7)\\
> &\quad+(1-0.4)(1-0.5)\times0.7=0.36,\\
> P(B_2)&=0.4\times0.5(1-0.7)\\
> &\quad+(1-0.4)\times0.5\times0.7\\
> &\quad+0.4(1-0.5)\times0.7=0.41,\\
> P(B_3)&=0.4\times0.5\times0.7=0.14.
> \end{aligned}
> $$
>
> 1. 根据全概率公式
>     $$
>     \begin{aligned}
>     P(A)&=\sum_{k=0}^3 P(B_k)P(A\mid B_k)\\
>     &=0\times0.09+0.2\times0.36\\
>     &\quad+0.6\times0.41+0.9\times0.14=0.444.
>     \end{aligned}
>     $$
>
> 2. 由贝叶斯公式
>     $$
>     \begin{aligned}
>     P(B_2\mid A)&=\frac{P(AB_2)}{P(A)}
>     =\frac{P(B_2)P(A\mid B_2)}{P(A)}\\
>     &=\frac{0.41\times0.6}{0.444}\approx0.554.
>     \end{aligned}
>     $$
>     同理，可算出 $P(B_1\mid A)\approx0.162$，$P(B_3\mid A)\approx0.284$。可见，飞机最有可能是被 $2$ 颗导弹击中的。

###### E1-18 抽检通过后整批无次品的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.4 右栏](attachment/ps-ex.pdf#page=4)
> - 参考答案 @[ps-ex, p.29](attachment/ps-ex.pdf#page=29)

> **To**:
>
> - 教材 @[§1.2 不放回抽样，p.11](attachment/概率论与数理统计教材%28第四版%29.pdf#page=27)
> - 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)

*题目*：

> [!cite] 第一章 ∙ 第 18 题
> 某工厂生产的产品每 $10$ 件为一批。假定每批产品中的次品数最多不超过 $2$ 件，并具有如下表所示的概率。
>
> | 单批产品中的次品数(件) | 0 | 1 | 2 |
> | :--- | ---: | ---: | ---: |
> | 概率 | 0.1 | 0.3 | 0.6 |
>
> 现在进行抽检，从每批产品中抽取 $5$ 件来检验，如果发现其中有次品，则认为该批产品不合格。求通过检验的一批产品中，没有次品的概率。

*答案*：

> [!cite] 第一章 ∙ 第 18 题
> $P(B_0\mid A)=\dfrac6{23}\approx0.2609$。

*解析*：

> [!example]- 解答
> 设 $A=\{\text{通过检验}\}$，$B_i=\{10\text{ 件产品中有 }i\text{ 件次品}\}$，$i=0,1,2$。  
> 根据全概率公式有
>
> $$
> \begin{aligned}
> P(A)&=\sum_{i=0}^2 P(B_i)P(A\mid B_i)\\
> &=0.1\times\frac{C_{10}^5}{C_{10}^5}
> +0.3\times\frac{C_9^5}{C_{10}^5}
> +0.6\times\frac{C_8^5}{C_{10}^5}\\
> &=\frac{23}{60}\approx0.3833.
> \end{aligned}
> $$
>
> 当 $i=0$ 时，有
>
> $$
> P(B_0\mid A)=\frac{P(B_0 A)}{P(A)}
> =\frac{P(B_0)P(A\mid B_0)}{P(A)}
> =\frac{0.1\times1}{23/60}\approx0.2609.
> $$

###### E1-19 两孩家庭中的条件概率与星期二信息\*:

> **Bo**:
>
> - 原题 @[ps-ex, p.5 左栏](attachment/ps-ex.pdf#page=5)
> - 参考答案 @[ps-ex, p.29](attachment/ps-ex.pdf#page=29)

> **To**: 教材 @[§1.3 条件概率，p.15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=31)

*题目*：

> [!cite] 第一章 ∙ 第 19 题
> 一个家庭有两个小孩，假设生男生女的概率均为 $0.5$。
>
> 1. 若已知其中有一个男孩，求另一个也为男孩的概率。
> 2. 若已知有一个出生在星期二的男孩，求另一个也为男孩的概率。

*答案*：

> [!cite] 第一章 ∙ 第 19 题
> 1. $\dfrac13$。
> 2. $\dfrac{13}{27}$。

*解析*：

> [!example]- 解答
> 1. 条件概率，设 $A=\{\text{两个孩子中至少有一个男孩}\}$，$B=\{\text{两个孩子都是男孩}\}$。
>     $$
>     \begin{aligned}
>     P(A)&=1-P(\bar A)=\frac34,\qquad P(B)=\frac14,\\
>     P(B\mid A)&=\frac{P(AB)}{P(A)}=\frac{P(B)}{P(A)}
>     =\frac{1/4}{3/4}=\frac13.
>     \end{aligned}
>     $$
>
> 2. 设 $C=\{\text{两个孩子中至少有一个生于周二的男孩}\}$，$D=\{\text{两个孩子都是男孩且至少有一个生于周二}\}$。
>     $$
>     \begin{aligned}
>     P(C)&=1-P(\bar C)=1-\left(1-\frac12\times\frac17\right)^2
>     =\frac{27}{196},\\
>     P(D)&=\frac12\times\frac12\left[1-\left(1-\frac17\right)^2\right]
>     =\frac{13}{196},\\
>     P(D\mid C)&=\frac{P(CD)}{P(C)}=\frac{P(D)}{P(C)}=\frac{13}{27}.
>     \end{aligned}
>     $$

###### E1-20 两两独立与相互独立的区别:

> **Bo**:
>
> - 原题 @[ps-ex, p.5 左栏](attachment/ps-ex.pdf#page=5)
> - 参考答案 @[ps-ex, p.30](attachment/ps-ex.pdf#page=30)

> **To**:
>
> - 教材 @[§1.4 多个事件的独立性，p.22](attachment/概率论与数理统计教材%28第四版%29.pdf#page=38)
> - 教材 @[§1.4 相互独立的判定，p.23](attachment/概率论与数理统计教材%28第四版%29.pdf#page=39)

*题目*：

> [!cite] 第一章 ∙ 第 20 题
> 设袋中装有 $4$ 个球，$1$ 白，$1$ 红，$1$ 黄，还有 $1$ 个涂了红、白、黄三种颜色。现从袋中任取一球，设  
> $A=\{\text{该球涂有白色}\}$，$B=\{\text{该球涂有红色}\}$，$C=\{\text{该球涂有黄色}\}$，试讨论事件 $A,B,C$ 的独立性。

*答案*：

> [!cite] 第一章 ∙ 第 20 题
> 事件 $A,B,C$ 两两独立，但不相互独立。

*解析*：

> [!example]- 解答
> 从袋中任取一球，共有 $4$ 种取法，从而样本空间的样本点总数为 $n=4$，而事件 $A,B,C$ 中分别包含 $2$ 个样本点，事件 $AB,BC,AC,ABC$ 分别包含 $1$ 个样本点，从而
>
> $$
> \begin{aligned}
> P(A)&=P(B)=P(C)=\frac24=\frac12,\\
> P(AB)&=P(AC)=P(BC)=P(ABC)=\frac14.
> \end{aligned}
> $$
>
> 由此可知，
>
> $$
> \begin{aligned}
> P(AB)&=P(A)P(B),& P(AC)&=P(A)P(C),\\
> P(BC)&=P(B)P(C),& P(ABC)&\ne P(A)P(B)P(C).
> \end{aligned}
> $$
>
> 说明事件 $A,B,C$ 两两独立，但不相互独立。

###### E1-21 至少一个事件发生的三种算法:

> **Bo**:
>
> - 原题 @[ps-ex, p.5 左栏](attachment/ps-ex.pdf#page=5)
> - 参考答案 @[ps-ex, p.30](attachment/ps-ex.pdf#page=30)

> **To**:
>
> - 教材 @[§1.2 有限可加性，p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)
> - 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)
> - 教材 @[§1.4 独立事件的并，p.24](attachment/概率论与数理统计教材%28第四版%29.pdf#page=40)

*题目*：

> [!cite] 第一章 ∙ 第 21 题
> 设有事件 $A_1,\ldots,A_n$，在下列各种条件下怎样求 $A_1,\ldots,A_n$ 至少有一个发生的概率？
>
> 1. $A_1,\ldots,A_n$ 互不相容。
> 2. $A_1,\ldots,A_n$ 相互独立。
> 3. 一般情形。

*答案*：

> [!cite] 第一章 ∙ 第 21 题
> 记 $p=P(A_1\cup A_2\cup\cdots\cup A_n)$。
>
> 1. $p=P(A_1)+P(A_2)+\cdots+P(A_n)$。
> 2. $p=1-\prod_{i=1}^n(1-P(A_i))$。
> 3. $p=S_1-S_2+S_3-\cdots+(-1)^{n+1}S_n$，其中 $S_k$ 为所有 $k$ 重交的概率之和。

*解析*：

> [!example]- 解答
> 1. 由概率的有限可加性可得
>     $$
>     p=P(A_1)+P(A_2)+\cdots+P(A_n).
>     $$
>
> 2. 记 $P_i=P(A_i)$，则
>     $$
>     \begin{aligned}
>     p&=P(A_1\cup A_2\cup\cdots\cup A_n)\\
>     &=1-P(\bar A_1\bar A_2\cdots\bar A_n)\\
>     &=1-P(\bar A_1)P(\bar A_2)\cdots P(\bar A_n)\\
>     &=1-(1-P_1)(1-P_2)\cdots(1-P_n).
>     \end{aligned}
>     $$
>
> 3. 用加法定理公式得
>     $$
>     P\left(\bigcup_{i=1}^n A_i\right)
>     =S_1-S_2+S_3-\cdots+(-1)^{n+1}S_n,
>     $$
>     其中
>     $$
>     \begin{aligned}
>     S_1&=\sum_{i=1}^{n}P(A_i),\\
>     S_2&=\sum_{1\leqslant i<j\leqslant n}P(A_i A_j),\\
>     S_3&=\sum_{1\leqslant i<j<k\leqslant n}P(A_i A_j A_k),\\
>     &\ \vdots\\
>     S_n&=P(A_1 A_2\cdots A_n).
>     \end{aligned}
>     $$

---

## 第二章 随机变量的分布

###### E2-1 分布函数的和与积:

> **Bo**:
>
> - 原题 @[ps-ex, p.5 右栏](attachment/ps-ex.pdf#page=5)
> - 参考答案 @[ps-ex, p.30](attachment/ps-ex.pdf#page=30)

> **To**: 教材 @[§2.1 分布函数的性质，p.34](attachment/概率论与数理统计教材%28第四版%29.pdf#page=50)

*题目*：

> [!cite] 第二章 ∙ 第 1 题
> 设 $F_1(x),F_2(x)$ 为两个分布函数，问
>
> 1. $F_1(x)+F_2(x)$ 是否为分布函数？
> 2. $F_1(x)F_2(x)$ 是否为分布函数？
>
> 给出证明。

*答案*：

> [!cite] 第二章 ∙ 第 1 题
> 1. 不是。
> 2. 是。

*解析*：

> [!example]- 解答
> 1. 不是，因为 $\displaystyle\lim_{x\to+\infty}[F_1(x)+F_2(x)]=2$。
> 2. 是。因 $F_1(x),F_2(x)$ 分别非负、单调不降，故 $F_1(x)F_2(x)$ 单调不降。  
>     因 $0\le F_i(x)\le1$，且 $F_i(-\infty)=0$，$F_i(+\infty)=1$，$i=1,2$，容易得到 $0\le F_1(x)F_2(x)\le1$，
>     $$
>     \lim_{x\to-\infty}F_1(x)F_2(x)=0,\qquad
>     \lim_{x\to+\infty}F_1(x)F_2(x)=1.
>     $$
>     因 $F_1(x),F_2(x)$ 分别右连续，故 $F_1(x)F_2(x)$ 右连续。

###### E2-2 取得合格晶体管前的不合格品数:

> **Bo**:
>
> - 原题 @[ps-ex, p.5 右栏](attachment/ps-ex.pdf#page=5)
> - 参考答案 @[ps-ex, p.30](attachment/ps-ex.pdf#page=30)

> **To**:
>
> - 教材 @[§2.2 离散型随机变量及其分布律，p.36](attachment/概率论与数理统计教材%28第四版%29.pdf#page=52)
> - 教材 @[§2.2 分布律与分布函数，p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)

*题目*：

> [!cite] 第二章 ∙ 第 2 题
> 一批晶体管中有 $9$ 个合格品和 $3$ 个不合格品，从中任取一个安装在电子设备上。若取出不合格品不再放回，求取得合格品前已取出的不合格品个数的分布律和分布函数。

*答案*：

> [!cite] 第二章 ∙ 第 2 题
> | $k$ | $0$ | $1$ | $2$ | $3$ |
> | :--- | ---: | ---: | ---: | ---: |
> | $P\{X=k\}$ | $3/4$ | $9/44$ | $9/220$ | $1/220$ |
>
> $$
> F(x)=\begin{cases}
> 0,&x<0,\\
> 3/4,&0\le x<1,\\
> 21/22,&1\le x<2,\\
> 219/220,&2\le x<3,\\
> 1,&x\ge3.
> \end{cases}
> $$

*解析*：

> [!example]- 解答
> 由题意，$X$ 表示取得合格品前已取出的次品数。前 $k$ 个全为次品，第 $k+1$ 个为合格品，故
>
> $$
> P\{X=k\}=\frac{C_3^k C_9^1}{C_{12}^k C_{12-k}^1},\qquad k=0,1,2,3.
> $$
>
> 各概率依次约为 $0.75,0.2045,0.0409,0.0045$。由 $F(x)=\sum_{k\le x}P\{X=k\}$ 得分布函数。

###### E2-3 成功次数、失败次数与首次成功的试验次数:

> **Bo**:
>
> - 原题 @[ps-ex, p.5 右栏](attachment/ps-ex.pdf#page=5)
> - 参考答案 @[ps-ex, p.30](attachment/ps-ex.pdf#page=30)
> - 参考答案 @[ps-ex, p.31](attachment/ps-ex.pdf#page=31)

> **To**:
>
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§2.2 几何分布，p.37](attachment/概率论与数理统计教材%28第四版%29.pdf#page=53)

*题目*：

> [!cite] 第二章 ∙ 第 3 题
> 做一系列独立的试验，每次试验成功的概率为 $p$，求
>
> 1. $n$ 次试验中成功次数 $X$ 的分布律。
> 2. 在 $n$ 次成功之前已经失败次数 $Y$ 的分布律。
> 3. 首次成功时试验次数 $Z$ 的分布律。

*答案*：

> [!cite] 第二章 ∙ 第 3 题
> 1. $P\{X=k\}=C_n^k p^k(1-p)^{n-k}$，$k=0,1,\ldots,n$。
> 2. $P\{Y=k\}=C_{n+k-1}^k p^n(1-p)^k$，$k=0,1,\ldots$。
> 3. $P\{Z=k\}=p(1-p)^{k-1}$，$k=1,2,\ldots$。

*解析*：

> [!example]- 解答
> 1. $X\sim B(n,p)$。在 $n$ 次试验中选出 $k$ 次成功，有 $C_n^k$ 种选法。
> 2. $Y$ 服从负二项分布。第 $n+k$ 次试验是第 $n$ 次成功，前 $n+k-1$ 次试验中有 $k$ 次失败。
> 3. $Z$ 服从几何分布。前 $k-1$ 次失败，第 $k$ 次成功。

###### E2-4 放回与不放回抽样的次品数:

> **Bo**:
>
> - 原题 @[ps-ex, p.6 左栏](attachment/ps-ex.pdf#page=6)
> - 参考答案 @[ps-ex, p.31](attachment/ps-ex.pdf#page=31)

> **To**:
>
> - 教材 @[§2.2 不放回抽样，p.37](attachment/概率论与数理统计教材%28第四版%29.pdf#page=53)
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)

*题目*：

> [!cite] 第二章 ∙ 第 4 题
> 一批产品共有 $25$ 件，其中 $5$ 件次品，从中随机地一个一个取出检查，共取 $4$ 次，设 $X$ 为其中的次品数，若
>
> 1. 每次取出的产品仍放回。
> 2. 每次取出的产品不再放回。
>
> 写出两种情况下 $X$ 的分布律。

*答案*：

> [!cite] 第二章 ∙ 第 4 题
> 1. $P\{X=k\}=C_4^k(0.2)^k(0.8)^{4-k}$，$k=0,1,2,3,4$。
> 2. $P\{X=k\}=\dfrac{C_5^k C_{20}^{4-k}}{C_{25}^4}$，$k=0,1,2,3,4$。

*解析*：

> [!example]- 解答
> 1. 每次放回，取到次品的概率为 $5/25=1/5$，故 $X\sim B(4,1/5)$。
> 2. 每次不放回，从 $5$ 件次品中取 $k$ 件，从 $20$ 件正品中取 $4-k$ 件，共有 $C_5^k C_{20}^{4-k}$ 种取法，全部取法有 $C_{25}^4$ 种。

###### E2-5 至少三例患者出现副作用的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.6 左栏](attachment/ps-ex.pdf#page=6)
> - 参考答案 @[ps-ex, p.31](attachment/ps-ex.pdf#page=31)

> **To**:
>
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§2.2 泊松近似，p.41](attachment/概率论与数理统计教材%28第四版%29.pdf#page=57)

*题目*：

> [!cite] 第二章 ∙ 第 5 题
> 临床观察表明，某药物产生副作用的概率为 $0.002$。现在 $900$ 个患者服用该药物，求至少有 $3$ 例患者出现副作用的概率。

*答案*：

> [!cite] 第二章 ∙ 第 5 题
> 二项分布计算得 $P\{X\ge3\}\approx0.2693$，泊松近似值为 $0.2694$。

*解析*：

> [!example]- 解答
> 设出现副作用的患者数为 $X$，按各患者是否出现副作用相互独立计算，则 $X\sim B(900,0.002)$。
>
> $$
> P\{X\ge3\}=1-\sum_{k=0}^2 C_{900}^k(0.002)^k(0.998)^{900-k}\approx0.2693.
> $$
>
> 因为试验重数 $900$ 够大，而出现副作用的概率 $0.002$ 很小，故可认为 $X$ 近似服从泊松分布 $P(1.8)$。
>
> $$
> P\{X\ge3\}\approx\sum_{k=3}^{\infty}\frac{1.8^k}{k!}e^{-1.8}
> =1-e^{-1.8}\left(1+1.8+\frac{1.8^2}{2!}\right)\approx0.2694.
> $$

###### E2-6 一个周期内放射出的粒子数:

> **Bo**:
>
> - 原题 @[ps-ex, p.6 左栏](attachment/ps-ex.pdf#page=6)
> - 参考答案 @[ps-ex, p.31](attachment/ps-ex.pdf#page=31)

> **To**: 教材 @[§2.2 泊松分布，p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)

*题目*：

> [!cite] 第二章 ∙ 第 6 题
> 在一个周期内，放射源放射出的粒子数 $X$ 服从泊松分布。如果无粒子放射出的概率为 $1/3$，试求
>
> 1. $X$ 的分布律。
> 2. 放射出一个以上粒子的概率。

*答案*：

> [!cite] 第二章 ∙ 第 6 题
> 1. $P\{X=k\}=\dfrac{(\ln3)^k}{3k!}$，$k=0,1,2,\ldots$。
> 2. 按“多于一个”理解，$P\{X>1\}\approx0.3005$。若含一个，$P\{X\ge1\}=2/3$。

*解析*：

> [!example]- 解答
> 1. $X$ 服从泊松分布，故
>     $$
>     P\{X=k\}=\frac{\lambda^k}{k!}e^{-\lambda},\qquad k=0,1,2,\ldots,\quad\lambda>0.
>     $$
>     当 $k=0$ 时，$P\{X=0\}=1/3$，即 $e^{-\lambda}=1/3$，所以 $\lambda=\ln3$，$X\sim P(\ln3)$。
> 2. 放射出多于一个粒子的概率为
>     $$
>     P\{X>1\}=1-P\{X=0\}-P\{X=1\}
>     =1-\frac13-\frac{\ln3}{3}\approx0.3005.
>     $$
>     至少放射出一个粒子的概率为 $1-P\{X=0\}=2/3$。

###### E2-7 购买商品的顾客人数的分布:

> **Bo**:
>
> - 原题 @[ps-ex, p.6 右栏](attachment/ps-ex.pdf#page=6)
> - 参考答案 @[ps-ex, p.31](attachment/ps-ex.pdf#page=31)

> **To**:
>
> - 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§3.3 例 3.3.2 泊松分布与条件二项分布，p.70](attachment/概率论与数理统计教材%28第四版%29.pdf#page=86)

*题目*：

> [!cite] 第二章 ∙ 第 7 题
> 设进入时代天街商场的顾客人数 $X$ 服从参数为 $\lambda>0$ 的泊松分布，进入该商场的顾客购买商品的概率为 $p$，假定顾客是否购买商品是相互独立的，求该时间段内购买商品的顾客人数 $Y$ 所服从的分布。

*答案*：

> [!cite] 第二章 ∙ 第 7 题
> $Y$ 服从参数为 $\lambda p$ 的泊松分布。

*解析*：

> [!example]- 解答
> 已知 $X\sim P(\lambda)$，设购物的顾客数为 $Y$。由题设知，记 $q=1-p$，
>
> $$
> \begin{aligned}
> P\{X=m\}&=\frac{\lambda^m}{m!}e^{-\lambda},\quad m=0,1,2,\ldots,\\
> P\{Y=k\mid X=m\}&=\begin{cases}
> C_m^k p^k q^{m-k},&k=0,1,\ldots,m,\\
> 0,&k>m.
> \end{cases}
> \end{aligned}
> $$
>
> 由全概率公式，
>
> $$
> \begin{aligned}
> P\{Y=k\}&=\sum_{m=k}^{\infty}P\{X=m\}P\{Y=k\mid X=m\}\\
> &=\sum_{m=k}^{\infty}\frac{\lambda^m}{m!}e^{-\lambda}
> \frac{m!}{k!(m-k)!}p^k q^{m-k}\\
> &=\frac{(\lambda p)^k}{k!}e^{-\lambda}e^{\lambda q}
> =\frac{(\lambda p)^k}{k!}e^{-\lambda p},\quad k=0,1,2,\ldots
> \end{aligned}
> $$

###### E2-8 由反正切分布函数求系数和概率密度:

> **Bo**:
>
> - 原题 @[ps-ex, p.6 右栏](attachment/ps-ex.pdf#page=6)
> - 参考答案 @[ps-ex, p.32](attachment/ps-ex.pdf#page=32)

> **To**:
>
> - 教材 @[§2.1 分布函数的性质，p.34](attachment/概率论与数理统计教材%28第四版%29.pdf#page=50)
> - 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)

*题目*：

> [!cite] 第二章 ∙ 第 8 题
> 随机变量 $X$ 的分布函数为
>
> $$
> F(x)=A+B\arctan x,\qquad x\in\mathbb R.
> $$
>
> 求
>
> 1. 系数 $A,B$。
> 2. $X$ 落在区间 $(-1,1)$ 的概率。
> 3. $X$ 的概率密度。

*答案*：

> [!cite] 第二章 ∙ 第 8 题
> 1. $A=0.5$，$B=1/\pi$。
> 2. $P\{-1<X<1\}=1/2$。
> 3. $f(x)=\dfrac{1}{\pi(1+x^2)}$，$x\in\mathbb R$。

*解析*：

> [!example]- 解答
> 1. 由题意得
>     $$
>     \begin{cases}
>     F(-\infty)=0\Rightarrow A-\dfrac{\pi}{2}B=0,\\
>     F(+\infty)=1\Rightarrow A+\dfrac{\pi}{2}B=1,
>     \end{cases}
>     \quad\Rightarrow A=0.5,\quad B=\frac1\pi.
>     $$
> 2. $P\{-1<X<1\}=F(1)-F(-1)=\dfrac12$。
> 3. $f(x)=F'(x)=\dfrac1\pi\cdot\dfrac1{1+x^2}$，$x\in\mathbb R$。

###### E2-9 弹着点的距离分布与整批接受概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.6 右栏](attachment/ps-ex.pdf#page=6)
> - 参考答案 @[ps-ex, p.32](attachment/ps-ex.pdf#page=32)

> **To**:
>
> - 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)

*题目*：

> [!cite] 第二章 ∙ 第 9 题
> 从一批子弹中任意抽出 $5$ 发试射，若没有一发子弹落在靶心 $2$ 厘米以外，则接受该批子弹。设弹着点与靶心的距离 $X$ (厘米) 的概率密度为
>
> $$
> f(x)=\begin{cases}Axe^{-x^2},&0<x<3,\\0,&\text{其他}.\end{cases}
> $$
>
> 试求
>
> 1. 系数 $A$。
> 2. $X$ 的分布函数 $F(x)$。
> 3. 该批子弹被接受的概率。

*答案*：

> [!cite] 第二章 ∙ 第 9 题
> 1. $A=\dfrac2{1-e^{-9}}$。
> 2. 分布函数为
>     $$
>     F(x)=\begin{cases}
>     0,&x<0,\\
>     \dfrac{1-e^{-x^2}}{1-e^{-9}},&0\le x<3,\\
>     1,&x\ge3.
>     \end{cases}
>     $$
> 3. $\displaystyle\left(\frac{1-e^{-4}}{1-e^{-9}}\right)^5$。

*解析*：

> [!example]- 解答
> 1. 由概率密度的归一性，
>     $$
>     \int_{0}^{3}Axe^{-x^2}\,dx
>     =\left.-\frac A2e^{-x^2}\right|_0^3
>     =-\frac A2(e^{-9}-1)=1.
>     $$
>     故 $A=2/(1-e^{-9})$。
> 2. $F(x)=\int_{-\infty}^x f(t)\,dt$。当 $0\le x<3$ 时，
>     $$
>     F(x)=\int_0^x\frac2{1-e^{-9}}te^{-t^2}\,dt
>     =\frac{1-e^{-x^2}}{1-e^{-9}}.
>     $$
> 3. $P\{0<X\le2\}=F(2)=\dfrac{1-e^{-4}}{1-e^{-9}}$。设 $Y$ 表示落在靶心 $2$ 厘米以内的子弹数，按各次试射相互独立计算，则
>     $$
>     Y\sim B\left(5,\frac{1-e^{-4}}{1-e^{-9}}\right).
>     $$
>     该批子弹被接受的概率为 $P\{Y=5\}=[F(2)]^5$。

###### E2-10 由概率密度求分布函数与中位数:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 左栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.32](attachment/ps-ex.pdf#page=32)

> **To**: 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)

*题目*：

> [!cite] 第二章 ∙ 第 10 题
> 设随机变量 $X$ 的概率密度为
>
> $$
> f(x)=\begin{cases}6x(1-x),&0\le x\le1,\\0,&x<0\text{ 或 }x>1.\end{cases}
> $$
>
> 1. 求 $X$ 的分布函数。
> 2. 确定满足 $P\{X\le b\}=P\{X>b\}$ 的 $b$ 的取值。

*答案*：

> [!cite] 第二章 ∙ 第 10 题
> 1. 分布函数为
>     $$
>     F(x)=\begin{cases}0,&x<0,\\3x^2-2x^3,&0\le x<1,\\1,&x\ge1.\end{cases}
>     $$
> 2. $b=0.5$。

*解析*：

> [!example]- 解答
> 1. 由 $F(x)=\int_{-\infty}^x f(t)\,dt$，当 $0\le x<1$ 时，
>     $$
>     F(x)=\int_0^x6t(1-t)\,dt=3x^2-2x^3.
>     $$
>     当 $x<0$ 时 $F(x)=0$，当 $x\ge1$ 时 $F(x)=\int_0^1 6t(1-t)\,dt=1$。
> 2. $P\{X\le b\}=1-P\{X>b\}=P\{X>b\}$，所以 $F(b)=0.5$。由于 $F$ 在 $(0,1)$ 上严格递增，且 $F(0.5)=0.5$，故 $b=0.5$。

###### E2-11 分布函数在原点有跳跃的随机变量:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 左栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.33](attachment/ps-ex.pdf#page=33)

> **To**:
>
> - 教材 @[§2.1 分布函数的跳跃与点概率，p.35](attachment/概率论与数理统计教材%28第四版%29.pdf#page=51)
> - 教材 @[§2.2 离散型随机变量及其分布律，p.36](attachment/概率论与数理统计教材%28第四版%29.pdf#page=52)
> - 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)

*题目*：

> [!cite] 第二章 ∙ 第 11 题
> 已知随机变量 $X$ 的分布函数为
>
> $$
> F(x)=\begin{cases}0,&x<0,\\\dfrac{1+x}{2},&0\le x<1,\\1,&x\ge1.\end{cases}
> $$
>
> $X$ 是离散型随机变量吗？是连续型随机变量吗？说明理由。

*答案*：

> [!cite] 第二章 ∙ 第 11 题
> $X$ 既不是离散型随机变量，也不是连续型随机变量。

*解析*：

> [!example]- 解答
> 当 $0<x<1$ 时，$F(x)$ 连续且严格递增。此区间内各点的概率均为 $0$，而 $P\{0<X<1\}=1/2$，故 $X$ 不是离散型随机变量。  
> 又 $F(0-)=0$，$F(0)=F(0+)=1/2$，故 $F(x)$ 在 $x=0$ 处不连续，因此 $X$ 不是连续型随机变量。

###### E2-12 随机分割线段的长短比:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 左栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.33](attachment/ps-ex.pdf#page=33)

> **To**: 教材 @[§2.3 均匀分布，p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)

*题目*：

> [!cite] 第二章 ∙ 第 12 题
> 在长为 $L$ 的线段上随机选取一点，将其分为两段，求短的一段与长的一段之比小于 $1/4$ 的概率？

*答案*：

> [!cite] 第二章 ∙ 第 12 题
> $0.4$。

*解析*：

> [!example]- 解答
> 设在线段上随机地选取一点 $X$，$X$ 的分布函数为
>
> $$
> F(x)=\begin{cases}0,&x<0,\\x/L,&0\le x<L,\\1,&x\ge L.\end{cases}
> $$
>
> 由短的一段与长的一段之比小于 $1/4$，可得
>
> $$
> \frac{x}{L-x}<\frac14\quad\text{或}\quad\frac{L-x}{x}<\frac14
> \quad\Longrightarrow\quad x<\frac L5\quad\text{或}\quad x>\frac{4L}{5}.
> $$
>
> $$
> P\left\{X<\frac L5\right\}=F\left(\frac L5\right)=\frac15,\qquad
> P\left\{X>\frac{4L}5\right\}=1-F\left(\frac{4L}5\right)=\frac15.
> $$
>
> 所以，短的一段与长的一段之比小于 $1/4$ 的概率是 $0.4$。

###### E2-13 电子信号出现时间的条件概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 右栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.33](attachment/ps-ex.pdf#page=33)

> **To**:
>
> - 教材 @[§2.3 均匀分布，p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)
> - 教材 @[§1.3 条件概率，p.15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=31)

*题目*：

> [!cite] 第二章 ∙ 第 13 题
> 一电子信号在 $(0,T)$ 时间内随机出现，设 $0<t_0<t_1<T$。
>
> 1. 求信号在区间 $(t_0,t_1)$ 内出现的概率。
> 2. 已知信号在 $t_0$ 时刻前没有出现，求它在 $(t_0,t_1)$ 内出现的概率。

*答案*：

> [!cite] 第二章 ∙ 第 13 题
> 1. $\dfrac{t_1-t_0}{T}$。
> 2. $\dfrac{t_1-t_0}{T-t_0}$。

*解析*：

> [!example]- 解答
> 电子信号出现的时间 $X$ 在 $(0,T)$ 上服从均匀分布，其分布函数为
>
> $$
> F(x)=\begin{cases}0,&x<0,\\x/T,&0\le x<T,\\1,&x\ge T.\end{cases}
> $$
>
> 1. 信号出现在区间 $(t_0,t_1)$ 内的概率为
>     $$
>     P\{t_0<X<t_1\}=F(t_1)-F(t_0)=\frac{t_1-t_0}T.
>     $$
> 2. 信号在 $t_0$ 时刻前不出现，在 $(t_0,t_1)$ 内出现的概率为
>     $$
>     \begin{aligned}
>     P\{t_0<X<t_1\mid X\ge t_0\}
>     &=\frac{P\{t_0<X<t_1\}}{1-P\{X<t_0\}}\\
>     &=\frac{F(t_1)-F(t_0)}{1-F(t_0)}
>     =\frac{t_1-t_0}{T-t_0}.
>     \end{aligned}
>     $$

###### E2-14 两台电子仪器寿命的比较:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 右栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.33](attachment/ps-ex.pdf#page=33)

> **To**: 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)

*题目*：

> [!cite] 第二章 ∙ 第 14 题
> 两台新的电子仪器寿命分别为 $X_1,X_2$，$X_1\sim N(42,36)$，$X_2\sim N(45,9)$，若需连续使用仪器 $46$ 小时，问选用哪一台仪器较好？

*答案*：

> [!cite] 第二章 ∙ 第 14 题
> 选用第二台仪器比较好。

*解析*：

> [!example]- 解答
> $$
> \begin{aligned}
> P\{X_1>46\}&=1-\Phi\left(\frac{46-42}{6}\right)\approx0.2525,\\
> P\{X_2>46\}&=1-\Phi\left(\frac{46-45}{3}\right)\approx0.3694.
> \end{aligned}
> $$
>
> 因 $P\{X_2>46\}>P\{X_1>46\}$，选用第二台仪器比较好。

###### E2-15 电源电压与元件损坏的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 右栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.33](attachment/ps-ex.pdf#page=33)
> - 参考答案 @[ps-ex, p.34](attachment/ps-ex.pdf#page=34)

> **To**:
>
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)
> - 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
> - 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)

*题目*：

> [!cite] 第二章 ∙ 第 15 题
> 设电源电压 $X\sim N(220,25^2)$ (单位为 $\mathrm V$)，通常有三种状态。(a) 电压不超过 $200\,\mathrm V$，(b) 电压在 $200\,\mathrm V$ 至 $240\,\mathrm V$ 之间，(c) 电压超过 $240\,\mathrm V$。在上述三种状态下，某电子元件损坏的概率分别为 $0.1$，$0.001$ 及 $0.2$，试求
>
> 1. 该电子元件损坏的概率。
> 2. 在电子元件损坏的情况下，分析电压最可能处于什么状态？

*答案*：

> [!cite] 第二章 ∙ 第 15 题
> 1. $P(B)\approx0.06413$。
> 2. 最可能处于状态 (c)，即电压超过 $240\,\mathrm V$。

*解析*：

> [!example]- 解答
> 1. 记 $A_1,A_2,A_3$ 分别表示电压处于状态 (a)、(b)、(c)，$B=\{\text{该元件损坏}\}$，则 $A_1,A_2,A_3$ 构成 $\Omega$ 的一个划分，且
>     $$
>     P(B\mid A_1)=0.1,\quad P(B\mid A_2)=0.001,\quad P(B\mid A_3)=0.2.
>     $$
>     $$
>     \begin{aligned}
>     P(A_1)&=P\{X\le200\}=\Phi(-0.8)\approx0.21186,\\
>     P(A_3)&=P\{X>240\}=1-\Phi(0.8)\approx0.21186,\\
>     P(A_2)&=1-P(A_1)-P(A_3)\approx0.57629.
>     \end{aligned}
>     $$
>     由全概率公式，$P(B)=\sum_{i=1}^3P(A_i)P(B\mid A_i)\approx0.06413$。
> 2. 由贝叶斯公式
>     $$
>     P(A_i\mid B)=\frac{P(A_i)P(B\mid A_i)}{P(B)},\quad i=1,2,3.
>     $$
>     依次得 $0.3303,0.0090,0.6607$。在电子元件损坏的情况下，电压最可能处于状态 (c)。

###### E2-16 测量误差超限次数的泊松近似:

> **Bo**:
>
> - 原题 @[ps-ex, p.7 右栏](attachment/ps-ex.pdf#page=7)
> - 参考答案 @[ps-ex, p.34](attachment/ps-ex.pdf#page=34)

> **To**:
>
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§2.2 泊松近似，p.41](attachment/概率论与数理统计教材%28第四版%29.pdf#page=57)

*题目*：

> [!cite] 第二章 ∙ 第 16 题
> 设测量误差 $X\sim N(0,10^2)$，求在 $100$ 次独立重复测量中至少有 $3$ 次测量误差的绝对值大于 $19.6$ 的概率，并用泊松分布求其近似值。

*答案*：

> [!cite] 第二章 ∙ 第 16 题
> 二项分布计算得 $P\{Y\ge3\}\approx0.8817$，泊松近似值为 $0.8753$。

*解析*：

> [!example]- 解答
> 设 $100$ 次独立重复测量中测量误差的绝对值大于 $19.6$ 的次数为 $Y$，计算
>
> $$
> \begin{aligned}
> p&=P\{|X|>19.6\}=1-P\{|X|\le19.6\}\\
> &=1-[\Phi(1.96)-\Phi(-1.96)]=2-2\Phi(1.96)\approx0.05.
> \end{aligned}
> $$
>
> 则 $Y\sim B(100,p)$，
>
> $$
> P\{Y\ge3\}=1-\sum_{k=0}^2 C_{100}^k p^k(1-p)^{100-k}\approx0.8817.
> $$
>
> $Y$ 近似服从参数为 $5$ 的泊松分布，于是
>
> $$
> P\{Y\ge3\}\approx\sum_{k=3}^{\infty}e^{-5}\frac{5^k}{k!}
> =1-e^{-5}\left(1+5+\frac{5^2}{2!}\right)\approx0.8753.
> $$

###### E2-17 旧电视机还能使用四年以上的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.8 左栏](attachment/ps-ex.pdf#page=8)
> - 参考答案 @[ps-ex, p.34](attachment/ps-ex.pdf#page=34)

> **To**: 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)

*题目*：

> [!cite] 第二章 ∙ 第 17 题
> 设某型号电视机的有效使用时间 $X$ (年) 服从参数 (失效率) 为 $0.125$ 的指数分布。现在某人购买了一台该型号的旧电视，求它还能使用 $4$ 年以上的概率。

*答案*：

> [!cite] 第二章 ∙ 第 17 题
> $e^{-0.5}$。

*解析*：

> [!example]- 解答
> 设该电视已使用了 $\alpha$ 年，由指数分布的无后效性，所求为
>
> $$
> P\{X>\alpha+4\mid X>\alpha\}=P\{X>4\}=e^{-0.125\times4}=e^{-0.5}.
> $$

###### E2-18 相继两次故障之间的时间间隔:

> **Bo**:
>
> - 原题 @[ps-ex, p.8 左栏](attachment/ps-ex.pdf#page=8)
> - 参考答案 @[ps-ex, p.34](attachment/ps-ex.pdf#page=34)

> **To**:
>
> - 教材 @[§2.2 泊松分布，p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)

*题目*：

> [!cite] 第二章 ∙ 第 18 题
> 假设一大型设备在任何长为 $t$ 的时间内发生故障的次数 $N(t)$ 服从参数为 $\lambda t$ 的泊松分布。  
> 求
>
> 1. 相继两次故障之间的时间间隔 $T$ 的概率分布。
> 2. 已知设备无故障工作了 $10$ 小时，还能正常工作 $10$ 小时以上的概率。

*答案*：

> [!cite] 第二章 ∙ 第 18 题
> 1. $T$ 服从参数为 $\lambda$ 的指数分布。
> 2. $e^{-10\lambda}$。

*解析*：

> [!example]- 解答
> 1. 按齐次泊松过程计算，
>     $$
>     F_T(t)=P\{T\le t\}=\begin{cases}
>     0,&t<0,\\
>     1-P\{N(t)=0\}=1-e^{-\lambda t},&t\ge0.
>     \end{cases}
>     $$
>     可见 $T$ 服从参数为 $\lambda$ 的指数分布。
> 2. 利用指数分布的无后效性有
>     $$
>     P\{T>20\mid T>10\}=P\{T>10\}=1-F_T(10)=e^{-10\lambda}.
>     $$

###### E2-19 由电子管寿命的可靠性要求确定标准差:

> **Bo**:
>
> - 原题 @[ps-ex, p.8 左栏](attachment/ps-ex.pdf#page=8)
> - 参考答案 @[ps-ex, p.34](attachment/ps-ex.pdf#page=34)

> **To**:
>
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)
> - 教材 @[§2.3 标准正态分布的上侧分位数，p.49](attachment/概率论与数理统计教材%28第四版%29.pdf#page=65)

*题目*：

> [!cite] 第二章 ∙ 第 19 题
> 某工厂生产的电子管寿命 $X$ (单位为小时) 服从正态分布 $N(1600,\sigma^2)$，如果要求电子管的寿命在 $1200$ 小时以上的概率达到 $0.96$，求 $\sigma$ 值。

*答案*：

> [!cite] 第二章 ∙ 第 19 题
> $0<\sigma\le\dfrac{400}{\Phi^{-1}(0.96)}$，上限约为 $228.48$ 小时。若概率恰为 $0.96$，则取此上限。

*解析*：

> [!example]- 解答
> $X\sim N(1600,\sigma^2)$，故
>
> $$
> \begin{aligned}
> P\{X>1200\}&=1-\Phi\left(\frac{1200-1600}{\sigma}\right)\\
> &=\Phi\left(\frac{400}{\sigma}\right)\ge0.96.
> \end{aligned}
> $$
>
> 所以 $400/\sigma\ge\Phi^{-1}(0.96)\approx1.750686$，即 $\sigma\le400/\Phi^{-1}(0.96)$。

---

## 第三章 多维随机变量

###### E3-1 联合分布函数的系数与边缘分布函数:

> **Bo**:
>
> - 原题 @[ps-ex, p.8 右栏](attachment/ps-ex.pdf#page=8)
> - 参考答案 @[ps-ex, p.35](attachment/ps-ex.pdf#page=35)

> **To**:
>
> - 教材 @[§3.1 联合分布函数，p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
> - 教材 @[§3.1 联合分布函数的性质与边缘分布函数，p.58](attachment/概率论与数理统计教材%28第四版%29.pdf#page=74)

*题目*：

> [!cite] 第三章 ∙ 第 1 题
> 二维随机变量 $(X,Y)$ 的联合分布函数为
>
> $$
> F(x,y)=A\left(B+\arctan\frac{x}{2}\right)\left(C+\arctan\frac{y}{3}\right),\quad(x,y)\in\mathbb R^2,
> $$
>
> 试求
>
> 1. 系数 $A,B,C$。
> 2. 边缘分布函数。

*答案*：

> [!cite] 第三章 ∙ 第 1 题
> 1. $A=1/\pi^2$，$B=C=\pi/2$。
> 2. $F_X(x)=\dfrac1\pi\left(\dfrac\pi2+\arctan\dfrac x2\right)$，$F_Y(y)=\dfrac1\pi\left(\dfrac\pi2+\arctan\dfrac y3\right)$。

*解析*：

> [!example]- 解答
> 1. 由联合分布函数的性质，
>     $$
>     \begin{aligned}
>     \lim_{x\to-\infty}F(x,y)&=A\left(B-\frac\pi2\right)\left(C+\arctan\frac y3\right)=0,\\
>     \lim_{y\to-\infty}F(x,y)&=A\left(B+\arctan\frac x2\right)\left(C-\frac\pi2\right)=0.
>     \end{aligned}
>     $$
>     故 $B=C=\pi/2$。又 $F(+\infty,+\infty)=A(B+\pi/2)(C+\pi/2)=1$，得 $A=1/\pi^2$。
> 2. 分别令 $y\to+\infty$ 和 $x\to+\infty$，得
>     $$
>     \begin{aligned}
>     F_X(x)&=\lim_{y\to+\infty}F(x,y)=\frac1\pi\left(\frac\pi2+\arctan\frac x2\right),\quad x\in\mathbb R,\\
>     F_Y(y)&=\lim_{x\to+\infty}F(x,y)=\frac1\pi\left(\frac\pi2+\arctan\frac y3\right),\quad y\in\mathbb R.
>     \end{aligned}
>     $$

###### E3-2 两次取球的联合分布律与边缘分布律:

> **Bo**:
>
> - 原题 @[ps-ex, p.8 右栏](attachment/ps-ex.pdf#page=8)
> - 参考答案 @[ps-ex, p.35](attachment/ps-ex.pdf#page=35)

> **To**:
>
> - 教材 @[§3.1 联合分布律与边缘分布律，p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
> - 教材 @[§3.1 放回与不放回摸球试验，p.60](attachment/概率论与数理统计教材%28第四版%29.pdf#page=76)

*题目*：

> [!cite] 第三章 ∙ 第 2 题
> 袋中有 $4$ 个球，分别标有数字 $1,2,2,3$，从中随机取出一球，再取第二次，分别以 $X,Y$ 记第一次、第二次取到球上的号码，求
>
> 1. $(X,Y)$ 的联合分布律。
> 2. $(X,Y)$ 的边缘分布律。

*答案*：

> [!cite] 第三章 ∙ 第 2 题
> | $X\backslash Y$ | $1$ | $2$ | $3$ | $p_{i\cdot}$ |
> | :---: | :---: | :---: | :---: | :---: |
> | $1$ | $0$ | $1/6$ | $1/12$ | $1/4$ |
> | $2$ | $1/6$ | $1/6$ | $1/6$ | $1/2$ |
> | $3$ | $1/12$ | $1/6$ | $0$ | $1/4$ |
> | $p_{\cdot j}$ | $1/4$ | $1/2$ | $1/4$ | $1$ |

*解析*：

> [!example]- 解答
> 1. 按不放回取球计算。其中
>     $$
>     \begin{aligned}
>     p_{12}&=P\{X=1,Y=2\}\\
>     &=P\{X=1\}P\{Y=2\mid X=1\}=\frac14\cdot\frac23=\frac16.
>     \end{aligned}
>     $$
>     其余概率类似。
> 2. 分别按行、按列求和，即得上表最后一列和最后一行的边缘分布律。

###### E3-3 由联合分布律求联合分布函数:

> **Bo**:
>
> - 原题 @[ps-ex, p.8 右栏](attachment/ps-ex.pdf#page=8)
> - 参考答案 @[ps-ex, p.35](attachment/ps-ex.pdf#page=35)

> **To**:
>
> - 教材 @[§3.1 联合分布函数，p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
> - 教材 @[§3.1 联合分布律与边缘分布律，p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)

*题目*：

> [!cite] 第三章 ∙ 第 3 题
> 随机变量 $(X,Y)$ 的联合分布律为
>
> | $X\backslash Y$ | $-1$ | $0$ |
> | :---: | :---: | :---: |
> | $1$ | $1/4$ | $1/4$ |
> | $2$ | $1/6$ | $a$ |
>
> 求
>
> 1. $a$ 的值。
> 2. $(X,Y)$ 的联合分布函数。

*答案*：

> [!cite] 第三章 ∙ 第 3 题
> 1. $a=1/3$。
> 2. 联合分布函数为
>     $$
>     F(x,y)=\begin{cases}
>     0,&x<1\text{ 或 }y<-1,\\
>     1/4,&1\le x<2,\ -1\le y<0,\\
>     5/12,&x\ge2,\ -1\le y<0,\\
>     1/2,&1\le x<2,\ y\ge0,\\
>     1,&x\ge2,\ y\ge0.
>     \end{cases}
>     $$

*解析*：

> [!example]- 解答
> 1. 由归一性知 $a=1-1/4-1/4-1/6=1/3$。
> 2. 由 $F(x,y)=P\{X\le x,Y\le y\}$，将表中满足条件的各项相加。例如 $x\ge2,-1\le y<0$ 时，$F(x,y)=1/4+1/6=5/12$。

###### E3-4 抛物线区域上的联合概率密度:

> **Bo**:
>
> - 原题 @[ps-ex, p.9 左栏](attachment/ps-ex.pdf#page=9)
> - 参考答案 @[ps-ex, p.35](attachment/ps-ex.pdf#page=35)

> **To**: 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)

*题目*：

> [!cite] 第三章 ∙ 第 4 题
> 假设 $(X,Y)$ 的联合概率密度为
>
> $$
> f(x,y)=\begin{cases}Cx^2y,&x^2\le y\le1,\\0,&\text{其它}.\end{cases}
> $$
>
> 试求
>
> 1. 常数 $C$。
> 2. $P\{X\ge Y\}$。
> 3. $P\{\tfrac14\le Y\le1\}$。

*答案*：

> [!cite] 第三章 ∙ 第 4 题
> 1. $C=21/4$。
> 2. $P\{X\ge Y\}=0.15$。
> 3. $P\{\tfrac14\le Y\le1\}=127/128$。

*解析*：

> [!example]- 解答
> 1. $f(x,y)$ 是变量 $(X,Y)$ 的联合概率密度，故
>     $$
>     1=\int_{-1}^1\int_{x^2}^1 Cx^2y\,dy\,dx=\frac4{21}C,\qquad C=\frac{21}4.
>     $$
> 2. 在 $x^2\le y\le1$ 内取 $x\ge y$ 的部分，得
>     $$
>     P\{X\ge Y\}=\int_0^1\int_{x^2}^x\frac{21}4x^2y\,dy\,dx=0.15.
>     $$
> 3. 先对 $x$ 积分，得
>     $$
>     P\left\{\frac14\le Y\le1\right\}
>     =\int_{1/4}^1dy\int_{-\sqrt y}^{\sqrt y}\frac{21}4x^2y\,dx=\frac{127}{128}.
>     $$

###### E3-5 矩形区域的概率与联合分布函数:

> **Bo**:
>
> - 原题 @[ps-ex, p.9 左栏](attachment/ps-ex.pdf#page=9)
> - 参考答案 @[ps-ex, p.36](attachment/ps-ex.pdf#page=36)

> **To**: 教材 @[§3.1 联合概率密度，p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)

*题目*：

> [!cite] 第三章 ∙ 第 5 题
> 设二维随机变量 $(X,Y)$ 的联合概率密度为
>
> $$
> f(x,y)=\begin{cases}12e^{-(3x+4y)},&x>0,y>0,\\0,&\text{其它}.\end{cases}
> $$
>
> 试求
>
> 1. $P\{0\le X\le1,0\le Y\le2\}$。
> 2. 联合分布函数 $F(x,y)$。

*答案*：

> [!cite] 第三章 ∙ 第 5 题
> 1. $(1-e^{-3})(1-e^{-8})\approx0.9499$。
> 2. 联合分布函数为
>     $$
>     F(x,y)=\begin{cases}(1-e^{-3x})(1-e^{-4y}),&x>0,y>0,\\0,&\text{其它}.\end{cases}
>     $$

*解析*：

> [!example]- 解答
> 1. 由联合概率密度得
>     $$
>     \begin{aligned}
>     P\{0\le X\le1,0\le Y\le2\}
>     &=\int_0^1\int_0^2 12e^{-(3x+4y)}\,dy\,dx\\
>     &=e^{-11}-e^{-3}-e^{-8}+1\approx0.9499.
>     \end{aligned}
>     $$
> 2. 当 $x>0,y>0$ 时，
>     $$
>     F(x,y)=12\int_0^x e^{-3u}\,du\int_0^y e^{-4v}\,dv
>     =(e^{-4y}-1)(e^{-3x}-1).
>     $$
>     当 $x\le0$ 或 $y\le0$ 时，$F(x,y)=0$。

###### E3-6 两人乘同一辆公交车的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.9 左栏](attachment/ps-ex.pdf#page=9)
> - 参考答案 @[ps-ex, p.36](attachment/ps-ex.pdf#page=36)

> **To**:
>
> - 教材 @[§3.1 二维均匀分布，p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
> - 教材 @[§3.5 及时赶上火车的概率问题，p.85](attachment/概率论与数理统计教材%28第四版%29.pdf#page=101)

*题目*：

> [!cite] 第三章 ∙ 第 6 题
> 甲乙两人约定在下午 $1$ 点到 $2$ 点之间的任意时刻独立到达某车站乘坐公交车，这段时间内共有四班公交车，它们开车的时刻分别为 $1{:}15,1{:}30,1{:}45,2{:}00$。若他们约定
>
> 1. 见车就乘。
> 2. 最多等一辆车。
>
> 求他们乘同一辆车的概率。

*答案*：

> [!cite] 第三章 ∙ 第 6 题
> 1. $1/4$。
> 2. $5/8$。

*解析*：

> [!example]- 解答
> 设甲乙两人到车站的时间 (自下午 $1$ 点起以小时计) 分别为 $x,y$，在单位正方形上服从均匀分布。
>
> 1. 甲乙两人见车就乘，则
>     $$
>     \frac{n-1}4\le x\le\frac n4,\qquad
>     \frac{n-1}4\le y\le\frac n4,\quad n=1,2,3,4.
>     $$
>     故 $p=4(1/4)^2=1/4$。
> 2. 最多等一辆车，则两人到达的时段相同或相邻，即对某个 $n=1,2,3$，$x,y$ 都在 $[(n-1)/4,(n+1)/4]$ 内。除去相隔至少两个时段的 $6$ 个小正方形，得 $p=1-6(1/4)^2=5/8$。

###### E3-7 二维标准正态分布在圆内的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.9 右栏](attachment/ps-ex.pdf#page=9)
> - 参考答案 @[ps-ex, p.36](attachment/ps-ex.pdf#page=36)

> **To**:
>
> - 教材 @[§3.1 二维正态分布，p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
> - 教材 @[§3.4 例 3.4.6 到原点的距离，p.77](attachment/概率论与数理统计教材%28第四版%29.pdf#page=93)

*题目*：

> [!cite] 第三章 ∙ 第 7 题
> 设二维随机变量 $(X,Y)\sim N(0,1;0,1;0)$，计算 $P\{X^2+Y^2<r\}$，其中 $r>0$。

*答案*：

> [!cite] 第三章 ∙ 第 7 题
> $P\{X^2+Y^2<r\}=1-e^{-r/2}$。

*解析*：

> [!example]- 解答
> $f(x,y)=\dfrac1{2\pi}e^{-(x^2+y^2)/2}$。用极坐标得
>
> $$
> \begin{aligned}
> P\{X^2+Y^2<r\}
> &=\iint_{x^2+y^2<r}\frac1{2\pi}e^{-(x^2+y^2)/2}\,dx\,dy\\
> &=\int_0^{2\pi}d\theta\int_0^{\sqrt r}\frac1{2\pi}e^{-\rho^2/2}\rho\,d\rho
> =1-e^{-r/2}.
> \end{aligned}
> $$

###### E3-8 由独立性确定联合分布律中的参数:

> **Bo**:
>
> - 原题 @[ps-ex, p.9 右栏](attachment/ps-ex.pdf#page=9)
> - 参考答案 @[ps-ex, p.36](attachment/ps-ex.pdf#page=36)

> **To**:
>
> - 教材 @[§3.1 联合分布律与边缘分布律，p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
> - 教材 @[§3.2 随机变量的独立性，p.66](attachment/概率论与数理统计教材%28第四版%29.pdf#page=82)

*题目*：

> [!cite] 第三章 ∙ 第 8 题
> 设二维随机变量 $(X,Y)$ 的联合分布律为
>
> | $X\backslash Y$ | $1$ | $2$ | $3$ |
> | :---: | :---: | :---: | :---: |
> | $1$ | $1/6$ | $1/9$ | $1/18$ |
> | $2$ | $1/3$ | $\alpha$ | $\beta$ |
>
> 问 $\alpha$ 和 $\beta$ 取什么值时，$X$ 与 $Y$ 相互独立？

*答案*：

> [!cite] 第三章 ∙ 第 8 题
> $\alpha=2/9$，$\beta=1/9$。

*解析*：

> [!example]- 解答
> 由归一性有 $\alpha+\beta=1/3$，故 $P\{X=2\}=1/3+\alpha+\beta=2/3$。要使 $X,Y$ 相互独立，则
>
> $$
> \begin{aligned}
> \alpha&=P\{X=2\}P\{Y=2\}=\frac23\left(\frac19+\alpha\right),\\
> \beta&=P\{X=2\}P\{Y=3\}=\frac23\left(\frac1{18}+\beta\right).
> \end{aligned}
> $$
>
> 以上两式解得 $\beta=1/9,\alpha=2/9$。代回表中，各项均等于相应的边缘概率之积。

###### E3-9 三角形区域上的边缘密度与独立性:

> **Bo**:
>
> - 原题 @[ps-ex, p.9 右栏](attachment/ps-ex.pdf#page=9)
> - 参考答案 @[ps-ex, p.36](attachment/ps-ex.pdf#page=36)

> **To**:
>
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)

*题目*：

> [!cite] 第三章 ∙ 第 9 题
> 设 $(X,Y)$ 的联合概率密度为
>
> $$
> f(x,y)=\begin{cases}8xy,&0\le x\le y\le1,\\0,&\text{其它}.\end{cases}
> $$
>
> 问 $X$ 与 $Y$ 是否相互独立？

*答案*：

> [!cite] 第三章 ∙ 第 9 题
> $X,Y$ 不相互独立。

*解析*：

> [!example]- 解答
> 由题意得
>
> $$
> \begin{aligned}
> f_X(x)&=\int_{-\infty}^{+\infty}f(x,y)\,dy
> =\begin{cases}\displaystyle\int_x^1 8xy\,dy=4x(1-x^2),&0<x<1,\\0,&\text{其它},\end{cases}\\
> f_Y(y)&=\int_{-\infty}^{+\infty}f(x,y)\,dx
> =\begin{cases}\displaystyle\int_0^y 8xy\,dx=4y^3,&0<y<1,\\0,&\text{其它}.\end{cases}
> \end{aligned}
> $$
>
> 在 $0<y<x<1$ 上，$f(x,y)=0$，而 $f_X(x)f_Y(y)>0$，故 $X,Y$ 不相互独立。

###### E3-10 矩形区域上的归一化与独立性:

> **Bo**:
>
> - 原题 @[ps-ex, p.10 左栏](attachment/ps-ex.pdf#page=10)
> - 参考答案 @[ps-ex, p.36](attachment/ps-ex.pdf#page=36)

> **To**:
>
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)

*题目*：

> [!cite] 第三章 ∙ 第 10 题
> 设 $(X,Y)$ 的联合概率密度为
>
> $$
> f(x,y)=\begin{cases}Cxy^2,&0<x<1,0<y<1,\\0,&\text{其它}.\end{cases}
> $$
>
> 确定常数 $C$，并讨论 $X$ 与 $Y$ 的独立性。

*答案*：

> [!cite] 第三章 ∙ 第 10 题
> $C=6$，$X,Y$ 相互独立。

*解析*：

> [!example]- 解答
> 1. 由归一性，
>     $$
>     1=C\int_0^1x\,dx\int_0^1y^2\,dy=\frac C6,\qquad C=6.
>     $$
> 2. 当 $0<x<1,0<y<1$ 时，
>     $$
>     f_X(x)=\int_0^1 6xy^2\,dy=2x,\qquad
>     f_Y(y)=\int_0^1 6xy^2\,dx=3y^2.
>     $$
>     各自在相应区间外为 $0$。故 $f_X(x)f_Y(y)=f(x,y)$，$X,Y$ 相互独立。

###### E3-11 正方形上的均匀分布与条件概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.10 左栏](attachment/ps-ex.pdf#page=10)
> - 参考答案 @[ps-ex, p.37](attachment/ps-ex.pdf#page=37)

> **To**:
>
> - 教材 @[§3.1 二维均匀分布，p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
> - 教材 @[§3.3 条件概率密度，p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
> - 教材 @[§1.3 条件概率，p.15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=31)

*题目*：

> [!cite] 第三章 ∙ 第 11 题
> 设 $(X,Y)$ 在 $(1,0),(0,1),(-1,0),(0,-1)$ 四点构成的正方形上服从均匀分布，求
>
> 1. 条件概率密度 $f_{Y\mid X}(y\mid x)$。
> 2. 计算概率 $P\{Y>\tfrac12\mid X<\tfrac12\}$。

*答案*：

> [!cite] 第三章 ∙ 第 11 题
> 1. 当 $|x|<1$ 时，
>     $$
>     f_{Y\mid X}(y\mid x)=\begin{cases}
>     \dfrac1{2(1-|x|)},&|y|<1-|x|,\\
>     0,&\text{其它}.
>     \end{cases}
>     $$
>     当 $|x|\ge1$ 时，$f_X(x)=0$，上式无定义。
> 2. $P\{Y>\tfrac12\mid X<\tfrac12\}=1/7$。

*解析*：

> [!example]- 解答
> 1. 记 $D=\{(x,y)\mid |x|+|y|\le1\}$，则
>     $$
>     f(x,y)=\begin{cases}1/2,&(x,y)\in D,\\0,&(x,y)\notin D,\end{cases}
>     $$
>     由此得
>     $$
>     f_X(x)=\int_{-\infty}^{+\infty} f(x,y)\,dy
>     =\begin{cases}1+x,&-1\le x<0,\\1-x,&0\le x\le1,\\0,&\text{其它}.\end{cases}
>     $$
>     当 $|x|<1$ 时，$y$ 的取值范围为 $-(1-|x|)\le y\le1-|x|$，由 $f_{Y\mid X}(y\mid x)=f(x,y)/f_X(x)$ 即得。
> 2. 由于 $(X,Y)$ 是二维均匀分布，$D$ 上方和右方分别由 $y=1/2$ 和 $x=1/2$ 截出的小三角形面积均为 $1/4$，故
>     $$
>     P\left\{Y>\frac12\,\middle|\,X<\frac12\right\}
>     =\frac{P\{X<1/2,Y>1/2\}}{P\{X<1/2\}}=\frac{1/8}{7/8}=\frac17.
>     $$

###### E3-12 由边缘密度和条件分布求联合密度:

> **Bo**:
>
> - 原题 @[ps-ex, p.10 左栏](attachment/ps-ex.pdf#page=10)
> - 参考答案 @[ps-ex, p.37](attachment/ps-ex.pdf#page=37)

> **To**:
>
> - 教材 @[§3.3 条件概率密度，p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
> - 教材 @[§3.3 由条件密度和边缘密度求联合密度，p.72](attachment/概率论与数理统计教材%28第四版%29.pdf#page=88)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)

*题目*：

> [!cite] 第三章 ∙ 第 12 题
> 设 $(X,Y)$ 是二维连续型随机变量，已知 $X$ 的边缘概率密度为
>
> $$
> f_X(x)=\begin{cases}2x,&0<x<1,\\0,&\text{其它}.\end{cases}
> $$
>
> 对任意 $x\in(0,1)$，在 $X=x$ 的条件下，$Y\sim U(0,x)$。
>
> 1. 求 $(X,Y)$ 的联合概率密度。
> 2. 判断 $X,Y$ 是否相互独立，给出证明。

*答案*：

> [!cite] 第三章 ∙ 第 12 题
> 1. 联合概率密度为
>     $$
>     f(x,y)=\begin{cases}2,&0<y<x<1,\\0,&\text{其它}.\end{cases}
>     $$
> 2. $X,Y$ 不独立。

*解析*：

> [!example]- 解答
> 1. 对 $0<x<1$，
>     $$
>     f_{Y\mid X}(y\mid x)=\begin{cases}1/x,&0<y<x,\\0,&\text{其它}.\end{cases}
>     $$
>     故在 $0<y<x<1$ 时，$f(x,y)=f_{Y\mid X}(y\mid x)f_X(x)=2$，其它地方为 $0$。
> 2. 由
>     $$
>     f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx
>     =\begin{cases}2(1-y),&0<y<1,\\0,&\text{其它},\end{cases}
>     $$
>     知 $0<x<y<1$ 时 $f(x,y)\ne f_X(x)f_Y(y)$，故 $X,Y$ 不独立。

###### E3-13 独立指数变量的条件密度与大小比较:

> **Bo**:
>
> - 原题 @[ps-ex, p.10 右栏](attachment/ps-ex.pdf#page=10)
> - 参考答案 @[ps-ex, p.37](attachment/ps-ex.pdf#page=37)

> **To**:
>
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
> - 教材 @[§3.3 条件概率密度，p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)

*题目*：

> [!cite] 第三章 ∙ 第 13 题
> 设随机变量 $X$ 与 $Y$ 分别服从参数为 $\lambda_1$ 和 $\lambda_2$ 的指数分布，且二者相互独立。求
>
> 1. $f_{Y\mid X}(y\mid x)$。
> 2. $Z=\begin{cases}1,&X\le Y,\\0,&X>Y\end{cases}$ 的分布律。

*答案*：

> [!cite] 第三章 ∙ 第 13 题
> 1. 对 $x>0$，
>     $$
>     f_{Y\mid X}(y\mid x)=\begin{cases}\lambda_2e^{-\lambda_2y},&y\ge0,\\0,&y<0.\end{cases}
>     $$
> 2. $P\{Z=1\}=\dfrac{\lambda_1}{\lambda_1+\lambda_2}$，$P\{Z=0\}=\dfrac{\lambda_2}{\lambda_1+\lambda_2}$。

*解析*：

> [!example]- 解答
> 1. 因 $X$ 与 $Y$ 相互独立，故 $f_{Y\mid X}(y\mid x)=f_Y(y)$。
> 2. 因 $X$ 与 $Y$ 相互独立，
>     $$
>     f(x,y)=f_X(x)f_Y(y)=\begin{cases}
>     \lambda_1\lambda_2 e^{-\lambda_1x-\lambda_2y},&x\ge0,y\ge0,\\0,&\text{其它}.
>     \end{cases}
>     $$
>     故
>     $$
>     \begin{aligned}
>     P\{Z=1\}&=P\{X\le Y\}=\iint_{x\le y} f(x,y)\,dx\,dy\\
>     &=\int_0^\infty\left(\int_x^\infty\lambda_1\lambda_2 e^{-\lambda_1x-\lambda_2y}\,dy\right)dx
>     =\frac{\lambda_1}{\lambda_1+\lambda_2}.
>     \end{aligned}
>     $$
>     $P\{Z=0\}=1-P\{Z=1\}=\dfrac{\lambda_2}{\lambda_1+\lambda_2}$。

###### E3-14 离散型随机变量的线性变换与余弦变换:

> **Bo**:
>
> - 原题 @[ps-ex, p.10 右栏](attachment/ps-ex.pdf#page=10)
> - 参考答案 @[ps-ex, p.38](attachment/ps-ex.pdf#page=38)

> **To**: 教材 @[§3.4 离散型随机变量的函数及其分布律，p.73](attachment/概率论与数理统计教材%28第四版%29.pdf#page=89)

*题目*：

> [!cite] 第三章 ∙ 第 14 题
> 已知离散型随机变量 $X$ 的分布律为
>
> | $X$ | $0$ | $\pi/2$ | $\pi$ |
> | :---: | :---: | :---: | :---: |
> | $p$ | $1/4$ | $1/2$ | $1/4$ |
>
> 试求 $Y=\dfrac23X+2$ 和 $Z=\cos X$ 的分布律。

*答案*：

> [!cite] 第三章 ∙ 第 14 题
> | $Y$ | $2$ | $\pi/3+2$ | $2\pi/3+2$ |
> | :---: | :---: | :---: | :---: |
> | $P\{Y=y_i\}$ | $1/4$ | $1/2$ | $1/4$ |
> | $Z$ | $1$ | $0$ | $-1$ |
> | $P\{Z=z_i\}$ | $1/4$ | $1/2$ | $1/4$ |

*解析*：

> [!example]- 解答
> 将 $X=0,\pi/2,\pi$ 分别代入 $Y=\dfrac23X+2$ 和 $Z=\cos X$。每种变换所得的三个值互不相同，相应的概率仍为 $1/4,1/2,1/4$。

###### E3-15 两个独立标准正态变量之和的区间概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.10 右栏](attachment/ps-ex.pdf#page=10)
> - 参考答案 @[ps-ex, p.38](attachment/ps-ex.pdf#page=38)

> **To**:
>
> - 教材 @[§3.1 二维正态分布，p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
> - 教材 @[§3.4 正态分布的可加性，p.81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=97)
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)

*题目*：

> [!cite] 第三章 ∙ 第 15 题
> 设随机变量 $X$ 和 $Y$ 的联合概率密度为
>
> $$
> f(x,y)=\frac1{2\pi}e^{-\frac12(x^2+y^2)},\qquad (x,y)\in\mathbb R^2.
> $$
>
> 计算概率 $P\{-\sqrt2<X+Y<2\sqrt2\}$。

*答案*：

> [!cite] 第三章 ∙ 第 15 题
> $\Phi(2)-\Phi(-1)\approx0.8186$。

*解析*：

> [!example]- 解答
> $f_X(x)=\dfrac1{\sqrt{2\pi}}e^{-x^2/2}$，$f_Y(y)=\dfrac1{\sqrt{2\pi}}e^{-y^2/2}$，且 $f(x,y)=f_X(x)f_Y(y)$。  
> $X,Y$ 相互独立，$X\sim N(0,1),Y\sim N(0,1)$，由正态分布的可加性知 $Z=X+Y\sim N(0,2)$，$f_Z(z)=\dfrac1{\sqrt{2}\sqrt{2\pi}}e^{-z^2/4}$。故
>
> $$
> \begin{aligned}
> P\{-\sqrt2<X+Y<2\sqrt2\}
> &=\int_{-\sqrt2}^{2\sqrt2} f_Z(z)\,dz\\
> &=\int_{-1}^2\frac1{\sqrt{2\pi}}e^{-u^2/2}\,du
> =\Phi(2)-\Phi(-1)\approx0.8186.
> \end{aligned}
> $$

###### E3-16 正态变量的指数与绝对值的概率密度:

> **Bo**:
>
> - 原题 @[ps-ex, p.11 左栏](attachment/ps-ex.pdf#page=11)
> - 参考答案 @[ps-ex, p.38](attachment/ps-ex.pdf#page=38)

> **To**:
>
> - 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)
> - 教材 @[§3.4 单调函数的密度变换公式，p.78](attachment/概率论与数理统计教材%28第四版%29.pdf#page=94)

*题目*：

> [!cite] 第三章 ∙ 第 16 题
> 设 $X\sim N(\mu,\sigma^2)$，写出下列随机变量的概率密度。
>
> 1. $Y=e^X$。
> 2. $Y=|X|$。

*答案*：

> [!cite] 第三章 ∙ 第 16 题
> 1. $Y=e^X$ 时，
>     $$
>     f_Y(y)=\begin{cases}\dfrac1{\sigma y\sqrt{2\pi}}e^{-\frac{(\ln y-\mu)^2}{2\sigma^2}},&y>0,\\0,&y\le0.\end{cases}
>     $$
> 2. $Y=|X|$ 时，
>     $$
>     f_Y(y)=\begin{cases}
>     \dfrac1{\sigma\sqrt{2\pi}}\left(e^{-\frac{(y-\mu)^2}{2\sigma^2}}+e^{-\frac{(y+\mu)^2}{2\sigma^2}}\right),&y>0,\\
>     0,&y\le0.
>     \end{cases}
>     $$

*解析*：

> [!example]- 解答
> $X\sim N(\mu,\sigma^2)$，故 $f_X(x)=\dfrac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)},\ x\in\mathbb R$。
>
> 1. $x=\ln y$ 可导，且 $y'=e^x>0$。令 $h(y)=\ln y$，则 $h'(y)=1/y$，当 $y>0$ 时，$f_Y(y)=f_X[h(y)]\,|h'(y)|=f_X(\ln y)/y$。
> 2. $F_Y(y)=P\{|X|\le y\}$。当 $y>0$ 时，
>     $$
>     F_Y(y)=P\{-y\le X\le y\}=\int_{-y}^y f_X(x)\,dx.
>     $$
>     当 $y\le0$ 时，$F_Y(y)=0$。故 $y>0$ 时，$f_Y(y)=F'_Y(y)=f_X(y)+f_X(-y)$。

###### E3-17 二次函数变换的分布函数与概率密度:

> **Bo**:
>
> - 原题 @[ps-ex, p.11 左栏](attachment/ps-ex.pdf#page=11)
> - 参考答案 @[ps-ex, p.38](attachment/ps-ex.pdf#page=38)

> **To**: 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)

*题目*：

> [!cite] 第三章 ∙ 第 17 题
> 设随机变量 $X$ 的概率密度为
>
> $$
> f(x)=\begin{cases}x/2,&0\le x\le2,\\0,&\text{其它}.\end{cases}
> $$
>
> 求 $Y=X(2-X)$ 的分布函数和概率密度。

*答案*：

> [!cite] 第三章 ∙ 第 17 题
> $$
> F_Y(y)=\begin{cases}0,&y<0,\\1-\sqrt{1-y},&0\le y<1,\\1,&y\ge1,\end{cases}
> \qquad
> f_Y(y)=\begin{cases}\dfrac1{2\sqrt{1-y}},&0<y<1,\\0,&\text{其它}.\end{cases}
> $$

*解析*：

> [!example]- 解答
> 由 $X$ 的概率密度形式易知 $P\{0\le X\le2\}=1$，而 $P\{0\le Y\le1\}=P\{0\le X(2-X)\le1\}=1$。  
> 当 $0\le y<1$ 时，
>
> $$
> \begin{aligned}
> F_Y(y)&=1-P\{X(2-X)>y\}\\
> &=1-P\{1-\sqrt{1-y}<X<1+\sqrt{1-y}\}\\
> &=1-\int_{1-\sqrt{1-y}}^{1+\sqrt{1-y}}\frac x2\,dx=1-\sqrt{1-y}.
> \end{aligned}
> $$
>
> 对 $F_Y(y)$ 求导即得概率密度。

###### E3-18 半波整流后的电压振幅:

> **Bo**:
>
> - 原题 @[ps-ex, p.11 左栏](attachment/ps-ex.pdf#page=11)
> - 参考答案 @[ps-ex, p.39](attachment/ps-ex.pdf#page=39)

> **To**:
>
> - 教材 @[§2.1 分布函数的跳跃与点概率，p.35](attachment/概率论与数理统计教材%28第四版%29.pdf#page=51)
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)
> - 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)

*题目*：

> [!cite] 第三章 ∙ 第 18 题
> 设电路中的电压振幅 $X\sim N(0,1)$，求经过半波整流后的电压振幅 $Y=\dfrac{X+|X|}2$ 的分布函数，并讨论随机变量 $Y$ 的类型。

*答案*：

> [!cite] 第三章 ∙ 第 18 题
> $$
> F_Y(y)=\begin{cases}0,&y<0,\\\Phi(y),&y\ge0.\end{cases}
> $$
>
> $Y$ 为混合型随机变量。

*解析*：

> [!example]- 解答
> $$
> F_Y(y)=P\left\{\frac{X+|X|}2\le y\right\}
> =\begin{cases}
> 0,&y<0,\\
> P\{X\le0\}=1/2,&y=0,\\
> P\{X\le y\}=\displaystyle\int_{-\infty}^y\frac1{\sqrt{2\pi}}e^{-x^2/2}\,dx,&y>0.
> \end{cases}
> $$
>
> 可见，$Y$ 的可能取值为 $[0,+\infty)$。$P\{Y=0\}=1/2$，$y>0$ 时，连续部分的密度为 $\dfrac1{\sqrt{2\pi}}e^{-y^2/2}$，故 $Y$ 既非离散型也非连续型随机变量。

###### E3-19 指数变量截断后的分布函数与类型:

> **Bo**:
>
> - 原题 @[ps-ex, p.11 右栏](attachment/ps-ex.pdf#page=11)
> - 参考答案 @[ps-ex, p.39](attachment/ps-ex.pdf#page=39)

> **To**:
>
> - 教材 @[§2.1 分布函数的跳跃与点概率，p.35](attachment/概率论与数理统计教材%28第四版%29.pdf#page=51)
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
> - 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)

*题目*：

> [!cite] 第三章 ∙ 第 19 题
> 假设随机变量 $X$ 服从指数分布，试求 $Y=\min(X,2)$ 的分布函数，并讨论随机变量 $Y$ 是否为离散或连续型随机变量，为什么？

*答案*：

> [!cite] 第三章 ∙ 第 19 题
> 设指数分布的参数为 $\lambda>0$，则
>
> $$
> F_Y(y)=\begin{cases}
> 0,&y<0,\\1-e^{-\lambda y},&0\le y<2,\\1,&y\ge2.
> \end{cases}
> $$
>
> $Y$ 为混合型随机变量。

*解析*：

> [!example]- 解答
> $F_Y(y)=P\{\min(X,2)\le y\}$。当 $0\le y<2$ 时，$F_Y(y)=P\{X\le y\}=1-e^{-\lambda y}$，在 $(0,2)$ 内有连续分布部分，故 $Y$ 非离散型随机变量。  
> 连续型随机变量的分布函数处处连续，而 $F_Y(y)$ 在 $y=2$ 处不连续，$P\{Y=2\}=P\{X\ge2\}=e^{-2\lambda}$，故 $Y$ 非连续型随机变量。

###### E3-20 独立泊松变量的和与给定和的条件分布:

> **Bo**:
>
> - 原题 @[ps-ex, p.11 右栏](attachment/ps-ex.pdf#page=11)
> - 参考答案 @[ps-ex, p.39](attachment/ps-ex.pdf#page=39)

> **To**:
>
> - 教材 @[§2.2 泊松分布，p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)
> - 教材 @[§3.3 条件分布律，p.69](attachment/概率论与数理统计教材%28第四版%29.pdf#page=85)
> - 教材 @[§3.4 独立泊松变量之和，p.75](attachment/概率论与数理统计教材%28第四版%29.pdf#page=91)

*题目*：

> [!cite] 第三章 ∙ 第 20 题
> 设随机变量 $X,Y$ 相互独立，且分别服从参数为 $\lambda_1$ 和 $\lambda_2$ 的泊松分布。
>
> 1. 证明 $X+Y$ 服从参数为 $\lambda_1+\lambda_2$ 的泊松分布。
> 2. 对给定的 $X+Y$，$X$ 的条件分布是二项分布，即
>     $$
>     X\mid(X+Y=n)\sim B\left(n,\frac{\lambda_1}{\lambda_1+\lambda_2}\right).
>     $$

*答案*：

> [!cite] 第三章 ∙ 第 20 题
> 1. $P\{X+Y=n\}=e^{-(\lambda_1+\lambda_2)}\dfrac{(\lambda_1+\lambda_2)^n}{n!}$，$n=0,1,2,\ldots$。
> 2. 令 $p=\lambda_1/(\lambda_1+\lambda_2)$，则 $P\{X=k\mid X+Y=n\}=C_n^kp^k(1-p)^{n-k}$，$k=0,1,\ldots,n$。

*解析*：

> [!example]- 解答
> 1. $P\{X=k\}=e^{-\lambda_1}\lambda_1^k/k!$，$P\{Y=l\}=e^{-\lambda_2}\lambda_2^l/l!$，$k,l=0,1,2,\ldots$。由独立性，
>     $$
>     \begin{aligned}
>     P\{X+Y=n\}
>     &=\sum_{k=0}^n P\{X=k\}P\{Y=n-k\}\\
>     &=\sum_{k=0}^n\frac{\lambda_1^k}{k!}e^{-\lambda_1}
>     \frac{\lambda_2^{n-k}}{(n-k)!}e^{-\lambda_2}\\
>     &=\frac{(\lambda_1+\lambda_2)^n}{n!}e^{-(\lambda_1+\lambda_2)}.
>     \end{aligned}
>     $$
>     故 $X+Y$ 服从参数为 $\lambda_1+\lambda_2$ 的泊松分布。
> 2. 对 $k=0,1,\ldots,n$，
>     $$
>     \begin{aligned}
>     P\{X=k\mid X+Y=n\}
>     &=\frac{P\{X=k,Y=n-k\}}{P\{X+Y=n\}}\\
>     &=\frac{\lambda_1^k\lambda_2^{n-k}n!}{k!(n-k)!(\lambda_1+\lambda_2)^n}\\
>     &=C_n^k\left(\frac{\lambda_1}{\lambda_1+\lambda_2}\right)^k
>     \left(\frac{\lambda_2}{\lambda_1+\lambda_2}\right)^{n-k}.
>     \end{aligned}
>     $$

###### E3-21 随机系数二次方程的实根与线性不等式:

> **Bo**:
>
> - 原题 @[ps-ex, p.11 右栏](attachment/ps-ex.pdf#page=11)
> - 参考答案 @[ps-ex, p.40](attachment/ps-ex.pdf#page=40)

> **To**:
>
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)

*题目*：

> [!cite] 第三章 ∙ 第 21 题
> 设随机变量 $X$ 在 $[0,2]$ 上服从均匀分布，$Y$ 服从参数 $\lambda=2$ 的指数分布，且 $X,Y$ 相互独立，求
>
> 1. 关于 $a$ 的方程 $a^2+Xa+Y=0$ 有实根的概率。
> 2. $P\{X+2Y\le3\}$。

*答案*：

> [!cite] 第三章 ∙ 第 21 题
> 1. $1-\sqrt{\dfrac\pi2}\left(\Phi(2)-0.5\right)$。
> 2. $1-\dfrac12e^{-1}+\dfrac12e^{-3}$。

*解析*：

> [!example]- 解答
> 由于 $f_X(x)=1/2$ $(0\le x\le2)$，$f_Y(y)=2e^{-2y}$ $(y>0)$，各自在相应区间外为 $0$，且 $X,Y$ 相互独立，故
>
> $$
> f(x,y)=\begin{cases}e^{-2y},&0\le x\le2,\ y>0,\\0,&\text{其它}.\end{cases}
> $$
>
> 1. 方程 $a^2+Xa+Y=0$ 有实根，需 $X^2-4Y\ge0$，即 $Y\le X^2/4$，故方程有实根的概率为
>     $$
>     \begin{aligned}
>     P\left\{Y\le\frac{X^2}4\right\}
>     &=\int_0^2dx\int_0^{x^2/4}e^{-2y}\,dy
>     =1-\frac12\int_0^2 e^{-x^2/2}\,dx\\
>     &=1-\sqrt{\frac\pi2}\bigl(\Phi(2)-\Phi(0)\bigr)
>     =1-\sqrt{\frac\pi2}\bigl(\Phi(2)-0.5\bigr).
>     \end{aligned}
>     $$
> 2. 由 $X+2Y\le3$ 得
>     $$
>     \begin{aligned}
>     P\{X+2Y\le3\}&=\int_0^2dx\int_0^{(3-x)/2}e^{-2y}\,dy\\
>     &=\frac12\int_0^2(1-e^{-3+x})\,dx=1-\frac12e^{-1}+\frac12e^{-3}.
>     \end{aligned}
>     $$

###### E3-22 两点分布与均匀分布之和:

> **Bo**:
>
> - 原题 @[ps-ex, p.12 左栏](attachment/ps-ex.pdf#page=12)
> - 参考答案 @[ps-ex, p.40](attachment/ps-ex.pdf#page=40)

> **To**:
>
> - 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
> - 教材 @[§2.3 均匀分布，p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)
> - 教材 @[§3.4 和的分布，p.80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96)

*题目*：

> [!cite] 第三章 ∙ 第 22 题
> 设 $P\{X=0\}=P\{X=1\}=1/2$，$Y\sim U(0,1)$ 且 $X,Y$ 相互独立，求 $X+Y$ 的概率分布。

*答案*：

> [!cite] 第三章 ∙ 第 22 题
> $X+Y\sim U(0,2)$。

*解析*：

> [!example]- 解答
> 令 $Z=X+Y$，
>
> $$
> \begin{aligned}
> F_Z(z)&=P\{X+Y\le z\}\\
> &=P\{X+Y\le z\mid X=0\}P\{X=0\}\\
> &\quad+P\{X+Y\le z\mid X=1\}P\{X=1\}\\
> &=\tfrac12\bigl(P\{Y\le z\}+P\{Y\le z-1\}\bigr)\\
> &=\begin{cases}
> 0,&z<0,\\
> (z+0)/2,&0\le z<1,\\
> (1+z-1)/2,&1\le z<2,\\
> 1,&z\ge2.
> \end{cases}
> \end{aligned}
> $$
>
> 故 $0\le z<2$ 时 $F_Z(z)=z/2$。$f_Z(z)$ 在 $(0,2)$ 上为 $1/2$，其它地方为 $0$，可见 $Z=X+Y\sim U(0,2)$。

###### E3-23 正态边缘分布、条件密度与独立性:

> **Bo**:
>
> - 原题 @[ps-ex, p.12 左栏](attachment/ps-ex.pdf#page=12)
> - 参考答案 @[ps-ex, p.40](attachment/ps-ex.pdf#page=40)
> - 参考答案 @[ps-ex, p.41](attachment/ps-ex.pdf#page=41)

> **To**:
>
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§3.1 二维正态分布，p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)
> - 教材 @[§3.3 条件概率密度，p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)

*题目*：

> [!cite] 第三章 ∙ 第 23 题
> 设 $(X,Y)$ 的联合概率密度函数是
>
> $$
> f(x,y)=\frac1{2\pi}e^{\frac{x^2+y^2}2}+\frac1{2\pi}e^{-\pi^2}g(x)g(y),\quad (x,y)\in\mathbb R^2,
> $$
>
> 其中
>
> $$
> g(x)=\begin{cases}\cos x,&|x|\le\pi,\\0,&|x|>\pi.\end{cases}
> $$
>
> 1. 证明 $X$ 与 $Y$ 都服从正态分布。
> 2. 求随机变量 $Y$ 关于 $X$ 的条件概率密度。
> 3. 讨论 $X$ 与 $Y$ 是否相互独立？
> 4. 根据本题的结果，你能总结出什么结论？

*答案*：

> [!cite] 第三章 ∙ 第 23 题
> 按题面正指数，$f$ 在 $\mathbb R^2$ 上的积分发散，不能作为联合概率密度。若第一项为 $\dfrac1{2\pi}e^{-(x^2+y^2)/2}$，记 $\varphi(t)=\dfrac1{\sqrt{2\pi}}e^{-t^2/2}$，则
>
> 1. $X\sim N(0,1)$，$Y\sim N(0,1)$。
> 2. $f_{Y\mid X}(y\mid x)=\varphi(y)+\dfrac1{\sqrt{2\pi}}e^{-\pi^2+x^2/2}g(x)g(y)$。
> 3. $X$ 与 $Y$ 不相互独立。
> 4. 各分量均服从正态分布，不能推出联合分布为多维正态分布，也不能推出各分量相互独立。

*解析*：

> [!example]- 解答
> 当 $|x|>\pi$ 时，$g(x)=0$，题面第一项随 $|x|$ 增大而无界增长，积分发散。以下按第一项为负指数计算。  
> 在 $|x|,|y|\le\pi$ 内，$e^{-(x^2+y^2)/2}\ge e^{-\pi^2}$ 且 $|g(x)g(y)|\le1$，在此区域外第二项为 $0$，故 $f\ge0$。又 $\int_{-\infty}^{+\infty}g(t)\,dt=\int_{-\pi}^{\pi}\cos t\,dt=0$，故总积分为 $1$。
>
> 1. 由边缘概率密度公式，
>     $$
>     \begin{aligned}
>     f_X(x)&=\int_{-\infty}^{+\infty} f(x,y)\,dy\\
>     &=\frac1{\sqrt{2\pi}}e^{-x^2/2}+\frac1{2\pi}e^{-\pi^2}g(x)\int_{-\pi}^\pi\cos y\,dy
>     =\varphi(x).
>     \end{aligned}
>     $$
>     即 $X\sim N(0,1)$。同理 $f_Y(y)=\varphi(y)$，$Y\sim N(0,1)$。
> 2. 对任意 $x\in\mathbb R$，因 $f_X(x)>0$，
>     $$
>     f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)}
>     =\frac1{\sqrt{2\pi}}e^{-y^2/2}+\frac1{\sqrt{2\pi}}e^{-\pi^2+x^2/2}g(x)g(y).
>     $$
> 3. 在原点附近 $g(x)g(y)>0$，故 $f_X(x)f_Y(y)\ne f(x,y)$，$X$ 与 $Y$ 不相互独立。也可由原点附近 $f_{Y\mid X}(y\mid x)\ne f_Y(y)$ 判定。
> 4. $n$ 维正态随机变量的每一分量均服从正态分布，反之不成立。本题中 $|x|>\pi$ 时条件分布为标准正态，而 $|x|<\pi/2$ 时条件密度在 $y=\pi$ 处有跳跃，不是正态密度，故 $(X,Y)$ 不服从二维正态分布。

###### E3-24 两个独立指数变量的最小值与最大值的联合分布函数\*:

> **Bo**:
>
> - 原题 @[ps-ex, p.12 左栏](attachment/ps-ex.pdf#page=12)
> - 参考答案 @[ps-ex, p.41](attachment/ps-ex.pdf#page=41)

> **To**:
>
> - 教材 @[§3.1 联合分布函数，p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
> - 教材 @[§3.2 随机变量的独立性，p.66](attachment/概率论与数理统计教材%28第四版%29.pdf#page=82)
> - 教材 @[§3.4 极值分布，p.79](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)

*题目*：

> [!cite] 第三章 ∙ 第 24 题
> 设随机变量 $X_1,X_2$ 独立同分布，其概率密度函数为
>
> $$
> f(x)=\begin{cases}e^{-x},&x>0,\\0,&\text{其它}.\end{cases}
> $$
>
> 令 $Y_1=\min\{X_1,X_2\}$，$Y_2=\max\{X_1,X_2\}$，求 $(Y_1,Y_2)$ 的联合分布函数。

*答案*：

> [!cite] 第三章 ∙ 第 24 题
> $$
> F(y_1,y_2)=\begin{cases}
> 0,&y_1\le0\text{ 或 }y_2\le0,\\
> (1-e^{-y_2})^2,&0<y_2\le y_1,\\
> 1-2e^{-y_2}-e^{-2y_1}+2e^{-(y_1+y_2)},&0<y_1<y_2.
> \end{cases}
> $$

*解析*：

> [!example]- 解答
> 由概率密度得 $F_X(x)=1-e^{-x}$ $(x>0)$，$x\le0$ 时 $F_X(x)=0$。
>
> $$
> \begin{aligned}
> F(y_1,y_2)&=P\{Y_1\le y_1,Y_2\le y_2\}\\
> &=P\{(X_1\le y_1\text{ 或 }X_2\le y_1),X_1\le y_2,X_2\le y_2\}.
> \end{aligned}
> $$
>
> 1. 当 $y_1\le0$ 或 $y_2\le0$ 时，原式为 $0$。
> 2. 当 $0<y_2\le y_1$ 时，原式为 $P\{X_1\le y_2,X_2\le y_2\}=(1-e^{-y_2})^2$。
> 3. 当 $0<y_1<y_2$ 时，设 $A=\{X_1\le y_2,X_2\le y_2\}$，$B=\{X_1>y_1,X_2>y_1\}$，则
>     $$
>     \begin{aligned}
>     P(A\overline B)&=P(A)-P(AB)\\
>     &=(1-e^{-y_2})^2-(e^{-y_1}-e^{-y_2})^2\\
>     &=1-2e^{-y_2}-e^{-2y_1}+2e^{-(y_1+y_2)}.
>     \end{aligned}
>     $$

---

## 答案调整表

本部分记录以上文件对于原答案的更正/补充。

以下的"**重要性**"一栏按每项改动对解题过程和答案的影响分为三级。

- 🟢 **一般**: 修正文字、统一记号或补充常规步骤，解法和结论不变。
- 🟡 **重要**: 补充必要假设、边界情况或推导依据，或提高计算精度，主要结论不变。
- 🔴 **关键**: 纠正会导致公式失效或答案错误的问题，澄清会改变答案的歧义，或补齐原解漏答的部分。

### 第一章 概率论的基本概念

*勘误表*：

| 题目                                  | 更正                                                       | 相关原文                                                                                  | 重要性 |
| ----------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------- | --- |
| @[[#E1-7 交、并事件的概率排序与取等条件:\|E1-7]]   | 补全三个等号的充要条件，依次为 $P(A\bar B)=0$、$P(\bar A B)=0$、$P(AB)=0$ | 只列出 $AB=A$、$A\cup B=A$、$A,B$ 互不相容等充分条件 @[p.27](attachment/ps-ex.pdf#page=27) | 🟡  |
| @[[#E1-9 三个事件全不发生的概率:\|E1-9]]       | 全不发生应写成 $\bar A\bar B\bar C=\overline{A\cup B\cup C}$    | $P(\overline{ABC})$ @[p.27](attachment/ps-ex.pdf#page=27)                    | 🔴  |
| @[[#E1-11 三次内拨对电话号码末位:\|E1-11]]     | 前两次均未接通应写成 $\bar A_1\bar A_2$                            | $\overline{A_1A_2}$ @[p.28](attachment/ps-ex.pdf#page=28)                    | 🔴  |
| @[[#E1-12 至少一封信放对的概率*:\|E1-12]]     | 错排数展开式中 $k=3$ 的项为 $-1/3!$                                | $-1/3$ @[p.28](attachment/ps-ex.pdf#page=28)                                 | 🔴  |
| @[[#E1-17 由命中数求坠毁概率与反推命中数:\|E1-17]] | $P(B_1\mid A)=0.072/0.444=6/37\approx0.162$              | $P(B_1\mid A)=0.164$ @[p.29](attachment/ps-ex.pdf#page=29)                   | 🔴  |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E1-1 随机试验的样本空间:\|E1-1]] | 补充各样本空间的列举依据 | 原文无解析 | $\varnothing$ | 🟢 |
| @[[#E1-2 用交、并、补表示事件:\|E1-2]] | 补充事件运算的含义 | 原文只列事件表达式 | $\varnothing$ | 🟢 |
| @[[#E1-3 乘客下车的站点分配:\|E1-3]] | 题首补“一”字 | 补全量词前的数词 | 辆公共汽车出发前 @[p.2](attachment/ps-ex.pdf#page=2) | 🟢 |
| @[[#E1-4 按等级不放回抽取元件:\|E1-4]] | 补充组合计数过程 | 原文只列算式 | $\varnothing$ | 🟢 |
| @[[#E1-11 三次内拨对电话号码末位:\|E1-11]] | 说明拨错后不再重复试拨 | 原题未说明，按解答的分母依次递减理解 | $1/5,1/4,1/3$ @[p.28](attachment/ps-ex.pdf#page=28) | 🟡 |
| @[[#E1-17 由命中数求坠毁概率与反推命中数:\|E1-17]] | 沿用解答中各次命中相互独立的假设 | 计算各命中数的概率需要这一假设 | 假定三发导弹击中飞机是相互独立的 @[p.29](attachment/ps-ex.pdf#page=29) | 🟡 |
| @[[#E1-19 两孩家庭中的条件概率与星期二信息*:\|E1-19]] | 将条件解释为“至少有一个”，按孩子性别及出生星期相互独立、星期等可能计算 | 区分已知存在与指定某个孩子两种信息 | 其中有一个男孩、有一个出生在星期二的男孩 @[p.5](attachment/ps-ex.pdf#page=5)、@[p.29](attachment/ps-ex.pdf#page=29) | 🔴 |

### 第二章 随机变量的分布

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E2-1 分布函数的和与积:\|E2-1]] | 用正无穷处极限为 $2$ 排除分布函数，乘积的单调性还用到了非负性 | $0\le F_1(x)+F_2(x)\le2$ 或极限为 $2$ @[p.30](attachment/ps-ex.pdf#page=30) | 🟡 |
| @[[#E2-7 购买商品的顾客人数的分布:\|E2-7]] | 统一使用题面的购买概率 $p$，保留解答中的泊松参数 $\lambda p$ | 答案页题干用 $\rho$，推导用 $p$ @[p.6](attachment/ps-ex.pdf#page=6)、@[p.31](attachment/ps-ex.pdf#page=31) | 🟢 |
| @[[#E2-10 由概率密度求分布函数与中位数:\|E2-10]] | 按原题补全密度的取值区间 $0\le x\le1$ | 答案页题干上界前漏印不等号 @[p.7](attachment/ps-ex.pdf#page=7)、@[p.32](attachment/ps-ex.pdf#page=32) | 🟢 |
| @[[#E2-11 分布函数在原点有跳跃的随机变量:\|E2-11]] | 断点处应为 $F(0-)=0$、$F(0+)=1/2$，用 $(0,1)$ 上无点质量而总概率为 $1/2$ 说明非离散性 | $F(x-0)=0,F(x+0)=1/2$，$X$ 可取 $(0,1)$ 任意值 @[p.33](attachment/ps-ex.pdf#page=33) | 🟡 |
| @[[#E2-13 电子信号出现时间的条件概率:\|E2-13]] | 改为 $x\ge T$ 时 $F(x)=1$，包含端点 $T$ | $0,\ T<x$ @[p.33](attachment/ps-ex.pdf#page=33) | 🔴 |
| @[[#E2-15 电源电压与元件损坏的概率:\|E2-15]] | 三事件为 $A_1,A_2,A_3$，用未舍入值计算得 $P(B)\approx0.06413$，后验概率约为 $0.3303,0.0090,0.6607$ | 划分下标重复，损坏概率 $0.0642$，后验概率 $0.3301,0.0090,0.6601$ @[p.33](attachment/ps-ex.pdf#page=33)、@[p.34](attachment/ps-ex.pdf#page=34) | 🟡 |
| @[[#E2-19 由电子管寿命的可靠性要求确定标准差:\|E2-19]] | $\Phi^{-1}(0.96)\approx1.750686$，$\sigma$ 上限约为 $228.48$ 小时 | $400/\sigma\ge1.755$，$\sigma\le228.57$ @[p.34](attachment/ps-ex.pdf#page=34) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E2-2 取得合格晶体管前的不合格品数:\|E2-2]] | 删除重复的“个”，保留分布函数并用分数列出各项 | 原题要求两项，答案页题干只问分布律，表中小数经过舍入 | 有个 $9$ 个合格品，求……分布律 @[p.5](attachment/ps-ex.pdf#page=5)、@[p.30](attachment/ps-ex.pdf#page=30) | 🟢 |
| @[[#E2-3 成功次数、失败次数与首次成功的试验次数:\|E2-3]] | 补充二项、负二项及几何分布的计数依据 | 原文只列分布律及名称 | $\varnothing$ @[p.31](attachment/ps-ex.pdf#page=31) | 🟡 |
| @[[#E2-4 放回与不放回抽样的次品数:\|E2-4]] | 补充放回与不放回两种取法的计数 | 原文只列分布律 | $\varnothing$ @[p.31](attachment/ps-ex.pdf#page=31) | 🟢 |
| @[[#E2-5 至少三例患者出现副作用的概率:\|E2-5]] | 补充二项分布结果 $0.2693$，保留泊松近似 $0.2694$ | 沿用各患者反应相互独立的假设，区分原分布与近似分布 | 近似服从泊松分布 $P(1.8)$ @[p.31](attachment/ps-ex.pdf#page=31) | 🟡 |
| @[[#E2-6 一个周期内放射出的粒子数:\|E2-6]] | 分列 $P\{X>1\}\approx0.3005$ 与 $P\{X\ge1\}=2/3$ | “以上”是否包含端点会改变结果 | 一个以上，解答计算 $P\{k>1\}$ @[p.6](attachment/ps-ex.pdf#page=6)、@[p.31](attachment/ps-ex.pdf#page=31) | 🔴 |
| @[[#E2-9 弹着点的距离分布与整批接受概率:\|E2-9]] | 按归一性核对分母为 $1-e^{-9}$，明确五次试射相互独立 | 分母处有水印，五发全中用独立性计算 | $Y\sim B(5,(1-e^{-4})/(1-e^{-9}))$ @[p.32](attachment/ps-ex.pdf#page=32) | 🟡 |
| @[[#E2-10 由概率密度求分布函数与中位数:\|E2-10]] | 补充分布函数在 $(0,1)$ 上严格递增 | 说明中位数唯一 | $F(b)=0.5\Rightarrow b=0.5$ @[p.32](attachment/ps-ex.pdf#page=32) | 🟡 |
| @[[#E2-13 电子信号出现时间的条件概率:\|E2-13]] | 明确信号在 $(0,T)$ 上均匀出现 | “随机出现”未单独指定分布，沿用解答的模型 | 在 $(0,T)$ 上服从均匀分布 @[p.33](attachment/ps-ex.pdf#page=33) | 🟡 |
| @[[#E2-14 两台电子仪器寿命的比较:\|E2-14]] | 用 $2/3$ 和 $1/3$ 直接计算得 $0.2525$、$0.3694$，仍选第二台 | 避免先舍入标准化值 | $0.67,0.33$ 对应 $0.2514,0.3707$ @[p.33](attachment/ps-ex.pdf#page=33) | 🟡 |
| @[[#E2-16 测量误差超限次数的泊松近似:\|E2-16]] | 补充二项分布结果 $0.8817$，保留泊松近似 $0.8753$ | 原题同时要求两种结果 | $Y\sim B(100,0.05)$，近似服从参数为 $5$ 的泊松分布 @[p.7](attachment/ps-ex.pdf#page=7)、@[p.34](attachment/ps-ex.pdf#page=34) | 🔴 |
| @[[#E2-18 相继两次故障之间的时间间隔:\|E2-18]] | 明确按齐次泊松过程建模 | 从故障发生时刻重新计时，沿用解答的过程假设 | $F_T(t)=1-P\{N(t)=0\}$，$t\ge0$ @[p.34](attachment/ps-ex.pdf#page=34) | 🟡 |
| @[[#E2-19 由电子管寿命的可靠性要求确定标准差:\|E2-19]] | 补充恰好达到 $0.96$ 时取上限 | 区分等于与不低于指标 | 概率达到 $0.96$ @[p.34](attachment/ps-ex.pdf#page=34) | 🟡 |

### 第三章 多维随机变量

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E3-4 抛物线区域上的联合概率密度:\|E3-4]] | 内层积分上下限为 $x^2$ 到 $1$ 或 $x$ 时，微分次序为 $dy\,dx$ | $\int_{-1}^1\int_{x^2}^1Cx^2y\,dx\,dy$ @[p.35](attachment/ps-ex.pdf#page=35) | 🔴 |
| @[[#E3-5 矩形区域的概率与联合分布函数:\|E3-5]] | 按原题保留闭区间，先对 $y$ 从 $0$ 到 $2$ 积分，再对 $x$ 从 $0$ 到 $1$ 积分 | $0<X\le1,0<Y<2$，积分次序写成 $dx\,dy$ @[p.36](attachment/ps-ex.pdf#page=36) | 🔴 |
| @[[#E3-8 由独立性确定联合分布律中的参数:\|E3-8]] | 第二个方程左端为 $\beta$，用题面的 $\alpha,\beta$ 代替 $a,b$ | $a=(1/3+a+b)(1/18+b)$ @[p.36](attachment/ps-ex.pdf#page=36) | 🔴 |
| @[[#E3-9 三角形区域上的边缘密度与独立性:\|E3-9]] | 求 $f_Y(y)$ 应对 $x$ 积分，以 $0<y<x<1$ 为反例说明不独立 | $\int_0^y8xy\,dy$ @[p.36](attachment/ps-ex.pdf#page=36) | 🔴 |
| @[[#E3-11 正方形上的均匀分布与条件概率:\|E3-11]] | 补上 $x=0$，此时条件分布为 $U(-1,1)$ | 只列 $-1<x<0$ 和 $0<x<1$ @[p.37](attachment/ps-ex.pdf#page=37) | 🟡 |
| @[[#E3-12 由边缘密度和条件分布求联合密度:\|E3-12]] | 边缘密度的自变量统一为 $x$ | $f_X(z)=2x,\ 0<x<1$ @[p.10](attachment/ps-ex.pdf#page=10)、@[p.37](attachment/ps-ex.pdf#page=37) | 🟢 |
| @[[#E3-15 两个独立标准正态变量之和的区间概率:\|E3-15]] | 区间概率应为 $F_Z(2\sqrt2)-F_Z(-\sqrt2)$，标准化后积分为 $\int_{-1}^2 e^{-u^2/2}/\sqrt{2\pi}\,du\approx0.8186$ | $F_Z(z)$，$\int_{-1}^2 e^{-x^2}\,dx$，查表值 $0.8185$ @[p.38](attachment/ps-ex.pdf#page=38) | 🔴 |
| @[[#E3-16 正态变量的指数与绝对值的概率密度:\|E3-16]] | 反函数变换公式中应代入 $X$ 的密度 $f_X[h(y)]$ | $f_Y[h(y)]$ @[p.38](attachment/ps-ex.pdf#page=38) | 🔴 |
| @[[#E3-18 半波整流后的电压振幅:\|E3-18]] | 按标准正态分布取 $\sigma=1$，只在 $y>0$ 上写连续部分的密度 | 积分中保留了未定义的 $\sigma$ @[p.39](attachment/ps-ex.pdf#page=39) | 🟡 |
| @[[#E3-20 独立泊松变量的和与给定和的条件分布:\|E3-20]] | 删去多余的“型”，分布符号用于条件随机变量。第二个泊松概率为 $P\{Y=l\}$，条件概率的分母为 $P\{X+Y=n\}$ | 型 $\lambda_2$，$P\{X=k\mid X+Y=n\}\sim B(n,p)$，$P\{X=l\}$，分母 $P\{X=k\}$ @[p.11](attachment/ps-ex.pdf#page=11)、@[p.39](attachment/ps-ex.pdf#page=39) | 🔴 |
| @[[#E3-23 正态边缘分布、条件密度与独立性:\|E3-23]] | 题面正指数使积分发散。按负指数解题时，以 $f_{Y\mid X}(y\mid x)\ne f_Y(y)$ 在原点附近成立判定不独立 | 首项 $e^{(x^2+y^2)/2}/(2\pi)$，另证写作 $f_{Y\mid X}(y)=f_Y(x)$ @[p.12](attachment/ps-ex.pdf#page=12)、@[p.40](attachment/ps-ex.pdf#page=40)、@[p.41](attachment/ps-ex.pdf#page=41) | 🔴 |

*补充表*：

| 题目                                           | 改动                                                    | 理由                    | 相关原文                                                                                                                        | 重要性 |
| -------------------------------------------- | ----------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------- | --- |
| @[[#E3-2 两次取球的联合分布律与边缘分布律:\|E3-2]]           | 说明按不放回取球计算，并说明边缘分布的求和方向                               | 题面未明说是否放回             | $p_{12}=(1/4)(2/3)$ @[p.35](attachment/ps-ex.pdf#page=35)                                                          | 🔴 |
| @[[#E3-3 由联合分布律求联合分布函数:\|E3-3]]              | 补充分段累加示例                                              | 原文直接列出联合分布函数          | $5/12,\ x\ge2,-1\le y<0$ @[p.35](attachment/ps-ex.pdf#page=35)                                                     | 🟢 |
| @[[#E3-4 抛物线区域上的联合概率密度:\|E3-4]]              | 保留第 3 问并列出积分                                          | 答案页重述题干只列前两问，解答含第 3 问 | $P\{1/4\le Y\le1\}$ @[p.9](attachment/ps-ex.pdf#page=9)、@[p.35](attachment/ps-ex.pdf#page=35)             | 🟢 |
| @[[#E3-6 两人乘同一辆公交车的概率:\|E3-6]]               | 以相同或相邻时段解释“最多等一辆车”                                    | 说明所减的六个小正方形从何而来       | $1-6/16=5/8$ @[p.36](attachment/ps-ex.pdf#page=36)                                                                 | 🟡 |
| @[[#E3-8 由独立性确定联合分布律中的参数:\|E3-8]]            | 补充归一性及代回验证                                            | 验证所得参数满足全部独立性条件       | 以上两式联立得 @[p.36](attachment/ps-ex.pdf#page=36)                                                                      | 🟡 |
| @[[#E3-11 正方形上的均匀分布与条件概率:\|E3-11]]           | 用 $\lvert x\rvert+\lvert y\rvert\le1$ 代替示意图，合并正、负两段密度 | 统一表示竖直截线长度及三角形面积      | 正方形区域 $D$ 的示意图 @[p.37](attachment/ps-ex.pdf#page=37)                                                               | 🟢 |
| @[[#E3-14 离散型随机变量的线性变换与余弦变换:\|E3-14]]        | 补充逐项代入的步骤                                             | 原文只给分布表               | $\varnothing$ @[p.38](attachment/ps-ex.pdf#page=38)                                                                | 🟢 |
| @[[#E3-15 两个独立标准正态变量之和的区间概率:\|E3-15]]        | 补充 $f=f_Xf_Y$ 的验证                                     | 说明使用独立正态变量可加性的依据      | 由正态分布知 $Z\sim N(0,2)$ @[p.38](attachment/ps-ex.pdf#page=38)                                                        | 🟡 |
| @[[#E3-19 指数变量截断后的分布函数与类型:\|E3-19]]          | 补充 $P\{Y=2\}=e^{-2\lambda}$ 和连续部分的范围                  | 说明两种分布成分              | $F_Y(y)$ 在 $y=2$ 处不连续 @[p.39](attachment/ps-ex.pdf#page=39)                                                        | 🟡 |
| @[[#E3-23 正态边缘分布、条件密度与独立性:\|E3-23]]          | 保留题面并另列负指数情形，补证非负性、归一性及联合分布非正态                        | 解释为何可作密度，并说明逆命题不成立    | $n$ 维正态随机变量的每一分量均服从正态分布，反之不成立 @[p.40](attachment/ps-ex.pdf#page=40)、@[p.41](attachment/ps-ex.pdf#page=41) | 🔴 |
| @[[#E3-24 两个独立指数变量的最小值与最大值的联合分布函数*:\|E3-24]] | 直接定义 $B$ 为两个变量均大于 $y_1$，分三种情形计算                       | 便于核对取补与相减的方向          | $P(A\overline B)=P(A)-P(AB)$ @[p.41](attachment/ps-ex.pdf#page=41)                                                 | 🟢 |

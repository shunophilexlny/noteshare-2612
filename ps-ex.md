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

*要点*:

> [!note]
> - 按菱形 $|x|+|y|<1$ 的纵截线[[ps#总结-分段讨论:|分段]]。仅当 $|x|<1$ 时，$f_X(x)>0$，可以用密度之比求 $f_{Y\mid X}$。
> - 第（2）问用[[ps#二维均匀分布（几何概率）:|面积比]]，分母取 $x<1/2$ 的区域，分子再加上 $y>1/2$ 的限制。
>
> <img src="attachment/7da401ae18b5da50fbc706ce7e0d7f16.png" width="466" alt="">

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

*要点*:

> [!note]
> - 逆用[[ps#二维条件分布律和条件概率密度的定义:|条件密度公式]]，由已知的 $f_X$ 得 $f(x,y)=f_{Y\mid X}(y\mid x)f_X(x)$。
> - 固定 $y$，沿 $y<x<1$ 对 $x$ [[ps#二维连续型 $f(x,y)$:|积分求边缘密度]]，再[[ps#二维连续型独立性判断:|检验独立性]]。在 $0<x<y<1$ 内，联合密度为零，两个边缘密度的乘积却为正。
> - [[ps#总结-概率公式互化:|公式互化]]时注意条件方向。下图已将题面的 $f_X(z)$ 改为 $f_X(x)$。
>
> <img src="attachment/88535b9b15811f44a520c3d76e898af0.png" width="558" alt="">
>
> **变式**　令 $V=2Y$，下图纵轴的 $y$ 对应 $v$。在 $0<x<1$、$0<v<2x$ 内，联合密度为 $1$。竖切看 $0<v<2x$，横切看 $v/2<x<1$。
>
> <img src="attachment/91a8c834e1815786d48f95c1d0a3fb6e.png" width="564" alt="">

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

*要点*:

> [!note]
> - 先把联合密度拆成 $\varphi(x)\varphi(y)$，确认独立，再用[[ps#总结-可加性问题:|正态分布的可加性]]。$X+Y\sim N(0,2)$，标准化时除以 $\sqrt2$。
> - 直接积分也可用[[ps#指数二次项积分的处理 $\displaystyle\,\int e^{-x^{2}}\,\mathrm{d}x$:|高斯积分公式]]，其中 $a>0$。
>
> $$
> \int_{-\infty}^{x}e^{-at^2}\,\mathrm dt
> =\sqrt{\frac{\pi}{a}}\,\Phi\!\left(\sqrt{2a}\,x\right).
> $$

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

*要点*:

> [!note]
> 求[[ps#连续型随机变量的函数 $Y=g(X)$:|函数的分布]]时先看值域 $[0,1]$。当 $0\le y<1$ 时，解二次方程 $x(2-x)=y$ 得两根 $1\pm\sqrt{1-y}$。两根之间对应 $Y>y$，取补集才得到 $F_Y(y)$。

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

*要点*:

> [!note]
> 把[[ps#连续型随机变量的函数 $Y=g(X)$:|半波整流]]写成 $Y=\max(X,0)$，再按零点[[ps#总结-分段讨论:|分段]]。
>
> - $y<0$ 时，$F_Y(y)=0$。
> - $X\le0$ 全部映到 $Y=0$，故零点的跳跃量为 $1/2$。
> - $y>0$ 时，$Y\le y$ 等价于 $X\le y$，故 $F_Y(y)=\Phi(y)$。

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

*要点*:

> [!note]
> 对[[ps#极值分布 $Z=\min/\max(X,Y)$:|最小值]]按 $0$ 和 $2$ [[ps#总结-分段讨论:|分段]]。当 $0\le y<2$ 时，$Y\le y$ 等价于 $X\le y$。所有 $X\ge2$ 都映到 $2$，故 $P(Y=2)=e^{-2\lambda}$。这个跳跃和 $(0,2)$ 上的连续部分共同构成混合分布。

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

*要点*:

> [!note]
> - 证明[[ps#常见分布的可加性:|泊松分布的可加性]]时，固定和 $n$，枚举 $X=k$，则 $Y=n-k$。由独立性得
>
> $$
> P(X+Y=n)=\sum_{k=0}^{n}P(X=k)P(Y=n-k).
> $$
>
> - 求条件分布时，分子是**交事件**的概率 $P(X=k,Y=n-k)$，分母是 $P(X+Y=n)$。
> - 用[[ps#使用组合数公式转换:|组合数公式]]把 $n!/[k!(n-k)!]$ 化成 $C_n^k$，即可认出二项分布。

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

*要点*:

> [!note]
> - 由[[ps#二维连续型独立性判断:|独立性]]写出 $f(x,y)=f_X(x)f_Y(y)$。两问都在 $0\le x\le2$、$y>0$ 内做[[ps#二维连续型 $f(x,y)$:|区域积分]]。
> - 有实根等价于判别式 $X^2-4Y\ge0$，故第（1）问的积分上限为 $x^2/4$。对照 [[#E3-17 二次函数变换的分布函数与概率密度:|E3-17]] 中用求根公式确定区间的方法。
> - 第（2）问改用直线 $y=(3-x)/2$ 作上界。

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

*要点*:

> [!note]
> 求[[ps#和的分布 $Z=X+Y$:|和的分布]]时，先按 $X=0,1$ 用[[ps#贝叶斯公式 $P(B_{i}\mid A)$:|全概率公式]]分解事件，再由[[ps#独立性判断 $P(AB)=P(A)\cdot P(B)$:|独立性]]去掉对 $Y$ 的条件。两项分别对应原分布和右移一个单位后的分布。
>
> $$
> F_{X+Y}(z)=\tfrac12 F_Y(z)+\tfrac12 F_Y(z-1).
> $$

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

*要点*:

> [!note]
> - 题面第一项的正指数使积分发散。按负指数修正后，第一项用[[ps#指数二次项积分的处理 $\displaystyle\,\int e^{-x^{2}}\,\mathrm{d}x$:|高斯积分]]，第二项按 $g$ 的支撑区间[[ps#总结-分段讨论:|分段]]，利用 $\int_{-\pi}^{\pi}\cos t\,\mathrm dt=0$。
> - 求[[ps#二维条件分布律和条件概率密度的定义:|条件密度]]时除以 $f_X(x)$。扰动项在求边缘密度时消失，在联合密度中仍然存在，因此正态边缘不能保证[[ps#二维连续型独立性判断:|独立]]。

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

*要点*:

> [!note]
> 将[[ps#极值分布 $Z=\min/\max(X,Y)$:|极值的条件]]翻译为事件。最小值不超过 $y_1$ 要求**至少一个**变量不超过 $y_1$，最大值不超过 $y_2$ 要求**两个都**不超过 $y_2$。
>
> - 任一阈值非正时，概率为零。
> - $0<y_2\le y_1$ 时，只需满足最大值的条件。
> - $0<y_1<y_2$ 时，从两个变量都不超过 $y_2$ 的事件中[[ps#组合关系:|扣除]]两者都落在 $(y_1,y_2]$ 的情形。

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

## 第四章 随机变量的数字特征

###### E4-1 不放回抽样的次品数:

> **Bo**:
>
> - 原题 @[ps-ex, p.12 右栏](attachment/ps-ex.pdf#page=12)
> - 参考答案 @[ps-ex, p.41](attachment/ps-ex.pdf#page=41)

> **To**:
>
> - 教材 @[§4.1 随机变量的数学期望，p.93](attachment/概率论与数理统计教材%28第四版%29.pdf#page=109)
> - 教材 @[§4.2 随机变量的方差，p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)

*题目*：

> [!cite] 第四章 ∙ 第 1 题
> 一箱产品中有 $3$ 件正品和 $2$ 件次品，不放回任取两件，$X$ 表示得到的次品数，求 $X$ 的期望和方差。

*答案*：

> [!cite] 第四章 ∙ 第 1 题
> $E(X)=4/5$，$D(X)=9/25$。

*解析*：

> [!example]- 解答
> 以 $X$ 表示取得次品数，则
>
> $$
> \begin{aligned}E(X)&=0\cdot\frac{C_3^2}{C_5^2}+1\cdot\frac{C_3^1C_2^1}{C_5^2}+2\cdot\frac{C_2^2}{C_5^2}=\frac45,\\E(X^2)&=\frac6{10}+4\cdot\frac1{10}=1,\\D(X)&=E(X^2)-[E(X)]^2=\frac9{25}.\end{aligned}
> $$

###### E4-2 三角形密度的期望与方差:

> **Bo**:
>
> - 原题 @[ps-ex, p.12 右栏](attachment/ps-ex.pdf#page=12)
> - 参考答案 @[ps-ex, p.41](attachment/ps-ex.pdf#page=41)

> **To**:
>
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
> - 教材 @[§4.2 随机变量的方差，p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)

*题目*：

> [!cite] 第四章 ∙ 第 2 题
> 设随机变量 $X$ 的概率密度为
>
> $$
> f(x)=\begin{cases}x,&0\le x\le1,\\2-x,&1<x\le2,\\0,&\text{其他}.\end{cases}
> $$
>
> 试求 $E(X)$ 和 $D(X)$。

*答案*：

> [!cite] 第四章 ∙ 第 2 题
> $E(X)=1$，$D(X)=1/6$。

*解析*：

> [!example]- 解答
> $$
> \begin{aligned}E(X)&=\int_0^1x^2\,dx+\int_1^2x(2-x)\,dx=1,\\ E(X^2)&=\int_0^1x^3\,dx+\int_1^2x^2(2-x)\,dx=\frac14+\frac{11}{12}=\frac76,\\D(X)&=E(X^2)-[E(X)]^2=\frac16.\end{aligned}
> $$

###### E4-3 拉普拉斯分布的期望与方差:

> **Bo**:
>
> - 原题 @[ps-ex, p.12 右栏](attachment/ps-ex.pdf#page=12)
> - 参考答案 @[ps-ex, p.41](attachment/ps-ex.pdf#page=41)

> **To**:
>
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
> - 教材 @[§4.2 随机变量的方差，p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)

*题目*：

> [!cite] 第四章 ∙ 第 3 题
> 设随机变量 $X$ 的概率密度为 $f(x)=\dfrac12e^{-|x|}$，计算 $E(X)$ 和 $D(X)$。

*答案*：

> [!cite] 第四章 ∙ 第 3 题
> $E(X)=0$，$D(X)=2$。

*解析*：

> [!example]- 解答
> 由对称性，$E(X)=\int_{-\infty}^{+\infty}\frac x2e^{-|x|}\,dx=0$。
>
> $$
> E(X^2)=\int_{-\infty}^{+\infty}\frac{x^2}2e^{-|x|}\,dx=\int_0^\infty x^2e^{-x}\,dx=2.
> $$
>
> 故 $D(X)=E(X^2)-[E(X)]^2=2$。

###### E4-4 雷达发现飞机的平均搜索时间:

> **Bo**:
>
> - 原题 @[ps-ex, p.13 左栏](attachment/ps-ex.pdf#page=13)
> - 参考答案 @[ps-ex, p.42](attachment/ps-ex.pdf#page=42)

> **To**:
>
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
> - 教材 @[§4.3 泊松、均匀与指数分布，p.102](attachment/概率论与数理统计教材%28第四版%29.pdf#page=118)

*题目*：

> [!cite] 第四章 ∙ 第 4 题
> 地面雷达搜索飞机，在时间 $(0,t)$ 内发现飞机的概率是 $P(t)=1-e^{-\lambda t}$，$(\lambda>0)$，试求发现飞机所需的平均搜索时间。

*答案*：

> [!cite] 第四章 ∙ 第 4 题
> $1/\lambda$。

*解析*：

> [!example]- 解答
> 令 $X$ 为发现飞机所需的搜索时间。对 $t>0$，$F(t)=1-e^{-\lambda t}$，$f(t)=\lambda e^{-\lambda t}$，所求为
>
> $$
> E(X)=\int_0^\infty t\lambda e^{-\lambda t}\,dt=\frac1\lambda.
> $$

###### E4-5 泊松变量的倒数型函数的期望:

> **Bo**:
>
> - 原题 @[ps-ex, p.13 左栏](attachment/ps-ex.pdf#page=13)
> - 参考答案 @[ps-ex, p.42](attachment/ps-ex.pdf#page=42)

> **To**:
>
> - 教材 @[§2.2 泊松分布，p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)

*题目*：

> [!cite] 第四章 ∙ 第 5 题
> 已知随机变量 $X\sim P(\lambda)$，试求 $E\left(\dfrac1{1+X}\right)$。

*答案*：

> [!cite] 第四章 ∙ 第 5 题
> $\dfrac{1-e^{-\lambda}}{\lambda}$。

*解析*：

> [!example]- 解答
> 因 $P\{X=k\}=\lambda^ke^{-\lambda}/k!$，$k=0,1,2,\ldots$，令 $m=k+1$，得
>
> $$
> \begin{aligned}E\left(\frac1{1+X}\right)&=\sum_{k=0}^\infty\frac1{1+k}\frac{\lambda^k}{k!}e^{-\lambda}\\&=\frac1\lambda\sum_{m=1}^\infty\frac{\lambda^m}{m!}e^{-\lambda}=\frac{1-e^{-\lambda}}\lambda.\end{aligned}
> $$

###### E4-6 正态变量的平均绝对离差:

> **Bo**:
>
> - 原题 @[ps-ex, p.13 左栏](attachment/ps-ex.pdf#page=13)
> - 参考答案 @[ps-ex, p.42](attachment/ps-ex.pdf#page=42)

> **To**:
>
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
> - 教材 @[§4.3 正态分布，p.103](attachment/概率论与数理统计教材%28第四版%29.pdf#page=119)

*题目*：

> [!cite] 第四章 ∙ 第 6 题
> 设随机变量 $X\sim N(\mu,\sigma^2)$，试求 $E|X-\mu|$。

*答案*：

> [!cite] 第四章 ∙ 第 6 题
> $\sigma\sqrt{2/\pi}$。

*解析*：

> [!example]- 解答
> 令 $Y=X-\mu$，则 $Y\sim N(0,\sigma^2)$。由密度的对称性，
>
> $$
> \begin{aligned}E|Y|&=\int_{-\infty}^0(-y)f_Y(y)\,dy+\int_0^\infty yf_Y(y)\,dy\\&=2\int_0^\infty\frac{y}{\sigma\sqrt{2\pi}}e^{-y^2/(2\sigma^2)}\,dy=\sqrt{\frac2\pi}\sigma.\end{aligned}
> $$

###### E4-7 指数变量的指数函数的期望:

> **Bo**:
>
> - 原题 @[ps-ex, p.13 右栏](attachment/ps-ex.pdf#page=13)
> - 参考答案 @[ps-ex, p.42](attachment/ps-ex.pdf#page=42)

> **To**:
>
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)

*题目*：

> [!cite] 第四章 ∙ 第 7 题
> 随机变量 $X$ 的概率密度为
>
> $$
> f(x)=\begin{cases}e^{-x},&x>0,\\0,&x\le0,\end{cases}
> $$
>
> 求 $Y=e^{-2X}$ 的数学期望。

*答案*：

> [!cite] 第四章 ∙ 第 7 题
> $E(Y)=1/3$。

*解析*：

> [!example]- 解答
> $$
> E(Y)=E(e^{-2X})=\int_0^\infty e^{-2x}e^{-x}\,dx=\int_0^\infty e^{-3x}\,dx=\frac13.
> $$

###### E4-8 单位线段上两点间的平均长度:

> **Bo**:
>
> - 原题 @[ps-ex, p.13 右栏](attachment/ps-ex.pdf#page=13)
> - 参考答案 @[ps-ex, p.42](attachment/ps-ex.pdf#page=42)

> **To**:
>
> - 教材 @[§3.1 二维均匀分布，p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)

*题目*：

> [!cite] 第四章 ∙ 第 8 题
> 在单位长度的线段上任取两点，求这两点之间线段的平均长度。

*答案*：

> [!cite] 第四章 ∙ 第 8 题
> $1/3$。

*解析*：

> [!example]- 解答
> 由题意，按独立均匀取点，$(X,Y)$ 服从 $[0,1]\times[0,1]$ 上的均匀分布。两点间的平均距离为
>
> $$
> E|X-Y|=\int_0^1dx\int_0^1|x-y|\,dy=2\int_0^1dx\int_0^x(x-y)\,dy=\frac13.
> $$

###### E4-9 电梯停止次数的期望\*:

> **Bo**:
>
> - 原题 @[ps-ex, p.13 右栏](attachment/ps-ex.pdf#page=13)
> - 参考答案 @[ps-ex, p.42](attachment/ps-ex.pdf#page=42)

> **To**:
>
> - 教材 @[§2.2 泊松分布，p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)
> - 教材 @[§4.1 数学期望的性质，p.97](attachment/概率论与数理统计教材%28第四版%29.pdf#page=113)

*题目*：

> [!cite] 第四章 ∙ 第 9 题
> 设在底层乘电梯的人数服从 $\lambda=5$ 的泊松分布，又设此楼共有 $N+1$ 层。每一个乘客在每一层楼要求停下来离开是等可能的，而且与其余乘客是否在这层停下是相互独立的。求在所有乘客都走出电梯之前，该电梯停止次数的期望值。

*答案*：

> [!cite] 第四章 ∙ 第 9 题
> $N(1-e^{-5/N})$。

*解析*：

> [!example]- 解答
> 此楼共有 $N+1$ 层，底层乘电梯的乘客在其余任一层离开的概率为 $1/N$。设开始乘电梯的人数为 $X$，则 $X\sim P(\lambda)$。令
>
> $$
> \xi_i=\begin{cases}1,&\text{在第 }i+1\text{ 层有乘客下},\\0,&\text{在第 }i+1\text{ 层无乘客下},\end{cases}\quad i=1,\ldots,N.
> $$
>
> 停止次数 $\xi=\sum_{i=1}^N\xi_i$，由全概率公式及期望的可加性，
>
> $$
> \begin{aligned}E(\xi)&=\sum_{i=1}^N\sum_{x=0}^\infty E(\xi_i\mid X=x)P\{X=x\}\\&=N\sum_{x=0}^\infty\left[1-\left(1-\frac1N\right)^x\right]\frac{\lambda^x}{x!}e^{-\lambda}\\&=N[1-e^{-\lambda}e^{\lambda(1-1/N)}]=N(1-e^{-5/N}).\end{aligned}
> $$

###### E4-10 三角形区域上二维变量的各阶矩:

> **Bo**:
>
> - 原题 @[ps-ex, p.14 左栏](attachment/ps-ex.pdf#page=14)
> - 参考答案 @[ps-ex, p.43](attachment/ps-ex.pdf#page=43)

> **To**:
>
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
> - 教材 @[§4.4 矩，p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)

*题目*：

> [!cite] 第四章 ∙ 第 10 题
> 设 $(X,Y)$ 的联合概率密度为
>
> $$
> f(x,y)=\begin{cases}12y^2,&0\le y\le x\le1,\\0,&\text{其它},\end{cases}
> $$
>
> 求 $E(X),E(Y),E(XY),E(X^2+Y^2)$。

*答案*：

> [!cite] 第四章 ∙ 第 10 题
> 依次为 $4/5,3/5,1/2,16/15$。

*解析*：

> [!example]- 解答
> 由题意得
>
> $$
> \begin{aligned}E(X)&=\int_0^1dx\int_0^x12xy^2\,dy=\frac45,\\E(Y)&=\int_0^1dx\int_0^x12y^3\,dy=\frac35,\\E(XY)&=\int_0^1dx\int_0^x12xy^3\,dy=\frac12,\\E(X^2+Y^2)&=\int_0^1dx\int_0^x(x^2+y^2)12y^2\,dy=\frac{16}{15}.\end{aligned}
> $$

###### E4-11 均匀样本最大值的期望与方差:

> **Bo**:
>
> - 原题 @[ps-ex, p.14 左栏](attachment/ps-ex.pdf#page=14)
> - 参考答案 @[ps-ex, p.43](attachment/ps-ex.pdf#page=43)

> **To**:
>
> - 教材 @[§3.4 极值分布，p.79](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)
> - 教材 @[§4.2 随机变量的方差，p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)

*题目*：

> [!cite] 第四章 ∙ 第 11 题
> 设随机变量 $X_1,X_2,\ldots,X_n$ 相互独立，都服从区间 $(0,\theta)$ 上的均匀分布，求 $Y=\max\{X_1,X_2,\ldots,X_n\}$ 的数学期望和方差。

*答案*：

> [!cite] 第四章 ∙ 第 11 题
> $E(Y)=\dfrac n{n+1}\theta$，$D(Y)=\dfrac{n\theta^2}{(n+1)^2(n+2)}$。

*解析*：

> [!example]- 解答
> 若 $X\sim U(0,\theta)$，则 $0\le y\le\theta$ 时 $F_X(y)=y/\theta$。由独立性得
>
> $$
> F_Y(y)=P\{X_1\le y,\ldots,X_n\le y\}=[F_X(y)]^n.
> $$
>
> 故 $f_Y(y)=ny^{n-1}/\theta^n$ $(0<y<\theta)$，其它地方为 $0$。
>
> $$
> \begin{aligned}E(Y)&=\frac n{\theta^n}\int_0^\theta y^n\,dy=\frac n{n+1}\theta,\\E(Y^2)&=\frac n{\theta^n}\int_0^\theta y^{n+1}\,dy=\frac n{n+2}\theta^2,\\D(Y)&=E(Y^2)-[E(Y)]^2=\frac{n\theta^2}{(n+1)^2(n+2)}.\end{aligned}
> $$

###### E4-12 机场送客汽车的平均停车次数:

> **Bo**:
>
> - 原题 @[ps-ex, p.14 左栏](attachment/ps-ex.pdf#page=14)
> - 参考答案 @[ps-ex, p.43](attachment/ps-ex.pdf#page=43)

> **To**: 教材 @[§4.1 数学期望的性质，p.97](attachment/概率论与数理统计教材%28第四版%29.pdf#page=113)

*题目*：

> [!cite] 第四章 ∙ 第 12 题
> 民航机场的送客汽车载有 $20$ 名乘客，从机场开出，乘客可以在 $10$ 个车站下车，如果到达某一车站时无顾客下车，则在该站不停车。设随机变量 $X$ 表示停车次数，假定每个乘客在各个车站下车是等可能的，求平均停车次数。

*答案*：

> [!cite] 第四章 ∙ 第 12 题
> $10[1-(9/10)^{20}]$。

*解析*：

> [!example]- 解答
> 设 $X_i$ 为汽车在第 $i$ 站的停车次数，$i=1,\ldots,10$。按各乘客独立选择车站计算，设 $A_j$ 表示第 $j$ 位乘客在第 $i$ 站下车，则
>
> $$
> P\{X_i=1\}=P\left(\bigcup_{j=1}^{20}A_j\right)=1-P(\bar A_1\cdots\bar A_{20})=1-\left(\frac9{10}\right)^{20}.
> $$
>
> 故 $E(X)=\sum_{i=1}^{10}E(X_i)=10[1-(9/10)^{20}]$。

###### E4-13 随机配对数的期望与方差:

> **Bo**:
>
> - 原题 @[ps-ex, p.14 右栏](attachment/ps-ex.pdf#page=14)
> - 参考答案 @[ps-ex, p.43](attachment/ps-ex.pdf#page=43)

> **To**:
>
> - 教材 @[§4.1 数学期望的性质，p.97](attachment/概率论与数理统计教材%28第四版%29.pdf#page=113)
> - 教材 @[§4.4 协方差，p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)

*题目*：

> [!cite] 第四章 ∙ 第 13 题
> 将 $n$ 只球 ($1$ 到 $n$ 号) 随机地放进 $n$ 个盒子 ($1$ 到 $n$ 号) 中去，一个盒子装一只球。若一只球装入与球同号的盒子中，称为一个配对。记 $X$ 为总的配对数，计算 $E(X)$ 和 $D(X)$。

*答案*：

> [!cite] 第四章 ∙ 第 13 题
> $E(X)=1$。当 $n\ge2$ 时 $D(X)=1$，当 $n=1$ 时 $D(X)=0$。

*解析*：

> [!example]- 解答
> 设 $X_i$ 表示第 $i$ 个球是否放入第 $i$ 个盒子，放入时为 $1$，否则为 $0$。则 $P\{X_i=1\}=1/n$，$X=\sum_{i=1}^n X_i$，故 $E(X)=n\cdot1/n=1$。  
> 当 $n\ge2$ 且 $i\ne j$ 时，同时配对的排列有 $(n-2)!$ 种，故
>
> $$
> E(X_iX_j)=\frac{(n-2)!}{n!}=\frac1{n(n-1)}.
> $$
>
> 由 $X_i^2=X_i$ 得
>
> $$
> E(X^2)=\sum_i E(X_i)+2\sum_{i<j}E(X_iX_j)=1+2C_n^2\frac1{n(n-1)}=2.
> $$
>
> 所以 $D(X)=2-1^2=1$。若 $n=1$，则 $X$ 恒为 $1$。

###### E4-14 不相关与独立的判别:

> **Bo**:
>
> - 原题 @[ps-ex, p.14 右栏](attachment/ps-ex.pdf#page=14)
> - 参考答案 @[ps-ex, p.44](attachment/ps-ex.pdf#page=44)

> **To**:
>
> - 教材 @[§4.4 协方差，p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
> - 教材 @[§4.4 相关系数，p.105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)

*题目*：

> [!cite] 第四章 ∙ 第 14 题
> 设 $(X,Y)$ 的联合密度为
>
> $$
> f(x,y)=\begin{cases}1,&0\le x\le1,\ |y|<x,\\0,&\text{其他},\end{cases}
> $$
>
> 判断 $X$ 与 $Y$ 的相关性和独立性。

*答案*：

> [!cite] 第四章 ∙ 第 14 题
> $X,Y$ 不相关，但不独立。

*解析*：

> [!example]- 解答
> 由题意得 $E(X)=\int_0^1dx\int_{-x}^x x\,dy=2/3$。由对称性，$E(Y)=E(XY)=0$，故 $\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$，$\rho_{XY}=0$。  
> 又
>
> $$
> f_X(x)=\begin{cases}2x,&0<x<1,\\0,&\text{其他},\end{cases}\qquad f_Y(y)=\begin{cases}1-|y|,&|y|<1,\\0,&\text{其他}.\end{cases}
> $$
>
> 在 $0<x<|y|<1$ 内，$f(x,y)=0$ 而 $f_X(x)f_Y(y)>0$，故 $X,Y$ 不独立。

###### E4-15 二维正态变量的线性组合与独立性:

> **Bo**:
>
> - 原题 @[ps-ex, p.14 右栏](attachment/ps-ex.pdf#page=14)
> - 参考答案 @[ps-ex, p.44](attachment/ps-ex.pdf#page=44)

> **To**:
>
> - 教材 @[§4.4 协方差，p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
> - 教材 @[§4.4 相关系数，p.105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)
> - 教材 @[§4.5 多维正态随机变量，p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)

*题目*：

> [!cite] 第四章 ∙ 第 15 题
> 设二维正态随机变量 $(X,Y)\sim N(1,3^2;0,4^2;-\tfrac12)$，设 $Z=\dfrac X3+\dfrac Y2$，求
>
> 1. $Z$ 的数学期望和方差。
> 2. $\rho_{XZ}$。
> 3. $X$ 与 $Z$ 的独立性。

*答案*：

> [!cite] 第四章 ∙ 第 15 题
> 1. $E(Z)=1/3$，$D(Z)=3$。
> 2. $\rho_{XZ}=0$。
> 3. $X$ 与 $Z$ 相互独立。

*解析*：

> [!example]- 解答
> 1. $\operatorname{Cov}(X,Y)=-\tfrac12\cdot3\cdot4=-6$，故
>     $$
>     \begin{aligned}E(Z)&=\tfrac13E(X)+\tfrac12E(Y)=\tfrac13,\\D(Z)&=\tfrac19D(X)+\tfrac14D(Y)+\tfrac13\operatorname{Cov}(X,Y)=1+4-2=3.\end{aligned}
>     $$
> 2. $Z-X/3=Y/2$，故
>     $$
>     \frac14D(Y)=D(Z)+\frac19D(X)-\frac23\operatorname{Cov}(X,Z).
>     $$
>     代入得 $\operatorname{Cov}(X,Z)=0$，从而 $\rho_{XZ}=0$。
> 3. $(X,Y)$ 是二维正态分布，$Z$ 是 $X$ 和 $Y$ 的线性组合，所以 $(X,Z)$ 也服从二维正态分布，且 $\rho_{XZ}=0$，故 $X,Z$ 相互独立。

---

## 第五章 大数定律和中心极限定理

###### E5-1 叠加噪声电压的切比雪夫估计:

> **Bo**:
>
> - 原题 @[ps-ex, p.15 左栏](attachment/ps-ex.pdf#page=15)
> - 参考答案 @[ps-ex, p.44](attachment/ps-ex.pdf#page=44)

> **To**:
>
> - 教材 @[§4.3 泊松、均匀与指数分布，p.102](attachment/概率论与数理统计教材%28第四版%29.pdf#page=118)
> - 教材 @[§5.2 切比雪夫不等式，p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)

*题目*：

> [!cite] 第五章 ∙ 第 1 题
> 设噪声电压 $X_1,X_2,\ldots,X_{100}$ 相互独立且都服从区间 $(0,6)$ 上的均匀分布，用切比雪夫不等式估计叠加后的总噪声电压 $Y=\sum_{k=1}^{100}X_k$ 在 $260$ 到 $340$ 之间的概率。

*答案*：

> [!cite] 第五章 ∙ 第 1 题
> $P\{260<Y<340\}\ge13/16$。

*解析*：

> [!example]- 解答
> 由题意可知，$E(X_i)=(0+6)/2=3$，$D(X_i)=(6-0)^2/12=3$。因各 $X_i$ 相互独立，$E(Y)=300$，$D(Y)=300$。
>
> $$
> P\{260<Y<340\}=1-P\{|Y-300|\ge40\}\ge1-\frac{300}{40^2}=\frac{13}{16}.
> $$

###### E5-2 对称两点分布序列的大数定律:

> **Bo**:
>
> - 原题 @[ps-ex, p.15 左栏](attachment/ps-ex.pdf#page=15)
> - 参考答案 @[ps-ex, p.44](attachment/ps-ex.pdf#page=44)

> **To**: 教材 @[§5.2 大数定律，p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)

*题目*：

> [!cite] 第五章 ∙ 第 2 题
> 设 $\{X_k\}$ 为相互独立的随机变量序列，且
>
> $$
> P\{X_k=k^\alpha\}=P\{X_k=-k^\alpha\}=1/2,\quad k=1,2,\ldots
> $$
>
> 证明当 $\alpha\le0$ 时，$\{X_k\}$ 服从大数定律。

*答案*：

> [!cite] 第五章 ∙ 第 2 题
> $\dfrac1n\sum_{k=1}^n X_k\xrightarrow{P}0$。

*解析*：

> [!example]- 解答
> $E(X_k)=\tfrac12 k^\alpha-\tfrac12 k^\alpha=0$，期望存在。当 $\alpha\le0$ 时，
>
> $$
> D(X_k)=E(X_k^2)=\tfrac12(k^{2\alpha}+k^{2\alpha})=k^{2\alpha}\le1.
> $$
>
> 各变量相互独立，方差一致有界，满足切比雪夫大数定律的条件，故 $\{X_k\}$ 服从大数定律。

###### E5-3 大数定律与中心极限定理的联系与区别:

> **Bo**:
>
> - 原题 @[ps-ex, p.15 左栏](attachment/ps-ex.pdf#page=15)
> - 参考答案 @[ps-ex, p.45](attachment/ps-ex.pdf#page=45)

> **To**:
>
> - 教材 @[§5.2 大数定律，p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 第五章 ∙ 第 3 题
> 试比较独立同分布情形下的大数定律和中心极限定理的结论，二者有何联系与区别？

*答案*：

> [!cite] 第五章 ∙ 第 3 题
> 大数定律说明样本均值依概率趋于总体均值，中心极限定理说明标准化后的偏差依分布趋于标准正态分布。

*解析*：

> [!example]- 解答
> 设各变量独立同分布，均值为 $\mu$，方差为 $0<\sigma^2<\infty$。两者都描述随机变量平均值的表现。
>
> 1. 大数定律给出 $\bar X_n\xrightarrow{P}\mu$，即重复试验次数趋于无穷大时，平均值具有稳定性。
> 2. 中心极限定理给出 $\sqrt n(\bar X_n-\mu)/\sigma\xrightarrow{d}N(0,1)$，进一步描述了平均值在 $\mu$ 附近波动的尺度与极限分布。

###### E5-4 抛硬币频率误差的两种估计:

> **Bo**:
>
> - 原题 @[ps-ex, p.15 右栏](attachment/ps-ex.pdf#page=15)
> - 参考答案 @[ps-ex, p.45](attachment/ps-ex.pdf#page=45)

> **To**:
>
> - 教材 @[§5.2 切比雪夫不等式，p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 第五章 ∙ 第 4 题
> 独立重复地抛掷一枚均匀硬币 $n=1200$ 次，用 $X_n$ 表示正面出现的次数，分别用切比雪夫不等式和中心极限定理计算满足 $P\{|X_n/n-1/2|<\delta\}\ge0.99$ 的最小 $\delta$ 值，并对结果的差异做出解释。

*答案*：

> [!cite] 第五章 ∙ 第 4 题
> 切比雪夫不等式给出的最小保证值为 $1/\sqrt{48}\approx0.14434$，中心极限定理给出的近似值为 $0.03718$。

*解析*：

> [!example]- 解答
> 1. $X_n\sim B(1200,1/2)$，$E(X_n/n)=1/2$，$D(X_n/n)=1/4800$。用切比雪夫不等式，
>     $$
>     P\left\{\left|\frac{X_n}n-\frac12\right|<\delta\right\}\ge1-\frac1{4800\delta^2}.
>     $$
>     令右端不小于 $0.99$，得 $\delta\ge1/\sqrt{48}$。
> 2. $E(X_n)=600$，$D(X_n)=300$。由中心极限定理，$(X_n-600)/(10\sqrt3)$ 近似服从标准正态分布。故
>     $$
>     P\{600-1200\delta<X_n<600+1200\delta\}\approx2\Phi\left(\frac{1200\delta}{10\sqrt3}\right)-1.
>     $$
>     令右端等于 $0.99$，得 $\delta\approx10\sqrt3\,\Phi^{-1}(0.995)/1200\approx0.03718$。
>
> 切比雪夫不等式只利用均值和方差，给出保守界。正态近似利用了二项分布的形状，所得误差范围较小。

###### E5-5 一百次炮击的命中总数:

> **Bo**:
>
> - 原题 @[ps-ex, p.15 右栏](attachment/ps-ex.pdf#page=15)
> - 参考答案 @[ps-ex, p.45](attachment/ps-ex.pdf#page=45)

> **To**: 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 第五章 ∙ 第 5 题
> 对敌人的阵地进行 $100$ 次炮击，每次炮击时炮弹命中颗数的均值为 $4$，方差为 $2.25$。求在 $100$ 次炮击中有 $380$ 颗到 $420$ 颗炮弹命中目标的概率。

*答案*：

> [!cite] 第五章 ∙ 第 5 题
> 按中心极限定理近似为 $0.8176$。

*解析*：

> [!example]- 解答
> 设 $X_i$ 为每次炮击命中颗数，$i=1,2,\ldots,100$，则 $E(X_i)=4,D(X_i)=2.25$。按各次炮击独立同分布计算，设 $Y=\sum_{i=1}^{100}X_i$，则 $E(Y)=400,D(Y)=225$。不作连续性修正时，
>
> $$
> P\{380\le Y\le420\}\approx\Phi(20/15)-\Phi(-20/15)=2\Phi(4/3)-1\approx0.8176.
> $$

###### E5-6 快餐店收入与套餐销量:

> **Bo**:
>
> - 原题 @[ps-ex, p.15 右栏](attachment/ps-ex.pdf#page=15)
> - 参考答案 @[ps-ex, p.45](attachment/ps-ex.pdf#page=45)
> - 参考答案 @[ps-ex, p.46](attachment/ps-ex.pdf#page=46)

> **To**:
>
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 第五章 ∙ 第 6 题
> 某快餐店出售四种快餐套餐，这四种快餐套餐的价格分别为 $6$ 元、$10$ 元、$15$ 元和 $18$ 元。并且这 $4$ 种快餐套餐售出的概率分别为 $0.2,0.45,0.25,0.1$。若某天该快餐店售出套餐 $500$ 份，试用中心极限定理计算
>
> 1. 该快餐店这天收入至少为 $5500$ 元的概率。
> 2. $15$ 元套餐至少售出 $140$ 份的概率。

*答案*：

> [!cite] 第五章 ∙ 第 6 题
> 1. 约 $0.9304$。
> 2. 约 $0.0607$。

*解析*：

> [!example]- 解答
> 1. 设 $X$ 表示售出一份套餐的收入，则
>     $$
>     \begin{aligned}E(X)&=6(0.2)+10(0.45)+15(0.25)+18(0.1)=11.25,\\E(X^2)&=6^2(0.2)+10^2(0.45)+15^2(0.25)+18^2(0.1)=140.85,\\D(X)&=140.85-11.25^2=14.2875.\end{aligned}
>     $$
>     令 $X_i$ 表示售出的第 $i$ 份快餐套餐的收入，设各 $X_i$ 独立且与 $X$ 同分布，则
>     $$
>     P\left\{\sum_{i=1}^{500}X_i\ge5500\right\}\approx1-\Phi\left(\frac{5500-500\times11.25}{\sqrt{500\times14.2875}}\right)\approx0.9304.
>     $$
> 2. 设 $Y$ 为售出的 $500$ 份套餐中 $15$ 元套餐的份数，则 $Y\sim B(500,0.25)$，
>     $$
>     P\{Y\ge140\}\approx1-\Phi\left(\frac{140-500\times0.25}{\sqrt{500\times0.25\times0.75}}\right)\approx0.0607.
>     $$

###### E5-7 指数分布元件的寿命总和:

> **Bo**:
>
> - 原题 @[ps-ex, p.16 左栏](attachment/ps-ex.pdf#page=16)
> - 参考答案 @[ps-ex, p.46](attachment/ps-ex.pdf#page=46)

> **To**:
>
> - 教材 @[§4.3 泊松、均匀与指数分布，p.102](attachment/概率论与数理统计教材%28第四版%29.pdf#page=118)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 第五章 ∙ 第 7 题
> 某种电器元件的寿命 (单位为小时) $T$ 服从参数为 $0.01$ 的指数分布，现随机抽取 $16$ 件，设它们的寿命相互独立，求这 $16$ 个元件寿命总和大于 $1920$ 小时的概率。

*答案*：

> [!cite] 第五章 ∙ 第 7 题
> 精确值约为 $0.2021$，中心极限定理近似值为 $0.2119$。

*解析*：

> [!example]- 解答
> 设第 $i$ 个元件的寿命为 $T_i$，则 $E(T_i)=100,D(T_i)=100^2$。由寿命相互独立，$S=\sum_{i=1}^{16}T_i$ 的均值为 $1600$，方差为 $16\times100^2$。由中心极限定理，
>
> $$
> P\{S>1920\}\approx1-\Phi\left(\frac{1920-1600}{400}\right)=1-\Phi(0.8)\approx0.2119.
> $$
>
> 又 $S$ 为形状参数 $16$、速率 $0.01$ 的伽马变量，对其密度积分并逐次分部积分得
>
> $$
> P\{S>1920\}=\int_{19.2}^\infty\frac{u^{15}e^{-u}}{15!}\,du=e^{-19.2}\sum_{k=0}^{15}\frac{19.2^k}{k!}\approx0.2021.
> $$

###### E5-8 系统可靠性与最少部件数:

> **Bo**:
>
> - 原题 @[ps-ex, p.16 左栏](attachment/ps-ex.pdf#page=16)
> - 参考答案 @[ps-ex, p.46](attachment/ps-ex.pdf#page=46)

> **To**:
>
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 第五章 ∙ 第 8 题
> 某系统由相互独立的 $n$ 个部件组成，每个部件的可靠性 (正常工作的概率) 为 $0.9$，且至少有 $80\%$ 的部件正常工作，才能使整个系统工作。问 $n$ 至少为多大，才能使系统的可靠性为 $95\%$。

*答案*：

> [!cite] 第五章 ∙ 第 8 题
> 按可靠性至少为 $95\%$ 理解，首次达标的 $n$ 为 $20$。若要求从此以后每个更大的部件数都达标，则起点为 $30$。

*解析*：

> [!example]- 解答
> 设 $X$ 为 $n$ 个部件中正常工作的部件数，则 $X\sim B(n,0.9)$，$E(X)=0.9n$，$D(X)=0.09n$。系统正常工作只要求 $X\ge0.8n$。按单侧正态近似，
>
> $$
> P\{X\ge0.8n\}\approx\Phi(\sqrt n/3)\ge0.95,
> $$
>
> 得到 $n\ge9[\Phi^{-1}(0.95)]^2\approx24.35$，即近似取 $25$。  
> 精确计算时，允许的故障数为 $\lfloor n/5\rfloor$，故
>
> $$
> R_n=\sum_{k=0}^{\lfloor n/5\rfloor} C_n^k(0.1)^k(0.9)^{n-k}.
> $$
>
> 在故障数上限不变的每组中，增加部件只会降低可靠性。$n=1,5,10,15$ 时分别为 $0.9,0.91854,0.92981,0.94444$，而 $R_{20}\approx0.95683$，故首次达标为 $20$。  
> 逐项计算得 $R_{29}\approx0.93628$。对 $30\le n\le179$，各组末项 $n=34,39,\ldots,179$ 中最小值为 $R_{34}\approx0.95186$。当 $n\ge180$ 时，由切比雪夫不等式，$P\{X<0.8n\}\le0.09n/(0.1n)^2=9/n\le0.05$。故从 $30$ 起均达标。

###### E5-9 用均匀随机数模拟标准正态变量:

> **Bo**:
>
> - 原题 @[ps-ex, p.16 左栏](attachment/ps-ex.pdf#page=16)
> - 参考答案 @[ps-ex, p.47](attachment/ps-ex.pdf#page=47)

> **To**:
>
> - 教材 @[§4.3 泊松、均匀与指数分布，p.102](attachment/概率论与数理统计教材%28第四版%29.pdf#page=118)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)
> - 教材 @[§5.4 蒙特卡罗模拟，p.124](attachment/概率论与数理统计教材%28第四版%29.pdf#page=140)

*题目*：

> [!cite] 第五章 ∙ 第 9 题
> 在计算机模拟中，假设已经产生区间 $(0,1)$ 上均匀分布的 $48$ 个随机数 $X_1,X_2,\ldots,X_{48}$，则可用 $\dfrac12\sum_{i=1}^{48}X_i-12$ 来模拟标准正态分布的随机数，说明其原理和应假设满足什么条件。

*答案*：

> [!cite] 第五章 ∙ 第 9 题
> 假设这些随机数相互独立，由独立同分布的中心极限定理，所给表达式近似服从 $N(0,1)$。

*解析*：

> [!example]- 解答
> 令 $S=\sum_{i=1}^{48}X_i$，则 $E(S)=48/2=24$，$D(S)=48/12=4$。这里累加的变量个数较多，将和标准化得
>
> $$
> \frac{S-24}2=\frac12\sum_{i=1}^{48}X_i-12\overset{\text{近似}}{\sim}N(0,1).
> $$

---

## 第六章 数理统计的基本概念

###### E6-1 电子元件寿命的总体、样本与统计量:

> **Bo**:
>
> - 原题 @[ps-ex, p.16 右栏](attachment/ps-ex.pdf#page=16)
> - 参考答案 @[ps-ex, p.47](attachment/ps-ex.pdf#page=47)

> **To**:
>
> - 教材 @[§6.1 总体，p.127](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
> - 教材 @[§6.1 样本与统计量，p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)

*题目*：

> [!cite] 第六章 ∙ 第 1 题
> 设电子元件的寿命 (小时) 服从参数 $\lambda=0.0015$ 的指数分布，今测试 $6$ 个元件，记录下它们各自失效的时间。问
>
> 1. 这里的总体和样本分别是什么？
> 2. 写出样本的联合概率密度。
> 3. 设有样本的一组观测值 $600,670,640,700,620,610$，试计算样本均值和样本方差。

*答案*：

> [!cite] 第六章 ∙ 第 1 题
> 1. 总体为电子元件的寿命 $X$，样本为所测试的 $6$ 个元件的寿命 $X_1,\ldots,X_6$。
> 2. 各 $x_i>0$ 时联合密度为 $0.0015^6e^{-0.0015\sum_{i=1}^6x_i}$，其它情形为 $0$。
> 3. $\bar x=640$，$s^2=1480$。

*解析*：

> [!example]- 解答
> 1. $X$ 服从参数为 $0.0015$ 的指数分布，$X_1,\ldots,X_6$ 为来自该总体的简单随机样本。
> 2. 由于样本相互独立，与总体同分布，故
>     $$
>     f(x_1,\ldots,x_6)=\prod_{i=1}^6 f_X(x_i)=\begin{cases}0.0015^6e^{-0.0015\sum_{i=1}^6x_i},&x_i>0,\ i=1,\ldots,6,\\0,&\text{其它}.\end{cases}
>     $$
> 3. $\bar x=\dfrac16\sum_{i=1}^6x_i=640$，$s^2=\dfrac15\sum_{i=1}^6(x_i-\bar x)^2=7400/5=1480$。

###### E6-2 离差平方和与离差乘积和的恒等式:

> **Bo**:
>
> - 原题 @[ps-ex, p.16 右栏](attachment/ps-ex.pdf#page=16)
> - 参考答案 @[ps-ex, p.47](attachment/ps-ex.pdf#page=47)

> **To**:
>
> - 教材 @[§6.1 样本与统计量，p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
> - 教材 @[§4.4 协方差，p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)

*题目*：

> [!cite] 第六章 ∙ 第 2 题
> 设 $\bar x=\dfrac1n\sum_{i=1}^nx_i$，$\bar y=\dfrac1n\sum_{i=1}^ny_i$，证明
>
> 1. $\dfrac1n\sum_{i=1}^n(x_i-\bar x)^2=\dfrac1n\sum_{i=1}^nx_i^2-\bar x^2$。
> 2. $\dfrac1n\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)=\dfrac1n\sum_{i=1}^nx_iy_i-\bar x\bar y$。

*答案*：

> [!cite] 第六章 ∙ 第 2 题
> 两式均成立。

*解析*：

> [!example]- 解答
> 1. 展开平方得
>     $$
>     \begin{aligned}\frac1n\sum_{i=1}^n(x_i-\bar x)^2&=\frac1n\sum_{i=1}^n(x_i^2-2\bar x x_i+\bar x^2)\\&=\frac1n\sum_{i=1}^nx_i^2-2\bar x^2+\bar x^2=\frac1n\sum_{i=1}^nx_i^2-\bar x^2.\end{aligned}
>     $$
> 2. 展开乘积得
>     $$
>     \begin{aligned}\frac1n\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)&=\frac1n\sum_{i=1}^n(x_iy_i-x_i\bar y-y_i\bar x+\bar x\bar y)\\&=\frac1n\sum_{i=1}^nx_iy_i-\bar x\bar y.\end{aligned}
>     $$

###### E6-3 正态总体样本均值的尾概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.16 右栏](attachment/ps-ex.pdf#page=16)
> - 参考答案 @[ps-ex, p.47](attachment/ps-ex.pdf#page=47)

> **To**:
>
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)

*题目*：

> [!cite] 第六章 ∙ 第 3 题
> 设总体 $X\sim N(12,2^2)$，$X_1,X_2,\ldots,X_5$ 为其样本。
>
> 1. 求样本均值 $\bar X$ 大于 $13$ 的概率。
> 2. 求样本均值与总体均值之差的绝对值大于 $1$ 的概率。

*答案*：

> [!cite] 第六章 ∙ 第 3 题
> 1. 约 $0.1318$。
> 2. 约 $0.2636$。

*解析*：

> [!example]- 解答
> $\bar X\sim N(12,4/5)$。
>
> 1. $P\{\bar X>13\}=1-\Phi\left(\dfrac{13-12}{2/\sqrt5}\right)=1-\Phi(\sqrt5/2)\approx0.1318$。
> 2. $P\{|\bar X-12|>1\}=2[1-\Phi(\sqrt5/2)]\approx0.2636$。

###### E6-4 由样本均值的区间概率确定样本容量:

> **Bo**:
>
> - 原题 @[ps-ex, p.17 左栏](attachment/ps-ex.pdf#page=17)
> - 参考答案 @[ps-ex, p.47](attachment/ps-ex.pdf#page=47)
> - 参考答案 @[ps-ex, p.48](attachment/ps-ex.pdf#page=48)

> **To**:
>
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)
> - 教材 @[§2.3 标准正态分布的上侧分位数，p.49](attachment/概率论与数理统计教材%28第四版%29.pdf#page=65)

*题目*：

> [!cite] 第六章 ∙ 第 4 题
> 设总体 $X\sim N(5,6^2)$，$n$ 和 $\bar X$ 分别为样本容量和样本均值，问样本容量至少应取多大，才能使样本均值位于区间 $(3,7)$ 的概率不小于 $0.9$。

*答案*：

> [!cite] 第六章 ∙ 第 4 题
> 至少取 $25$。

*解析*：

> [!example]- 解答
> $\bar X\sim N(5,36/n)$，所以
>
> $$
> P\{3<\bar X<7\}=\Phi\left(\frac{7-5}{6/\sqrt n}\right)-\Phi\left(\frac{3-5}{6/\sqrt n}\right)=2\Phi(\sqrt n/3)-1\ge0.9.
> $$
>
> 故 $\Phi(\sqrt n/3)\ge0.95$，$\sqrt n/3\ge\Phi^{-1}(0.95)$，即 $n\ge24.35$ (约)，故至少取 $25$。

###### E6-5 两个独立样本均值差的概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.17 左栏](attachment/ps-ex.pdf#page=17)
> - 参考答案 @[ps-ex, p.48](attachment/ps-ex.pdf#page=48)

> **To**:
>
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)
> - 教材 @[§3.4 正态分布的可加性，p.81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=97)

*题目*：

> [!cite] 第六章 ∙ 第 5 题
> 设总体 $X\sim N(20,3)$，分别取样本容量 $10$ 及 $15$ 的两个样本，$\bar X_1$ 和 $\bar X_2$ 分别为两个样本的样本均值，求 $P\{|\bar X_1-\bar X_2|>0.3\}$。

*答案*：

> [!cite] 第六章 ∙ 第 5 题
> 约 $0.6714$。

*解析*：

> [!example]- 解答
> $E(X)=20,D(X)=3$，故 $\bar X_1\sim N(20,3/10)$，$\bar X_2\sim N(20,1/5)$。按两个样本相互独立计算，$\bar X_1-\bar X_2\sim N(0,0.5)$，
>
> $$
> P\{|\bar X_1-\bar X_2|>0.3\}=2-2\Phi(0.3/\sqrt{0.5})\approx0.6714.
> $$

###### E6-6 正态总体样本方差的区间概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.17 左栏](attachment/ps-ex.pdf#page=17)
> - 参考答案 @[ps-ex, p.48](attachment/ps-ex.pdf#page=48)

> **To**:
>
> - 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)

*题目*：

> [!cite] 第六章 ∙ 第 6 题
> 设总体 $X\sim N(\mu,\sigma^2)$，$X_1,X_2,\ldots,X_{20}$ 为其样本，$S^2=\dfrac1{19}\sum_{i=1}^{20}(X_i-\bar X)^2$ 为样本方差，求 $P\{0.4\sigma^2\le S^2\le2\sigma^2\}$。

*答案*：

> [!cite] 第六章 ∙ 第 6 题
> 约 $0.9843$。

*解析*：

> [!example]- 解答
> 由正态总体抽样分布定理，$19S^2/\sigma^2\sim\chi^2(19)$，故
>
> $$
> P\{0.4\sigma^2\le S^2\le2\sigma^2\}=P\{7.6\le19S^2/\sigma^2\le38\}\approx0.9843.
> $$

###### E6-7 新观测值与样本均值之差的抽样分布:

> **Bo**:
>
> - 原题 @[ps-ex, p.17 右栏](attachment/ps-ex.pdf#page=17)
> - 参考答案 @[ps-ex, p.48](attachment/ps-ex.pdf#page=48)

> **To**:
>
> - 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)

*题目*：

> [!cite] 第六章 ∙ 第 7 题
> 设总体 $X\sim N(\mu,\sigma^2)$，样本 $X_1,X_2,\ldots,X_n,X_{n+1}$，记 $\bar X=\dfrac1n\sum_{i=1}^n X_i$，$S^2=\dfrac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2$，确定统计量 $\dfrac{X_{n+1}-\bar X}S\sqrt{\dfrac n{n+1}}$ 的抽样分布。

*答案*：

> [!cite] 第六章 ∙ 第 7 题
> $t(n-1)$。

*解析*：

> [!example]- 解答
> $\bar X\sim N(\mu,\sigma^2/n)$，且 $X_{n+1}$ 与前 $n$ 个观测独立，故 $X_{n+1}-\bar X\sim N(0,(1+1/n)\sigma^2)$。令
>
> $$
> U=\frac{X_{n+1}-\bar X}{\sigma\sqrt{1+1/n}}\sim N(0,1),\qquad V=\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1).
> $$
>
> 由正态样本的均值与样本方差独立，$U,V$ 相互独立，故
>
> $$
> \frac U{\sqrt{V/(n-1)}}=\frac{X_{n+1}-\bar X}S\sqrt{\frac n{n+1}}\sim t(n-1).
> $$

###### E6-8 正态样本的差与和的平方比\*:

> **Bo**:
>
> - 原题 @[ps-ex, p.17 右栏](attachment/ps-ex.pdf#page=17)
> - 参考答案 @[ps-ex, p.48](attachment/ps-ex.pdf#page=48)

> **To**:
>
> - 教材 @[§4.5 多维正态随机变量，p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
> - 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)

*题目*：

> [!cite] 第六章 ∙ 第 8 题
> 设总体 $X\sim N(0,\sigma^2)$，$X_1,X_2,X_3,X_4$ 为其样本，试确定 $\dfrac{(X_1-X_2)^2}{(X_1+X_2)^2}$ 的分布。

*答案*：

> [!cite] 第六章 ∙ 第 8 题
> $F(1,1)$。

*解析*：

> [!example]- 解答
> 设 $A=X_1-X_2,B=X_1+X_2$，则 $A,B$ 均服从 $N(0,2\sigma^2)$，且 $(A,B)$ 服从二维正态分布。因
>
> $$
> \operatorname{Cov}(A,B)=D(X_1)-D(X_2)=0,
> $$
>
> 故 $A,B$ 相互独立。于是 $U=A^2/(2\sigma^2)$ 与 $V=B^2/(2\sigma^2)$ 相互独立，均服从 $\chi^2(1)$，所求比值为 $(U/1)/(V/1)\sim F(1,1)$。

###### E6-9 两个指数样本的最小值与最大值之比\*:

> **Bo**:
>
> - 原题 @[ps-ex, p.17 右栏](attachment/ps-ex.pdf#page=17)
> - 参考答案 @[ps-ex, p.48](attachment/ps-ex.pdf#page=48)
> - 参考答案 @[ps-ex, p.49](attachment/ps-ex.pdf#page=49)

> **To**:
>
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§6.3 极值的分布及其应用，p.135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)

*题目*：

> [!cite] 第六章 ∙ 第 9 题
> 设 $X_1,X_2$ 为来自服从参数为 $\lambda$ 的指数分布的总体的简单随机样本。记 $Z=\dfrac{\min\{X_1,X_2\}}{\max\{X_1,X_2\}}$，对任意给定 $c\in(0,1)$，计算 $P\{Z\le c\}$。

*答案*：

> [!cite] 第六章 ∙ 第 9 题
> $\dfrac{2c}{1+c}$。

*解析*：

> [!example]- 解答
> $X_1,X_2$ 的联合概率密度在 $x_1,x_2>0$ 时为 $\lambda^2e^{-\lambda(x_1+x_2)}$。因 $0<c<1$，事件 $\{X_1\le cX_2\}$ 与 $\{X_2\le cX_1\}$ 几乎必然互斥，故
>
> $$
> \begin{aligned}P\{Z\le c\}&=P\{X_1\le cX_2\}+P\{X_2\le cX_1\}\\&=2\int_0^\infty dx_2\int_0^{cx_2}\lambda^2e^{-\lambda(x_1+x_2)}\,dx_1\\&=2\int_0^\infty\lambda e^{-\lambda x_2}(1-e^{-\lambda cx_2})\,dx_2=\frac{2c}{1+c}.\end{aligned}
> $$

---

## 第七章 参数估计

###### E7-1 瑞利分布的矩估计与极大似然估计:

> **Bo**:
>
> - 原题 @[ps-ex, p.18 左栏](attachment/ps-ex.pdf#page=18)
> - 参考答案 @[ps-ex, p.49](attachment/ps-ex.pdf#page=49)

> **To**:
>
> - 教材 @[§7.1 矩估计法，p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 第七章 ∙ 第 1 题
> 设总体 $\xi$ 的概率密度为
>
> $$
> f(x)=\begin{cases}\dfrac{x}{\theta^2}e^{-x^2/(2\theta^2)},&x>0,\\0,&x\le0,\end{cases}
> $$
>
> 求参数 $\theta$ 的矩估计量和极大似然估计量。

*答案*：

> [!cite] 第七章 ∙ 第 1 题
> 取尺度参数 $\theta>0$。矩估计量为 $\sqrt{2/\pi}\,\bar\xi$，极大似然估计量为 $\sqrt{\dfrac1{2n}\sum_{i=1}^n\xi_i^2}$。

*解析*：

> [!example]- 解答
> 1. 矩估计。分部积分得
>     $$
>     E(\xi)=-\int_0^\infty x\,d(e^{-x^2/(2\theta^2)})=\int_0^\infty e^{-x^2/(2\theta^2)}\,dx=\theta\sqrt{\pi/2}.
>     $$
>     令 $E(\xi)=\bar\xi$，得 $\hat\theta_M=\sqrt{2/\pi}\,\bar\xi$。
> 2. 极大似然估计。设样本观测值为 $x_1,\ldots,x_n$，各 $x_i>0$，则
>     $$
>     \begin{aligned}L(\theta)&=\theta^{-2n}\exp\left(-\frac1{2\theta^2}\sum_{i=1}^nx_i^2\right)\prod_{i=1}^nx_i,\\\ln L(\theta)&=-2n\ln\theta-\frac1{2\theta^2}\sum_{i=1}^nx_i^2+\sum_{i=1}^n\ln x_i.\end{aligned}
>     $$
>     令 $-2n/\theta+\sum_i x_i^2/\theta^3=0$，得极大似然估计值 $\sqrt{\sum_i x_i^2/(2n)}$。

###### E7-2 几何分布参数的两种估计:

> **Bo**:
>
> - 原题 @[ps-ex, p.18 左栏](attachment/ps-ex.pdf#page=18)
> - 参考答案 @[ps-ex, p.49](attachment/ps-ex.pdf#page=49)

> **To**:
>
> - 教材 @[§7.1 矩估计法，p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 第七章 ∙ 第 2 题
> 设总体 $X$ 服从几何分布 $P\{X=k\}=(1-p)^{k-1}p$ $(0<p<1)$，$k=1,2,3,\ldots$。求 $p$ 的矩估计量和极大似然估计量。

*答案*：

> [!cite] 第七章 ∙ 第 2 题
> $\bar X>1$ 时两者均为 $1/\bar X$。若全样本为 $1$，矩方程给出边界值 $1$，在开区间内无极大似然估计。

*解析*：

> [!example]- 解答
> 1. $E(X)=\sum_{k=1}^\infty k(1-p)^{k-1}p=1/p$，令 $1/p=\bar X$，得 $\hat p_M=1/\bar X$。
> 2. $L(p)=p^n(1-p)^{\sum_i x_i-n}$，故
>     $$
>     \ln L(p)=n\ln p+\left(\sum_i x_i-n\right)\ln(1-p),\quad \frac{d\ln L}{dp}=\frac np-\frac{\sum_i x_i-n}{1-p}.
>     $$
>     当 $\sum_i x_i>n$ 时令导数为零，得 $\hat p=n/\sum_i x_i=1/\bar x$。全为 $1$ 时 $L(p)=p^n$ 严格递增，$p=1$ 不在参数空间内。

###### E7-3 指数分布参数的极大似然估计值与矩估计量:

> **Bo**:
>
> - 原题 @[ps-ex, p.18 左栏](attachment/ps-ex.pdf#page=18)
> - 参考答案 @[ps-ex, p.50](attachment/ps-ex.pdf#page=50)

> **To**:
>
> - 教材 @[§7.1 矩估计法，p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 第七章 ∙ 第 3 题
> 已知某随机变量 $X$ 服从参数为 $\lambda$ 的指数分布，设 $x_1,x_2,\ldots,x_n$ 是样本观察值，求 $\lambda$ 的极大似然估计值和矩估计量。

*答案*：

> [!cite] 第七章 ∙ 第 3 题
> 极大似然估计值为 $1/\bar x$，矩估计量为 $1/\bar X$。

*解析*：

> [!example]- 解答
> 1. 似然函数 $L(\lambda)=\prod_{i=1}^n\lambda e^{-\lambda x_i}=\lambda^ne^{-\lambda\sum_i x_i}$。令
>     $$
>     \frac{d\ln L(\lambda)}{d\lambda}=\frac n\lambda-\sum_i x_i=0,
>     $$
>     得 $\hat\lambda=1/\bar x$。
> 2. $E(X)=1/\lambda$，令 $1/\lambda=\bar X$，得 $\hat\lambda_M=1/\bar X$。

###### E7-4 产品次品率的极大似然估计:

> **Bo**:
>
> - 原题 @[ps-ex, p.18 右栏](attachment/ps-ex.pdf#page=18)
> - 参考答案 @[ps-ex, p.50](attachment/ps-ex.pdf#page=50)

> **To**: 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 第七章 ∙ 第 4 题
> 从一批产品中随机抽取 $n$ 个进行检测，发现其中次品个数为 $m$ 个，试用极大似然估计法估计该批产品的次品率。

*答案*：

> [!cite] 第七章 ∙ 第 4 题
> 若 $0\le p\le1$，则 $\hat p=m/n$。若限定 $0<p<1$，则只有在 $0<m<n$ 时才有该估计。

*解析*：

> [!example]- 解答
> 设次品率为 $p$，第 $i$ 次取得次品时 $X_i=1$，取得合格品时 $X_i=0$。按独立伯努利试验计算，$\sum_i x_i=m$，则
>
> $$
> L(p)=p^m(1-p)^{n-m},\qquad \frac{d\ln L}{dp}=\frac mp-\frac{n-m}{1-p}=\frac{m-np}{p(1-p)}.
> $$
>
> 当 $0<m<n$ 时，令导数为零，得 $\hat p=m/n$。当 $m=0$ 或 $m=n$ 时，似然分别为 $(1-p)^n$ 或 $p^n$。在 $[0,1]$ 上分别于 $p=0$ 或 $p=1$ 处取最大值，若限定 $0<p<1$，则只有上确界，不存在极大似然估计。

###### E7-5 离散分布参数的矩估计值与极大似然估计值:

> **Bo**:
>
> - 原题 @[ps-ex, p.18 右栏](attachment/ps-ex.pdf#page=18)
> - 参考答案 @[ps-ex, p.50](attachment/ps-ex.pdf#page=50)

> **To**:
>
> - 教材 @[§7.1 矩估计法，p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 第七章 ∙ 第 5 题
> 设总体 $X$ 的分布律为
>
> | $X$ | $0$ | $1$ | $2$ | $3$ |
> | --- | --- | --- | --- | --- |
> | $p$ | $\theta^2$ | $2\theta(1-\theta)$ | $\theta^2$ | $1-2\theta$ |
>
> 其中 $0<\theta<1/2$ 为未知参数，利用如下样本值 $3,1,3,0,3,1,2,3$ 求 $\theta$ 的矩估计值和极大似然估计值。

*答案*：

> [!cite] 第七章 ∙ 第 5 题
> 矩估计值为 $0.25$，极大似然估计值为 $(7-\sqrt{13})/12\approx0.2829$。

*解析*：

> [!example]- 解答
> 1. $E(X)=2\theta(1-\theta)+2\theta^2+3(1-2\theta)=3-4\theta$。令 $E(X)=\bar x$，代入 $\bar x=2$，得 $\hat\theta_M=(3-\bar x)/4=0.25$。
> 2. 似然函数为
>     $$
>     L(\theta)=\theta^2[2\theta(1-\theta)]^2\theta^2(1-2\theta)^4.
>     $$
>     取对数并求导，
>     $$
>     \frac{d\ln L}{d\theta}=\frac6\theta-\frac2{1-\theta}-\frac8{1-2\theta}=0.
>     $$
>     化简为 $12\theta^2-14\theta+3=0$，在 $(0,1/2)$ 内只有根 $(7-\sqrt{13})/12$，且对数似然严格凹。

###### E7-6 相邻样本差的平方和能否无偏估计标准差:

> **Bo**:
>
> - 原题 @[ps-ex, p.18 右栏](attachment/ps-ex.pdf#page=18)
> - 参考答案 @[ps-ex, p.50](attachment/ps-ex.pdf#page=50)

> **To**:
>
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
> - 教材 @[§4.2 随机变量的方差，p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)

*题目*：

> [!cite] 第七章 ∙ 第 6 题
> 设总体 $X\sim N(\mu,\sigma^2)$，$X_1,X_2,\ldots,X_n$ 为其样本，试求常数 $C$ 使 $C\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2$ 为 $\sigma$ 的无偏估计量。

*答案*：

> [!cite] 第七章 ∙ 第 6 题
> 不存在与未知参数无关的常数 $C$。若估计目标为 $\sigma^2$，则 $C=1/[2(n-1)]$。

*解析*：

> [!example]- 解答
> 由样本独立同分布，
>
> $$
> \begin{aligned}E\left[C\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2\right]&=C\sum_{i=1}^{n-1}[E(X_{i+1}^2)-2E(X_{i+1}X_i)+E(X_i^2)]\\&=C(n-1)[2(\sigma^2+\mu^2)-2\mu^2]\\&=2C(n-1)\sigma^2.\end{aligned}
> $$
>
> 若令它等于 $\sigma$，则 $C=1/[2(n-1)\sigma]$，依赖未知的 $\sigma$。若令它等于 $\sigma^2$，才得到常数 $1/[2(n-1)]$。

###### E7-7 用样本频数构造无偏估计量:

> **Bo**:
>
> - 原题 @[ps-ex, p.19 左栏](attachment/ps-ex.pdf#page=19)
> - 参考答案 @[ps-ex, p.51](attachment/ps-ex.pdf#page=51)

> **To**:
>
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
> - 教材 @[§4.3 二项分布，p.101](attachment/概率论与数理统计教材%28第四版%29.pdf#page=117)

*题目*：

> [!cite] 第七章 ∙ 第 7 题
> 设总体 $X$ 的分布律为
>
> $$
> X\sim\begin{pmatrix}1&2&3\\1-\theta&\theta-\theta^2&\theta^2\end{pmatrix},
> $$
>
> 其中 $\theta\in(0,1)$ 未知，以 $N_i$ 表示来自 $X$ 的简单随机样本中等于 $i$ 的个数。试求常数 $\alpha_1,\alpha_2,\alpha_3$，使 $T=\sum_{i=1}^3\alpha_iN_i$ 为 $\theta$ 的无偏估计量，并求 $T$ 的方差。

*答案*：

> [!cite] 第七章 ∙ 第 7 题
> $\alpha_1=0$，$\alpha_2=\alpha_3=1/n$，$D(T)=\theta(1-\theta)/n$。

*解析*：

> [!example]- 解答
> 设样本容量为 $n$，则 $N_1,N_2,N_3$ 分别服从参数为 $(n,1-\theta),(n,\theta-\theta^2),(n,\theta^2)$ 的二项分布。由无偏性，
>
> $$
> E(T)=n[\alpha_1(1-\theta)+\alpha_2(\theta-\theta^2)+\alpha_3\theta^2]=\theta.
> $$
>
> 比较各次幂的系数，得 $\alpha_1=0,\alpha_2=\alpha_3=1/n$，故
>
> $$
> D(T)=D\left(\frac{N_2+N_3}n\right)=D\left(1-\frac{N_1}n\right)=\frac{\theta-\theta^2}n.
> $$

###### E7-8 三个均值估计量的有效性:

> **Bo**:
>
> - 原题 @[ps-ex, p.19 左栏](attachment/ps-ex.pdf#page=19)
> - 参考答案 @[ps-ex, p.51](attachment/ps-ex.pdf#page=51)

> **To**:
>
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
> - 教材 @[§7.2 有效性，p.145](attachment/概率论与数理统计教材%28第四版%29.pdf#page=161)

*题目*：

> [!cite] 第七章 ∙ 第 8 题
> 设总体 $X\sim N(\mu,1)$，$X_1,X_2$ 为其样本，问估计量
>
> $$
> \hat\mu_1=\frac23X_1+\frac13X_2,\quad\hat\mu_2=\frac12X_1+\frac12X_2,\quad\hat\mu_3=\frac13X_1+\frac12X_2
> $$
>
> 中，哪一个是 $\mu$ 的较有效的估计量？

*答案*：

> [!cite] 第七章 ∙ 第 8 题
> $\hat\mu_2$ 较有效。

*解析*：

> [!example]- 解答
> $E(\hat\mu_1)=E(\hat\mu_2)=\mu$，$E(\hat\mu_3)=5\mu/6$，故只有前两个是 $\mu$ 的无偏估计量。下面讨论它们的有效性。
>
> $$
> D(\hat\mu_1)=\frac49D(X_1)+\frac19D(X_2)=\frac59,\qquad D(\hat\mu_2)=\frac14+\frac14=\frac12.
> $$
>
> 因为 $1/2<5/9$，故 $\hat\mu_2$ 较有效。

###### E7-9 伯努利样本二阶原点矩的相合性:

> **Bo**:
>
> - 原题 @[ps-ex, p.19 左栏](attachment/ps-ex.pdf#page=19)
> - 参考答案 @[ps-ex, p.51](attachment/ps-ex.pdf#page=51)

> **To**:
>
> - 教材 @[§7.2 相合性，p.146](attachment/概率论与数理统计教材%28第四版%29.pdf#page=162)
> - 教材 @[§5.2 大数定律，p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)

*题目*：

> [!cite] 第七章 ∙ 第 9 题
> 设总体 $X\sim B(1,p)$，$X_1,X_2,\ldots,X_n$ 为其样本，验证统计量 $T=\dfrac1n(X_1^2+X_2^2+\cdots+X_n^2)$ 是参数 $p$ 的相合估计量。

*答案*：

> [!cite] 第七章 ∙ 第 9 题
> $T\xrightarrow{P}p$，故 $T$ 是 $p$ 的相合估计量。

*解析*：

> [!example]- 解答
> 由于 $X_i$ 只取 $0,1$，故 $X_i^2=X_i$，$E(X_i^2)=p$。各 $X_i^2$ 独立同分布，由大数定律知 $T\xrightarrow{P}p$。  
> 也可用切比雪夫不等式直接证明。$E(T)=p$，$D(T)=p(1-p)/n$。对任意 $\varepsilon>0$，
>
> $$
> P\{|T-p|\ge\varepsilon\}\le\frac{D(T)}{\varepsilon^2}=\frac{p(1-p)}{n\varepsilon^2}\longrightarrow0.
> $$

###### E7-10 清漆干燥时间均值的置信区间:

> **Bo**:
>
> - 原题 @[ps-ex, p.19 右栏](attachment/ps-ex.pdf#page=19)
> - 参考答案 @[ps-ex, p.52](attachment/ps-ex.pdf#page=52)

> **To**: 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 第七章 ∙ 第 10 题
> 设某种清漆的干燥时间 (小时) 服从正态分布 $N(\mu,\sigma^2)$，现有一组样本观测值
>
> $$
> 6.0,\ 5.7,\ 5.8,\ 6.5,\ 7.0,\ 6.3,\ 5.6,\ 6.1,\ 5.0.
> $$
>
> 求 $\mu$ 的置信度为 $0.95$ 的置信区间。
>
> 1. 已知 $\sigma=0.6$。
> 2. $\sigma$ 未知。

*答案*：

> [!cite] 第七章 ∙ 第 10 题
> 1. $[5.6080,6.3920]$ 小时。
> 2. $[5.5584,6.4416]$ 小时。

*解析*：

> [!example]- 解答
> $n=9,\bar x=6,\alpha=0.05$。以下 $u_\alpha,t_\alpha(\nu),\chi^2_\alpha(\nu),F_\alpha(m,n)$ 均表示上侧概率为 $\alpha$ 的分位数。
>
> 1. $\sigma$ 已知，选取枢轴变量 $U=(\bar X-\mu)/(\sigma/\sqrt n)\sim N(0,1)$。由 $P\{|U|\le u_{\alpha/2}\}=1-\alpha$ 得区间
>     $$
>     \left[\bar x-u_{0.025}\frac{\sigma}{\sqrt n},\bar x+u_{0.025}\frac{\sigma}{\sqrt n}\right]=[6-1.96\times0.2,6+1.96\times0.2].
>     $$
> 2. $\sigma$ 未知，选取 $T=(\bar X-\mu)/(S/\sqrt n)\sim t(n-1)$。$s=\sqrt{2.64/8}\approx0.57446$，$t_{0.025}(8)\approx2.306$，故区间为
>     $$
>     \left[6-2.306\frac{s}{3},6+2.306\frac{s}{3}\right]\approx[5.5584,6.4416].
>     $$

###### E7-11 月销量方差的置信区间:

> **Bo**:
>
> - 原题 @[ps-ex, p.19 右栏](attachment/ps-ex.pdf#page=19)
> - 参考答案 @[ps-ex, p.52](attachment/ps-ex.pdf#page=52)

> **To**:
>
> - 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)

*题目*：

> [!cite] 第七章 ∙ 第 11 题
> 某商店一种产品的月销售量服从正态分布 $N(\mu,\sigma^2)$，随机抽取 $7$ 个月的销售量观察
>
> $$
> 64,\ 57,\ 49,\ 81,\ 76,\ 70,\ 59,
> $$
>
> 求 $\sigma^2$ 的置信度为 $0.9$ 的置信区间。
>
> 1. 已知 $\mu=68$。
> 2. $\mu$ 未知。

*答案*：

> [!cite] 第七章 ∙ 第 11 题
> 1. 约 $[58.01,376.50]$。
> 2. 约 $[60.27,464.02]$。

*解析*：

> [!example]- 解答
> 1. $\mu=68$ 已知，$\sum_{i=1}^7(X_i-\mu)^2/\sigma^2\sim\chi^2(7)$，故置信区间为
>     $$
>     \left[\frac{816}{\chi^2_{0.05}(7)},\frac{816}{\chi^2_{0.95}(7)}\right]\approx[58.01,376.50].
>     $$
> 2. $\mu$ 未知，选取枢轴变量 $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$。由样本观测值得 $s^2\approx126.4762$，故置信区间为
>     $$
>     \left[\frac{6s^2}{\chi^2_{0.05}(6)},\frac{6s^2}{\chi^2_{0.95}(6)}\right]\approx[60.27,464.02].
>     $$

###### E7-12 出租车行驶时间标准差的单侧置信下限:

> **Bo**:
>
> - 原题 @[ps-ex, p.19 右栏](attachment/ps-ex.pdf#page=19)
> - 参考答案 @[ps-ex, p.52](attachment/ps-ex.pdf#page=52)
> - 参考答案 @[ps-ex, p.53](attachment/ps-ex.pdf#page=53)

> **To**: 教材 @[§7.3 单侧置信区间，p.155](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)

*题目*：

> [!cite] 第七章 ∙ 第 12 题
> 某出租车公司欲了解从金沙车站到火车北站乘租车的时间。随机地抽查了 $9$ 辆出租车，记录其从金沙车站到火车北站的时间，算得 $\bar x=20$ (分钟)，标准差 $s=3$。若假设此样本来自正态总体 $N(\mu,\sigma^2)$，其中 $\mu,\sigma^2$ 均未知，试求 $\sigma$ 的置信水平为 $0.95$ 的置信下限。

*答案*：

> [!cite] 第七章 ∙ 第 12 题
> 约 $2.155$ 分钟。

*解析*：

> [!example]- 解答
> 由于 $\mu$ 未知，选取 $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$ 为枢轴变量。由
>
> $$
> P\left\{\frac{(n-1)S^2}{\sigma^2}\le\chi^2_\alpha(n-1)\right\}=1-\alpha
> $$
>
> 得 $\sigma$ 的置信下限为 $\sqrt{(n-1)s^2/\chi^2_\alpha(n-1)}$。代入 $n=9,\alpha=0.05$，得 $\sqrt{72/15.507}\approx2.155$。

###### E7-13 由均值置信区间长度确定样本容量:

> **Bo**:
>
> - 原题 @[ps-ex, p.20 左栏](attachment/ps-ex.pdf#page=20)
> - 参考答案 @[ps-ex, p.53](attachment/ps-ex.pdf#page=53)

> **To**: 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 第七章 ∙ 第 13 题
> 对方差 $\sigma^2$ 为已知的正态总体，问需取容量 $n$ 为多大的样本才能使总体均值的置信度 $1-\alpha$ 的置信区间长度不大于 $L$？

*答案*：

> [!cite] 第七章 ∙ 第 13 题
> $n_{\min}=\left\lceil4\sigma^2u_{\alpha/2}^2/L^2\right\rceil$。

*解析*：

> [!example]- 解答
> 由于方差已知，选取枢轴变量 $U=(\bar X-\mu)/(\sigma/\sqrt n)\sim N(0,1)$，则均值置信区间为
>
> $$
> \left[\bar x-u_{\alpha/2}\frac{\sigma}{\sqrt n},\bar x+u_{\alpha/2}\frac{\sigma}{\sqrt n}\right].
> $$
>
> 区间长度 $2u_{\alpha/2}\sigma/\sqrt n\le L$，即 $n\ge(2u_{\alpha/2}\sigma/L)^2$，取满足条件的最小整数。

###### E7-14 加工时间均值与标准差的置信区间:

> **Bo**:
>
> - 原题 @[ps-ex, p.20 左栏](attachment/ps-ex.pdf#page=20)
> - 参考答案 @[ps-ex, p.53](attachment/ps-ex.pdf#page=53)

> **To**: 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 第七章 ∙ 第 14 题
> 设某零件的加工时间 $X\sim N(\mu,\sigma^2)$，现进行 $30$ 次独立试验，测得样本均值为 $5.5$ (秒)，样本标准差为 $1.729$ (秒)，若置信度为 $0.95$，求加工时间的数学期望和标准差的置信区间。

*答案*：

> [!cite] 第七章 ∙ 第 14 题
> $\mu$ 的置信区间约为 $[4.8544,6.1456]$ 秒，$\sigma$ 的置信区间约为 $[1.3770,2.3243]$ 秒。

*解析*：

> [!example]- 解答
> 1. $T=(\bar X-\mu)/(S/\sqrt n)\sim t(29)$，查表得 $t_{0.025}(29)=2.0452$ (约)。半长为 $2.0452\times1.729/\sqrt{30}\approx0.6456$，故区间为 $[5.5-0.6456,5.5+0.6456]$。
> 2. 由 $29S^2/\sigma^2\sim\chi^2(29)$ 得 $\sigma^2$ 的置信区间为
>     $$
>     \left[\frac{29\times1.729^2}{45.722},\frac{29\times1.729^2}{16.047}\right].
>     $$
>     对两个端点分别开平方得 $\sigma$ 的置信区间。

###### E7-15 男女平均身高差的置信区间:

> **Bo**:
>
> - 原题 @[ps-ex, p.20 左栏](attachment/ps-ex.pdf#page=20)
> - 参考答案 @[ps-ex, p.53](attachment/ps-ex.pdf#page=53)

> **To**: 教材 @[§7.3 两个正态总体的区间估计，p.151](attachment/概率论与数理统计教材%28第四版%29.pdf#page=167)

*题目*：

> [!cite] 第七章 ∙ 第 15 题
> 设某地区男、女身高 $X,Y$ 相互独立，均服从正态分布且方差相等，随机抽取成人男、女各 $100$ 名，测量并计算得男子身高 $\bar x=1.71\,\mathrm m,s_1=0.035\,\mathrm m$，女子身高 $\bar y=1.67\,\mathrm m,s_2=0.038\,\mathrm m$。求男、女平均身高之差的置信度 $0.95$ 的置信区间。

*答案*：

> [!cite] 第七章 ∙ 第 15 题
> 约 $[0.0298,0.0502]\,\mathrm m$。

*解析*：

> [!example]- 解答
> 两总体方差未知但相等，令
>
> $$
> S_w^2=\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2},\qquad T=\frac{\bar X-\bar Y-(\mu_1-\mu_2)}{S_w\sqrt{1/n_1+1/n_2}}\sim t(n_1+n_2-2).
> $$
>
> 代入 $n_1=n_2=100$，$s_w=\sqrt{(0.035^2+0.038^2)/2}$，$t_{0.025}(198)\approx1.972$，置信区间端点为 $0.04\pm1.972s_w\sqrt{2/100}$。

###### E7-16 两位化验员测量方差比的置信区间:

> **Bo**:
>
> - 原题 @[ps-ex, p.20 右栏](attachment/ps-ex.pdf#page=20)
> - 参考答案 @[ps-ex, p.53](attachment/ps-ex.pdf#page=53)
> - 参考答案 @[ps-ex, p.54](attachment/ps-ex.pdf#page=54)

> **To**: 教材 @[§7.3 两个正态总体的区间估计，p.151](attachment/概率论与数理统计教材%28第四版%29.pdf#page=167)

*题目*：

> [!cite] 第七章 ∙ 第 16 题
> 设有 A、B 两位化验员对某种聚合物的含氯量用同样的方法各做 $10$ 次测定，由测量值分别算得 $s_1^2=0.5419,s_2^2=0.6065$，设总体均为正态分布，求方差比 $\sigma_1^2/\sigma_2^2$ 的置信度 $95\%$ 的置信区间。

*答案*：

> [!cite] 第七章 ∙ 第 16 题
> 约 $[0.2219,3.5972]$。

*解析*：

> [!example]- 解答
> 设两组测量独立，选取枢轴变量 $F=(S_1^2/\sigma_1^2)/(S_2^2/\sigma_2^2)\sim F(9,9)$。由 $P\{F_{0.975}(9,9)\le F\le F_{0.025}(9,9)\}=0.95$ 得区间
>
> $$
> \left[\frac{0.5419/0.6065}{F_{0.025}(9,9)},\frac{0.5419/0.6065}{F_{0.975}(9,9)}\right]\approx[0.2219,3.5972].
> $$

###### E7-17 电子管寿命标准差的单侧置信上限:

> **Bo**:
>
> - 原题 @[ps-ex, p.20 右栏](attachment/ps-ex.pdf#page=20)
> - 参考答案 @[ps-ex, p.54](attachment/ps-ex.pdf#page=54)

> **To**: 教材 @[§7.3 单侧置信区间，p.155](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)

*题目*：

> [!cite] 第七章 ∙ 第 17 题
> 从某型号的一批电子管中抽出容量为 $10$ 的样本做寿命试验，算得 $s=45$ (小时)，设整批电子管的寿命服从正态分布，试求这批电子管寿命标准差的单侧置信上限 (置信度为 $0.95$)。

*答案*：

> [!cite] 第七章 ∙ 第 17 题
> 约 $74.03$ 小时。

*解析*：

> [!example]- 解答
> 设电子管寿命 $X\sim N(\mu,\sigma^2)$，$\mu$ 未知，选取 $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$。由
>
> $$
> P\left\{\frac{(n-1)S^2}{\sigma^2}\ge\chi^2_{0.95}(n-1)\right\}=0.95,
> $$
>
> 得 $\sigma$ 的单侧置信上限 $45\sqrt{9/\chi^2_{0.95}(9)}\approx74.03$ 小时。

###### E7-18 两市新生平均身高差的置信区间:

> **Bo**:
>
> - 原题 @[ps-ex, p.20 右栏](attachment/ps-ex.pdf#page=20)
> - 参考答案 @[ps-ex, p.54](attachment/ps-ex.pdf#page=54)

> **To**: 教材 @[§7.3 两个正态总体的区间估计，p.151](attachment/概率论与数理统计教材%28第四版%29.pdf#page=167)

*题目*：

> [!cite] 第七章 ∙ 第 18 题
> 某大学从来自 A、B 两市的新生中分别随机抽取 $5$ 名与 $6$ 名新生，测其身高 (单位为 $\mathrm{cm}$) 后算得 $\bar x=175.9,\bar y=172.0,s_1^2=11.3,s_2^2=9.1$。假设两市新生身高分别服从正态分布 $X\sim N(\mu_1,\sigma^2),Y\sim N(\mu_2,\sigma^2)$，其中 $\sigma^2$ 未知。试求 $\mu_1-\mu_2$ 的置信度为 $0.95$ 的置信区间。

*答案*：

> [!cite] 第七章 ∙ 第 18 题
> 约 $[-0.4485,8.2485]\,\mathrm{cm}$。

*解析*：

> [!example]- 解答
> 用两正态总体均值差的区间估计法。$n_1=5,n_2=6$，合并标准差 $s_w=\sqrt{(4\times11.3+5\times9.1)/9}\approx3.17455$。取 $t_{0.025}(9)\approx2.262157$，置信区间端点为
>
> $$
> \bar x-\bar y\pm t_{0.025}(9)s_w\sqrt{\frac15+\frac16}\approx3.9\pm4.3485.
> $$

---

## 第八章 假设检验

###### E8-1 已知标准差时的总体均值检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.21 左栏](attachment/ps-ex.pdf#page=21)
> - 参考答案 @[ps-ex, p.54](attachment/ps-ex.pdf#page=54)

> **To**: 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)

*题目*：

> [!cite] 第八章 ∙ 第 1 题
> 在标准差 $\sigma=5.2$ 的正态总体中，抽取容量 $n=16$ 的样本，算得样本均值 $\bar x=27.56$，问在显著性水平 $0.05$ 下，能否认为总体均值 $\mu=26$？

*答案*：

> [!cite] 第八章 ∙ 第 1 题
> 不拒绝 $H_0:\mu=26$。

*解析*：

> [!example]- 解答
> 在方差已知的条件下检验均值，用 $U$ 检验法。建立原假设和对立假设 $H_0:\mu=26,H_1:\mu\ne26$。在原假设成立的条件下，
>
> $$
> U=\frac{\bar X-26}{\sigma/\sqrt n}\sim N(0,1).
> $$
>
> $\alpha=0.05$，拒绝域为 $|U|\ge u_{0.025}=1.96$。此时 $u=(27.56-26)/(5.2/4)=1.2$，未落入拒绝域，故不拒绝 $H_0$。

###### E8-2 矿砂平均含镍量的检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.21 左栏](attachment/ps-ex.pdf#page=21)
> - 参考答案 @[ps-ex, p.54](attachment/ps-ex.pdf#page=54)

> **To**: 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)

*题目*：

> [!cite] 第八章 ∙ 第 2 题
> 某种矿砂含镍量 $X\sim N(\mu,\sigma^2)$，测定 $5$ 个样品的含镍量 (%) 为
>
> $$
> 3.25,\ 3.27,\ 3.24,\ 3.26,\ 3.24.
> $$
>
> 问在显著性水平 $\alpha=0.01$ 下，能否认为这批矿砂的平均含镍量为 $3.25\%$？

*答案*：

> [!cite] 第八章 ∙ 第 2 题
> 不拒绝 $H_0:\mu=3.25\%$。

*解析*：

> [!example]- 解答
> 在方差未知的条件下检验均值，用 $t$ 检验法。以百分数为单位，设 $H_0:\mu=3.25,H_1:\mu\ne3.25$。在 $H_0$ 下，
>
> $$
> T=\frac{\bar X-3.25}{S/\sqrt5}\sim t(4).
> $$
>
> 拒绝域为 $|T|\ge t_{0.005}(4)\approx4.6041$。$\bar x=3.252,s^2=0.00017$，$t=(3.252-3.25)/\sqrt{0.00017/5}\approx0.3430$，不在拒绝域内。

###### E8-3 保险丝熔化时间的方差检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.21 左栏](attachment/ps-ex.pdf#page=21)
> - 参考答案 @[ps-ex, p.55](attachment/ps-ex.pdf#page=55)

> **To**: 教材 @[§8.2 单个正态总体方差的检验，p.166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=182)

*题目*：

> [!cite] 第八章 ∙ 第 3 题
> 设某工厂生产的保险丝的熔化时间 $X\sim N(\mu,\sigma^2)$，通常情况下其方差为 $400$。某天任取 $25$ 个保险丝测量熔化时间，得样本均值 $\bar x=62.24$，样本方差 $s^2=404.77$。取显著性水平 $\alpha=0.01$，检验这天生产的保险丝熔化时间的分散度与通常情况有无显著差异？

*答案*：

> [!cite] 第八章 ∙ 第 3 题
> 无显著差异。

*解析*：

> [!example]- 解答
> 在均值未知的条件下检验方差，用 $\chi^2$ 检验法。设 $H_0:\sigma^2=400,H_1:\sigma^2\ne400$。在 $H_0$ 下，
>
> $$
> K=\frac{(n-1)S^2}{400}\sim\chi^2(24).
> $$
>
> 拒绝域为 $K\le\chi^2_{0.995}(24)\approx9.886$ 或 $K\ge\chi^2_{0.005}(24)\approx45.559$。观测值 $24\times404.77/400=24.2862$，不在拒绝域内，故不拒绝 $H_0$。

###### E8-4 包装物品重量的方差是否变化:

> **Bo**:
>
> - 原题 @[ps-ex, p.21 右栏](attachment/ps-ex.pdf#page=21)
> - 参考答案 @[ps-ex, p.55](attachment/ps-ex.pdf#page=55)

> **To**: 教材 @[§8.2 单个正态总体方差的检验，p.166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=182)

*题目*：

> [!cite] 第八章 ∙ 第 4 题
> 某包装机包装物品重量服从正态分布 $N(\mu,4^2)$。现在随机抽取 $16$ 个包装袋，算得平均包装袋重为 $\bar x=900$，样本均方差为 $S^2=2$，试检查今天包装机所包物品重量的方差是否有变化？$(\alpha=0.05)$，$\chi^2_{0.975}(15)=6.262,\chi^2_{0.025}(15)=27.488$。

*答案*：

> [!cite] 第八章 ∙ 第 4 题
> 方差有显著变化，观测结果表明方差减小。

*解析*：

> [!example]- 解答
> 设 $H_0:\sigma^2=16,H_1:\sigma^2\ne16$。在 $H_0$ 下，$K=(n-1)S^2/16\sim\chi^2(15)$。代入数据得
>
> $$
> k=\frac{15\times2}{16}=1.875<6.262.
> $$
>
> 故拒绝 $H_0$。若将“样本均方差”按分母为 $n$ 的定义理解，则 $k=16\times2/16=2$，结论相同。

###### E8-5 溶液水分的均值与标准差单侧检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.21 右栏](attachment/ps-ex.pdf#page=21)
> - 参考答案 @[ps-ex, p.55](attachment/ps-ex.pdf#page=55)

> **To**:
>
> - 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
> - 教材 @[§8.2 单个正态总体方差的检验，p.166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=182)

*题目*：

> [!cite] 第八章 ∙ 第 5 题
> 测试某溶液的水分，测得 $10$ 个观测值，样本均值为 $0.452\%$，标准差为 $0.037\%$。设总体服从正态分布，试在显著性水平 $0.05$ 下，分别检验假设
>
> 1. $H_0:\mu\ge0.5\%,H_1:\mu<0.5\%$。
> 2. $H_0:\sigma\ge0.04\%,H_1:\sigma<0.04\%$。

*答案*：

> [!cite] 第八章 ∙ 第 5 题
> 1. 拒绝 $H_0$，认为 $\mu<0.5\%$。
> 2. 不拒绝 $H_0$，尚不能认为 $\sigma<0.04\%$。

*解析*：

> [!example]- 解答
> 1. 在边界 $\mu=0.5\%$ 下，$T=(\bar X-0.5\%)/(S/\sqrt{10})\sim t(9)$，拒绝域为 $T<-1.8331$。代入得
>     $$
>     t=\frac{0.452-0.5}{0.037/\sqrt{10}}\approx-4.1024<-1.8331.
>     $$
> 2. 在边界 $\sigma=0.04\%$ 下，$K=9S^2/(0.04\%)^2\sim\chi^2(9)$，拒绝域为 $K<3.325$。代入得
>     $$
>     k=\frac{9(0.037)^2}{(0.04)^2}\approx7.7006>3.325.
>     $$

###### E8-6 自动装罐机是否需要检修:

> **Bo**:
>
> - 原题 @[ps-ex, p.21 右栏](attachment/ps-ex.pdf#page=21)
> - 参考答案 @[ps-ex, p.56](attachment/ps-ex.pdf#page=56)

> **To**: 教材 @[§8.2 单个正态总体方差的检验，p.166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=182)

*题目*：

> [!cite] 第八章 ∙ 第 6 题
> 自动装罐机包装罐头食品，假定罐头净重服从正态分布，规定罐头净重的标准差不能超过 $5$ 克，否则就必须停工检修机器。现检查 $10$ 罐，测得它们净重的标准差为 $5.5$ 克，取检验水平 $\alpha=0.05$，问机器是否需要检修？

*答案*：

> [!cite] 第八章 ∙ 第 6 题
> 没有充分证据认为标准差超过 $5$ 克，按检验结果无需停工检修。

*解析*：

> [!example]- 解答
> 设罐头净重 $X\sim N(\mu,\sigma^2)$，检验 $H_0:\sigma^2\le25,H_1:\sigma^2>25$。在 $\sigma^2=25$ 下，$K=9S^2/25\sim\chi^2(9)$，拒绝域为 $K>\chi^2_{0.05}(9)\approx16.92$。  
> 观测值 $k=9\times5.5^2/25=10.89<16.92$，故不拒绝 $H_0$。

###### E8-7 平均睡眠时间增加三小时的检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.22 左栏](attachment/ps-ex.pdf#page=22)
> - 参考答案 @[ps-ex, p.56](attachment/ps-ex.pdf#page=56)

> **To**:
>
> - 教材 @[§8.1 接受域、拒绝域与两类错误，p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
> - 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)

*题目*：

> [!cite] 第八章 ∙ 第 7 题
> 有一种新安眠药，据说在一定剂量下，能比某种旧安眠药平均增加睡眠时间 $3$ 小时，根据资料用某种旧安眠药时，平均睡眠时间为 $20.8$ 小时。标准差为 $1.6$ 小时，为了检验这个说法是否正确，收集到一组使用新安眠药的睡眠时间为 $26.7,22.0,24.1,21.0,27.2,25.0,23.4$。试问从这组数据能否说明新安眠药已达到新的疗效 (假定睡眠时间服从正态分布，$\alpha=0.05$)。

*答案*：

> [!cite] 第八章 ∙ 第 7 题
> 数据与平均增加 $3$ 小时的说法相容，尚不能证明平均增量至少为 $3$ 小时。

*解析*：

> [!example]- 解答
> 新安眠药的总体方差未知，用 $t$ 检验法。设 $H_0:\mu=20.8+3=23.8,H_1:\mu\ne23.8$。拒绝域为 $|T|>t_{0.025}(6)\approx2.4469$。经计算，$\bar x=24.2,s^2=5.27$，
>
> $$
> t=\frac{24.2-23.8}{\sqrt{5.27/7}}\approx0.461.
> $$
>
> 故不拒绝 $H_0$。若要检验平均增加是否超过 $3$ 小时，取 $H_0:\mu\le23.8,H_1:\mu>23.8$，因 $0.461<t_{0.05}(6)\approx1.943$，仍不拒绝 $H_0$。

###### E8-8 两种枪弹平均速度的单侧比较:

> **Bo**:
>
> - 原题 @[ps-ex, p.22 左栏](attachment/ps-ex.pdf#page=22)
> - 参考答案 @[ps-ex, p.57](attachment/ps-ex.pdf#page=57)

> **To**:
>
> - 教材 @[§8.2 两个正态总体均值差的检验，p.168](attachment/概率论与数理统计教材%28第四版%29.pdf#page=184)
> - 教材 @[§8.2 大样本检验方法，p.172](attachment/概率论与数理统计教材%28第四版%29.pdf#page=188)

*题目*：

> [!cite] 第八章 ∙ 第 8 题
> 比较两种枪弹的速度 (均为正态分布，单位为米/秒)，在相同条件下进行速度测量，分别算得样本均值和样本标准差如下
>
> $$
> \begin{aligned}\text{枪弹甲}\quad&n_1=110,\quad\bar x=2805,\quad s_1=120.51,\\\text{枪弹乙}\quad&n_2=100,\quad\bar y=2680,\quad s_2=105.00.\end{aligned}
> $$
>
> 在显著性水平 $\alpha=0.05$ 下，问可否认为甲枪弹的速度比乙枪弹的速度快？

*答案*：

> [!cite] 第八章 ∙ 第 8 题
> 可以认为甲枪弹的平均速度显著高于乙枪弹。

*解析*：

> [!example]- 解答
> 设两组样本独立，检验 $H_0:\mu_1\le\mu_2,H_1:\mu_1>\mu_2$。总体方差未知，题目未要求方差相等，采用 Welch 两样本 $t$ 检验。记 $a=s_1^2/n_1,b=s_2^2/n_2$，则
>
> $$
> \begin{aligned}t&=\frac{\bar x-\bar y}{\sqrt{a+b}}=\frac{2805-2680}{\sqrt{120.51^2/110+105^2/100}}\approx8.031,\\\nu&=\frac{(a+b)^2}{a^2/(n_1-1)+b^2/(n_2-1)}\approx207.64.\end{aligned}
> $$
>
> 右侧临界值 $t_{0.05}(\nu)\approx1.652$。因 $8.031>1.652$，拒绝 $H_0$。

###### E8-9 食盐包装机的均值与方差检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.22 左、右栏](attachment/ps-ex.pdf#page=22)
> - 参考答案 @[ps-ex, p.58](attachment/ps-ex.pdf#page=58)

> **To**:
>
> - 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
> - 教材 @[§8.2 单个正态总体方差的检验，p.166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=182)

*题目*：

> [!cite] 第八章 ∙ 第 9 题
> 机器包装食盐，假设每袋盐的净重服从 $X\sim N(\mu,\sigma^2)$，规定每袋标准重量为 $\mu=1$，方差 $\sigma^2\le0.02^2$。某天开工后，为检验其机器工作是否正常，从装好的食盐中随机抽取 $9$ 袋，测得净重 (单位为 $\mathrm{kg}$) 为
>
> $$
> 0.994,\ 1.014,\ 1.02,\ 0.95,\ 1.03,\ 0.968,\ 0.976,\ 1.048,\ 0.982.
> $$
>
> 算得上述样本相关数据为均值 $\bar x=0.998$，标准差 $s=0.032$，$\sum_{i=1}^9(x_i-\bar x)^2=0.008192$。
>
> 1. 在显著性水平 $\alpha=0.05$ 下，这天生产的食盐的平均净重是否和规定的标准有显著差异？
> 2. 在显著性水平 $\alpha=0.05$ 下，这天生产的食盐的净重的方差是否符合规定的标准？
> 3. 你觉得该天包装机工作是否正常？

*答案*：

> [!cite] 第八章 ∙ 第 9 题
> 1. 平均净重无显著差异。
> 2. 净重方差显著超过规定上限。
> 3. 包装机工作不正常。

*解析*：

> [!example]- 解答
> 由九个观测值直接求得 $\bar x=0.998$，$\sum_i(x_i-\bar x)^2=0.008224$，$s^2=0.001028$。
>
> 1. 检验 $H_0:\mu=1,H_1:\mu\ne1$。$t=(0.998-1)/\sqrt{0.001028/9}\approx-0.1871$，$|t|<t_{0.025}(8)\approx2.306$，故不拒绝 $H_0$。
> 2. 检验 $H_0:\sigma^2\le0.02^2,H_1:\sigma^2>0.02^2$。$k=0.008224/0.02^2=20.56>\chi^2_{0.05}(8)\approx15.507$，故拒绝 $H_0$。
> 3. 包装机正常工作要求两项均符合规定，方差超标即判为不正常。若用题给汇总值，$t=-0.1875,k=20.48$，判断相同。

###### E8-11 三个拒绝域的显著性水平与合理性:

> **Bo**:
>
> - 原题 @[ps-ex, p.22 右栏](attachment/ps-ex.pdf#page=22)
> - 参考答案 @[ps-ex, p.58](attachment/ps-ex.pdf#page=58)

> **To**:
>
> - 教材 @[§8.1 接受域、拒绝域与两类错误，p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
> - 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)

*题目*：

> [!cite] 第八章 ∙ 第 11 题
> 设总体 $X\sim N(\mu,2^2)$，$X_1,X_2,\ldots,X_{16}$ 为其样本，$\bar X=\dfrac1n\sum_{i=1}^{16}X_i$ 为样本均值，对假设 $H_0:\mu=0,H_1:\mu\ne0$，
>
> 1. 试证下述三个拒绝域具有相同的显著性水平 $\alpha=0.05$。
>     $$
>     \{2\bar X\le-1.645\},\quad\{1.5\le2\bar X\le2.125\},\quad\{2\bar X\le-1.96\text{ 及 }2\bar X\ge1.96\}.
>     $$
> 2. 在上述三个拒绝域中应选取哪一个比较合理？为什么？

*答案*：

> [!cite] 第八章 ∙ 第 11 题
> 1. 第三个拒绝域按左右两尾的并集理解时，三者的显著性水平均约为 $0.05$。
> 2. 第三个拒绝域较合理。

*解析*：

> [!example]- 解答
> 1. 在 $H_0$ 成立时，$\bar X\sim N(0,1/4)$，$Z=2\bar X\sim N(0,1)$，由分布容易算得
>     $$
>     \begin{aligned}P\{Z\le-1.645\}&=\Phi(-1.645)\approx0.05,\\P\{1.5\le Z\le2.125\}&=\Phi(2.125)-\Phi(1.5)\approx0.05,\\P\{|Z|\ge1.96\}&=2[1-\Phi(1.96)]\approx0.05.\end{aligned}
>     $$
>     若“及”按同时成立理解，则第三个集合为空集，其概率为 $0$。
> 2. $H_1:\mu\ne0$ 包括两个方向，取 $|2\bar X|\ge1.96$ 能同时检出较大的正偏离和负偏离。

###### E8-12 拒绝域与第二类错误概率:

> **Bo**:
>
> - 原题 @[ps-ex, p.22 右栏](attachment/ps-ex.pdf#page=22)
> - 参考答案 @[ps-ex, p.58](attachment/ps-ex.pdf#page=58)

> **To**:
>
> - 教材 @[§8.1 接受域、拒绝域与两类错误，p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
> - 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)

*题目*：

> [!cite] 第八章 ∙ 第 12 题
> 设总体 $X\sim N(\mu,4^2)$，$X_1,X_2,X_3,X_4$ 为其样本，样本均值为 $\bar X$，对假设 $H_0:\mu=5,H_1:\mu\ne5$。
>
> 1. 给出一个显著性水平为 $\alpha=0.05$ 的拒绝域。
> 2. 若 $\mu=6$，试计算犯第二类错误的概率 $\beta$。
> 3. 若犯第二类错误的概率很大，应该如何处理？

*答案*：

> [!cite] 第八章 ∙ 第 12 题
> 1. $\bar X\le1.08$ 或 $\bar X\ge8.92$ (临界值取近似值)。
> 2. $\beta\approx0.9209$。
> 3. 在显著性水平不变的条件下增大样本容量。

*解析*：

> [!example]- 解答
> 1. 当 $H_0$ 成立时，$U=(\bar X-5)/(4/2)\sim N(0,1)$，取拒绝域 $|U|\ge u_{0.025}\approx1.96$。
> 2. 当 $\mu=6$ 时，$U\sim N(0.5,1)$，所以
>     $$
>     \beta=P_{\mu=6}\{-1.96<U<1.96\}=\Phi(1.46)-\Phi(-2.46)\approx0.9209.
>     $$
> 3. 增大 $n$ 可使标准误 $4/\sqrt n$ 减小。当 $\mu=6$ 时，统计量的均值变为 $\sqrt n/4$，落入不拒绝域的概率随之减小。

---

## 第九章 回归分析

###### E9-1 挂物质量与弹簧长度的线性回归:

> **Bo**:
>
> - 原题 @[ps-ex, p.23 左栏](attachment/ps-ex.pdf#page=23)
> - 参考答案 @[ps-ex, p.59](attachment/ps-ex.pdf#page=59)

> **To**:
>
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
> - 教材 @[§9.5 预测和控制，p.206](attachment/概率论与数理统计教材%28第四版%29.pdf#page=222)

*题目*：

> [!cite] 第九章 ∙ 第 1 题
> 以下列出了在不同挂物质量 $X$ (g) 下弹簧长度 $Y$ (cm) 的测量值。
>
> | $x_i$ | 5 | 10 | 15 | 20 | 25 | 30 |
> | --- | --- | --- | --- | --- | --- | --- |
> | $y_i$ | 7.25 | 8.12 | 8.95 | 9.90 | 10.9 | 11.8 |
>
> 1. 由上述观测值，画出散点图草图，直观上能否认为质量 $X$ 与长度 $Y$ 是线性相关的？
> 2. 求 $Y$ 关于 $X$ 的经验线性回归方程。
> 3. 求挂物质量为 $60\,\mathrm g$ 时弹簧长度的预测值。

*答案*：

> [!cite] 第九章 ∙ 第 1 题
> 1. 散点近似分布在一条上升的直线上，可以认为二者线性相关。
> 2. $\hat y\approx6.28267+0.183086x$。
> 3. 约 $17.2678\,\mathrm{cm}$。

*解析*：

> [!example]- 解答
> 1. 散点图草图如下，纵坐标按最接近的整数标示。
>     $$
>     \begin{array}{r|cccccc}Y\,(\mathrm{cm})&&&&&&\\12&&&&&&\bullet\\11&&&&&\bullet&\\10&&&&\bullet&&\\9&&&\bullet&&&\\8&&\bullet&&&&\\7&\bullet&&&&&\\\hline X\,(\mathrm g)&5&10&15&20&25&30\end{array}
>     $$
> 2. $\sum x_i=105,\sum y_i=56.92,\sum x_i^2=2275,\sum x_iy_i=1076.2$，故
>     $$
>     \begin{aligned}\hat b&=\frac{\sum x_iy_i-n\bar x\bar y}{\sum x_i^2-n\bar x^2}=\frac{1076.2-105\times56.92/6}{2275-105^2/6}\approx0.183086,\\\hat a&=\bar y-\hat b\bar x\approx6.28267.\end{aligned}
>     $$
> 3. 代入 $x=60$，得 $\hat y=\hat a+60\hat b\approx17.2678$。此处为观测范围以外的外推。

###### E9-2 回收率与原材料有效成分的相关性:

> **Bo**:
>
> - 原题 @[ps-ex, p.23 左栏](attachment/ps-ex.pdf#page=23)
> - 参考答案 @[ps-ex, p.59](attachment/ps-ex.pdf#page=59)

> **To**:
>
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
> - 教材 @[§9.2 一元线性回归的显著性检验，p.189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)

*题目*：

> [!cite] 第九章 ∙ 第 2 题
> 某工厂为预测其产品回收率 $Y$，要研究它与原材料的有效成分 $X$ 之间的相关关系，现取得 $8$ 对观测数据 $(x_i,y_i)$，计算得
>
> $$
> \sum_{i=1}^8 x_i=52,\quad\sum_{i=1}^8 y_i=228,\quad\sum_{i=1}^8 x_i^2=478,\quad\sum_{i=1}^8 y_i^2=7666,\quad\sum_{i=1}^8 x_iy_i=1849.
> $$
>
> 1. 检验 $X$ 与 $Y$ 的线性相关关系是否显著 $(\alpha=0.01)$？
> 2. 求 $Y$ 关于 $X$ 的经验线性回归方程。

*答案*：

> [!cite] 第九章 ∙ 第 2 题
> 1. 线性相关显著。
> 2. $\hat y\approx11.4607+2.62143x$。

*解析*：

> [!example]- 解答
> 1. 检验 $H_0:\rho=0,H_1:\rho\ne0$。样本相关系数为
>     $$
>     r=\frac{1849-52\times228/8}{\sqrt{478-52^2/8}\sqrt{7666-228^2/8}}\approx0.90757>r_{0.01}(6)=0.83434.
>     $$
>     故在 $1\%$ 的显著水平下可以认为其线性相关显著。
> 2. $\hat b=(1849-52\times228/8)/(478-52^2/8)=367/140$，$\hat a=\bar y-\hat b\bar x=228/8-\hat b\times52/8\approx11.4607$。

###### E9-3 一元线性正态回归模型的极大似然估计:

> **Bo**:
>
> - 原题 @[ps-ex, p.23 右栏](attachment/ps-ex.pdf#page=23)
> - 参考答案 @[ps-ex, p.59](attachment/ps-ex.pdf#page=59)

> **To**:
>
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)

*题目*：

> [!cite] 第九章 ∙ 第 3 题
> 对一元线性正态回归模型
>
> $$
> Y_i=a+bx_i+\varepsilon_i,\quad i=1,\ldots,n,\quad\varepsilon_i\sim N(0,\sigma^2)
> $$
>
> 且相互独立，若 $Y_i$ 的观测值为 $y_i$ $(i=1,\ldots,n)$，求参数 $a,b$ 和 $\sigma^2$ 的极大似然估计值。

*答案*：

> [!cite] 第九章 ∙ 第 3 题
> $$
> \hat b=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2},\quad\hat a=\bar y-\hat b\bar x,\quad\hat\sigma^2=\frac1n\sum_i(y_i-\hat a-\hat b x_i)^2.
> $$

*解析*：

> [!example]- 解答
> 由 $\varepsilon_i=Y_i-a-bx_i$ 独立服从 $N(0,\sigma^2)$，令 $Q=\sum_i(y_i-a-bx_i)^2$，得
>
> $$
> L(a,b,\sigma^2)=(2\pi\sigma^2)^{-n/2}e^{-Q/(2\sigma^2)},\quad \ln L=-\frac n2\ln(2\pi\sigma^2)-\frac{Q}{2\sigma^2}.
> $$
>
> 分别对 $a,b$ 求偏导并令其为零，得
>
> $$
> \begin{cases}na+b\sum_i x_i=\sum_i y_i,\\a\sum_i x_i+b\sum_i x_i^2=\sum_i x_i y_i.\end{cases}
> $$
>
> 当各 $x_i$ 不全相等时，解得 $\hat a,\hat b$。再令 $\partial\ln L/\partial\sigma^2=-n/(2\sigma^2)+Q/(2\sigma^4)=0$，在残差平方和为正时，得 $\hat\sigma^2=Q(\hat a,\hat b)/n$。

###### E9-4 单位成本对制作数量倒数的回归:

> **Bo**:
>
> - 原题 @[ps-ex, p.23 右栏](attachment/ps-ex.pdf#page=23)
> - 参考答案 @[ps-ex, p.59](attachment/ps-ex.pdf#page=59)
> - 参考答案 @[ps-ex, p.60](attachment/ps-ex.pdf#page=60)

> **To**:
>
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
> - 教材 @[§9.2 一元线性回归的显著性检验，p.189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)
> - 教材 @[§9.4 非线性模型的线性化处理，p.200](attachment/概率论与数理统计教材%28第四版%29.pdf#page=216)

*题目*：

> [!cite] 第九章 ∙ 第 4 题
> 一种产品的单位成本 $Y$ 与制作数量 $X$ 相关，现得到一组统计数据
>
> | $x_i$ | 1 | 2 | 3 | 5 | 10 | 20 | 30 | 50 | 100 | 200 |
> | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
> | $y_i$ | 10.15 | 5.52 | 4.08 | 2.85 | 2.11 | 1.62 | 1.41 | 1.30 | 1.21 | 1.15 |
>
> 根据这些数据，大致推断 $X$ 与 $Y$ 之间可建立形如 $Y=a+b\dfrac1X+\varepsilon$，$\varepsilon\sim N(0,\sigma^2)$ 的模型。
>
> 1. 求未知参数 $a,b$ 的估计值和 $\sigma^2$ 的无偏估计值，并写出经验线性回归方程。
> 2. 检验上述回归是否显著 $(\alpha=0.01)$？

*答案*：

> [!cite] 第九章 ∙ 第 4 题
> 1. $\hat a\approx1.11886,\hat b\approx8.97621$，$\sigma^2$ 的无偏估计值约为 $0.003424$，$\hat y\approx1.11886+8.97621/x$。
> 2. 回归显著。

*解析*：

> [!example]- 解答
> 1. 令 $u_i=1/x_i$，则 $\sum u_i=1351/600,\sum y_i=31.4$。记 $S_{uv}=\sum_i(u_i-\bar u)(v_i-\bar v)$，由数据得
>     $$
>     S_{uu}\approx0.908247,\qquad S_{uy}\approx8.152617,\qquad S_{yy}=73.207.
>     $$
>     $\hat b=S_{uy}/S_{uu}$，$\hat a=\bar y-\hat b\bar u$，故 $\hat y=\hat a+\hat b/x$。残差方差的无偏估计值为
>     $$
>     s^2=\frac{S_{yy}-S_{uy}^2/S_{uu}}{n-2}\approx\frac{0.027389}{8}\approx0.003424.
>     $$
> 2. $r=S_{uy}/\sqrt{S_{uu}S_{yy}}\approx0.999813>r_{0.01}(8)=0.76459$，故在 $1\%$ 的显著水平下可以认为回归显著。

###### E9-5 腐蚀深度对腐蚀时间的回归与斜率检验:

> **Bo**:
>
> - 原题 @[ps-ex, p.24](attachment/ps-ex.pdf#page=24)
> - 参考答案 @[ps-ex, p.60](attachment/ps-ex.pdf#page=60)

> **To**:
>
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
> - 教材 @[§9.2 一元线性回归的显著性检验，p.189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)

*题目*：

> [!cite] 第九章 ∙ 第 5 题
> 对某种产品进行一项腐蚀加工试验，得到腐蚀时间 $X$ (秒) 和腐蚀深度 $Y$ (毫米) 的数据见下表。
>
> | $X$ | 5 | 5 | 10 | 20 | 30 | 40 | 50 | 60 | 65 | 90 | 120 |
> | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
> | $Y$ | 4 | 6 | 8 | 13 | 16 | 17 | 19 | 25 | 25 | 29 | 46 |
>
> 假设 $Y$ 与 $X$ 之间符合一元线性回归模型 $Y=\beta_0+\beta_1 X+\varepsilon$。
>
> 1. 试建立线性回归方程。
> 2. 在显著性水平 $\alpha=0.01$ 下，检验 $H_0:\beta_1=0$。

*答案*：

> [!cite] 第九章 ∙ 第 5 题
> 1. $\hat y\approx4.36681+0.323162x$。
> 2. 拒绝 $H_0$，回归显著。

*解析*：

> [!example]- 解答
> 1. $\sum x_i=495,\sum y_i=208,\sum x_i^2=35875,\sum x_iy_i=13755,\sum y_i^2=5398$，故
>     $$
>     \hat\beta_1=\frac{13755-495\times208/11}{35875-495^2/11}=\frac{4395}{13600},\qquad\hat\beta_0=\bar y-\hat\beta_1\bar x\approx4.36681.
>     $$
> 2. 设误差独立同分布于 $N(0,\sigma^2)$。$S_{xx}=13600,S_{yy}\approx1464.9091,S_{xy}=4395$，得
>     $$
>     s^2=\frac{S_{yy}-\hat\beta_1S_{xy}}{11-2}\approx4.95702,\qquad t=\frac{\hat\beta_1\sqrt{S_{xx}}}{s}\approx16.927.
>     $$
>     因 $|t|>t_{0.005}(9)\approx3.2498$，在 $1\%$ 的显著性水平下拒绝 $H_0$。

###### E9-6 生产费用对产量的回归与预测:

> **Bo**:
>
> - 原题 @[ps-ex, p.24](attachment/ps-ex.pdf#page=24)
> - 参考答案 @[ps-ex, p.60](attachment/ps-ex.pdf#page=60)

> **To**:
>
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
> - 教材 @[§9.2 一元线性回归的显著性检验，p.189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)
> - 教材 @[§9.5 预测和控制，p.206](attachment/概率论与数理统计教材%28第四版%29.pdf#page=222)

*题目*：

> [!cite] 第九章 ∙ 第 6 题
> 随机抽查了某企业的 $10$ 家工厂，得到它们的产量 $x$ 与生产费用 $Y$ 的数据如下表。
>
> | 工厂编号 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
> | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
> | 产量 (千个) | 40 | 42 | 48 | 55 | 65 | 79 | 88 | 100 | 120 | 140 |
> | 生产费用 (千元) | 300 | 280 | 320 | 340 | 300 | 324 | 370 | 330 | 380 | 370 |
>
> 1. 试求生产费用对产量的经验线性回归方程。
> 2. 检验回归效果是否显著，预测 $x=200$ 时生产费用的估计值。

*答案*：

> [!cite] 第九章 ∙ 第 6 题
> 1. $\hat y\approx269.57854+0.795643x$。
> 2. 在 $1\%$ 显著性水平下回归显著，预测值约为 $428.71$ 千元。

*解析*：

> [!example]- 解答
> 1. 由题意得 $S_{xx}=10530.1,S_{xy}=8378.2,S_{yy}=10216.4$。故
>     $$
>     \hat b=\frac{8378.2}{10530.1}\approx0.795643,\qquad\hat a=331.4-77.7\hat b\approx269.57854.
>     $$
> 2. 取 $\alpha=0.01$，$r=S_{xy}/\sqrt{S_{xx}S_{yy}}\approx0.80777>r_{0.01}(8)=0.76459$，故回归显著。当 $x=200$ 时，$\hat y=\hat a+200\hat b\approx428.71$ 千元。此值为外推估计。

---

## 2024-2025 期末真题

### 一、选择题

*共 15 分，每题 3 分*

###### F24-1-1: 相容、对立与独立的结论

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**: 教材 @[§1.4 事件的独立性，p.22](attachment/概率论与数理统计教材%28第四版%29.pdf#page=38)

*题目*：

> [!cite] 24 年真题 ∙ 第一大题 ∙ 第 1 小题
> 设随机事件 $A$ 与 $B$ 互不相容，且 $P(A)>0,P(B)>0$，则下列结论中一定成立的是 (　)。  
> (A) $A,B$ 为对立事件。  
> (B) $\bar A,\bar B$ 互不相容。  
> (C) $A,B$ 不相互独立。  
> (D) $A,B$ 相互独立。

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: $A,B$ 互不相容，则 $P(AB)=P(\varnothing)=0$。又 $P(A)P(B)>0$，故 $P(AB)\ne P(A)P(B)$。

###### F24-1-2: 分段概率密度的归一化

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
> - 教材 @[§2.3 均匀分布，p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)

*题目*：

> [!cite] 24 年真题 ∙ 第一大题 ∙ 第 2 小题
> 设 $f_1(x)$ 为标准正态分布的概率密度函数，$f_2(x)$ 为 $(-1,3)$ 上的均匀分布的概率密度，若
>
> $$
> f(x)=\begin{cases}af_1(x),&x\le0,\\bf_2(x),&x>0\end{cases}
> $$
>
> $(a>0,b>0)$ 为概率密度，则 $a,b$ 应满足 (　)。  
> (A) $2a+3b=4$　(B) $3a+2b=4$　(C) $a+b=1$　(D) $a+b=2$

*解析*：

> [!example]- 解答
> - **答案**: A。
> - **解析**: 标准正态密度关于原点对称，$f_2(x)$ 在 $(-1,3)$ 上为 $1/4$，故
>
> $$
> 1=a\int_{-\infty}^0 f_1(x)\,dx+b\int_0^3\frac14\,dx=\frac a2+\frac{3b}4.
> $$

###### F24-1-3: 边缘正态与联合正态

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§3.1 二维正态分布，p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
> - 教材 @[§4.4 相关系数，p.105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)

*题目*：

> [!cite] 24 年真题 ∙ 第一大题 ∙ 第 3 小题
> 设随机变量 $X$ 和 $Y$ 都服从正态分布，则 (　)。  
> (A) $X+Y$ 一定服从正态分布。  
> (B) $X$ 和 $Y$ 不相关与相互独立。  
> (C) $(X,Y)$ 一定服从正态分布。  
> (D) $(X,-Y)$ 未必服从正态分布。

*解析*：

> [!example]- 解答
> - **答案**: D。
> - **解析**: 设 $X\sim N(0,1)$，$S$ 独立于 $X$ 且等概率取 $\pm1$，令 $Y=SX$。则 $Y\sim N(0,1)$，$E(XY)=0$，但 $|Y|=|X|$，二者不独立。$X+Y$ 在 $0$ 处有概率 $1/2$ 且不恒为零，故非正态。因而 $(X,Y)$ 与 $(X,-Y)$ 均非二维正态。

###### F24-1-4: 切比雪夫不等式给出的概率下界

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**: 教材 @[§5.2 切比雪夫不等式，p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)

*题目*：

> [!cite] 24 年真题 ∙ 第一大题 ∙ 第 4 小题
> 设随机变量 $X$ 有 $E(X)=100,D(X)=10$，则 $X$ 落入区间 $(80,120)$ 内概率不低于 (　)。  
> (A) $1/4$　(B) $3/4$　(C) $1/40$　(D) $39/40$

*解析*：

> [!example]- 解答
> - **答案**: D (所列下界中最大者)。
> - **解析**: $P\{80<X<120\}=P\{|X-100|<20\}\ge1-10/20^2=39/40$。

###### F24-1-5: 总体方差的无偏估计量

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)

*题目*：

> [!cite] 24 年真题 ∙ 第一大题 ∙ 第 5 小题
> 已知总体 $X$ 的数学期望为 $E(X)=0$，方差为 $D(X)=\sigma^2$，$X_1,X_2,\ldots,X_n$ 为总体 $X$ 的简单随机样本，$\bar X=\dfrac1n\sum_{i=1}^nX_i$，$S^2=\dfrac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2$，则下列属于 $\sigma^2$ 的无偏估计量是 (　)。  
> (A) $n\bar X^2+S^2$　(B) $\tfrac12[n\bar X^2+S^2]$  
> (C) $\tfrac n3\bar X^2+S^2$　(D) $\tfrac14[n\bar X^2+S^2]$

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: $E(S^2)=\sigma^2$，且 $nE(\bar X^2)=n[D(\bar X)+(E\bar X)^2]=\sigma^2$，故 $E[(n\bar X^2+S^2)/2]=\sigma^2$。

### 二、填空题

*共 15 分，每题 3 分*

###### F24-2-1: 由条件概率求两事件均不发生的概率

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)
> - 教材 @[§1.3 条件概率，p.15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=31)

*题目*：

> [!cite] 24 年真题 ∙ 第二大题 ∙ 第 1 小题
> 设 $A,B$ 是两个随机事件，且 $P(A)=\dfrac14,P(B\mid A)=\dfrac13,P(A\mid B)=\dfrac12$，则 $P(\bar A\bar B)=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $2/3$。
> - **解析**: $P(AB)=P(A)P(B\mid A)=1/12$，$P(B)=P(AB)/P(A\mid B)=1/6$。故 $P(\bar A\bar B)=1-P(A)-P(B)+P(AB)=2/3$。

###### F24-2-2: 同分布正态变量的大小比较

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§3.1 二维正态分布，p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
> - 教材 @[§3.4 正态分布的可加性，p.81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=97)

*题目*：

> [!cite] 24 年真题 ∙ 第二大题 ∙ 第 2 小题
> 设二维随机变量 $(X,Y)\sim N(\mu,\sigma^2;\mu,\sigma^2;0)$，则 $P\{X<Y\}=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $1/2$。
> - **解析**: 由二维正态且相关系数为 $0$ 知 $X,Y$ 独立，$X-Y\sim N(0,2\sigma^2)$，故 $P\{X-Y<0\}=1/2$。

###### F24-2-3: 两个独立均匀变量的最大值

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**: 教材 @[§3.4 极值分布，p.79](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)

*题目*：

> [!cite] 24 年真题 ∙ 第二大题 ∙ 第 3 小题
> 设随机变量 $X$ 与 $Y$ 相互独立，且均服从区间 $(0,3)$ 上的均匀分布，则 $P\{\max(X,Y)\le1\}=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $1/9$。
> - **解析**: $P\{X\le1,Y\le1\}=P\{X\le1\}P\{Y\le1\}=\tfrac13\cdot\tfrac13=\tfrac19$。

###### F24-2-4: 正反面次数的相关系数

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**: 教材 @[§4.4 相关系数，p.105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)

*题目*：

> [!cite] 24 年真题 ∙ 第二大题 ∙ 第 4 小题
> 将一枚硬币重复抛掷 $n$ 次，$X$ 与 $Y$ 分别表示正面朝上和反面朝上的次数，则 $\rho_{XY}=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $-1$。
> - **解析**: $X+Y=n$，所以 $\operatorname{Cov}(X,Y)=\operatorname{Cov}(X,n-X)=-D(X)$，且 $D(Y)=D(X)>0$，故 $\rho_{XY}=-1$。

###### F24-2-5: 得率对反应温度的回归

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**: 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)

*题目*：

> [!cite] 24 年真题 ∙ 第二大题 ∙ 第 5 小题
> 一化学反应过程中的中间步骤是在一个大气压下进行的，反应温度 $x$ (℃) 和对应得率 $Y$ (%) 的观测数据 $(x_i,y_i)$ 为 $(2,5),(4,10),(6,14),(8,17),(10,21)$，其中 $\sum_{i=1}^5x_i^2=220,\sum_{i=1}^5x_iy_i=480$，则得率关于温度的经验线性回归方程为 $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $\hat y=1.95x+1.7$。
> - **解析**: $\bar x=6,\bar y=13.4,S_{xy}=480-5\bar x\bar y=78,S_{xx}=220-5\bar x^2=40$，故 $\hat b=78/40=1.95$，$\hat a=\bar y-\hat b\bar x=1.7$。

### 三、简答题

*共 40 分，每题 10 分*

###### F24-3-1: 玻璃杯抽检的全概率与贝叶斯公式

> **Bo**:
>
> - 原题 @[ps-ex, p.62](attachment/ps-ex.pdf#page=62)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
> - 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)

*题目*：

> [!cite] 24 年真题 ∙ 第三大题 ∙ 第 1 小题
> 玻璃杯成箱出售，每箱 $20$ 个，假设各箱中含 $0,1,2$ 个残次品的概率分别为 $0.8,0.1,0.1$。一顾客欲购买一箱玻璃杯，在买时售货员随意取一箱，而顾客开箱随机查看 $4$ 个，若无残次品，则买下该箱玻璃杯，否则退回。试求 (结果保留两位小数)
>
> 1. 顾客买下该箱玻璃杯的概率。
> 2. 在顾客买下的一箱玻璃杯中，确实没有残次品的概率。

*解析*：

> [!example]- 解答
> - **答案**: 依次为 $0.94$、$0.85$。
> - **解析**: 记事件 $B$ 为顾客买下该箱玻璃杯，$A_i$ 为取出的一箱中有 $i$ 个残次品，$i=0,1,2$。
>
> 1. 由全概率公式，
>     $$
>     P(B)=\sum_{i=0}^2P(A_i)P(B\mid A_i)=0.8+0.1\frac{C_{19}^4}{C_{20}^4}+0.1\frac{C_{18}^4}{C_{20}^4}\approx0.94.
>     $$
> 2. $P(A_0\mid B)=P(A_0)P(B\mid A_0)/P(B)=0.8/P(B)\approx0.85$。

###### F24-3-2: 电器元件寿命总和的正态近似

> **Bo**:
>
> - 原题 @[ps-ex, p.63](attachment/ps-ex.pdf#page=63)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§4.3 泊松、均匀与指数分布，p.102](attachment/概率论与数理统计教材%28第四版%29.pdf#page=118)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 24 年真题 ∙ 第三大题 ∙ 第 2 小题
> 根据以往经验，某种电器元件的寿命服从均值为 $100$ 小时的指数分布。现随机地取 $16$ 只，设他们的寿命是相互独立的，请用中心极限定理估计这 $16$ 只电器元件的寿命总和大于 $1920$ 小时的概率。$(\Phi(0.8)=0.788,\ \Phi(2)=0.977)$

*解析*：

> [!example]- 解答
> - **答案**: 约 $0.212$。
> - **解析**: 设 $X_i$ 为第 $i$ 只电器元件的寿命，则 $E(X_i)=100,D(X_i)=100^2$。令 $Y=\sum_{i=1}^{16}X_i$，则 $E(Y)=1600,D(Y)=400^2$，由中心极限定理，
>
> $$
> P\{Y>1920\}\approx1-\Phi\left(\frac{1920-1600}{400}\right)=1-0.788=0.212.
> $$

###### F24-3-3: 三组样本差构造的 F 分布

> **Bo**:
>
> - 原题 @[ps-ex, p.63](attachment/ps-ex.pdf#page=63)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)

*题目*：

> [!cite] 24 年真题 ∙ 第三大题 ∙ 第 3 小题
> 假设 $X_1,X_2,\ldots,X_6$ 是来自正态总体 $N(\mu,\sigma^2)$ 的样本，证明
>
> $$
> F=\frac{2(X_1-X_2)^2}{(X_3-X_4)^2+(X_5-X_6)^2}
> $$
>
> 服从分布 $F(1,2)$。

*解析*：

> [!example]- 解答
> - **答案**: $F\sim F(1,2)$。
> - **解析**: 令 $U_i=(X_{2i-1}-X_{2i})/(\sqrt2\sigma)$，$i=1,2,3$。则各 $U_i$ 相互独立且均服从 $N(0,1)$，故 $U_1^2\sim\chi^2(1)$ 与 $U_2^2+U_3^2\sim\chi^2(2)$ 相互独立。由定义，$F=(U_1^2/1)/[(U_2^2+U_3^2)/2]\sim F(1,2)$。

###### F24-3-4: 长度均值单侧检验与方差区间估计

> **Bo**:
>
> - 原题 @[ps-ex, p.63](attachment/ps-ex.pdf#page=63)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
> - 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 24 年真题 ∙ 第三大题 ∙ 第 4 小题
> 一种物体，其长度 (单位为厘米) 服从正态分布 $N(\mu,\sigma^2)$，抽取 $9$ 个样本，并算出样本均值为 $24.6$，样本标准差为 $1.9$，请据此回答
>
> $$
> \begin{aligned}t_{0.05}(8)&=1.860,\quad t_{0.025}(8)=2.306,\quad t_{0.05}(9)=1.833,\\\chi^2_{0.025}(8)&=17.353,\quad\chi^2_{0.975}(8)=2.180,\\\chi^2_{0.05}(8)&=15.507,\quad\chi^2_{0.95}(8)=2.733.\end{aligned}
> $$
>
> 1. 在显著性水平 $0.05$ 下，总体均值是否显著大于 $23.5$？即作假设检验 $H_0:\mu\le23.5,H_1:\mu>23.5$。
> 2. 求 $\sigma^2$ 的置信度为 $0.95$ 的置信区间 (结果保留两位小数)。

*解析*：

> [!example]- 解答
> - **答案**: 不能认为总体均值显著大于 $23.5$。方差区间为 $[1.66,13.25]\,\mathrm{cm}^2$。
> - **解析**:
>
>     1. 由于 $\sigma^2$ 未知，选用 $t$ 检验法，拒绝域为 $T>t_{0.05}(8)$。$t=(24.6-23.5)/(1.9/3)\approx1.74<1.86$，故不拒绝 $H_0$。
>     2. 由 $8S^2/\sigma^2\sim\chi^2(8)$，得区间  
>         $$
>         \left[\frac{8\times1.9^2}{17.353},\frac{8\times1.9^2}{2.180}\right]\approx[1.66,13.25].
>         $$

### 四、计算题

*共 30 分，每题 15 分*

###### F24-4-1: 由条件密度求联合密度、边缘密度与概率

> **Bo**:
>
> - 原题 @[ps-ex, p.64](attachment/ps-ex.pdf#page=64)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§3.3 条件概率密度，p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)

*题目*：

> [!cite] 24 年真题 ∙ 第四大题 ∙ 第 1 小题
> 设随机变量 $X\sim U(0,1)$，当给定 $X=x$ $(0<x<1)$ 时，随机变量 $Y$ 的条件概率密度为
>
> $$
> f_{Y\mid X}(y\mid x)=\begin{cases}x,&0<y<1/x,\\0,&\text{其他}.\end{cases}
> $$
>
> 1. 求 $X$ 和 $Y$ 的联合概率密度 $f(x,y)$。
> 2. 求边缘密度 $f_Y(y)$。
> 3. 求 $P\{X>Y\}$。

*解析*：

> [!example]- 解答
> - **答案**: 在 $0<x<1,0<y<1/x$ 内 $f(x,y)=x$，其它地方为 $0$。$f_Y(y)$ 在 $0<y\le1$ 时为 $1/2$，在 $y>1$ 时为 $1/(2y^2)$，其它地方为 $0$。$P\{X>Y\}=1/3$。
> - **解析**:
>
>     1. $f(x,y)=f_{Y\mid X}(y\mid x)f_X(x)$，其中 $f_X(x)$ 在 $(0,1)$ 内为 $1$，其它地方为 $0$。
>     2. 由 $0<x<1$ 及 $xy<1$，得  
>         $$
>         f_Y(y)=\begin{cases}\displaystyle\int_0^1x\,dx=1/2,&0<y\le1,\\\displaystyle\int_0^{1/y}x\,dx=1/(2y^2),&y>1,\\0,&y\le0.\end{cases}
>         $$
>     3. $P\{X>Y\}=\int_0^1dy\int_y^1x\,dx=\int_0^1(1-y^2)/2\,dy=1/3$。

###### F24-4-2: 正态测量绝对误差的密度与极大似然估计

> **Bo**:
>
> - 原题 @[ps-ex, p.64](attachment/ps-ex.pdf#page=64)
> - 参考答案 @[ps-ex, p.65](attachment/ps-ex.pdf#page=65)

> **To**:
>
> - 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 24 年真题 ∙ 第四大题 ∙ 第 2 小题
> 某工程师测试一台天平的精度，用该天平对一物体的质量做了 $n$ 次测量，该物体的质量 $\mu$ 是已知的。设 $n$ 次测量的结果 $X_1,X_2,\ldots,X_n$ 相互独立且均服从正态分布 $N(\mu,\sigma^2)$。该工程师记录的是 $n$ 次测量的绝对误差 $Z_i=|X_i-\mu|$，$i=1,2,\ldots,n$，利用 $(Z_1,Z_2,\ldots,Z_n)$ 估计参数 $\sigma$。
>
> 1. 求 $Z_i$ 的概率密度。
> 2. 利用 $(Z_1,Z_2,\ldots,Z_n)$ 的观测值 $(z_1,z_2,\ldots,z_n)$ 求参数 $\sigma$ 的极大似然估计量。

*解析*：

> [!example]- 解答
> - **答案**: $z\ge0$ 时 $f_Z(z)=\sqrt{2/\pi}\,e^{-z^2/(2\sigma^2)}/\sigma$，其余为 $0$。观测不全为零时 $\hat\sigma=\sqrt{\sum_{i=1}^n Z_i^2/n}$，全为零时无极大似然估计。
> - **解析**:
>
>     1. $z<0$ 时 $F_Z(z)=0$。$z\ge0$ 时，  
>         $$
>         F_Z(z)=P\{-z\le X_i-\mu\le z\}=2\Phi(z/\sigma)-1.
>         $$
>         对 $z>0$ 求导得 $f_Z(z)=2\varphi(z/\sigma)/\sigma$。在 $z=0$ 处取右极限。
>     2. 由独立性，略去与 $\sigma$ 无关的常数后，  
>         $$
>         \ln L(\sigma)=C-n\ln\sigma-\frac1{2\sigma^2}\sum_{i=1}^nz_i^2.
>         $$
>         当 $\sum_i z_i^2>0$ 时，令 $-n/\sigma+\sum_i z_i^2/\sigma^3=0$，得极大似然估计值 $\sqrt{\sum_i z_i^2/n}$。若全部 $z_i=0$，则似然与 $\sigma^{-n}$ 成正比，当 $\sigma\downarrow0$ 时无界，故在 $\sigma>0$ 内无最大值。

---

## 2023-2024 期末真题

### 一、选择题

*共 40 分，每题 4 分*

###### F23-1-1: 和事件与差事件的概率

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 1 小题
> 设随机事件 $A,B$ 及和事件 $A\cup B$ 概率分别为 $0.4,0.3$ 和 $0.6$，若 $\bar B$ 表示 $B$ 的对立事件，那么积事件 $A\bar B$ 的概率 $P(A\bar B)=$ (　)。  
> (A) $0.2$　(B) $0.3$　(C) $0.4$　(D) $0.6$

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: $P(A\bar B)=P(A)-P(AB)=P(A\cup B)-P(B)=0.6-0.3=0.3$。

###### F23-1-2: 不放回取球的最小号码分布

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§1.2 组合计数，p.11](attachment/概率论与数理统计教材%28第四版%29.pdf#page=27)
> - 教材 @[§3.1 联合分布律与边缘分布律，p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 2 小题
> 袋中装有 $5$ 个小球，分别标有号码 $1,2,3,4,5$，从中任取三个小球，用 $X$ 和 $Y$ 分别表示最小的号码和最大号码，则 $X$ 的边缘分布律为 (　)。
>
> | 选项 | $X$ 的取值 | 对应概率 |
> | --- | --- | --- |
> | A | $3,4,5$ | $0.4,0.4,0.2$ |
> | B | $3,4,5$ | $0.6,0.3,0.1$ |
> | C | $1,2,3$ | $0.4,0.4,0.2$ |
> | D | $1,2,3$ | $0.6,0.3,0.1$ |

*解析*：

> [!example]- 解答
> - **答案**: D。
> - **解析**: $X$ 是最小号码，每次取三个球，故 $X$ 只能取 $1,2,3$。当 $X=k$ 时，另两球从比 $k$ 大的 $5-k$ 个号码中取，故 $P\{X=k\}=C_{5-k}^2/C_5^3$，依次为 $0.6,0.3,0.1$。

###### F23-1-3: 均匀变量绝对值的倒数

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§2.3 均匀分布，p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)
> - 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 3 小题
> 设 $X\sim U(-1,1)$，则 $Y=\dfrac1{|X|}$ 的概率密度为 (　)。  
> (A) $f(y)=\begin{cases}1/y^2,&y>1,\\0,&\text{其他}.\end{cases}$  
> (B) $f(y)=\begin{cases}1/(2y^2),&|y|>1,\\0,&\text{其他}.\end{cases}$  
> (C) $f(y)=\begin{cases}1/(2y^2),&y>1,\\0,&\text{其他}.\end{cases}$  
> (D) $f(y)=\begin{cases}1/y^2,&|y|>1,\\0,&\text{其他}.\end{cases}$

*解析*：

> [!example]- 解答
> - **答案**: A。
> - **解析**: $Y>1$ 几乎必然成立，排除 B、D。又 $\int_1^\infty y^{-2}\,dy=1$，故选 A。也可由 $y>1$ 时 $F_Y(y)=P\{|X|\ge1/y\}=1-1/y$ 求导。

###### F23-1-4: 正态分布集中程度与标准差

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 4 小题
> 设 $X\sim N(\mu_1,\sigma_1^2),Y\sim N(\mu_2,\sigma_2^2)$，且 $P\{|X-\mu_1|<1\}>P\{|Y-\mu_2|<1\}$，则必有 (　)。  
> (A) $\sigma_1<\sigma_2$　(B) $\sigma_1>\sigma_2$　(C) $\mu_1<\mu_2$　(D) $\mu_1>\mu_2$

*解析*：

> [!example]- 解答
> - **答案**: A。
> - **解析**: 标准化得 $P\{|X-\mu_1|<1\}=2\Phi(1/\sigma_1)-1$，同理右边为 $2\Phi(1/\sigma_2)-1$。因 $\Phi$ 严格递增，$1/\sigma_1>1/\sigma_2$，故 $\sigma_1<\sigma_2$。

###### F23-1-5: 不相关标准正态变量的性质

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§4.4 协方差，p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
> - 教材 @[§4.4 相关系数，p.105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 5 小题
> 设随机变量 $X$ 与 $Y$ 均服从标准正态分布，二者的相关系数为 $0$，则下列说法中正确的个数有 (　)。
>
> 1. $X$ 与 $Y$ 一定独立。
> 2. $D(X+3Y)=10$。
> 3. $3X\sim N(0,3)$。
> 4. $\operatorname{cov}(2X,3Y)=0$。
>
> (A) $1$ 个　(B) $2$ 个　(C) $3$ 个　(D) $4$ 个

*解析*：

> [!example]- 解答
> - **答案**: B，第 2、4 项正确。
> - **解析**: 仅知边缘正态，不能由不相关推出独立。$D(X+3Y)=D(X)+9D(Y)+6\operatorname{Cov}(X,Y)=10$，$3X\sim N(0,9)$，$\operatorname{Cov}(2X,3Y)=6\operatorname{Cov}(X,Y)=0$。

###### F23-1-6: 切比雪夫不等式估计双尾概率

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§5.2 切比雪夫不等式，p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 6 小题
> 设随机变量 $X$ 的均值 $\mu=3$，标准差 $\sigma=1/2$，用切比雪夫不等式估计概率 $P\{X\le1.5\text{ 或 }X\ge4.5\}$ (　)。  
> (A) $\ge8/9$　(B) $\ge3/4$　(C) $\le1/4$　(D) $\le1/9$

*解析*：

> [!example]- 解答
> - **答案**: D (最紧的上界)。
> - **解析**: $P\{|X-3|\ge1.5\}\le D(X)/1.5^2=(1/2)^2/1.5^2=1/9$。

###### F23-1-7: 抛硬币正面次数的正态近似

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 7 小题
> 设 $X$ 为独立重复地掷一枚均匀硬币 $100$ 次的试验中正面出现的次数，用中心极限定理计算正面出现的次数 $X$ 与平均次数 $50$ 的误差不超过 $10$ 次的概率 (最终结果精确到小数点后两位) 为 (　)。已知 $\Phi(1)=0.8413,\Phi(2)=0.9772$。  
> (A) $0.90$　(B) $0.85$　(C) $0.99$　(D) $0.95$

*解析*：

> [!example]- 解答
> - **答案**: D。
> - **解析**: $X\sim B(100,0.5)$，$\mu=50,\sigma=5$。故 $P\{40\le X\le60\}\approx\Phi(2)-\Phi(-2)=2\Phi(2)-1\approx0.9544$。

###### F23-1-8: 均值线性估计量的有效性

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§7.2 有效性，p.145](attachment/概率论与数理统计教材%28第四版%29.pdf#page=161)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 8 小题
> 设总体 $X\sim N(\mu,1)$，$X_1,X_2,X_3,X_4$ 为其样本，则下面四个均值 $\mu$ 的估计量中 (　) 最有效。  
> (A) $0.33X_1+0.33X_2+0.34X_3$  
> (B) $0.1X_1+0.2X_2+0.3X_3+0.4X_4$  
> (C) $0.25X_1+0.25X_2+0.25X_3+0.25X_4$  
> (D) $X_1-X_2+0.5X_3+0.5X_4$

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: 四个估计量的系数和均为 $1$，均无偏。由独立性，方差分别为各系数平方和，即 $0.3334,0.30,0.25,2.5$，第三个最小。

###### F23-1-9: 标准正态变量的平方分布

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 9 小题
> 设随机变量 $X$ 和 $Y$ 都服从标准正态分布，则必有 (　)。  
> (A) $X+Y$ 服从正态分布 $N(0,2)$。  
> (B) $X/|Y|$ 服从 $t(1)$ 分布。  
> (C) $X^2$ 和 $Y^2$ 都服从 $\chi^2(1)$ 分布。  
> (D) $X^2/Y^2$ 服从 $F(1,1)$ 分布。

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: $X$ 与 $Y$ 不一定相互独立，取 $Y=X$ 即可排除 A、B、D。由卡方分布的定义知 C 成立。

###### F23-1-10: 经验回归直线通过样本中心

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)

*题目*：

> [!cite] 23 年真题 ∙ 第一大题 ∙ 第 10 小题
> 在分析数据 $(x_i,y_i)$ $(i=1,2,\ldots,n)$ 的关系时，某人用线性回归 $y=a+bx$ 来对参数 $a,b$ 估计，计算得到 $\bar x=3,\bar y=10$，请问下列结论正确的是 (　)。  
> (A) 经验回归直线必过点 $(3,10)$。  
> (B) 点 $(3,10)$ 在经验回归直线上方。  
> (C) 经验回归直线一定不过点 $(3,10)$。  
> (D) 点 $(3,10)$ 在经验回归直线下方。

*解析*：

> [!example]- 解答
> - **答案**: A。
> - **解析**: 根据回归直线的性质，$\hat a=\bar y-\hat b\bar x$，故经验回归线必过点 $(\bar x,\bar y)=(3,10)$。

### 二、简答题

*共 30 分，每题 10 分*

###### F23-2-1: 常数与随机变量的独立性

> **Bo**:
>
> - 原题 @[ps-ex, p.66](attachment/ps-ex.pdf#page=66)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**: 教材 @[§3.2 随机变量的独立性，p.66](attachment/概率论与数理统计教材%28第四版%29.pdf#page=82)

*题目*：

> [!cite] 23 年真题 ∙ 第二大题 ∙ 第 1 小题
> 常数 $a$ 与任意随机变量独立吗？给出数学证明过程。

*解析*：

> [!example]- 解答
> - **答案**: 独立。
> - **解析**: 设随机变量 $X\equiv a$，$Y$ 任意。对任意集合 $A,B$ (取使下列事件可测的集合)，当 $a\in A$ 时，$P\{X\in A,Y\in B\}=P\{Y\in B\}$，且 $P\{X\in A\}=1$。当 $a\notin A$ 时，交事件概率及 $P\{X\in A\}$ 均为零。因此
>
> $$
> P\{X\in A,Y\in B\}=P\{X\in A\}P\{Y\in B\}.
> $$

###### F23-2-2: 分段线性密度的参数与指数矩

> **Bo**:
>
> - 原题 @[ps-ex, p.67](attachment/ps-ex.pdf#page=67)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
> - 教材 @[§4.1 随机变量的函数的数学期望，p.95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)

*题目*：

> [!cite] 23 年真题 ∙ 第二大题 ∙ 第 2 小题
> 设连续型随机变量 $X$ 的概率密度函数为
>
> $$
> f(x)=\begin{cases}ax,&0<x<2,\\cx+b,&2\le x<4,\\0,&\text{其他},\end{cases}
> $$
>
> 已知 $E(X)=2,P\{1<X<3\}=3/4$，求
>
> 1. $a,b,c$ 的值。
> 2. 随机变量 $Y=e^X$ 的期望。

*解析*：

> [!example]- 解答
> - **答案**: $a=1/4,b=1,c=-1/4$，$E(Y)=(e^2-1)^2/4$。
> - **解析**:
>
>     1. 根据归一性、期望和区间概率分别列式，  
>         $$
>         \begin{aligned}\int_0^2 ax\,dx+\int_2^4(cx+b)\,dx&=2a+6c+2b=1,\\\int_0^2 ax^2\,dx+\int_2^4x(cx+b)\,dx&=\tfrac83a+\tfrac{56}3c+6b=2,\\\int_1^2 ax\,dx+\int_2^3(cx+b)\,dx&=\tfrac32a+\tfrac52c+b=\tfrac34.\end{aligned}
>         $$
>         联立解得 $a=1/4,b=1,c=-1/4$。
>     2. $E(e^X)=\int_0^2\tfrac14xe^x\,dx+\int_2^4(1-x/4)e^x\,dx=(e^2-1)^2/4$。

###### F23-2-3: 由样本均值的精度确定样本容量

> **Bo**:
>
> - 原题 @[ps-ex, p.67](attachment/ps-ex.pdf#page=67)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)
> - 教材 @[§2.3 正态分布的标准化，p.48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=64)

*题目*：

> [!cite] 23 年真题 ∙ 第二大题 ∙ 第 3 小题
> 设总体 $X\sim N(20,9)$，从总体中抽取一组样本容量为 $n$ 的样本，$\bar X$ 是样本均值，试求使得 $P\{19.9\le\bar X\le20.1\}\ge0.95$ 成立的最小的样本容量值。已知 $\Phi(1.96)=0.975,\Phi(1.645)=0.95$。

*解析*：

> [!example]- 解答
> - **答案**: $3458$。
> - **解析**: $\bar X\sim N(20,9/n)$，故 $P\{|\bar X-20|\le0.1\}=2\Phi(0.1\sqrt n/3)-1\ge0.95$。据题给分位数，$0.1\sqrt n/3\ge1.96$，即 $n\ge3457.44$，最小取 $3458$。

### 三、计算题

*共 30 分，每题 15 分*

###### F23-3-1: 均匀分布上端点的估计及无偏性

> **Bo**:
>
> - 原题 @[ps-ex, p.67](attachment/ps-ex.pdf#page=67)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§7.1 矩估计法，p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
> - 教材 @[§3.4 极值分布，p.79](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)

*题目*：

> [!cite] 23 年真题 ∙ 第三大题 ∙ 第 1 小题
> 设总体 $X\sim U(0,\theta)$，参数 $\theta$ $(>0)$ 未知，$X_1,X_2,\ldots,X_n$ 为其样本，求
>
> 1. $\theta$ 的矩估计量 $\hat\theta_1$。
> 2. $\theta$ 的极大似然估计量 $\hat\theta_2$。
> 3. 判断 $\hat\theta_1$ 与 $\hat\theta_2$ 是否是参数 $\theta$ 的无偏估计量。

*解析*：

> [!example]- 解答
> - **答案**: $\hat\theta_1=2\bar X$ 无偏，$\hat\theta_2=\max_i X_i$ 有偏。
> - **解析**:
>
>     1. $E(X)=\int_0^\theta x/\theta\,dx=\theta/2$，令 $\bar X=\theta/2$，得 $\hat\theta_1=2\bar X$。
>     2. 取含上端点的密度版本。样本值均为正时，$\theta\ge x_{(n)}=\max_i x_i$ 上 $L(\theta)=\theta^{-n}$，否则为 $0$。因 $d\ln L/d\theta=-n/\theta<0$，在 $\theta=x_{(n)}$ 处取得最大值。
>     3. $E(2\bar X)=\theta$。当 $0<x<\theta$ 时，$F_{X_{(n)}}(x)=(x/\theta)^n$，故  
>         $$
>         E(X_{(n)})=\int_0^\theta x\frac{nx^{n-1}}{\theta^n}\,dx=\frac n{n+1}\theta\ne\theta.
>         $$

###### F23-3-2: 两门物理课的均值差区间与单侧检验

> **Bo**:
>
> - 原题 @[ps-ex, p.67](attachment/ps-ex.pdf#page=67)
> - 参考答案 @[ps-ex, p.68](attachment/ps-ex.pdf#page=68)

> **To**:
>
> - 教材 @[§7.3 两个正态总体的区间估计，p.151](attachment/概率论与数理统计教材%28第四版%29.pdf#page=167)
> - 教材 @[§8.2 两个正态总体均值差的检验，p.168](attachment/概率论与数理统计教材%28第四版%29.pdf#page=184)

*题目*：

> [!cite] 23 年真题 ∙ 第三大题 ∙ 第 2 小题
> 学生可以在不包含实验课程的 $3$ 学分物理课和包含实验课程的 $4$ 学分物理课之间进行选择，且两个物理课的期末考试是相同的。其中，抽样调查了上 $3$ 学分物理课的 $18$ 名学生，算得平均考试成绩 $\bar x=77$，样本标准差 $s_1=6$。抽样调查了上 $4$ 学分物理课的 $12$ 名学生，算得平均考试成绩 $\bar y=84$，样本标准差 $s_2=4$。设 $3$ 学分物理课学生成绩总体 $X$ 的均值为 $\mu_1$，方差为 $\sigma_1^2$，$4$ 学分物理课学生成绩总体 $Y$ 的均值为 $\mu_2$，方差为 $\sigma_2^2$。假设两个总体 $X$ 与 $Y$ 均服从正态分布，相互独立且方差相等 $(\sigma_1^2=\sigma_2^2=\sigma^2)$。
>
> 1. 计算两门物理课平均考试成绩差值 $\mu_1-\mu_2$ 的置信水平为 $0.99$ 的置信区间。
> 2. 是否有证据表明 $3$ 学分课程的学生成绩相较 $4$ 学分的会更低 (即 $\mu_1\le\mu_2$)？使用 $0.05$ 的显著性水平。

*解析*：

> [!example]- 解答
> - **答案**: 区间约为 $[-12.46,-1.54]$。有显著证据表明 $3$ 学分课程的平均成绩更低。
> - **解析**:
>
>     1. 两总体方差相等且未知，采用合并方差，  
>         $$
>         s_w^2=\frac{17\times6^2+11\times4^2}{28},\qquad d=s_w\sqrt{\frac1{18}+\frac1{12}}\approx1.97705.
>         $$
>         由 $T=[\bar X-\bar Y-(\mu_1-\mu_2)]/(S_w\sqrt{1/18+1/12})\sim t(28)$，得区间端点 $-7\pm t_{0.005}(28)d\approx-7\pm5.4631$。
>     2. 检验 $H_0:\mu_1\ge\mu_2,H_1:\mu_1<\mu_2$。拒绝域为 $T<-t_{0.05}(28)\approx-1.701$。观测值 $t=-7/d\approx-3.541$，落入拒绝域，故拒绝 $H_0$。

---

## 2022-2023 期末真题

*第一学期 A 卷*

### 一、选择题

*共 16 分，每题 2 分*

###### F22-1-1: 事件的补与德摩根律

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§1.1 事件运算律，p.7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=23)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 1 小题
> 设 $A,B,C$ 为三事件，则 $\overline{(A\cup C)B}=$ (　)。  
> (A) $ABC$　(B) $(\bar A\bar C)\cup\bar B$  
> (C) $(\bar A\cup\bar B)\cup C$　(D) $(\bar A\cup\bar C)\cup\bar B$

*解析*：

> [!example]- 解答
> - **答案**: $(\bar A\cap\bar C)\cup\bar B$。按 $A,C$ 分别取补，选 B。
> - **解析**: 由德摩根律，
>
> $$
> \overline{(A\cup C)B}=\overline{A\cup C}\cup\bar B=(\bar A\cap\bar C)\cup\bar B.
> $$
>
> 若将 B 中的横线理解为整体取补，则 $\overline{AC}=\bar A\cup\bar C$，此时四个选项均不符合。

###### F22-1-2: 两个概率密度的混合

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§2.3 概率密度与分布函数，p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 2 小题
> 设 $X$ 与 $Y$ 是任意两个连续型随机变量，它们的概率密度分别为 $f_1(x)$ 和 $f_2(x)$，则 (　)。  
> (A) $f_1(x)+f_2(x)$ 必为某一随机变量的概率密度。  
> (B) $\tfrac12(f_1(x)+f_2(x))$ 必为某一随机变量的概率密度。  
> (C) $f_1(x)-f_2(x)$ 必为某一随机变量的概率密度。  
> (D) $f_1(x)f_2(x)$ 必为某一随机变量的概率密度。

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: 两密度的算术平均值非负，且 $\int_{-\infty}^{+\infty}(f_1(x)+f_2(x))/2\,dx=(1+1)/2=1$。

###### F22-1-3: 二维正态变量和与差独立的条件

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**:
>
> - 教材 @[§4.4 协方差，p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
> - 教材 @[§4.5 多维正态随机变量，p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 3 小题
> 设随机变量 $(X,Y)$ 服从二维正态分布，则随机变量 $U=X+Y$ 与 $V=X-Y$ 相互独立的充分必要条件为 (　)。  
> (A) $E(X)=E(Y)$  
> (B) $E(X^2)-(E(X))^2=E(Y^2)-(E(Y))^2$  
> (C) $E(X^2)=E(Y^2)$  
> (D) $E(X^2)+(E(X))^2=E(Y^2)+(E(Y))^2$

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: $(U,V)$ 也服从二维正态分布，相互独立等价于 $\operatorname{Cov}(X+Y,X-Y)=D(X)-D(Y)=0$。用 $D(X)=E(X^2)-[E(X)]^2$ 即得。

###### F22-1-4: 列维–林德伯格中心极限定理的条件

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 4 小题
> 设随机变量 $X_1,X_2,\ldots,X_n$ 相互独立，$S_n=X_1+X_2+\cdots+X_n$，则根据列维–林德伯格中心极限定理，当 $n$ 充分大时，若要 $S_n$ 近似服从正态分布，只要 $X_1,X_2,\ldots,X_n$ 满足条件 (　)。  
> (A) 有相同的数学期望　(B) 有相同的方差  
> (C) 服从同一指数分布　(D) 服从同一离散型分布

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: 相互独立且同分布，并具有有限的数学期望和有限正方差时，可用该中心极限定理。A、B 未保证同分布，D 未保证矩存在，C 满足条件。

###### F22-1-5: 两个标准正态变量的分布性质

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 5 小题
> 设随机变量 $X$ 与 $Y$ 都服从标准正态分布，则 (　)。  
> (A) $X+Y$ 服从正态分布。  
> (B) $X^2+Y^2$ 服从 $\chi^2$ 分布。  
> (C) $X^2$ 和 $Y^2$ 都服从 $\chi^2$ 分布。  
> (D) $X^2/Y^2$ 服从 $F$ 分布。

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: $X,Y$ 是否独立不确定，不能保证和、平方和及平方比具有上述分布。由定义，$X^2\sim\chi^2(1),Y^2\sim\chi^2(1)$。

###### F22-1-6: 矩估计的定义

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§7.1 矩估计法，p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 6 小题
> 矩估计必然是 (　)。  
> (A) 总体矩的函数　(B) 样本矩的函数　(C) 无偏估计　(D) 最大似然估计

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: 根据估计的替换原理，用样本矩代替相应总体矩，解出的矩估计量是样本矩的函数。

###### F22-1-7: 均值置信区间长度与置信度

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 7 小题
> 设总体 $X\sim N(\mu,\sigma^2)$，其中 $\sigma^2$ 已知，则总体均值 $\mu$ 的置信区间长度 $l$ 与置信度 $1-\alpha$ 的关系是 (　)。  
> (A) 当 $1-\alpha$ 缩小时，$l$ 缩短。  
> (B) 当 $1-\alpha$ 缩小时，$l$ 增大。  
> (C) 当 $1-\alpha$ 缩小时，$l$ 不变。  
> (D) 以上说法都不对。

*解析*：

> [!example]- 解答
> - **答案**: A。
> - **解析**: $\sigma^2$ 已知时，等尾置信区间长度为 $l=2\sigma u_{\alpha/2}/\sqrt n$。当样本量固定，置信度缩小时，$\alpha$ 增大，上侧分位数 $u_{\alpha/2}$ 减小，故 $l$ 缩短。

###### F22-1-8: 置信度的含义

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§7.3 区间估计的基本概念，p.148](attachment/概率论与数理统计教材%28第四版%29.pdf#page=164)

*题目*：

> [!cite] 22 年真题 ∙ 第一大题 ∙ 第 8 小题
> 总体均值 $\mu$ 置信度为 $95\%$ 的置信区间为 $(\hat\theta_1,\hat\theta_2)$，其含义是 (　)。  
> (A) 总体均值 $\mu$ 的真值以 $95\%$ 的概率落入区间 $(\hat\theta_1,\hat\theta_2)$。  
> (B) 样本均值 $\bar X$ 以 $95\%$ 的概率落入区间 $(\hat\theta_1,\hat\theta_2)$。  
> (C) 区间 $(\hat\theta_1,\hat\theta_2)$ 含总体均值 $\mu$ 的真值的概率为 $95\%$。  
> (D) 区间 $(\hat\theta_1,\hat\theta_2)$ 含样本均值 $\bar X$ 的概率为 $95\%$。

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: 总体均值是固定的未知数，区间端点随样本变化。重复抽样并用同一方法构造区间，长期约有 $95\%$ 的区间覆盖 $\mu$。

### 二、填空题

*共 24 分，每题 3 分*

###### F22-2-1: 三个事件均不发生的概率

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 1 小题
> 已知 $P(A)=P(B)=P(C)=1/4,P(AB)=0,P(AC)=P(BC)=1/8$，则事件 $A,B,C$ 全不发生的概率为 $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $1/2$。
> - **解析**: 因 $P(AB)=0$，故 $P(ABC)=0$。由加法公式，$P(\bar A\bar B\bar C)=1-P(A\cup B\cup C)=1-(3/4-2/8)=1/2$。

###### F22-2-2: 随机系数方程有实根的概率

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§2.3 均匀分布，p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 2 小题
> 设随机变量 $X$ 在 $(1,6)$ 上服从均匀分布，则方程 $y^2+Xy+1=0$ 有实根的概率为 $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $4/5$。
> - **解析**: 有实根等价于 $X^2-4\ge0$。由 $1<X<6$ 得 $P\{X\ge2\}=(6-2)/5=4/5$。

###### F22-2-3: 均匀变量平方的密度

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§3.4 连续型随机变量的函数及其概率密度，p.76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=92)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 3 小题
> 设随机变量 $X$ 服从 $(0,2)$ 上的均匀分布，则随机变量 $Y=X^2$ 在 $(0,4)$ 内的概率密度 $f_Y(y)=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $\dfrac1{4\sqrt y}$。
> - **解析**: 当 $0<y<4$ 时，$F_Y(y)=P\{0<X\le\sqrt y\}=\sqrt y/2$，求导得 $f_Y(y)=1/(4\sqrt y)$。

###### F22-2-4: 二项分布的二阶原点矩

> **Bo**:
>
> - 原题 @[ps-ex, p.69](attachment/ps-ex.pdf#page=69)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§4.3 二项分布，p.101](attachment/概率论与数理统计教材%28第四版%29.pdf#page=117)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 4 小题
> 设随机变量 $X$ 表示 $10$ 次独立重复射击时命中目标的次数，若每次命中目标的概率为 $0.4$，则 $X^2$ 的数学期望 $E(X^2)=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $18.4$。
> - **解析**: $X\sim B(10,0.4)$，$E(X)=4,D(X)=2.4$，故 $E(X^2)=D(X)+[E(X)]^2=18.4$。

###### F22-2-5: 抛物线区域上的条件密度

> **Bo**:
>
> - 原题 @[ps-ex, p.70](attachment/ps-ex.pdf#page=70)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§3.3 条件概率密度，p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 5 小题
> 设随机变量 $(X,Y)$ 的联合密度函数为
>
> $$
> f(x,y)=\begin{cases}\dfrac{21}4 x^2y,&x^2<y<1,\\0,&\text{其他},\end{cases}
> $$
>
> 求 $f_{Y\mid X}(y\mid x)=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: 对 $0<|x|<1$，当 $x^2<y<1$ 时为 $2y/(1-x^4)$，其余为 $0$。
> - **解析**: $f_X(x)=\int_{x^2}^1(21/4)x^2y\,dy=(21/8)x^2(1-x^4)$ $(|x|<1)$。在 $f_X(x)>0$ 处取比值 $f(x,y)/f_X(x)$。$x=0$ 时分母为零，可用连续延拓指定版本，但比值公式本身不适用。

###### F22-2-6: 统计量、无偏性与有效性

> **Bo**:
>
> - 原题 @[ps-ex, p.70](attachment/ps-ex.pdf#page=70)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**:
>
> - 教材 @[§6.1 样本与统计量，p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
> - 教材 @[§7.2 有效性，p.145](attachment/概率论与数理统计教材%28第四版%29.pdf#page=161)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 6 小题
> 设总体 $X\sim N(\mu,\sigma^2)$，其中 $\mu$ 未知，$\sigma^2$ 已知，又设 $X_1,X_2,X_3$ 是来自总体 $X$ 的一个样本，作样本函数如下
>
> 1. $\tfrac12X_1+\tfrac23X_2-\tfrac16X_3$。
> 2. $\tfrac13(X_2+2\mu)$。
> 3. $X_3$。
> 4. $\sum_{i=1}^3 X_i^2/\sigma^2$。
> 5. $\min\{X_1,X_2,X_3\}$。
>
> 这些函数中，是统计量的有 $\underline{\qquad}$，而在统计量中，是 $\mu$ 的无偏估计量的有 $\underline{\qquad}$，其中最有效的是 $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: 第 1、3、4、5 项；第 1、3 项；第 1 项。
> - **解析**: 第 2 项含未知参数 $\mu$，其余均为统计量。第 1、3 项期望均为 $\mu$。第 4 项期望为 $3(\sigma^2+\mu^2)/\sigma^2$，第 5 项期望小于 $\mu$。第 1 项方差为 $(1/4+4/9+1/36)\sigma^2=13\sigma^2/18$，小于第 3 项的方差 $\sigma^2$。

###### F22-2-7: 正态总体方差的区间估计

> **Bo**:
>
> - 原题 @[ps-ex, p.70](attachment/ps-ex.pdf#page=70)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 7 小题
> 设 $X_1,X_2,\ldots,X_n$ 是来自总体 $N(\mu,\sigma^2)$ 的一个样本，$\mu$ 未知，则参数 $\sigma^2$ 的置信水平为 $0.95$ 的置信区间是 $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: $\left[\dfrac{(n-1)S^2}{\chi^2_{0.025}(n-1)},\dfrac{(n-1)S^2}{\chi^2_{0.975}(n-1)}\right]$。
> - **解析**: 由 $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$，取两尾概率各为 $0.025$ 的分位数，对 $\sigma^2$ 解不等式即得。

###### F22-2-8: 回归斜率与截距的最小二乘估计

> **Bo**:
>
> - 原题 @[ps-ex, p.70](attachment/ps-ex.pdf#page=70)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)

*题目*：

> [!cite] 22 年真题 ∙ 第二大题 ∙ 第 8 小题
> 设 $y$ 与 $x$ 间的关系为
>
> $$
> \begin{cases}y=ax+b+\varepsilon,\\\varepsilon\sim N(\mu,\sigma^2),\end{cases}
> $$
>
> $(x_i,y_i)$，$i=1,2,\ldots,n$ 是 $(x,y)$ 的 $n$ 组观测值，则回归系数的最小二乘估计是 $\hat b=$ $\underline{\qquad}$，$\hat a=$ $\underline{\qquad}$。

*解析*：

> [!example]- 解答
> - **答案**: 按通常零均值误差约定，$\hat b=\bar y-\hat a\bar x$，$\hat a=\dfrac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2}$。
> - **解析**: 本题 $a$ 为斜率，$b$ 为截距。最小化 $\sum_i(y_i-ax_i-b)^2$ 得上述公式。若保留非零误差均值 $\mu$，则条件均值直线的截距为 $b+\mu$。已知 $\mu$ 时应再减去 $\mu$，未知时不能分别识别 $b$ 与 $\mu$。

### 三、计算题

*10 分*

###### F22-3-1: 迟到概率与交通方式的后验概率

> **Bo**:
>
> - 原题 @[ps-ex, p.70](attachment/ps-ex.pdf#page=70)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**:
>
> - 教材 @[§1.3 全概率公式，p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
> - 教材 @[§1.3 贝叶斯公式，p.19](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)

*题目*：

> [!cite] 22 年真题 ∙ 第三大题 ∙ 第 1 小题
> 有朋自远方来，他乘火车、轮船、汽车、飞机来的概率分别为 $0.3,0.2,0.1,0.4$，如果他乘火车、轮船、汽车来的话，迟到的概率分别为 $1/4,1/3,1/12$，而乘飞机则不会迟到，求
>
> 1. 他迟到的概率。
> 2. 他迟到了，他乘火车来的概率为多少？

*解析*：

> [!example]- 解答
> - **答案**: 依次为 $0.15$、$0.5$。
> - **解析**:
>
>     1. 用全概率公式，$P(\text{迟到})=0.3\times1/4+0.2\times1/3+0.1\times1/12+0.4\times0=0.15$。
>     2. 用贝叶斯公式，$P(\text{火车}\mid\text{迟到})=(0.3\times1/4)/0.15=0.5$。

### 四、计算题

*15 分*

###### F22-4-1: 三角形均匀分布的条件概率、边缘密度与和的密度

> **Bo**:
>
> - 原题 @[ps-ex, p.70](attachment/ps-ex.pdf#page=70)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**:
>
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§3.4 和的分布，p.80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96)

*题目*：

> [!cite] 22 年真题 ∙ 第四大题 ∙ 第 1 小题
> 设二维随机变量 $(X,Y)$ 的概率密度为
>
> $$
> f(x,y)=\begin{cases}1,&|y|<x,\ 0<x<1,\\0,&\text{其他}.\end{cases}
> $$
>
> 1. 计算 $P\{X>1/2\mid Y>0\}$。
> 2. 求 $X$ 与 $Y$ 的边缘概率密度。
> 3. 求 $Z=X+Y$ 的概率密度。

*解析*：

> [!example]- 解答
> - **答案**: 条件概率为 $3/4$。$f_X(x)=2x$ $(0<x<1)$，$f_Y(y)=1-|y|$ $(|y|<1)$，$f_Z(z)=1-z/2$ $(0<z<2)$，各密度在相应区间外均取 $0$。
> - **解析**:
>
>     1. 由对称性 $P\{Y>0\}=1/2$，故  
>         $$
>         P\{X>1/2\mid Y>0\}=\frac{\int_{1/2}^1dx\int_0^xdy}{1/2}=\frac34.
>         $$
>     2. $0<x<1$ 时，$f_X(x)=\int_{-x}^xdy=2x$。$|y|<1$ 时，$f_Y(y)=\int_{|y|}^1dx=1-|y|$。
>     3. 由 $|z-x|<x$ 及 $0<x<1$ 得 $0<z<2,z/2<x<1$，故 $f_Z(z)=\int_{z/2}^1dx=1-z/2$。

### 五、计算题

*10 分*

###### F22-5-1: 二项分布的通过概率与正态近似

> **Bo**:
>
> - 原题 @[ps-ex, p.71](attachment/ps-ex.pdf#page=71)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**:
>
> - 教材 @[§2.2 二项分布，p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 22 年真题 ∙ 第五大题 ∙ 第 1 小题
> 某药厂生产的某种药品，据说对某疾病的治愈率为 $80\%$。现为了检验其治愈率，任意抽取 $100$ 个此种病患进行临床试验，如果多于 $75$ 人治愈，则此药通过检验。试在以下两种情况下，分别计算此药通过检验的可能性。
>
> 1. 此药的实际治愈率为 $80\%$。
> 2. 此药的实际治愈率为 $70\%$。
>
> 注 $\Phi(1.25)=0.8944$，$\Phi(1.09)=0.8621$。

*解析*：

> [!example]- 解答
> - **答案**: 按题给正态表近似为 $0.8944$、$0.1379$。二项分布直接计算约为 $0.8686$、$0.1136$。
> - **解析**: 设治愈人数为 $X$，按独立试验计算，$X\sim B(100,p)$。采用题给分位点，不作连续性修正。
>
> 1. $p=0.8$ 时，$E(X)=80,D(X)=16$，$P\{X>75\}\approx1-\Phi(-1.25)=0.8944$。
> 2. $p=0.7$ 时，$E(X)=70,D(X)=21$，$P\{X>75\}\approx1-\Phi(1.09)=0.1379$。
>
> 因“多于 $75$ 人”从 $76$ 人起算，二项分布的精确表达式为 $\sum_{k=76}^{100}C_{100}^kp^k(1-p)^{100-k}$。

### 六、计算题

*10 分*

###### F22-6-1: 拉普拉斯分布参数的极大似然估计与无偏性

> **Bo**:
>
> - 原题 @[ps-ex, p.71](attachment/ps-ex.pdf#page=71)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**:
>
> - 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)

*题目*：

> [!cite] 22 年真题 ∙ 第六大题 ∙ 第 1 小题
> 设总体 $X$ 的密度函数为 $f(x)=\dfrac1{2\theta}e^{-|x|/\theta},-\infty<x<\infty$，$X_1,X_2,\ldots,X_n$ 是来自 $X$ 的简单随机样本，试求 $\theta$ 的极大似然估计量 $\hat\theta$，并判断 $\hat\theta$ 是否是 $\theta$ 的无偏估计。

*解析*：

> [!example]- 解答
> - **答案**: $\hat\theta=\dfrac1n\sum_{i=1}^n|X_i|$，是无偏估计量。
> - **解析**: 由样本独立同分布，$\theta>0$ 时
>
> $$
> L(\theta)=(2\theta)^{-n}\exp\left(-\frac1\theta\sum_i|x_i|\right),\qquad\frac{d\ln L}{d\theta}=-\frac n\theta+\frac1{\theta^2}\sum_i|x_i|.
> $$
>
> 令导数为零，得 $\hat\theta=\sum_i|X_i|/n$。又 $E(\hat\theta)=E|X_1|=\int_0^\infty xe^{-x/\theta}/\theta\,dx=\theta$，故无偏。

### 七、计算题

*15 分*

###### F22-7-1: 总体均值的置信区间与给定区间的置信度

> **Bo**:
>
> - 原题 @[ps-ex, p.71](attachment/ps-ex.pdf#page=71)
> - 参考答案 @[ps-ex, p.72](attachment/ps-ex.pdf#page=72)

> **To**: 教材 @[§7.3 一个正态总体参数的置信区间，p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)

*题目*：

> [!cite] 22 年真题 ∙ 第七大题 ∙ 第 1 小题
> 设总体 $X$ 服从正态分布 $N(\mu,\sigma^2)$，从总体中抽取容量为 $36$ 的一个样本，样本均值和样本方差分别为 $\bar x=3.5,s^2=4$。
>
> 1. 已知 $\sigma^2=1$，求 $\mu$ 的置信度为 $0.95$ 的置信区间。
> 2. $\sigma^2$ 未知，求 $\mu$ 的置信度为 $0.95$ 的置信区间。
> 3. 当 $\sigma^2=8$ 时，如果以 $(\bar X-1,\bar X+1)$ 作为 $\mu$ 的置信区间，求置信度。
>
> 注 $u_{0.025}=1.96,t_{0.025}(35)=2.0301,t_{0.025}(36)=2.0281,\Phi(2.121)=0.983$。

*解析*：

> [!example]- 解答
> - **答案**: 依次为 $[3.1733,3.8267]$、$[2.8233,4.1767]$、$0.966$ (约)。
> - **解析**:
>
>     1. 已知方差，区间端点为 $\bar x\pm u_{0.025}\sigma/\sqrt n=3.5\pm1.96/6$。
>     2. 未知方差，区间端点为 $\bar x\pm t_{0.025}(35)s/\sqrt n=3.5\pm2.0301\times2/6$。
>     3. 令 $u_{\alpha/2}\sqrt8/6=1$，得 $u_{\alpha/2}\approx2.121$，置信度为 $2\Phi(2.121)-1\approx0.966$。

---

## 2021-2022 期末真题

### 一、单项选择题

*共 40 分，每题 4 分*

###### F21-1-1: 条件概率与事件独立性

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§1.3 条件概率，p.15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=31)
> - 教材 @[§1.4 事件的独立性，p.22](attachment/概率论与数理统计教材%28第四版%29.pdf#page=38)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 1 小题
> 设 $P(A)=0.8,P(B)=0.7,P(A\mid B)=0.8$，则下面结论正确的是 (　)。  
> (A) 事件 $A$ 与 $B$ 相互独立　(B) 事件 $A$ 与 $B$ 互不相容  
> (C) $A\subset B$　(D) $P(A\cup B)=P(A)+P(B)$

*解析*：

> [!example]- 解答
> - **答案**: A。
> - **解析**: $P(A\mid B)=P(A)$，且 $P(B)>0$，故 $P(AB)=P(A)P(B)=0.56$，事件 $A$ 与 $B$ 相互独立。

###### F21-1-2: 线性变换的概率密度

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§3.4 单调函数的密度变换公式，p.78](attachment/概率论与数理统计教材%28第四版%29.pdf#page=94)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 2 小题
> 设随机变量 $X$ 的概率密度函数为 $f(x)$，$Y=2X+3$，则 $Y$ 的概率密度函数为 (　)。  
> (A) $-\frac12 f\left(\frac{y-3}2\right)$　(B) $\frac12 f\left(\frac{y-3}2\right)$  
> (C) $-\frac12 f\left(\frac{y+3}2\right)$　(D) $\frac12 f\left(\frac{y+3}2\right)$

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: 由 $y=2x+3$ 得 $x=(y-3)/2$，从而
>
> $$
> f_Y(y)=f\left(\frac{y-3}{2}\right)\left|\frac{dx}{dy}\right|=\frac12 f\left(\frac{y-3}{2}\right).
> $$

###### F21-1-3: 零概率事件与相关系数

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§4.4 相关系数，p.105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 3 小题
> 下列说法正确的是 (　)。  
> (A) 若 $\rho_{XY}=0$，则 $X,Y$ 相互独立。  
> (B) 若 $P\{X\le3\}=0$，则 $\{X\le3\}$ 为不可能事件。  
> (C) 频率是事件发生可能性大小的客观度量。  
> (D) 若 $\rho_{XY}=1$，则 $X,Y$ 正相关。

*解析*：

> [!example]- 解答
> - **答案**: D。
> - **解析**: 不相关未必独立，概率为零的事件未必是不可能事件。概率是事件发生可能性大小的客观度量。$\rho_{XY}=1$ 时，$X,Y$ 完全正相关。

###### F21-1-4: 命中次数的二阶原点矩

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§4.3 二项分布，p.101](attachment/概率论与数理统计教材%28第四版%29.pdf#page=117)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 4 小题
> 设随机变量 $X$ 表示 $100$ 次重复独立射击命中目标的次数，且每次射击命中目标的概率为 $0.1$，则 $E(X^2)=$ (　)。  
> (A) $10$　(B) $9$　(C) $109$　(D) $100$

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: $X\sim B(100,0.1)$，故 $EX=10$，$DX=9$，$E(X^2)=DX+(EX)^2=109$。

###### F21-1-5: 正态边缘分布与独立正态变量之和

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§3.1 二维正态分布，p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
> - 教材 @[§3.4 正态分布的可加性，p.81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=97)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 5 小题
> 设随机变量 $X$ 和 $Y$ 都服从正态分布，则 (　)。  
> (A) $X+Y$ 一定服从正态分布。  
> (B) $(X,Y)$ 不一定服从二维正态分布。  
> (C) $X$ 与 $Y$ 相互独立等价于不相关。  
> (D) 若 $X$ 和 $Y$ 相互独立，则函数 $f(X+Y)$ 服从正态分布。

*解析*：

> [!example]- 解答
> - **答案**: B。
> - **解析**: 设 $X\sim N(0,1)$，$S$ 与 $X$ 独立且等可能取 $1,-1$，令 $Y=SX$。则 $Y\sim N(0,1)$，$E(XY)=0$，而 $|Y|=|X|$，两者不独立。$X+Y$ 以 $1/2$ 的概率为零，又不恒为零，故不是正态变量，$(X,Y)$ 也不服从二维正态分布。  
> 若 $X,Y$ 相互独立，则 $X+Y$ 服从正态分布，但 $f(X+Y)$ 未必服从正态分布。例如取 $f(t)=t^2$，则 $(X+Y)^2$ 非负且不恒为常数。

###### F21-1-6: 分布的可加性

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§3.4 和的分布，p.80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96)
> - 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 6 小题
> 下列分布类型不具备可加性的是 (　)。  
> (A) 正态分布　(B) 卡方分布　(C) 均匀分布　(D) 泊松分布

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: 两个独立的 $U(0,1)$ 随机变量之和在 $(0,1)$ 上的密度为 $x$，在 $(1,2)$ 上为 $2-x$，不服从均匀分布。

###### F21-1-7: 均匀分布上端点的最大似然估计

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§7.1 极大似然估计法，p.141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 7 小题
> 设总体 $X$ 服从区间 $[5,\theta]$ 上的均匀分布，$X_1,X_2,\ldots,X_n$ 为来自总体 $X$ 的样本，则参数 $\theta$ 的最大似然估计量为 (　)。  
> (A) $2\bar X-5$　(B) $5-2\bar X$　(C) $\max_{1\le i\le n}\{X_i\}$　(D) $\min_{1\le i\le n}\{X_i\}$

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: 对来自该总体的样本，在 $\theta\ge\max_i x_i$ 时，$L(\theta)=(\theta-5)^{-n}$ 随 $\theta$ 单调递减，故取 $\hat\theta=\max_i X_i$。

###### F21-1-8: 总体方差的无偏估计

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§6.2 抽样分布定理，p.133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=149)
> - 教材 @[§7.2 无偏性，p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 8 小题
> 设 $X_1,X_2,\ldots,X_n$ $(n\ge2)$ 为来自总体 $X\sim N(\mu,\sigma^2)$ 的样本，$\bar X$ 为样本均值，则下列哪个统计量是总体方差的无偏估计量 (　)。  
> (A) $\frac1n\sum_{i=1}^n(X_i-\bar X)^2$　(B) $\frac1{n-1}\sum_{i=1}^n(X_i-\mu)^2$  
> (C) 上述两者都是　(D) 上述两者都不是

*解析*：

> [!example]- 解答
> - **答案**: D。
> - **解析**: (A) 的期望为 $\frac{n-1}n\sigma^2$，(B) 的期望为 $\frac n{n-1}\sigma^2$，均不等于 $\sigma^2$。若 $\mu$ 未知，(B) 还含有未知参数。

###### F21-1-9: 第一类错误

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§8.1 接受域、拒绝域与两类错误，p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 9 小题
> 在假设检验中，设 $H_0$ 为原假设，犯第一类错误的情况是 (　)。  
> (A) $H_0$ 为真，接受 $H_0$　(B) $H_0$ 不真，接受 $H_0$  
> (C) $H_0$ 为真，拒绝 $H_0$　(D) $H_0$ 不真，拒绝 $H_0$

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: 原假设为真而拒绝原假设，称为犯第一类错误。

###### F21-1-10: 正态样本构造的统计量

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§6.2 三个重要分布，p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)

*题目*：

> [!cite] 21 年真题 ∙ 第一大题 ∙ 第 10 小题
> 设 $X_1,X_2,\ldots,X_{10}$ 是来自总体 $X\sim N(0,3^2)$ 的样本，则 $\dfrac{3X_{10}}{\sqrt{X_1^2+\cdots+X_9^2}}$ 服从 (　)。  
> (A) $N(0,1)$　(B) $t(3)$　(C) $t(9)$　(D) $F(1,9)$

*解析*：

> [!example]- 解答
> - **答案**: C。
> - **解析**: $Z=X_{10}/3\sim N(0,1)$，$V=\sum_{i=1}^9(X_i/3)^2\sim\chi^2(9)$，且 $Z$ 与 $V$ 独立，故
>
> $$
> \frac{3X_{10}}{\sqrt{X_1^2+\cdots+X_9^2}}=\frac{Z}{\sqrt{V/9}}\sim t(9).
> $$

### 二、计算题

*10 分*

###### F21-2-1: 两河泛滥的并事件与条件概率

> **Bo**:
>
> - 原题 @[ps-ex, p.73](attachment/ps-ex.pdf#page=73)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§1.2 加法公式，p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)
> - 教材 @[§1.3 条件概率，p.15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=31)

*题目*：

> [!cite] 21 年真题 ∙ 第二大题 ∙ 第 1 小题
> 假设某地区位于甲、乙两河流的汇合处，当任一河流泛滥时，该地区即遭受水灾。设某时期内甲河流泛滥的概率为 $0.1$，乙河流泛滥的概率为 $0.2$，当甲河流泛滥时，乙河流泛滥的概率为 $0.3$，试求：
>
> 1. 该时期内这个地区遭受水灾的概率。
> 2. 当乙河流泛滥时，甲河流泛滥的概率。

*解析*：

> [!example]- 解答
> - **答案**:
>
>     1. $0.27$。
>     2. $0.15$。
> - **解析**: 设 $A,B$ 分别表示甲、乙河流泛滥，则 $P(AB)=P(A)P(B\mid A)=0.03$。
>
> 1. $P(A\cup B)=P(A)+P(B)-P(AB)=0.1+0.2-0.03=0.27$。
> 2. $P(A\mid B)=P(AB)/P(B)=0.03/0.2=0.15$。

### 三、计算题

*10 分*

###### F21-3-1: 边缘概率密度、独立性与三角形区域的概率

> **Bo**:
>
> - 原题 @[ps-ex, p.74](attachment/ps-ex.pdf#page=74)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§3.1 区域概率与边缘概率密度，p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
> - 教材 @[§3.2 连续型随机变量独立的充要条件，p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)

*题目*：

> [!cite] 21 年真题 ∙ 第三大题 ∙ 第 1 小题
> 设 $(X,Y)$ 的联合概率密度为
>
> $$
> f(x,y)=\begin{cases}4(1-x)y,&0<x<1,\ 0<y<1,\\0,&\text{其他}.\end{cases}
> $$
>
> 1. 求 $X$ 和 $Y$ 的边缘概率密度。
> 2. 判断 $X$ 与 $Y$ 是否相互独立。
> 3. 求 $P\{X+Y\le1\}$。

*解析*：

> [!example]- 解答
> - **答案**:
>
>     1. $f_X(x)=2(1-x)$ $(0<x<1)$，$f_Y(y)=2y$ $(0<y<1)$，相应区间外均为 $0$。
>     2. 相互独立。
>     3. $1/2$。
> - **解析**:
>
>     1. 当 $0<x<1$ 时，$f_X(x)=\int_0^1 4(1-x)y\,dy=2(1-x)$。当 $0<y<1$ 时，$f_Y(y)=\int_0^1 4(1-x)y\,dx=2y$。
>     2. 对一切 $x,y$ 有 $f(x,y)=f_X(x)f_Y(y)$，故 $X$ 与 $Y$ 相互独立。
>     3. 在单位正方形内取直线 $x+y=1$ 下方的区域，  
>         $$
>         P\{X+Y\le1\}=\int_0^1\!\int_0^{1-x}4(1-x)y\,dy\,dx=2\int_0^1(1-x)^3\,dx=\frac12.
>         $$

### 四、计算题

*10 分*

###### F21-4-1: 设备保换期与净盈利的数学期望

> **Bo**:
>
> - 原题 @[ps-ex, p.74](attachment/ps-ex.pdf#page=74)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§2.3 指数分布与无后效性，p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
> - 教材 @[§4.1 随机变量的数学期望，p.93](attachment/概率论与数理统计教材%28第四版%29.pdf#page=109)

*题目*：

> [!cite] 21 年真题 ∙ 第四大题 ∙ 第 1 小题
> 设一工厂生产某种设备，其寿命 $X$ (单位：年) 的概率密度函数为
>
> $$
> f(x)=\begin{cases}\frac14 e^{-x/4},&x>0,\\0,&\text{其他}.\end{cases}
> $$
>
> 工厂规定，出售的设备若在售出一年内损坏可以调换。若一台设备无需调换，厂方净盈利 $100$ 元，若调换一台设备则净亏损 $200$ 元，试求厂方出售一台设备净盈利的数学期望。

*解析*：

> [!example]- 解答
> - **答案**: $300e^{-1/4}-200\approx33.64$ 元。
> - **解析**: 设净盈利为 $Y$，则 $P\{Y=100\}=P\{X>1\}=e^{-1/4}$，$P\{Y=-200\}=1-e^{-1/4}$。所以
>
> $$
> EY=100e^{-1/4}-200(1-e^{-1/4})=300e^{-1/4}-200.
> $$

### 五、计算题

*10 分*

###### F21-5-1: 千户居民每日总用电量的正态近似

> **Bo**:
>
> - 原题 @[ps-ex, p.74](attachment/ps-ex.pdf#page=74)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§4.3 泊松、均匀与指数分布，p.102](attachment/概率论与数理统计教材%28第四版%29.pdf#page=118)
> - 教材 @[§5.3 中心极限定理，p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)

*题目*：

> [!cite] 21 年真题 ∙ 第五大题 ∙ 第 1 小题
> 设供电站供应某地区 $1000$ 户居民用电，各户用电情况相互独立。已知每户每日用电量 (单位：度) 服从 $[0,20]$ 上的均匀分布，利用中心极限定理求这 $1000$ 户居民每日用电量超过 $10100$ 度的概率。(所求概率用标准正态分布函数 $\Phi(x)$ 表示)

*解析*：

> [!example]- 解答
> - **答案**: 约为 $1-\Phi(\sqrt{3/10})$。
> - **解析**: 设第 $i$ 户每日用电量为 $X_i$，则 $EX_i=10$，$DX_i=20^2/12=100/3$。由中心极限定理得
>
> $$
> P\left\{\sum_{i=1}^{1000}X_i>10100\right\}\approx1-\Phi\left(\frac{10100-10000}{\sqrt{1000\times100/3}}\right)=1-\Phi\left(\sqrt{\frac3{10}}\right).
> $$

### 六、计算题

*10 分*

###### F21-6-1: 考试平均成绩的双侧检验

> **Bo**:
>
> - 原题 @[ps-ex, p.75](attachment/ps-ex.pdf#page=75)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**: 教材 @[§8.2 单个正态总体均值的检验，p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)

*题目*：

> [!cite] 21 年真题 ∙ 第六大题 ∙ 第 1 小题
> 设某次考试的学生的成绩 $X$ 服从正态分布，现从中随机抽取 $36$ 位考生的成绩，算得平均值为 $66.5$ 分，样本标准差为 $15$ 分，问在显著性水平 $\alpha=0.05$ 下，是否可以认为这次考试全体考生的平均成绩为 $70$ 分？(参考数据 $t_{0.025}(35)=2.0301$。)

*解析*：

> [!example]- 解答
> - **答案**: 在显著性水平 $0.05$ 下，不拒绝 $H_0:\mu=70$。
> - **解析**: 检验 $H_0:\mu=70$，$H_1:\mu\ne70$。总体方差未知，取统计量 $T=(\bar X-70)/(S/\sqrt n)$。在 $H_0$ 下，$T\sim t(35)$，其观察值为
>
> $$
> t=\frac{66.5-70}{15/\sqrt{36}}=-1.4.
> $$
>
> 由于 $|t|=1.4<2.0301$，没有充分理由认为全体考生的平均成绩与 $70$ 分有显著差异。

### 七、计算题

*10 分*

###### F21-7-1: 产量与总成本的线性回归及显著性检验

> **Bo**:
>
> - 原题 @[ps-ex, p.75](attachment/ps-ex.pdf#page=75)
> - 参考答案 @[ps-ex, p.76](attachment/ps-ex.pdf#page=76)

> **To**:
>
> - 教材 @[§9.2 一元线性回归的参数估计，p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
> - 教材 @[§9.2 一元线性回归的显著性检验，p.189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)

*题目*：

> [!cite] 21 年真题 ∙ 第七大题 ∙ 第 1 小题
> 一个工厂为研究每月产品的总成本 $Y$ (单位：千元) 与该月产量 $X$ (单位：千件) 之间的相互关系，抽样取得了 $10$ 组数据，计算得：
>
> $$
> \begin{aligned}\sum_{i=1}^{10}x_i&=777,\quad\sum_{i=1}^{10}y_i=1657,\\\sum_{i=1}^{10}x_i^2&=70903,\quad\sum_{i=1}^{10}y_i^2=277119,\quad\sum_{i=1}^{10}x_iy_i=132938.\end{aligned}
> $$
>
> 1. 求 $Y$ 关于 $X$ 的一元经验线性回归方程。
> 2. 求随机误差的方差 $\sigma^2$ 的无偏估计值。
> 3. 检验 $X$ 与 $Y$ 的线性相关关系是否显著 $(\alpha=0.01)$？($R_{0.01}(8)=0.765,R_{0.01}(9)=0.735$。)

*解析*：

> [!example]- 解答
> - **答案**:
>
>     1. $\hat y\approx134.7893+0.39782x$。
>     2. $\hat\sigma^2\approx110.9483$。
>     3. 线性相关关系显著。
> - **解析**:
>
>     1. $\bar x=77.7$，$\bar y=165.7$，计算得  
>         $$
>         \begin{aligned}L_{xx}&=70903-777^2/10=10530.1,\\L_{yy}&=277119-1657^2/10=2554.1,\\L_{xy}&=132938-777\times1657/10=4189.1.\end{aligned}
>         $$
>         所以 $\hat b=L_{xy}/L_{xx}\approx0.39782$，$\hat a=\bar y-\hat b\bar x\approx134.7893$。
>     2. 随机误差方差的无偏估计值为  
>         $$
>         \hat\sigma^2=\frac{L_{yy}-L_{xy}^2/L_{xx}}{10-2}\approx110.9483.
>         $$
>     3. 检验 $H_0:\rho=0$，$H_1:\rho\ne0$。由于  
>         $$
>         r=\frac{L_{xy}}{\sqrt{L_{xx}L_{yy}}}\approx0.8078>R_{0.01}(8)=0.765,
>         $$
>         故拒绝 $H_0$，认为 $X$ 与 $Y$ 的线性相关关系显著。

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
| @[[#E1-7 交、并事件的概率排序与取等条件:\|E1-7]]   | 补全三个等号的充要条件，依次为 $P(A\bar B)=0$、$P(\bar A B)=0$、$P(AB)=0$ | "只列出 $AB=A$、$A\cup B=A$、$A,B$ 互不相容等充分条件" @[p.27](attachment/ps-ex.pdf#page=27) | 🟡  |
| @[[#E1-9 三个事件全不发生的概率:\|E1-9]]       | 全不发生应写成 $\bar A\bar B\bar C=\overline{A\cup B\cup C}$    | "$P(\overline{ABC})$" @[p.27](attachment/ps-ex.pdf#page=27)                    | 🔴  |
| @[[#E1-11 三次内拨对电话号码末位:\|E1-11]]     | 前两次均未接通应写成 $\bar A_1\bar A_2$                            | "$\overline{A_1A_2}$" @[p.28](attachment/ps-ex.pdf#page=28)                    | 🔴  |
| @[[#E1-12 至少一封信放对的概率*:\|E1-12]]     | 错排数展开式中 $k=3$ 的项为 $-1/3!$                                | "$-1/3$" @[p.28](attachment/ps-ex.pdf#page=28)                                 | 🔴  |
| @[[#E1-17 由命中数求坠毁概率与反推命中数:\|E1-17]] | $P(B_1\mid A)=0.072/0.444=6/37\approx0.162$              | "$P(B_1\mid A)=0.164$" @[p.29](attachment/ps-ex.pdf#page=29)                   | 🔴  |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E1-1 随机试验的样本空间:\|E1-1]] | 补充各样本空间的列举依据 | 原文无解析 | $\varnothing$ | 🟢 |
| @[[#E1-2 用交、并、补表示事件:\|E1-2]] | 补充事件运算的含义 | 原文只列事件表达式 | $\varnothing$ | 🟢 |
| @[[#E1-3 乘客下车的站点分配:\|E1-3]] | 题首补“一”字 | 补全量词前的数词 | "辆公共汽车出发前" @[p.2](attachment/ps-ex.pdf#page=2) | 🟢 |
| @[[#E1-4 按等级不放回抽取元件:\|E1-4]] | 补充组合计数过程 | 原文只列算式 | $\varnothing$ | 🟢 |
| @[[#E1-11 三次内拨对电话号码末位:\|E1-11]] | 说明拨错后不再重复试拨 | 原题未说明，按解答的分母依次递减理解 | "$1/5,1/4,1/3$" @[p.28](attachment/ps-ex.pdf#page=28) | 🟡 |
| @[[#E1-17 由命中数求坠毁概率与反推命中数:\|E1-17]] | 沿用解答中各次命中相互独立的假设 | 计算各命中数的概率需要这一假设 | "假定三发导弹击中飞机是相互独立的" @[p.29](attachment/ps-ex.pdf#page=29) | 🟡 |
| @[[#E1-19 两孩家庭中的条件概率与星期二信息*:\|E1-19]] | 将条件解释为“至少有一个”，按孩子性别及出生星期相互独立、星期等可能计算 | 区分已知存在与指定某个孩子两种信息 | "其中有一个男孩、有一个出生在星期二的男孩" @[p.5](attachment/ps-ex.pdf#page=5)、@[p.29](attachment/ps-ex.pdf#page=29) | 🔴 |

### 第二章 随机变量的分布

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E2-1 分布函数的和与积:\|E2-1]] | 用正无穷处极限为 $2$ 排除分布函数，乘积的单调性还用到了非负性 | "$0\le F_1(x)+F_2(x)\le2$ 或极限为 $2$" @[p.30](attachment/ps-ex.pdf#page=30) | 🟡 |
| @[[#E2-7 购买商品的顾客人数的分布:\|E2-7]] | 统一使用题面的购买概率 $p$，保留解答中的泊松参数 $\lambda p$ | "答案页题干用 $\rho$，推导用 $p$" @[p.6](attachment/ps-ex.pdf#page=6)、@[p.31](attachment/ps-ex.pdf#page=31) | 🟢 |
| @[[#E2-10 由概率密度求分布函数与中位数:\|E2-10]] | 按原题补全密度的取值区间 $0\le x\le1$ | "答案页题干上界前漏印不等号" @[p.7](attachment/ps-ex.pdf#page=7)、@[p.32](attachment/ps-ex.pdf#page=32) | 🟢 |
| @[[#E2-11 分布函数在原点有跳跃的随机变量:\|E2-11]] | 断点处应为 $F(0-)=0$、$F(0+)=1/2$，用 $(0,1)$ 上无点质量而总概率为 $1/2$ 说明非离散性 | "$F(x-0)=0,F(x+0)=1/2$，$X$ 可取 $(0,1)$ 任意值" @[p.33](attachment/ps-ex.pdf#page=33) | 🟡 |
| @[[#E2-13 电子信号出现时间的条件概率:\|E2-13]] | 改为 $x\ge T$ 时 $F(x)=1$，包含端点 $T$ | "$0,\ T<x$" @[p.33](attachment/ps-ex.pdf#page=33) | 🔴 |
| @[[#E2-15 电源电压与元件损坏的概率:\|E2-15]] | 三事件为 $A_1,A_2,A_3$，用未舍入值计算得 $P(B)\approx0.06413$，后验概率约为 $0.3303,0.0090,0.6607$ | "划分下标重复，损坏概率 $0.0642$，后验概率 $0.3301,0.0090,0.6601$" @[p.33](attachment/ps-ex.pdf#page=33)、@[p.34](attachment/ps-ex.pdf#page=34) | 🟡 |
| @[[#E2-19 由电子管寿命的可靠性要求确定标准差:\|E2-19]] | $\Phi^{-1}(0.96)\approx1.750686$，$\sigma$ 上限约为 $228.48$ 小时 | "$400/\sigma\ge1.755$，$\sigma\le228.57$" @[p.34](attachment/ps-ex.pdf#page=34) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E2-2 取得合格晶体管前的不合格品数:\|E2-2]] | 删除重复的“个”，保留分布函数并用分数列出各项 | 原题要求两项，答案页题干只问分布律，表中小数经过舍入 | "有个 $9$ 个合格品，求……分布律" @[p.5](attachment/ps-ex.pdf#page=5)、@[p.30](attachment/ps-ex.pdf#page=30) | 🟢 |
| @[[#E2-3 成功次数、失败次数与首次成功的试验次数:\|E2-3]] | 补充二项、负二项及几何分布的计数依据 | 原文只列分布律及名称 | $\varnothing$ @[p.31](attachment/ps-ex.pdf#page=31) | 🟡 |
| @[[#E2-4 放回与不放回抽样的次品数:\|E2-4]] | 补充放回与不放回两种取法的计数 | 原文只列分布律 | $\varnothing$ @[p.31](attachment/ps-ex.pdf#page=31) | 🟢 |
| @[[#E2-5 至少三例患者出现副作用的概率:\|E2-5]] | 补充二项分布结果 $0.2693$，保留泊松近似 $0.2694$ | 沿用各患者反应相互独立的假设，区分原分布与近似分布 | "近似服从泊松分布 $P(1.8)$" @[p.31](attachment/ps-ex.pdf#page=31) | 🟡 |
| @[[#E2-6 一个周期内放射出的粒子数:\|E2-6]] | 分列 $P\{X>1\}\approx0.3005$ 与 $P\{X\ge1\}=2/3$ | “以上”是否包含端点会改变结果 | "一个以上，解答计算 $P\{k>1\}$" @[p.6](attachment/ps-ex.pdf#page=6)、@[p.31](attachment/ps-ex.pdf#page=31) | 🔴 |
| @[[#E2-9 弹着点的距离分布与整批接受概率:\|E2-9]] | 按归一性核对分母为 $1-e^{-9}$，明确五次试射相互独立 | 分母处有水印，五发全中用独立性计算 | "$Y\sim B(5,(1-e^{-4})/(1-e^{-9}))$" @[p.32](attachment/ps-ex.pdf#page=32) | 🟡 |
| @[[#E2-10 由概率密度求分布函数与中位数:\|E2-10]] | 补充分布函数在 $(0,1)$ 上严格递增 | 说明中位数唯一 | "$F(b)=0.5\Rightarrow b=0.5$" @[p.32](attachment/ps-ex.pdf#page=32) | 🟡 |
| @[[#E2-13 电子信号出现时间的条件概率:\|E2-13]] | 明确信号在 $(0,T)$ 上均匀出现 | “随机出现”未单独指定分布，沿用解答的模型 | "在 $(0,T)$ 上服从均匀分布" @[p.33](attachment/ps-ex.pdf#page=33) | 🟡 |
| @[[#E2-14 两台电子仪器寿命的比较:\|E2-14]] | 用 $2/3$ 和 $1/3$ 直接计算得 $0.2525$、$0.3694$，仍选第二台 | 避免先舍入标准化值 | "$0.67,0.33$ 对应 $0.2514,0.3707$" @[p.33](attachment/ps-ex.pdf#page=33) | 🟡 |
| @[[#E2-16 测量误差超限次数的泊松近似:\|E2-16]] | 补充二项分布结果 $0.8817$，保留泊松近似 $0.8753$ | 原题同时要求两种结果 | "$Y\sim B(100,0.05)$，近似服从参数为 $5$ 的泊松分布" @[p.7](attachment/ps-ex.pdf#page=7)、@[p.34](attachment/ps-ex.pdf#page=34) | 🔴 |
| @[[#E2-18 相继两次故障之间的时间间隔:\|E2-18]] | 明确按齐次泊松过程建模 | 从故障发生时刻重新计时，沿用解答的过程假设 | "$F_T(t)=1-P\{N(t)=0\}$，$t\ge0$" @[p.34](attachment/ps-ex.pdf#page=34) | 🟡 |
| @[[#E2-19 由电子管寿命的可靠性要求确定标准差:\|E2-19]] | 补充恰好达到 $0.96$ 时取上限 | 区分等于与不低于指标 | "概率达到 $0.96$" @[p.34](attachment/ps-ex.pdf#page=34) | 🟡 |

### 第三章 多维随机变量

*勘误表*：

| 题目                                    | 更正                                                                                               | 相关原文                                                                                                                                                                                                    | 重要性 |
| ------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- |
| @[[#E3-4 抛物线区域上的联合概率密度:\|E3-4]]       | 内层积分上下限为 $x^2$ 到 $1$ 或 $x$ 时，微分次序为 $dy\,dx$                                                      | "$\int_{-1}^1\int_{x^2}^1Cx^2y\,dx\,dy$" @[p.35](attachment/ps-ex.pdf#page=35)                                                                                                                 | 🔴  |
| @[[#E3-5 矩形区域的概率与联合分布函数:\|E3-5]]      | 按原题保留闭区间，先对 $y$ 从 $0$ 到 $2$ 积分，再对 $x$ 从 $0$ 到 $1$ 积分                                             | "$0<X\le1,0<Y<2$，积分次序写成 $dx\,dy$" @[p.36](attachment/ps-ex.pdf#page=36)                                                                                                                        | 🔴  |
| @[[#E3-8 由独立性确定联合分布律中的参数:\|E3-8]]     | 第二个方程左端为 $\beta$，用题面的 $\alpha,\beta$ 代替 $a,b$                                                    | "$a=(1/3+a+b)(1/18+b)$" @[p.36](attachment/ps-ex.pdf#page=36)                                                                                                                                  | 🔴  |
| @[[#E3-9 三角形区域上的边缘密度与独立性:\|E3-9]]     | 求 $f_Y(y)$ 应对 $x$ 积分，以 $0<y<x<1$ 为反例说明不独立                                                        | "$\int_0^y8xy\,dy$" @[p.36](attachment/ps-ex.pdf#page=36)                                                                                                                                      | 🔴  |
| @[[#E3-11 正方形上的均匀分布与条件概率:\|E3-11]]    | 补上 $x=0$，此时条件分布为 $U(-1,1)$                                                                       | "只列 $-1<x<0$ 和 $0<x<1$" @[p.37](attachment/ps-ex.pdf#page=37)                                                                                                                                  | 🟡  |
| @[[#E3-12 由边缘密度和条件分布求联合密度:\|E3-12]]   | 边缘密度的自变量统一为 $x$                                                                                  | "$f_X(z)=2x,\ 0<x<1$" @[p.10](attachment/ps-ex.pdf#page=10)、@[p.37](attachment/ps-ex.pdf#page=37)                                                                                     | 🟢  |
| @[[#E3-15 两个独立标准正态变量之和的区间概率:\|E3-15]] | 区间概率应为 $F_Z(2\sqrt2)-F_Z(-\sqrt2)$，标准化后积分为 $\int_{-1}^2 e^{-u^2/2}/\sqrt{2\pi}\,du\approx0.8186$ | "$F_Z(z)$，$\int_{-1}^2 e^{-x^2}\,dx$，查表值 $0.8185$" @[p.38](attachment/ps-ex.pdf#page=38)                                                                                                       | 🔴  |
| @[[#E3-16 正态变量的指数与绝对值的概率密度:\|E3-16]]  | 反函数变换公式中应代入 $X$ 的密度 $f_X[h(y)]$                                                                  | "$f_Y[h(y)]$" @[p.38](attachment/ps-ex.pdf#page=38)                                                                                                                                            | 🔴  |
| @[[#E3-18 半波整流后的电压振幅:\|E3-18]]        | 按标准正态分布取 $\sigma=1$，只在 $y>0$ 上写连续部分的密度                                                           | "积分中保留了未定义的 $\sigma$" @[p.39](attachment/ps-ex.pdf#page=39)                                                                                                                                    | 🟡  |
| @[[#E3-20 独立泊松变量的和与给定和的条件分布:\|E3-20]] | 删去多余的“型”，分布符号用于条件随机变量。第二个泊松概率为 $P\{Y=l\}$，条件概率的分母为 $P\{X+Y=n\}$                                  | "型 $\lambda_2$，$P\{X=k\mid X+Y=n\}\sim B(n,p)$，$P\{X=l\}$，分母 $P\{X=k\}$" @[p.11](attachment/ps-ex.pdf#page=11)、@[p.39](attachment/ps-ex.pdf#page=39)                                  | 🔴  |
| @[[#E3-23 正态边缘分布、条件密度与独立性:\|E3-23]]   | 题面正指数使积分发散。按负指数解题时，以 $f_{Y\mid X}(y\mid x)\ne f_Y(y)$ 在原点附近成立判定不独立                               | "首项 $e^{(x^2+y^2)/2}/(2\pi)$，另证写作 $f_{Y\mid X}(y)=f_Y(x)$" @[p.12](attachment/ps-ex.pdf#page=12)、@[p.40](attachment/ps-ex.pdf#page=40)、@[p.41](attachment/ps-ex.pdf#page=41) | 🔴  |

*补充表*：

| 题目                                           | 改动                                                    | 理由                    | 相关原文                                                                                                                          | 重要性 |
| -------------------------------------------- | ----------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --- |
| @[[#E3-2 两次取球的联合分布律与边缘分布律:\|E3-2]]           | 说明按不放回取球计算，并说明边缘分布的求和方向                               | 题面未明说是否放回             | "$p_{12}=(1/4)(2/3)$" @[p.35](attachment/ps-ex.pdf#page=35)                                                          | 🔴  |
| @[[#E3-3 由联合分布律求联合分布函数:\|E3-3]]              | 补充分段累加示例                                              | 原文直接列出联合分布函数          | "$5/12,\ x\ge2,-1\le y<0$" @[p.35](attachment/ps-ex.pdf#page=35)                                                     | 🟢  |
| @[[#E3-4 抛物线区域上的联合概率密度:\|E3-4]]              | 保留第 3 问并列出积分                                          | 答案页重述题干只列前两问，解答含第 3 问 | "$P\{1/4\le Y\le1\}$" @[p.9](attachment/ps-ex.pdf#page=9)、@[p.35](attachment/ps-ex.pdf#page=35)             | 🟢  |
| @[[#E3-6 两人乘同一辆公交车的概率:\|E3-6]]               | 以相同或相邻时段解释“最多等一辆车”                                    | 说明所减的六个小正方形从何而来       | "$1-6/16=5/8$" @[p.36](attachment/ps-ex.pdf#page=36)                                                                 | 🟡  |
| @[[#E3-8 由独立性确定联合分布律中的参数:\|E3-8]]            | 补充归一性及代回验证                                            | 验证所得参数满足全部独立性条件       | "以上两式联立得" @[p.36](attachment/ps-ex.pdf#page=36)                                                                      | 🟡  |
| @[[#E3-11 正方形上的均匀分布与条件概率:\|E3-11]]           | 用 $\lvert x\rvert+\lvert y\rvert\le1$ 代替示意图，合并正、负两段密度 | 统一表示竖直截线长度及三角形面积      | "正方形区域 $D$ 的示意图" @[p.37](attachment/ps-ex.pdf#page=37)                                                               | 🟢  |
| @[[#E3-14 离散型随机变量的线性变换与余弦变换:\|E3-14]]        | 补充逐项代入的步骤                                             | 原文只给分布表               | $\varnothing$ @[p.38](attachment/ps-ex.pdf#page=38)                                                                  | 🟢  |
| @[[#E3-15 两个独立标准正态变量之和的区间概率:\|E3-15]]        | 补充 $f=f_Xf_Y$ 的验证                                     | 说明使用独立正态变量可加性的依据      | "由正态分布知 $Z\sim N(0,2)$" @[p.38](attachment/ps-ex.pdf#page=38)                                                        | 🟡  |
| @[[#E3-19 指数变量截断后的分布函数与类型:\|E3-19]]          | 补充 $P\{Y=2\}=e^{-2\lambda}$ 和连续部分的范围                  | 说明两种分布成分              | "$F_Y(y)$ 在 $y=2$ 处不连续" @[p.39](attachment/ps-ex.pdf#page=39)                                                        | 🟡  |
| @[[#E3-23 正态边缘分布、条件密度与独立性:\|E3-23]]          | 保留题面并另列负指数情形，补证非负性、归一性及联合分布非正态                        | 解释为何可作密度，并说明逆命题不成立    | "$n$ 维正态随机变量的每一分量均服从正态分布，反之不成立" @[p.40](attachment/ps-ex.pdf#page=40)、@[p.41](attachment/ps-ex.pdf#page=41) | 🔴  |
| @[[#E3-24 两个独立指数变量的最小值与最大值的联合分布函数*:\|E3-24]] | 直接定义 $B$ 为两个变量均大于 $y_1$，分三种情形计算                       | 便于核对取补与相减的方向          | "$P(A\overline B)=P(A)-P(AB)$" @[p.41](attachment/ps-ex.pdf#page=41)                                                 | 🟢  |

### 第四章 随机变量的数字特征

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E4-12 机场送客汽车的平均停车次数:\|E4-12]] | 将 $A_j$ 定义为第 $j$ 位乘客在第 $i$ 站下车，$i=1,\ldots,10$，$j=1,\ldots,20$。这样才可将无人下车的概率写为乘积 | "$A_j$ 写成“在第 $i$ 站有 $j$ 个乘客下车”，不同人数对应的事件互斥" @[p.43](attachment/ps-ex.pdf#page=43) | 🔴 |
| @[[#E4-13 随机配对数的期望与方差:\|E4-13]] | 各球是否配对并不独立。由 $E(X_iX_j)=1/[n(n-1)]$ 得 $n\ge2$ 时 $D(X)=1$，$n=1$ 时为 $0$ | "按二项分布得 $D(X)=(n-1)/n$" @[p.43](attachment/ps-ex.pdf#page=43) | 🔴 |
| @[[#E4-14 不相关与独立的判别:\|E4-14]] | 边缘密度及密度乘积中的第二个自变量改为 $y$ | "$f_Y(x)$、$f_X(x)f_Y(x)$" @[p.44](attachment/ps-ex.pdf#page=44) | 🟢 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E4-1 不放回抽样的次品数:\|E4-1]] | 补出 $E(X^2)=1$ 及方差的计算 | 对应题面要求的两个数字特征 | "答案页复述题目时只提到期望" @[p.12](attachment/ps-ex.pdf#page=12)、@[p.41](attachment/ps-ex.pdf#page=41) | 🟢 |
| @[[#E4-8 单位线段上两点间的平均长度:\|E4-8]] | 按两点独立且均匀选取计算 | 仅指定各点的边缘分布不能确定距离的期望 | "单位线段上任取两点" @[p.42](attachment/ps-ex.pdf#page=42) | 🟡 |
| @[[#E4-12 机场送客汽车的平均停车次数:\|E4-12]] | 明确各乘客独立选择下车站 | 计算无人下车的概率时用到了独立性 | "按乘积计算 $(9/10)^{20}$" @[p.43](attachment/ps-ex.pdf#page=43) | 🟡 |
| @[[#E4-14 不相关与独立的判别:\|E4-14]] | 指出联合密度为零而边缘密度乘积为正的区域 | 用一整块区域验证不独立 | "比较联合密度与两边缘密度之积" @[p.44](attachment/ps-ex.pdf#page=44) | 🟢 |

### 第五章 大数定律和中心极限定理

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E5-8 系统可靠性与最少部件数:\|E5-8]] | 按至少 $95\%$ 计算，单侧正态近似取 $25$。二项分布精确计算首次达标为 $20$，从 $30$ 起均达标 | "按双侧概率求得 $35$，未考虑允许故障数的取整" @[p.46](attachment/ps-ex.pdf#page=46) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E5-3 大数定律与中心极限定理的联系与区别:\|E5-3]] | 在共同的充分条件下分列依概率收敛与依分布收敛 | 区分平均值本身和标准化偏差，答案页上沿部分字迹不清 | "比较大数定律与中心极限定理" @[p.15](attachment/ps-ex.pdf#page=15)、@[p.45](attachment/ps-ex.pdf#page=45) | 🟡 |
| @[[#E5-4 抛硬币频率误差的两种估计:\|E5-4]] | 将 $0.14434$ 与 $0.03718$ 分别标为充分界和正态近似值 | 两种方法均未求二项分布的精确分位点 | "$\delta$ 分别取约 $0.1443$ 和 $0.0372$" @[p.45](attachment/ps-ex.pdf#page=45) | 🟡 |
| @[[#E5-5 一百次炮击的命中总数:\|E5-5]] | 按独立同分布处理，保留 $4/3$ 至查分布函数，得约 $0.8176$ | 说明中心极限定理的适用前提，减少舍入误差 | "$0.8164$" @[p.45](attachment/ps-ex.pdf#page=45) | 🟡 |
| @[[#E5-6 快餐店收入与套餐销量:\|E5-6]] | 按各份套餐独立同分布计算，两问约为 $0.9304$、$0.0607$ | 保留标准化数值的精度 | "$0.9306$、$0.0606$" @[p.45](attachment/ps-ex.pdf#page=45)、@[p.46](attachment/ps-ex.pdf#page=46) | 🟡 |
| @[[#E5-7 指数分布元件的寿命总和:\|E5-7]] | 补充伽马分布的精确尾概率，约为 $0.2021$ | 样本量仅为 $16$，便于比较近似误差 | "中心极限定理近似值 $0.2119$" @[p.46](attachment/ps-ex.pdf#page=46) | 🟡 |

### 第六章 数理统计的基本概念

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E6-6 正态总体样本方差的区间概率:\|E6-6]] | 按题面用 $20$ 个观测值，自由度为 $19$，两端分布函数之差约为 $0.9843$ | "答案复述写至 $X_{15}$，求和上限也是 $15$，计算仍用 $19$ 个自由度，得 $0.985$" @[p.17](attachment/ps-ex.pdf#page=17)、@[p.48](attachment/ps-ex.pdf#page=48) | 🟡 |
| @[[#E6-7 新观测值与样本均值之差的抽样分布:\|E6-7]] | 按题给 $S^2$ 的分母取 $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$ | "$nS^2/\sigma^2$" @[p.17](attachment/ps-ex.pdf#page=17)、@[p.48](attachment/ps-ex.pdf#page=48) | 🔴 |
| @[[#E6-8 正态样本的差与和的平方比*:\|E6-8]] | 分母按题面用 $(X_1+X_2)^2$，由联合正态及协方差为零证明和与差独立，仍得 $F(1,1)$ | "分母用 $(X_3+X_4)^2$，直接利用两组样本独立" @[p.17](attachment/ps-ex.pdf#page=17)、@[p.48](attachment/ps-ex.pdf#page=48) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E6-1 电子元件寿命的总体、样本与统计量:\|E6-1]] | 按题目页补全样本及各问 | 答案页题干有黑带遮挡 | "电子元件寿命的样本" @[p.16](attachment/ps-ex.pdf#page=16)、@[p.47](attachment/ps-ex.pdf#page=47) | 🟢 |
| @[[#E6-3 正态总体样本均值的尾概率:\|E6-3]] | 两问分别约为 $0.1318$、$0.2636$ | 使用未舍入的标准化值 | "约 $0.132$、$0.264$" @[p.47](attachment/ps-ex.pdf#page=47) | 🟡 |
| @[[#E6-5 两个独立样本均值差的概率:\|E6-5]] | 明确两样本相互独立，所得概率约为 $0.6714$ | 独立时均值差的方差为两方差之和，保留中间精度 | "$0.6744$" @[p.48](attachment/ps-ex.pdf#page=48) | 🟡 |
| @[[#E6-9 两个指数样本的最小值与最大值之比*:\|E6-9]] | 将两种大小次序写成互斥事件的并，再对联合密度积分，得 $2c/(1+c)$ | 区分分情形的事件等价与整个事件的概率等式 | "原解先按 $X_1,X_2$ 大小分情况写概率，再将两个区域的概率相加" @[p.48](attachment/ps-ex.pdf#page=48)、@[p.49](attachment/ps-ex.pdf#page=49) | 🟡 |

### 第七章 参数估计

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E7-2 几何分布参数的两种估计:\|E7-2]] | 全部观测为 $1$ 时，$L(p)=p^n$ 在 $(0,1)$ 内没有最大值 | "统一取 $\hat p=1/\bar X$，未区分边界" @[p.18](attachment/ps-ex.pdf#page=18)、@[p.49](attachment/ps-ex.pdf#page=49) | 🔴 |
| @[[#E7-4 产品次品率的极大似然估计:\|E7-4]] | 在 $[0,1]$ 上取 $\hat p=m/n$。若限定 $0<p<1$，则 $m=0$ 或 $m=n$ 时不存在极大似然估计 | "原解限定 $0<p<1$，未区分边界就写 $\hat p=m/n$" @[p.18](attachment/ps-ex.pdf#page=18)、@[p.50](attachment/ps-ex.pdf#page=50) | 🔴 |
| @[[#E7-6 相邻样本差的平方和能否无偏估计标准差:\|E7-6]] | 按题面估计 $\sigma$ 时不存在与未知参数无关的常数 $C$。$C=1/[2(n-1)]$ 只适用于估计 $\sigma^2$ | "答案以 $\sigma^2$ 为估计目标" @[p.18](attachment/ps-ex.pdf#page=18)、@[p.50](attachment/ps-ex.pdf#page=50) | 🔴 |
| @[[#E7-10 清漆干燥时间均值的置信区间:\|E7-10]] | $s=\sqrt{2.64/8}\approx0.57446$，标准误为 $s/3$。原解的两处错误在标准误中抵消，区间仍约为 $[5.5584,6.4416]$ | "样本方差分母列为 $8$，标准差却算成 $0.5416$，又用 $0.5416/\sqrt8$ 作标准误" @[p.52](attachment/ps-ex.pdf#page=52) | 🟡 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E7-1 瑞利分布的矩估计与极大似然估计:\|E7-1]] | 取尺度参数 $\theta>0$ | 密度仅通过 $\theta^2$ 决定，需限定符号才能唯一估计 | "密度中含 $\theta^2$" @[p.18](attachment/ps-ex.pdf#page=18)、@[p.49](attachment/ps-ex.pdf#page=49) | 🟡 |
| @[[#E7-3 指数分布参数的极大似然估计值与矩估计量:\|E7-3]] | 分别写成估计值 $1/\bar x$ 和估计量 $1/\bar X$ | 区分观测值与随机样本 | "两种估计均由样本均值的倒数给出" @[p.50](attachment/ps-ex.pdf#page=50) | 🟢 |
| @[[#E7-5 离散分布参数的矩估计值与极大似然估计值:\|E7-5]] | 补出 $(7-\sqrt{13})/12$ 及舍根依据 | 排除参数空间外的根 | "$0.28$" @[p.50](attachment/ps-ex.pdf#page=50) | 🟢 |
| @[[#E7-11 月销量方差的置信区间:\|E7-11]] | 两区间约为 $[58.01,376.50]$、$[60.27,464.02]$ | 分别保留均值已知和未知时的卡方分位数精度 | "按分位数表计算两区间" @[p.52](attachment/ps-ex.pdf#page=52) | 🟡 |
| @[[#E7-13 由均值置信区间长度确定样本容量:\|E7-13]] | 对样本量下界向上取整 | 样本容量须为正整数 | "$4\sigma^2u_{\alpha/2}^2/L^2$" @[p.53](attachment/ps-ex.pdf#page=53) | 🟡 |
| @[[#E7-15 男女平均身高差的置信区间:\|E7-15]] | 等方差未知时用 $t_{0.025}(198)\approx1.972$，得约 $[0.0298,0.0502]$ 米 | 原解采用大样本近似 | "取正态临界值 $1.96$" @[p.53](attachment/ps-ex.pdf#page=53) | 🟡 |
| @[[#E7-16 两位化验员测量方差比的置信区间:\|E7-16]] | 方差比区间约为 $[0.2219,3.5972]$ | 使用未提前舍入的 $F$ 分位数 | "由 $F$ 分布表取值" @[p.53](attachment/ps-ex.pdf#page=53)、@[p.54](attachment/ps-ex.pdf#page=54) | 🟡 |
| @[[#E7-17 电子管寿命标准差的单侧置信上限:\|E7-17]] | 单侧上限约为 $74.03$ 小时 | 保留卡方分位数精度 | "$74.04$ 小时" @[p.54](attachment/ps-ex.pdf#page=54) | 🟡 |
| @[[#E7-18 两市新生平均身高差的置信区间:\|E7-18]] | 合并标准差保留至最后再舍入，区间约为 $[-0.4485,8.2485]$ 厘米 | 减少分位数与标准差的舍入误差 | "$s_w\approx3.1746$，区间 $[-0.4484,8.2484]$" @[p.54](attachment/ps-ex.pdf#page=54) | 🟡 |

### 第八章 假设检验

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E8-3 保险丝熔化时间的方差检验:\|E8-3]] | 样本均值按题面取 $62.24$，方差检验结论不变 | "答案列出的均值为 $27.56$" @[p.21](attachment/ps-ex.pdf#page=21)、@[p.55](attachment/ps-ex.pdf#page=55) | 🟢 |
| @[[#E8-5 溶液水分的均值与标准差单侧检验:\|E8-5]] | 按均值、标准差两问依次标为 1、2 | "题目页和答案页的题干均把第二问标为 (1)，解答分问编号正确" @[p.21](attachment/ps-ex.pdf#page=21)、@[p.55](attachment/ps-ex.pdf#page=55) | 🟢 |
| @[[#E8-8 两种枪弹平均速度的单侧比较:\|E8-8]] | 按原题独立解答，检验 $H_1:\mu_1>\mu_2$。用 Welch 检验得 $t\approx8.031$，甲的平均速度显著较高 | "答案第 8 题为额外的骰子题，枪弹题列作第 9 题，检验方向与提问不符" @[p.22](attachment/ps-ex.pdf#page=22)、@[p.56](attachment/ps-ex.pdf#page=56)、@[p.57](attachment/ps-ex.pdf#page=57) | 🔴 |
| @[[#E8-11 三个拒绝域的显著性水平与合理性:\|E8-11]] | 第三个拒绝域按两尾的并集理解。若两个条件同时成立，则拒绝域为空集 | "“及”连接 $2\bar X\le-1.96$ 与 $2\bar X\ge1.96$" @[p.22](attachment/ps-ex.pdf#page=22)、@[p.58](attachment/ps-ex.pdf#page=58) | 🔴 |
| @[[#E8-12 拒绝域与第二类错误概率:\|E8-12]] | 补答第 3 问，在显著性水平不变时增大样本容量，并解释第二类错误概率如何随之降低 | "答案页止于第 2 问，给出 $U\sim N(1/2,1)$ 和 $\beta\approx0.92$" @[p.22](attachment/ps-ex.pdf#page=22)、@[p.58](attachment/ps-ex.pdf#page=58) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E8-1 已知标准差时的总体均值检验:\|E8-1]] | 本章检验统计量未落入拒绝域时，统一表述为“不拒绝” | 避免把证据不足理解为已证明原假设成立 | "接受原假设" @[p.54](attachment/ps-ex.pdf#page=54) | 🟢 |
| @[[#E8-4 包装物品重量的方差是否变化:\|E8-4]] | 补充方差分母取 $n$ 时统计量为 $2$ 的情形，两种约定均拒绝原假设 | 说明“样本均方差”的计算约定 | "按 $(n-1)S^2/16$ 代入，得 $1.875$" @[p.55](attachment/ps-ex.pdf#page=55) | 🟡 |
| @[[#E8-7 平均睡眠时间增加三小时的检验:\|E8-7]] | 补做检验平均增量是否超过 $3$ 小时的右侧检验 | 双侧检验未拒绝等式，不能据此证明疗效至少达到规定值 | "检验 $\mu=23.8$" @[p.56](attachment/ps-ex.pdf#page=56) | 🟡 |
| @[[#E8-9 食盐包装机的均值与方差检验:\|E8-9]] | 按原题编号并由九个观测值重算，离差平方和为 $0.008224$，统计量为 $20.56$，判断不变 | 以观测值为准，同时核对题给汇总值 | "答案第 10 题对应本题，沿用 $0.008192$，得 $20.48$" @[p.22](attachment/ps-ex.pdf#page=22)、@[p.58](attachment/ps-ex.pdf#page=58) | 🟡 |

### 第九章 回归分析

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#E9-2 回收率与原材料有效成分的相关性:\|E9-2]] | 代入未舍入的斜率 $367/140\approx2.62143$，得截距约 $11.4607$ | "斜率算得 $2.621$，在截距算式中误写为 $2.261$，末行回归式写 $11.464+2.621x$" @[p.59](attachment/ps-ex.pdf#page=59) | 🟡 |
| @[[#E9-4 单位成本对制作数量倒数的回归:\|E9-4]] | 保留 $1/x_i$ 的精度，得 $\hat b\approx8.97621$，残差方差估计约为 $0.003424$ | "斜率约 $8.979$，方差估计约 $0.0013$" @[p.59](attachment/ps-ex.pdf#page=59)、@[p.60](attachment/ps-ex.pdf#page=60) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#E9-1 挂物质量与弹簧长度的线性回归:\|E9-1]] | 用点阵重绘散点草图，预测值约 $17.2678$ 厘米 | 保留回归系数精度，标明 $60$ 克超出样本范围 | "根据回归直线作预测" @[p.59](attachment/ps-ex.pdf#page=59) | 🟡 |
| @[[#E9-3 一元线性正态回归模型的极大似然估计:\|E9-3]] | 以 $Q$ 表示残差平方和，合并似然及求导步骤，补充各 $x_i$ 不全相等及残差平方和为正的条件 | 保证斜率可识别且方差估计为正 | "分别求偏导，得 $\hat\sigma^2=Q(\hat a,\hat b)/n$" @[p.59](attachment/ps-ex.pdf#page=59) | 🟡 |
| @[[#E9-5 腐蚀深度对腐蚀时间的回归与斜率检验:\|E9-5]] | 用原始数据重算得 $t\approx16.927$，回归仍显著 | 减少中间舍入误差 | "$t\approx16.786$" @[p.60](attachment/ps-ex.pdf#page=60) | 🟡 |
| @[[#E9-6 生产费用对产量的回归与预测:\|E9-6]] | 沿用 $1\%$ 显著性水平，外推费用约 $428.71$ 千元 | 题面未指定显著性水平，保留系数精度至预测完成 | "原解取 $0.01$，预测值 $428.75$" @[p.24](attachment/ps-ex.pdf#page=24)、@[p.60](attachment/ps-ex.pdf#page=60) | 🟡 |

### 2024-2025 期末真题

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#F24-1-4: 切比雪夫不等式给出的概率下界\|F24-1-4]] | 切比雪夫不等式只能推出概率 $\ge39/40$。按最大下界选 D | "原解将区间概率直接写成 $1-10/20^2$" @[p.62](attachment/ps-ex.pdf#page=62)、@[p.65](attachment/ps-ex.pdf#page=65) | 🔴 |
| @[[#F24-3-3: 三组样本差构造的 F 分布\|F24-3-3]] | 第三组取 $X_5-X_6$。构造 $F$ 统计量时将分母中的卡方变量除以自由度 $2$，得 $U_1^2/[(U_2^2+U_3^2)/2]$ | "答案已有下标订正，但最后一行的中间分式漏除以 $2$，最终式正确" @[p.63](attachment/ps-ex.pdf#page=63)、@[p.65](attachment/ps-ex.pdf#page=65) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#F24-1-3: 边缘正态与联合正态\|F24-1-3]] | 补充随机符号与标准正态变量的反例，说明边缘正态不保证联合正态 | 仅指出两变量未必独立，不能直接判定和的分布 | "选 D，理由中将 B、C 对应的论述混用" @[p.65](attachment/ps-ex.pdf#page=65) | 🟡 |
| @[[#F24-4-1: 由条件密度求联合密度、边缘密度与概率\|F24-4-1]] | 以不等式及积分上下限表示图中的区域 | 对应各段边缘密度的取值范围 | "积分区域示意图" @[p.65](attachment/ps-ex.pdf#page=65) | 🟢 |
| @[[#F24-4-2: 正态测量绝对误差的密度与极大似然估计\|F24-4-2]] | 密度在 $0$ 处取右极限。若观测全为零，$\sigma>0$ 内无极大似然估计 | 此时似然随 $\sigma$ 趋于零而无界 | "原解在 $z\ge0$ 给出密度，直接对似然求导" @[p.65](attachment/ps-ex.pdf#page=65) | 🟡 |

### 2023-2024 期末真题

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#F23-3-2: 两门物理课的均值差区间与单侧检验\|F23-3-2]] | 以“更低”为备择假设作左侧检验，$t\approx-3.541$，拒绝 $H_0$。均值差的 $99\%$ 置信区间约为 $[-12.46,-1.54]$ | "原解按相反方向检验，末段重复，正文仅录一次" @[p.67](attachment/ps-ex.pdf#page=67)、@[p.68](attachment/ps-ex.pdf#page=68) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#F23-1-2: 不放回取球的最小号码分布\|F23-1-2]] | 将四张分布表合并为一张选项对照表 | 每行取值与概率仍一一对应 | "四个选项各列一张分布表" @[p.66](attachment/ps-ex.pdf#page=66)、@[p.68](attachment/ps-ex.pdf#page=68) | 🟢 |
| @[[#F23-1-6: 切比雪夫不等式估计双尾概率\|F23-1-6]] | 按切比雪夫不等式直接给出的最紧上界选 D | 较宽的上界 $1/4$ 也成立 | "上界 $1/9$" @[p.66](attachment/ps-ex.pdf#page=66)、@[p.68](attachment/ps-ex.pdf#page=68) | 🟡 |
| @[[#F23-3-1: 均匀分布上端点的估计及无偏性\|F23-3-1]] | 明确取含上端点的密度版本 | 保证似然能在样本最大值处取到最大值 | "$\hat\theta_2=\max_i X_i$" @[p.68](attachment/ps-ex.pdf#page=68) | 🟡 |

### 2022-2023 期末真题

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#F22-1-1: 事件的补与德摩根律\|F22-1-1]] | 将 B 中的横线读作分别取补，选 B。若读作对 $AC$ 整体取补，则四项均不符合 | "试卷 B 中两条横线在字母间几乎相接，答案明确写作 $\bar A\bar C\cup\bar B$" @[p.69](attachment/ps-ex.pdf#page=69)、@[p.72](attachment/ps-ex.pdf#page=72) | 🔴 |
| @[[#F22-2-8: 回归斜率与截距的最小二乘估计\|F22-2-8]] | 零均值时用通常的截距估计式。若 $\mu$ 未知，则只能识别 $b+\mu$ | "题面写 $\varepsilon\sim N(\mu,\sigma^2)$，解答按零均值处理" @[p.70](attachment/ps-ex.pdf#page=70)、@[p.72](attachment/ps-ex.pdf#page=72) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#F22-1-8: 置信度的含义\|F22-1-8]] | 用区间构造方法的长期覆盖率解释置信度 | 区分随机区间和已算出的区间 | "选 C" @[p.72](attachment/ps-ex.pdf#page=72) | 🟡 |
| @[[#F22-2-5: 抛物线区域上的条件密度\|F22-2-5]] | 对 $0<\lvert x\rvert<1$ 使用条件密度比值公式 | 在 $x=0$ 处边缘密度为零，需另行指定版本 | "$2y/(1-x^4)$" @[p.72](attachment/ps-ex.pdf#page=72) | 🟡 |
| @[[#F22-5-1: 二项分布的通过概率与正态近似\|F22-5-1]] | 另列二项分布直接计算值 $0.8686$ 和 $0.1136$ | 说明离散分布的正态近似误差 | "按所给正态表得 $0.8944$ 和 $0.1379$" @[p.72](attachment/ps-ex.pdf#page=72) | 🟡 |
| @[[#F22-6-1: 拉普拉斯分布参数的极大似然估计与无偏性\|F22-6-1]] | 第六、七大题各录入一次 | 扫描长图有重叠 | "末段重复" @[p.72](attachment/ps-ex.pdf#page=72) | 🟢 |

### 2021-2022 期末真题

*勘误表*：

| 题目 | 更正 | 相关原文 | 重要性 |
| --- | --- | --- | --- |
| @[[#F21-7-1: 产量与总成本的线性回归及显著性检验\|F21-7-1]] | $L_{yy}=2554.1$。按未舍入的斜率求得 $\hat\sigma^2\approx110.9483$，相关性检验结论不变 | "$L_{yy}=2554$，方差估计为 $110.7488$" @[p.76](attachment/ps-ex.pdf#page=76) | 🔴 |

*补充表*：

| 题目 | 改动 | 理由 | 相关原文 | 重要性 |
| --- | --- | --- | --- | --- |
| @[[#F21-1-1: 条件概率与事件独立性\|F21-1-1]] | 本卷将知识点、分析、易错点和注释合并到各题解析中，重叠段落只录一次 | 保留推导并减少重复 | "按知识点和分析等栏目列解" @[p.76](attachment/ps-ex.pdf#page=76) | 🟢 |
| @[[#F21-1-5: 正态边缘分布与独立正态变量之和\|F21-1-5]] | 补出随机符号反例和 $f(t)=t^2$ 的例子，选 B | 区分正态变量的和与该和的任意函数 | "选项 D 里的 $f$ 紧接“函数”二字，指 $f(X+Y)$" @[p.73](attachment/ps-ex.pdf#page=73)、@[p.76](attachment/ps-ex.pdf#page=76) | 🟢 |
| @[[#F21-1-10: 正态样本构造的统计量\|F21-1-10]] | 补全独立的标准正态变量与卡方变量之比 | 核对系数 $3$ 和自由度 $9$ | "选 C" @[p.76](attachment/ps-ex.pdf#page=76) | 🟢 |
| @[[#F21-6-1: 考试平均成绩的双侧检验\|F21-6-1]] | 写为没有充分理由认为均值与 $70$ 分有差异 | 避免将不拒绝原假设解释为证明均值等于 $70$ | "$\lvert t\rvert=1.4<2.0301$" @[p.76](attachment/ps-ex.pdf#page=76) | 🟡 |

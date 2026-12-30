# 概率论笔记

## 第一章 概率论基本概念

*概念*:

- **随机现象**与统计规律性 @[p.1-2](attachment/概率论与数理统计教材%28第四版%29.pdf#page=17)
- **随机试验** $E$ @[p.2-3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=18)
	- **随机事件** $A$ @[p.2-3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=18)
		- 必然事件 $\Omega$、不可能事件 $\varnothing$ @[p.3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)
		- 基本事件、复合事件 @[p.3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)
	- **样本空间** $\Omega$、样本点 $\omega$ @[p.3-4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)
	- 随机变量 $X(\omega)$ @[p.4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=20)
- <u>事件的关系与运算</u>: @[p.5-7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
	- 包含 $A\subseteq B$、相等 $A=B$ @[p.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
	- **和事件** $A\cup B$、**积事件** $A\cap B=AB$ @[p.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
	- **互不相容**(互斥) $AB=\varnothing$ @[p.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=22)
	- **对立事件**(逆事件) $\overline A$、差事件 $A-B=A\overline B$ @[p.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=22)
	- 交换律、结合律、分配律、吸收律、**德摩根公式** @[p.6-7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=22)
- **概率** $P(A)$ @[p.8-9](attachment/概率论与数理统计教材%28第四版%29.pdf#page=24)
	- 频率 $f_n(A)=m/n$ @[p.8-9](attachment/概率论与数理统计教材%28第四版%29.pdf#page=24)
	- **古典概型**(有限等可能) $P(A)=|A|/|\Omega|$ @[p.9-10](attachment/概率论与数理统计教材%28第四版%29.pdf#page=25)
		- 不放回抽样、分组抽取模型 @[p.11](attachment/概率论与数理统计教材%28第四版%29.pdf#page=27)
	- **概率公理**(非负性、规范性、可列可加性) @[p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)
		- 有限可加性、对立事件的概率、单调性 @[p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)
	- **加法公式**(容斥公式) @[p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)
- **条件概率** $P(A\mid B)$，$P(B)>0$ @[p.14-15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=30)
	- **乘法公式** $P(AB)=P(B)P(A\mid B)$，$P(B)>0$ @[p.16-17](attachment/概率论与数理统计教材%28第四版%29.pdf#page=32)
	- 样本空间的划分、**全概率公式** @[p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
	- **贝叶斯公式** @[p.19-20](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)
		- 先验概率 $P(B_i)$、后验概率 $P(B_i\mid A)$ @[p.19-20](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)
- **事件的独立性** $P(AB)=P(A)P(B)$ @[p.21-22](attachment/概率论与数理统计教材%28第四版%29.pdf#page=37)
	- 两两独立、**相互独立** @[p.22-24](attachment/概率论与数理统计教材%28第四版%29.pdf#page=38)
	- 串联系统、并联系统的可靠性 @[p.24-25](attachment/概率论与数理统计教材%28第四版%29.pdf#page=40)
- <u>应用</u>: @[p.26-28](attachment/概率论与数理统计教材%28第四版%29.pdf#page=42)
	- 患者的选择与条件概率 @[p.26-27](attachment/概率论与数理统计教材%28第四版%29.pdf#page=42)
	- 常染色体遗传模型 @[p.27-28](attachment/概率论与数理统计教材%28第四版%29.pdf#page=43)

### 基础公式

###### 组合关系:

*De·Morgan's Law*: 

$$ \overline{ABC}=\overline{A}\cup \overline{B}\cup \overline{C} $$

*差事件转换*:

$$ \mathbb{P}(A-B)= \mathbb{P}(A\overline{B})=\mathbb{P}(A)-\mathbb{P}(AB)$$

###### 容斥定理 $P(A\cup B\cup C)$:

*加法定律（容斥定理）*:

$$\mathbb{P}(A\cup B)=\mathbb{P}(A)+\mathbb{P}(B)-\mathbb{P}(AB)$$

*推广形式*：

设 $A_1,A_2,\dots,A_n$ 为任意 $n$ 个事件，容斥定理（包含排除原理）的推广形式为：

$$
P\left(\bigcup_{i=1}^n A_i\right)
=
\sum_{k=1}^{n}(-1)^{k-1}
\sum_{1\le i_1<i_2<\cdots<i_k\le n}
P\left(A_{i_1}\cap A_{i_2}\cap\cdots\cap A_{i_k}\right).
$$

等价地，可以写成：

$$
P\left(\bigcup_{i=1}^n A_i\right)
=
\sum_{\varnothing\ne S\subseteq \{1,2,\dots,n\}}
(-1)^{|S|-1}
P\left(\bigcap_{i\in S}A_i\right).
$$

*推导（示性函数法）*:

> [!quote]-  示性函数推导
> 
> 记事件 $B$ 的示性函数为：
> 
> $$
> \mathbf 1_B(\omega)=
> \begin{cases}
> 1,& \omega\in B,\\
> 0,& \omega\notin B.
> \end{cases}
> $$
> 
> 对任意样本点 $\omega$，令：
> 
> $$
> x_i=\mathbf 1_{A_i}(\omega).
> $$
> 
> 则 $\omega\in A_i$ 时 $x_i=1$，否则 $x_i=0$。因此有：
> 
> $$
> \mathbf 1_{\bigcup_{i=1}^n A_i}(\omega)
> =
> 1-\prod_{i=1}^n (1-x_i).
> $$
> 
> 理由：若 $\omega$ 属于某个 $A_i$，则对应的 $1-x_i=0$，乘积为 $0$，故右边为 $1$；若 $\omega$ 不属于任何 $A_i$，则所有 $x_i=0$，乘积为 $1$，故右边为 $0$。
> 
> 展开乘积：
> 
> $$
> \prod_{i=1}^n (1-x_i)
> =
> \sum_{k=0}^{n}(-1)^k
> \sum_{1\le i_1<\cdots<i_k\le n}
> x_{i_1}x_{i_2}\cdots x_{i_k}.
> $$
> 
> 其中 $k=0$ 时该项为 $1$。于是：
> 
> $$
> 1-\prod_{i=1}^n (1-x_i)
> =
> \sum_{k=1}^{n}(-1)^{k-1}
> \sum_{1\le i_1<\cdots<i_k\le n}
> x_{i_1}x_{i_2}\cdots x_{i_k}.
> $$
> 
> 又因为：
> 
> $$
> x_{i_1}x_{i_2}\cdots x_{i_k}
> =
> \mathbf 1_{A_{i_1}\cap A_{i_2}\cap\cdots\cap A_{i_k}}(\omega),
> $$
> 
> 所以得到逐点成立的等式：
> 
> $$
> \mathbf 1_{\bigcup_{i=1}^n A_i}
> =
> \sum_{k=1}^{n}(-1)^{k-1}
> \sum_{1\le i_1<\cdots<i_k\le n}
> \mathbf 1_{A_{i_1}\cap\cdots\cap A_{i_k}}.
> $$
> 
> 两边同时取期望 $E$，并利用 $E[\mathbf 1_B]=P(B)$，即得：
> 
> $$
> P\left(\bigcup_{i=1}^n A_i\right)
> =
> \sum_{k=1}^{n}(-1)^{k-1}
Common Formulae> \sum_{1\le i_1<\cdots<i_k\le n}
> P\left(A_{i_1}\cap\cdots\cap A_{i_k}\right).
> $$
> 
> 这就是容斥定理对 $n$ 个事件的推广。
> 
> 若 $A_1,\dots,A_n$ 是有限集合，则同样有基数版本：
> 
> $$
> \left|\bigcup_{i=1}^n A_i\right|
> =
> \sum_{k=1}^{n}(-1)^{k-1}
> \sum_{1\le i_1<\cdots<i_k\le n}
> \left|A_{i_1}\cap\cdots\cap A_{i_k}\right|.
> $$

<u>例题</u>: @[[ps-ex#E1-21 至少一个事件发生的三种算法:|E1-21]]

> [!eg] 容斥定理例题
> <img src="attachment/2399d3c73a265b609cfe67a67930e75f.jpg" width="554" alt="">

###### 条件概率 $P(A\;|\;B)$:

*条件概率公式*：

$$ \mathbb{P}(A\;|\;B)= \frac{\mathbb{P}(AB)}{\mathbb{P}(B)}$$

$$ \mathbb{P}\left( \left.\bigcup^{\infty}_{i=1}A_{i} \;\right\vert\;B \right)=\sum^{\infty}_{i=1}\mathbb{P}(A_{i} \;|\;B) \qquad (互不相容，否则是容斥定理)$$

$$ \mathbb{P}(\overline{A}\;|\;B)=1-\mathbb{P}(A\;|\;B) $$

*失败是成功之母*：

- ! 在做这类应用题时，要注意只有之前是失败的才有后面的新事件，也就是说要**把“之前全失败”这一交事件作为条件**

<u>例题</u>: @[[ps-ex#E1-11 三次内拨对电话号码末位:|E1-11]]

> [!eg] 例题
> <img src="attachment/7ae95dd43ed55d740b4d01c65cc27f7e.png" width="500" alt=""> 

> **Sa**: [[#CH2T7(时代天街):]]

> **Fre**: [[#CH1T19(星期二男孩问题):|星期二男孩问题]]: 神秘条件概率

###### 乘法公式 $P(AB)=P(A \mid B)\cdot P(B)$:

*乘法公式*：

$$ \mathbb{P}(AB)=\mathbb{P}(B)\cdot\mathbb{P}(A\;|\;B) $$

*推广形式*：

$$ \mathbb{P}\left( \bigcap^{n}_{i=1}A_{i}  \right)=\prod^{n}_{j=1}\mathbb{P}\left( A_{j} \;\left\vert\;\bigcap^{j-1}_{k=1}A_{k}  \right.\right) $$

<u>例题</u>: @[[ps-ex#E1-10 逐件检查中的正次品顺序:|E1-10]]

链式的分数形式就是上述 *推广形式* 的应用

> [!eg] 不放回问题
> 
>  <img src="attachment/2546c25922bb8606b48079f4147b6076.jpg" width="500" alt="">

###### 贝叶斯公式 $P(B_{i}\mid A)$:

> **RefOPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)

*全概率公式*：
$$ \mathbb{P}(A)=\sum_{i=1}^{n}\,\mathbb{P}(B_{i})\cdot \mathbb{P}(A\;|\;B_{i}) $$

*贝叶斯公式*:

$$ \mathbb{P}(B_{i}\mid A)= \frac{\mathbb{P}(B_{i})\cdot \mathbb{P}(A\;|\;B_{i})}{\displaystyle\sum_{k=1}^{n}\,\mathbb{P}(B_{k})\cdot \mathbb{P}(A\;|\;B_{k})} $$

<u>例题</u>:

- 全概率求正常工作率 @[[ps-ex#E1-13 三家供货商的显像管正常工作率:|E1-13]]
- 检验合格后的合格率 @[[ps-ex#E1-15 检验合格后确为合格品的概率:|E1-15]]
- 由索赔反推客户类别 @[[ps-ex#E1-16 已索赔客户属于易发类的概率:|E1-16]]
- 命中数与坠毁概率 @[[ps-ex#E1-17 由命中数求坠毁概率与反推命中数:|E1-17]]
- 抽检通过后整批无次品的概率 @[[ps-ex#E1-18 抽检通过后整批无次品的概率:|E1-18]]

###### 独立性判断 $P(AB)=P(A)\cdot P(B)$:

*独立性判断*:

$$ \mathbb{P}(AB)=\mathbb{P}(B)\cdot \mathbb{P}(A\;|\;B)=\mathbb{P}(A)\cdot \mathbb{P}(B)$$

*（事件组）两两独立*:

$$ \left\{\begin{aligned}\, P(AB)&=P(A)\cdot P(B) \\ P(AC)&=P(A)\cdot P(C)\\ P(BC)&=P(B)\cdot P(C) \,\end{aligned}\right.\, $$

*（事件组）相互独立*:

$$  \left\{\begin{aligned}\, P(AB)&=P(A)\cdot P(B) \\ P(AC)&=P(A)\cdot P(C)\\ P(BC)&=P(B)\cdot P(C) \\ P(ABC)&=P(A)\cdot P(B)\cdot P(C) \,\end{aligned}\right.\,$$

注意以下考点：

- ! $相互独立\implies两两独立$, $\textbf{两两独立} \cancel{ \implies }\textbf{相互独立}$

<u>例题</u>: 两两独立与相互独立 @[[ps-ex#E1-20 两两独立与相互独立的区别:|E1-20]]

*对立事件的独立性*：

一组事件独立可知他们的对立事件也独立

$$ P(AB)=P(A)\cdot P(B)\implies P(\overline{A}\cdot\overline{B})=P(\overline{A})\cdot P(\overline{B}) $$

推广至 $n$ 个事件

<img src="attachment/92ca2f28b9dc0252e3eb31d9bd8ebf8e.png" width="591" alt="">

###### 超几何分布:

*多变量的超几何分布*: “不放回抽取问题” 中已知最后结果求事件的概率

$$ P(X_1=k_1, X_2=k_2, \ldots, X_m=k_m) = \dfrac{\displaystyle \prod_{i=1}^{m}\binom{N_i}{k_i}}{\displaystyle\, \binom{N}{n}} $$

*Vandermonde's identity*: 常用于化简超几何分布

$$
\sum_{k} \binom{r}{k}\binom{s}{n-k} = \binom{r+s}{n}
$$

<u>例题</u>: 应用上述两个公式 @[[ps-ex#E1-4 按等级不放回抽取元件:|E1-4]]

> [!eg] 超几何分布的化简
>  <img src="attachment/c582715ad7bd75aba8074bc6a34791da.png" width="520" alt=""> 

### 考点解析

###### 计数方法:

*注意*：

- ! 考虑总体情况，不要只排特殊

<u>例题</u>: @[[ps-ex#E1-3 乘客下车的站点分配:|E1-3]]

<img src="attachment/447b12b83b4f41e922c237b1ff5544b0.png" width="533" alt=""> 

###### 概率组合转换:

> *大 goal 大 goal 交交交*

所有人变成**交事件**：

- **条件**概率：[[#乘法公式 $P(AB)=P(A \mid B)\cdot P(B)$:|乘法公式]]
  $$P(A \mid B)=\dfrac{P(AB)}{P(B)}$$
- **差**事件：[[#组合关系:|组合关系]]
  $$P(A-B)=P(A)-P(AB)$$
- **并**事件：[[#容斥定理 $P(A\cup B\cup C)$:|容斥定理]] 
  $$P(A\cup B)=P(A)+P(B)-P(AB)$$
- *条件*：事件**独立**：[[#独立性判断 $P(AB)=P(A)\cdot P(B)$:|独立性公式]]
  $$ P(AB)=P(A)\cdot P(B) $$

<u>例题</u>:

> **X2**: M2025二T1

<img src="attachment/fccb0b1392cc62ab48fedad352d21b4f.png" width="609" alt="">

###### 独立性概念问题:

*相容与独立*：

- **互不相容**: $A\cap B=\varnothing \implies P(AB)=0$
- **相互独立**：$P(AB)=P(A)\cdot P(B)$

因此，对于 $P(A),P(B)>0$ 的事件，**“互不相容”与“相互独立”互斥**，也即 $独立 \implies 相容$

*独立与相关*：

$$ 独立 ⇒ 不相关$$

但是 $不相关\cancel{ \implies }独立$，因此**独立和不相关并不等价**

###### 随机事件的表述(条件翻译):

*常见易！误！表述*:

$$ (仅仅=恰好)\neq (至少=有) $$

<u>例题</u>: 全列出来了 @[[ps-ex#E1-2 用交、并、补表示事件:|E1-2]]

> [!eg] 随机事件的表述
> 
> <img src="attachment/e0e0ebc4c3c40f3422252346c87e594d.jpg" width="520" alt="">

> **Sa**: [[#CH1T8:]]

> **Fre**: [[#CH1T19(星期二男孩问题):|星期二男孩问题]]: 更神秘的条件

###### “不放回抽取”:

*两种求法*:

- [[#乘法公式 $P(AB)=P(A \mid B)\cdot P(B)$:]]: 应用 *推广形式* 遍历所有情况，适用于数量较少的情况，算式为一个“链式分数”
- [[#超几何分布:]]：应用超几何分布，算式为组合数的分数

其中应用乘法公式求概率时需要注意：

- ! 要考虑一种“结果”的**顺序**：见例题解析

<u>例题</u>: 乘法公式考虑排列 @[[ps-ex#E1-14 已售两台后买到正品照相机的概率:|E1-14]]

这里的“不放回抽取”为这批 ${10}$ 台相机中“已售出的 ${2}$ 台”

这里的“一个正品一个次品”的情况有**多种原因**：可能**第一次**抽到正品或**第二次**抽到正品，都需要算进去，容易只算一个，认为“已经满足正品次品的**数量需求**”就忘记考虑**排列**的情况

> [!eg] 乘法公式与超几何分布
>  <img src="attachment/ecb66234025e928f36ca75c049d6b27f.png" width="520" alt="">

<u>例题</u>: 超几何分布注意顺序 @[[ps-ex#E2-2 取得合格晶体管前的不合格品数:|E2-2]]

你取出来了还要排序保证**坏的先出来**啊

<img src="attachment/d17e408cc81891781270317afbedff72.png" width="463" alt="">

> **Sa**: [[#二项分布 $X\sim B(n,p)$:|二项分布]]：放回抽取

---

### 偏题怪题

###### 完全错排公式 $D_{n}$:

$$ D_{n} =n!\,\sum_{k=0}^{n}\, \frac{(-1)^k}{k!} $$

<u>例题</u>: @[[ps-ex#E1-12 至少一封信放对的概率\*:|E1-12]]

> [!eg] 完全错排
> 
>  <img src="attachment/3a773f62c97461ea0286428a80c1ce5c.png" width="540" alt="">

###### 利用概率的性质 $0\leqslant P\leqslant1$:

利用 $0\leqslant P\leqslant1$

<u>例题</u>:

> **X2**: M2025T3

只有 $\displaystyle\,b\cdot\left( \frac{1}{b+1} \right)^{k}$ 符合概率的取值范围

<img src="attachment/94598c3d0dbb817a2047c6910dce010a.jpg" width="545" alt="">


<u>例题</u>: @[[ps-ex#E1-9 三个事件全不发生的概率:|E1-9]]

用交事件一定比原事件概率小来夹逼

> [!eg] 概率夹逼
>  <img src="attachment/f51eb61f73adb37a82ba2109ab0e34c0.png" width="453" alt="">

###### M2024二T1:

*要点*：

- 凑**对立事件**
  $$ P(A)=P(A\overline{B})+P(AB) $$
- [[#随机事件的表述(条件翻译):]]：“仅一个发生” $\dashrightarrow$ 一个发生时其他不能发生再选哪一个发生

![](attachment/f0d2d3d4759790b79fd111a8ab3b7426.png)

### 多链例题

###### CH1T8:

<u>例题</u>: @[[ps-ex#E1-8 两套报警系统同时有效与仅一套有效:|E1-8]]

*涵盖考点*：

- [[#随机事件的表述(条件翻译):|随机事件的表述]]: “至少有一个” $\dashrightarrow$ $P(A\cup B)$
- [[#概率组合转换:]]: 其中由上一点写出的**并事件**要用 $P(A\cup B)=P(A)+P(B)-P(AB)$ 转换

> [!eg] 应用题中的表述: “至少有一个”
>  
>  <img src="attachment/a9169883c6a45a6b5f01317f41668fc4.png" width="520" alt="">

###### CH1T19(星期二男孩问题):

<u>例题</u>: @[[ps-ex#E1-19 两孩家庭中的条件概率与星期二信息\*:|E1-19]]

*要点*：

- [[#随机事件的表述(条件翻译):]]：这里的重点是根据题述写出正确的随机事件间的**并/交关系**：
	- “**星期二的男孩**”是这个男孩本身的属性，属于“**交**”关系
	- “**有一个**”就是两个孩子之间的“**并**”关系
	- 根据语义，“有一个”是“星期二男孩”这**一个整体**层级上的“并”，所以最终是题解图片中的这个等式（这里展开来写）
	  $$ P((B_{1}\cap T_{1})\cup (B_{2}\cap T_{2})) $$
- [[#概率组合转换:]]：因为问题中的事件常有**独立性**，我们可以把描述的那一坨全都转成 $P(A)$ 这样的有明确概率值的**单随机事件概率**来求
- [[#条件概率 $P(A ; ;B)$:]]：*大构交技巧*：正常的“已知A，求B概率”是分别设 A 和 B 套公式，这里设事件不把作为“所求”的事件 B 单独设出，而是**直接考虑一个大（指包含范围）构（指这是构造出来的）交事件**，如第二问的
  $$\{ \text{有星期二男孩} \}\cdot \{ 另一个也是男孩 \}=\{ \text{两个都是男的，且其中有一个星期二出生} \}$$<br>
  因为在求条件概率时套了那个公式最终都是要去求这个交事件，所以一开始就设好**便于条件翻译**

<img src="attachment/eb552989fc81947815ad126324bf919e.png" width="618" alt="">

*拓展*：

只要掌握好事件间的“并/交关系”，我们可以套更多“属性”上去

```txt
suppose we have three babies in a family where we know that at least one is a boy born at Tue. 4 to 7 a.m. then what's the probability that there's a girl born at Tue. 11-12 p.m. and another "Tuesday boy"?

(Assume gender and time attributes are all evenly distributed and independent).
```

---

## 第二章 随机变量的分布

*概念*:

- **随机变量** $X=X(\omega)$ @[p.33](attachment/概率论与数理统计教材%28第四版%29.pdf#page=49)
	- **分布函数** $F_X(x)$、$F(x)$ @[p.34](attachment/概率论与数理统计教材%28第四版%29.pdf#page=50)
- **离散型随机变量** @[p.36](attachment/概率论与数理统计教材%28第四版%29.pdf#page=52)
	- **分布律** $p_i=P(X=x_i)$ @[p.36](attachment/概率论与数理统计教材%28第四版%29.pdf#page=52)
	- 伯努利试验 @[p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)
		- **两点分布**($0\text{-}1$ 分布) @[p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)
	- 伯努利概型($n$ 重伯努利试验) @[p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)
		- **二项分布** $X\sim B(n,p)$ @[p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
	- **泊松分布** $X\sim P(\lambda)$ @[p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)
- **连续型随机变量** @[p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
	- **概率密度** $f(x)$ @[p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
	- 连续型随机变量的分布函数 $F(x)$ @[p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
	- **均匀分布** $X\sim U(a,b)$ @[p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)
	- **指数分布** (速率参数 $\lambda$) @[p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
	- **正态分布**(高斯分布) $X\sim N(\mu,\sigma^2)$ @[p.47](attachment/概率论与数理统计教材%28第四版%29.pdf#page=63)
		- **标准正态分布** $X\sim N(0,1)$ @[p.47-48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=63)

#### 概念理解

###### 随机变量:

将特定样本空间中的样本点映射成一个实数的有 “一定地单调性(kinda)” 的函数，因此可以放在一个数轴上作为 *概率密度* 和 *分布函数* 的定义域。随机变量的使命是将样本点/样本空间数量化便于统计计算

###### 分布函数:

#Pending : 理解不准确

直观上表示将在某一个随机变量值之前的概率全部加起来（求和/积分），因为随机变量的那种 “单调性”，$\mathbb{P}(X_{2}|X_{1})=\mathbb{P}(X_{2})$ ———— 即在更“大”的随机事件发生时，“小”的随机事件常常已经发生了，分布函数实际上代表了它所“涵盖”的随机事件加一块组成的集合发生的概率。当 $x\rightarrow +\infty$ 时，这个集合就是样本空间，故 $\displaystyle\,\lim_{ x \to +\infty }F(x)=1$

$$ \mathbb{P}\{ X=x \}=F(x)-F(x-0),\quad \mathbb{P}\{ X<x \}=F(x-0)$$

$$ P(a< X\leqslant b)=F(b)-F(a) $$

对于离散型的随机变量，分布函数的“阶跃”表示 “我捡起了这个事件加入集合，现在我这个集合的概率变大了”

<img src="attachment/61eaeb9a0f8784082717d77aa4c5698a.png" width="524" alt="">

而对于连续型的随机变量，分布函数是用 *积分* 定义的，每个“点”的概率都极小，单累加起来就有有意义的值

<u>例题</u>:

> 见例题：
> 
> - [[ps-ex#E2-1 分布函数的和与积:|利用分布函数的性质]]
> - [[#判断是否为分布函数:]]

###### 单点零概率:

连续型随机变量 $X$ 取任意数值的概率均为 $0$ 
$$ P\{ X=x_{0} \}=0 $$

<u>示例</u>: @[[ps-ex#E2-14 两台电子仪器寿命的比较:|E2-14]]

<img src="attachment/f70658991ad29cb763642cc35d940d60.png" width="621" alt="">

$\mathbb{P}(X=46)=0$ because $X$ maybe $46.001,\;46.114,\;46.114514$ so on and so forth. It just *CANT* be **exactly** $X=46$, every value shares a $f(x)$ value and smooth enough to make it continuous. So for conn random var, it only makes sense when we find an *interval* which has *Area*.

连续型随机变量的概率为零的事件不一定是不可能事件，概率为 1 的事件不一定是必然事件（测度为零不代表不可能；此概率是由积分“定义”的）

$$ P\{ X=x_{0} \}=0,\quad P\{ X\neq x_{0} \} =1$$

### 基础公式

#### 离散型常见分布

###### 二项分布 $X\sim B(n,p)$:

*两点分布*: $X\sim B(1,p)$

$$ \mathbb{P}\{ X=x \}=p^{x}(1-p)^{1-x},\quad x=0,1 $$

$$ F(x)=\sum_{x_{k}\leqslant x}p_{\small k} $$

*二项分布*: $X\sim B(n,p)$

$$ P\{ X=k \}=P_{n}(k)=\mathrm{C}_{n}^{k}\;p^{k}(1-p)^{n-k}$$

<u>例题</u>: @[[ps-ex#E2-4 放回与不放回抽样的次品数:|E2-4]]

> [!eg] 二项分布-放回抽取
>  <img src="attachment/ff240c38a3f9d6f6039685a0dddcfdf7.png" width="527" alt="">

###### 泊松分布 $X\sim P(\lambda)$:

泊松分布公式

$$ P\{ X=k \}=\frac{\lambda^{k}}{k!}e^{-\lambda},\quad k=0,1,2,\dots,\quad \lambda>0$$

泊松分布可视为二项分布的极限分布${}_{\text{\scriptsize txt:57.}}$ 

$$ P\{ X=k \}=\mathrm{C}_{n}^{k}\;p^{k}(1-p)^{n-k}\approx\frac{\lambda^{k}}{k!}e^{-\lambda},\quad \lambda=np$$

<u>例题</u>: @[[ps-ex#E2-5 至少三例患者出现副作用的概率:|E2-5]]

> [!eg] 二项分布近似估计
>  <img src="attachment/f05b33d1dba986c65dbc35265f89758a.png" width="520" alt="">

#### 连续型

###### 连续型概率密度 $f(x)$:

*基本性质*：

- 非负性：$f(x)\geqslant 0$
- 合一性：$\displaystyle\,\int_{-\infty}^{+\infty} f(x)=1$

*概率公式*：

$$ P(x_{1}<X\leqslant x_{2})=\int_{x_{1}}^{x_{2}} f(x) \, \mathrm{d}x  $$

*分布函数与概率密度函数的关系*：$f(x)$ 在 $x$ 处连续时

$$ F'(x)=f(x) $$

###### 连续型分布函数 $F(x)$:

$$
F(x)=\int_{-\infty}^{x}f(u)\,\mathrm{d}u.
$$

*基本性质*：

$$
\left\{\begin{aligned}\, F'(x) &=f(x) \\ F(-\infty)  &=0 \\ F(\infty)  &=1 \,\end{aligned}\right.\,
$$

<u>例题</u>: @[[ps-ex#E2-8 由反正切分布函数求系数和概率密度:|E2-8]]

> [!eg] 利用连续型随机变量分布函数的性质求值
>  <img src="attachment/af5f149f26658efa44bd01b6ab1d8d4c.png" width="520" alt="">

*概率密度公式*：

$$ \mathbb{P}(x_{1}\leqslant X<x_{2})=F(x_{2})-F(x_{1}) $$

<u>例题</u>: @[[ps-ex#E2-10 由概率密度求分布函数与中位数:|E2-10]]

> [!eg] 连续型随机变量概率公式的应用
>  <img src="attachment/a975284eec19ad2cf476c1c52ea9a655.png" width="520" alt="">

*极限性质*：

$$F(x+0)=F(x-0)$$

<u>例题</u>: 用于判断**随机变量是否是连续型** @[[ps-ex#E2-11 分布函数在原点有跳跃的随机变量:|E2-11]]

> [!eg] 连续型随机变量的极限性质的应用
> <img src="attachment/60e7185242212a640e202a1c0b784a42.png" width="520" alt="">

#### 连续型常见分布

###### 均匀分布 $X\sim U(a,b)$:

*均匀分布*: $X\sim U(a,b)$

概率密度函数

$$ f(x)=\left\{\begin{aligned}\, &\frac{1}{b-a}, && a<x<b,\\ &0, &&其他,\,\end{aligned}\right.\, $$

分布函数

$$ F(x)=\left\{\begin{aligned}\, &0,&&x<a, \\ & \frac{x-a}{b-a},&&a\leqslant x<b, \\&1,&&x\geqslant b,\,\end{aligned}\right.\, $$

> **Fre**: [[#二维均匀分布（几何概率）:]]：二维拓展

###### 指数分布:

*指数分布*:

概率密度函数

$$ f(x)=\left\{\begin{aligned}\, &\lambda e^{-\lambda x},  &&x>0,\\  &0,&&x\leqslant 0\,\end{aligned}\right.\, \quad (\lambda>0), $$

分布函数

$$ F(x)=\left\{\begin{aligned}\, &1-e^{-\lambda x},&&x>0, \\ &0,&&x\leqslant 0, \,\end{aligned}\right.\,\quad (\lambda>0), $$

<u>例题</u>: @[[ps-ex#E2-17 旧电视机还能使用四年以上的概率:|E2-17]]

> [!eg] 指数分布的应用
>  <img src="attachment/93337d2a231b85a731102ba44c29e3e4.png" width="539" alt="">

> **Fre**: [[#CH2T18(故障次数):]]: 指数分布的**无记忆性**

###### 正态分布 $X\sim N(\mu,\sigma^{2})$:

> **AoOPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.47](attachment/概率论与数理统计教材%28第四版%29.pdf#page=63)

*概率密度*：

- 正态分布概率密度
  $$ \varphi(x;\mu,\sigma^{2})=\frac{1}{\sigma \sqrt{ 2\pi }}e^{-\frac{(x-\mu)^{2}}{2\sigma^{2}}},\quad x\in \mathbb{R} $$
- 标准正态分布概率密度
  $$ \varphi(x)=\varphi(x;0,1)=\frac{1}{\sqrt{ 2\pi }}e^{-\frac{x^{2}}{2}},\quad x\in \mathbb{R} $$

*分布函数*：

- 正态分布分布函数
  $$ \Phi(x;\mu,\sigma^{2})=\frac{1}{\sigma \sqrt{ 2\pi }}\int_{-\infty }^{x} e^{-\frac{(t-\mu)^{2}}{2\sigma^{2}}} \,\mathrm{d}t$$
- 标准正态分布分布函数
  $$ \Phi(x)=\int_{-\infty}^{x} \varphi(t)\,\mathrm{d}x=\frac{1}{\sqrt{2 \pi }}\int_{-\infty}^{x} e^{-t^{2}/2} \, \mathrm{d}t  $$
- 分布函数的对称性：
  $$ \Phi(-x)=1-\Phi(x) $$

其中标准正态分布的值考试会提供，只需要记住 $\Phi(0)=\dfrac{1}{2},\;\Phi(-\infty)=0,\;\Phi(+\infty)=1$ 这几个想都想得到的特殊值

*概率计算*：

<img src="attachment/523282e4c14dde3523b287afe0a4da44.png" width="522" alt="">

<u>例题</u>:

> **X2**: M2024二T5

<img src="attachment/86e42149b5eb4c31a80ae2657b04f6af.png" width="520" alt="">

<u>例题</u>: @[[ps-ex#E2-14 两台电子仪器寿命的比较:|E2-14]]

> [!eg] 正态分布概率公式应用
>  <img src="attachment/fcb71a425b153d49964621729077725a.png" width="540" alt="">

> **Fre**: [[#正态分布的对称性:|正态分布的对称性]]: 利用正态分布对称性合理想当然

### 考点解析

###### 判断是否为分布函数:

> **AoOPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)

检验以下性质是否全部成立：

1. 极限性质: $\displaystyle\,\lim_{ x \to +\infty }F(x)=1$, $\displaystyle\,\lim_{ x \to -\infty }F(x)=0$
2. 单调不减: $F(x)\nearrow$
3. 右连续: $F(x+0)=F(x)$

> **Sa**: [[#连续型联合分布函数 $F(x,y)$:|判断是否为连续型联合分布函数]]

###### 二项分布的变体:

> **Ao**: @[[ps-ex#E2-3 成功次数、失败次数与首次成功的试验次数:|E2-3]]

背景：做一系列伯努利试验，成功概率为 $p$

*帕斯卡分布*：在 $n$ 次成功前的失败次数 $k$ 的分布

$$\boxed{ P\{ X=k \}=C_{n-1+k}^{k} \,p^{n}(1-p)^{k}}$$

推导：记 $n-1$ 次成功前失败 $k$ 次且第 $n$ 次成功（冷知识，**成功的时候不能失败**），完成题目条件 

$$ \mathrm{C}_{(n-1)+k}^{k}\;p^{n-1}(1-p)^{k}\cdot p $$

*几何分布*：首次成功时的试验次数 $k$ 的分布

$$\boxed{ P\{X=k \}=p(1-p)^{k-1}} $$

###### 指数二次项积分的处理 $\displaystyle\,\int e^{-x^{2}}\,\mathrm{d}x$:

*转换公式*：对任意 $\lambda >0$ 及积分区间 $(a,b)$（开闭无所谓，端点不影响积分值），有如下转换公式  

$$\boxed{\int_{a}^{b}e^{-\lambda t^2}\,dt=\sqrt{\frac{\pi}{\lambda }}\left[\Phi\!\left(\sqrt{2\lambda }\,b\right)-\Phi\!\left(\sqrt{2\lambda }\,a\right)\right]}$$

其中，当积分区域为整个实数轴时($a=-\infty,\;b=+\infty$)，公式为**高斯积分** $\displaystyle\,\int_{-\infty}^{+\infty}e^{-\frac{t^2}{2}}\,\,\mathrm{d}t=\sqrt{2\pi}$，即取 $\Phi(+\infty)-\Phi(-\infty)=1-0=1$.

> **SaOPT**: [Gaussian Integral (ND-PDF)](attachment/0270555b1bb7eaa3823e24a63f882fbf.png)：高斯公式的推导

<u>例题</u>:

> **SHL**:
> 
> - [[ps-ex#E3-15 两个独立标准正态变量之和的区间概率:|E3-15]]
> - [[ps-ex#E3-23 正态边缘分布、条件密度与独立性:|E3-23]]

###### 使用组合数公式转换:

$$ {C_n^k=\boxed{\frac{n!}{k!(n-k)!}}=\frac{n(n-1)\cdots(n-k+1)}{k!}}\qquad (0\le k\le n).$$

<u>例题</u>: 逆用组合数公式和二项式定理

> **REC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.75](attachment/概率论与数理统计教材%28第四版%29.pdf#page=91)

###### 正态分布的对称性:

> **Pre**: [[#正态分布 $X\sim N(\mu,\sigma^{2})$:|正态分布]]

- 利用对称性合理想当然
- 哦对了还有这个转换公式
  $$ \Phi(-x)=1-\Phi(x) $$

<u>例题</u>: @[[ps-ex#E2-15 电源电压与元件损坏的概率:|E2-15]]

> [!eg] 正态分布对称性
>  <img src="attachment/423d87e23c925ddee1f93f8052b071a4.png" width="520" alt="">

<u>例题</u>:

> **X2**: M2025二T4

<img src="attachment/4391833831e04747fbb9743b5ad7f776.png" width="573" alt="">

<u>例题</u>:

> **X2**: M2024T2

<img src="attachment/cbfaec42b0613cb222386bba4be94c97.png" width="560" alt="">

### 偏题怪题

###### CH2T7(时代天街):

<u>例题</u>: @[[ps-ex#E2-7 购买商品的顾客人数的分布:|E2-7]]

> **Sa**: [[#条件概率 $P(A ; ;B)$:]]：“*失败是成功之母*”

*标志*：

- R/ 给出了一个参数 $X$ 的分布
- R/ **在这个参数的基础上**，一个“特征” $Y$ 有自己的分布

*基本思路*: 

- [[#条件概率 $P(A ; ;B)$:|条件概率的使用]]: 搞清楚一个事件是**基于另一个事件上**的，需要用条件概率描述
- [[#贝叶斯公式 $P(B_{i}\mid A)$:|全概率公式]]: 已知条件概率，和作为条件的概率，用全概率公式求出原事件的概率，这里是一个 **$X\to \infty$ 的特殊变形**（**标志**: 当作为条件的 $X$ 可以无限扩大时，使用 $\sum_{n=i}^{\infty}\,$ 求出原概率）
  $$ P\{ Y=m \}=\sum_{k=m}^{\infty}\,P\{Y=m \mid X=k \}\cdot P\{ X=k \} $$<br>
<img src="attachment/213dd2f13341fd15b09b039627b4dd4a.png" width="529" alt="">

*神秘化简*：沟槽的 [Maclaurin in Reverse](attachment/2772be5e1a59d135b2c881b6a7810801.png) 还在追

- [[#使用组合数公式转换:]]：遇到这种**有求和**还有泊松的奇妙**阶乘**公式的就试着**展开组合数**看看能不能继续化简
- 级数化简相关：反正级数内部要**尽量把"常数"全提出来**减少观察结构的干扰
- [逆用麦克劳林公式](attachment/2772be5e1a59d135b2c881b6a7810801.png): 也是直接注意到一个
  $$ \boxed{\sum_{n=k}^{\infty}\, \frac{t^{n-k}}{(n-k)!}= e^{t}} $$<br>
  形式的*常用*公式，感觉好像和概率结合也就这一个 **$e^{t}$ 的展开**能沾上边，记住之后看到有相似流程的题套就完了

<img src="attachment/ebc934ca794a156b672c1044a1466e37.png" width="560" alt="">

*结论*：**泊松分布的稀疏化特征**：如果原事件发生次数服从参数为 $\lambda$ 泊松分布，而每个事件独立地以概率 $p$ 被选中（条件二项分布），那么被选中的事件次数服从参数变为 $\lambda p$ 的泊松分布，用公式表示为

$$\boxed{
\begin{gathered}
X\sim P(\lambda)\\
(Y\mid X)=k\sim B(k,p)\\[2pt]
\Downarrow\\[2pt]
Y\sim P(\lambda p)
\end{gathered}
}$$

> **SaREC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.70](attachment/概率论与数理统计教材%28第四版%29.pdf#page=86)：和这题本质是一题

> **Fre**: STFW “泊松分布的分解性质”

> [!cite]-  $Y\perp Z$
> 
> 进一步，令 $Z=X-Y$，表示非致命事故次数。
> 
> 那么：
> 
> $$\boxed{ \begin{aligned} Y&\sim P(\lambda p)\\ Z&\sim P(\lambda(1-p)) \end{aligned} }$$
> 
> 而且有一个更强的结论：
> 
> $$\boxed{Y\perp Z} $$
> 
> 即致命事故次数和非致命事故次数相互独立。
> 
> 可以通过联合分布证明：
> 
> $$\begin{aligned} P(Y=m,Z=n) &=P(X=m+n)\binom{m+n}{m}p^m(1-p)^n\\ &=\frac{(\lambda p)^m}{m!}e^{-\lambda p} \frac{[\lambda(1-p)]^n}{n!}e^{-\lambda(1-p)}\\ &=P(Y=m)P(Z=n) \end{aligned} $$
> 
> 因此两者独立。
> 

> **Sa**: [[#总结-可加性问题:]]：泊松分布的可加性

> [!cite]-  可加性与分解性
> ![](attachment/74a73536a62250b858d41523f1b9e681.svg)
> ![](attachment/c990795b5ab63920e368ed3512607b19.svg)

###### CH2T18(故障次数):

<u>例题</u>: @[[ps-ex#E2-18 相继两次故障之间的时间间隔:|E2-18]]

第二问涉及**指数分布的无记忆性**:

$$ P(T>s+t \mid T>s)=P(T>t) $$

<img src="attachment/94b9e9510dc47d97d9f83f086890fd67.png" width="558" alt="">

### 注意事项

###### 注意这里有信息:

<u>例题</u>: @[[ps-ex#E2-6 一个周期内放射出的粒子数:|E2-6]]

<img src="attachment/a9ebf69f689bc946034619a536f8024d.png" width="489" alt="">

###### 哪边是好的:

*二项分布-成功或失败*:

> **Pre**:
> 
> - [[#二项分布 $X\sim B(n,p)$:]]
> - [[#二项分布的变体:]]  

注意 $p$ 是成功的还是失败的概率和题述的对象是成功/失败

<u>例题</u>: @[[ps-ex#E2-3 成功次数、失败次数与首次成功的试验次数:|E2-3]]

<img src="attachment/69defac038fae22d1d2bb68562d4de2e.png" width="593" alt="">

*不等号的意义*：

- ! 脑子想清楚哪一边表示一个随机事件 $A$ “**发生**”，哪一边表示“**不发生**”；特别注意题述的随机变量 $X$ 本身可能**不与这个 $A$ 对应**

<u>例题</u>: 均匀分布 $X$: 发生 @[[ps-ex#E2-13 电子信号出现时间的条件概率:|E2-13]]

> **Pre**: [[#均匀分布 $X\sim U(a,b)$:|均匀分布]]

“出现”就是题述随机事件

大于小于的意义 $\dashrightarrow$ 即为随机变量的意义 $\dashrightarrow$ 本题中代表 “出现” 而不是 “没有出现” $\dashrightarrow$ 题述绕了以下就晕了

$$t_{0} \;之前\boldsymbol{没有出现}=已知只在\;t_{0}\;之后\boldsymbol{出现}$$

<img src="attachment/4257c7c15cb96cebdffe52b410e161fa.png" width="593" alt="">

<u>例题</u>: 正态分布 $X$: 不发生 @[[ps-ex#E2-19 由电子管寿命的可靠性要求确定标准差:|E2-19]]

> **Pre**: 
> 
> - [[#正态分布 $X\sim N(\mu,\sigma^{2})$:|正态分布]]
> - [[#正态分布的对称性:]]

寿命为 $X$ 即为“**在 $X$ 前没死**”，也即“事件 $Y:似了$ 不发生”

傻逼逼，看着图写都能错

<img src="attachment/81b7877b790e0617e4b88cdaff4a7a5a.png" width="561" alt="">

###### 我要给它完整的定义域:

- ! 容易忽略**概率为零**的取值区间

*依赖关系*：

- R/ 有**依赖关系**的随机变量“不可能”的取值为零

<u>例题</u>: @[[ps-ex#E2-7 购买商品的顾客人数的分布:|E2-7]]

$Y$ 是在 $X$ 的基础上取的，所以 **$X<Y$ 时无意义**

<img src="attachment/d9f2d85da055e16e3dd0f2ab6f655da2.png" width="557" alt="">

> **Sa**: [[#CH2T7(时代天街):]]: 完整解答

*分布函数*：

> **Pre**: [[#连续型|连续型]]

- R/ 不要忘记补全**分布函数 $F(x)$** 或**概率密度 $f(x)$** 的定义域，尤其是 **$F(x)$ 取值为 $0 / 1$ 的区域**

<u>例题</u>: @[[ps-ex#E2-9 弹着点的距离分布与整批接受概率:|E2-9]]

<img src="attachment/36c11a0f10078d24594dcf6c67759216.png" width="548" alt="">

<u>例题</u>: @[[ps-ex#E2-10 由概率密度求分布函数与中位数:|E2-10]]

<img src="attachment/7e7271fc02ca165809f3c9a4d56576a3.png" width="553" alt="">

###### 正态分布 $\sigma^{2}$ 阴你一手:

> **Pre**: [[#正态分布 $X\sim N(\mu,\sigma^{2})$:|正态分布]]

<u>例题</u>:

- 电子仪器寿命 @[[ps-ex#E2-14 两台电子仪器寿命的比较:|E2-14]]
- 电源电压 @[[ps-ex#E2-15 电源电压与元件损坏的概率:|E2-15]]

<img src="attachment/dc673c2867e577a7c2db6952fa4ea0cb.png" width="613" alt="">

###### 正负误差:

<u>例题</u>: @[[ps-ex#E2-16 测量误差超限次数的泊松近似:|E2-16]]

需要使用 $\left\vert { X } \right\vert$ 并利用正态分布公式算出来

> **Pre**: [[#正态分布 $X\sim N(\mu,\sigma^{2})$:|正态分布]]

<img src="attachment/770b923d184708c0b61013fc8f9614d3.png" width="595" alt="">

---

## 第三章 多维随机变量

*概念*:

- $n$ **维随机变量**($n$ 维随机向量) $(X_1,\ldots,X_n)$ @[p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
	- 联合事件 $\{X\le x,Y\le y\}$ @[p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
	- **联合分布函数** $F(x,y)$ @[p.57-58](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
	- **边缘分布函数** $F_X(x)$、$F_Y(y)$ @[p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
		- $k$ 维边缘分布函数 $F_{X_1,\ldots,X_k}(x_1,\ldots,x_k)$ @[p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
- **二维离散型随机变量** $(X,Y)$ @[p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
	- **联合分布律** $p_{ij}$ @[p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
	- 二维两点分布 @[p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
- **二维连续型随机变量** $(X,Y)$ @[p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
	- **联合概率密度** $f(x,y)$ @[p.61-62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
	- 连续型联合分布函数 $F(x,y)$ @[p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
	- **边缘概率密度** $f_X(x)$、$f_Y(y)$ @[p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
	- **二维均匀分布** @[p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
		- 几何概率 $S(D)/S(G)$ @[p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
	- **二维正态分布** $N(\mu_1,\sigma_1^2;\mu_2,\sigma_2^2;\rho)$ @[p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
		- 标准二维正态分布 $N(0,1;0,1;\rho)$ @[p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
- **随机变量的独立性** $X\perp Y$ @[p.66-67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=82)
	- 多个随机变量相互独立 @[p.68-69](attachment/概率论与数理统计教材%28第四版%29.pdf#page=84)
- **条件分布律** $P(X=x_i\mid Y=y_j)$ @[p.69](attachment/概率论与数理统计教材%28第四版%29.pdf#page=85)
- <u>条件分布函数</u>: @[p.70-71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=86)
	- 离散型条件分布函数 $F_{X\mid Y}(x\mid y_j)$ @[p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
	- 连续型条件分布函数 $F_{X\mid Y}(x\mid y)$ @[p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
		- **条件概率密度** $f_{X\mid Y}(x\mid y)$ @[p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
- **可加性**(再生性) @[p.75-76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=91)
- <u>特殊函数的分布</u>: @[p.79-82](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)
	- **极值分布** $\min(X,Y)$、$\max(X,Y)$ @[p.79-80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)
	- **和的分布** $X+Y$ @[p.80-81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96)
		- 三角分布(辛普森分布) @[p.81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=97)

#### 概念理解

###### 二维随机变量的联合分布函数 $F(x,y)$:

$$
\begin{aligned}
F(x,y)&=P\{X\le x,Y\le y\}\\
&=P\bigl(\{X\le x\}\cap\{Y\le y\}\bigr).
\end{aligned}
$$

若将二维随机变量 $(X,Y)$ 看成平面上随机点的坐标，则联合分布函数 $F(x,y)$ 就是随机点 $(X,Y)$ 落在以 $(x,y)$ 为顶点，位于该点左下部阴影部分内的概率

而一个“区域”内的概率也可以按照一种概率矩形的容斥原理计算

$$ \mathbb{P}\{x_{1}<X\leqslant x_{2},\;y_{1}<Y\leqslant y_{2}\} =F(x_{2},y_{2})-F(x_{2},y_{1})-F(x_{1},y_{2})+F(x_{1},y_{1})$$

> **X2**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.58](attachment/概率论与数理统计教材%28第四版%29.pdf#page=74)

<img src="attachment/e7a082b117ac7371110f7863f0f11e97.png" width="551" alt="">

###### 二维相互独立的意义:

二维随机变量 $(X,Y)$ 相互独立的意义是：对所有的实数对 $(x,y)$,随机事件 $\{ X\leqslant x\}$
与随机事件 $\{ Y\leqslant y\}$ 相互独立.

$$ \mathbb{P}\{ a\leqslant Y<b \;|\;X=c \}=\int_{a}^{b}  f_{\small Y|X}(y\;|\;c)\, \mathrm{d}y  $$

### 基本公式

#### 二维随机变量

###### 二维离散型联合分布律:

*联合分布律*: 按如下格式列表

<img src="attachment/187ac5ab74cac920717a323e5f5a2a8e.png" width="564" alt="">

<u>例题</u>:

> **OPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.60](attachment/概率论与数理统计教材%28第四版%29.pdf#page=76)

> [!eg] 联合分布律
> 
>  <img src="attachment/4af0bb50c3a3723a6beb5d65175ccc8c.png" width="500" alt="">

###### 离散型联合分布函数 $F(x,y)$:

*离散型联合分布函数的性质*：

- 归一性 $$\sum p_{ij} =1$$<br>
- 某点前的所有加和
  $$ F(x,y)=\sum_{x_{i} \leqslant x}\sum_{y_{j} \leqslant y}\,p_{ij} $$<br>
- 边缘分布的概率
  $$ \begin{aligned} P\{X=x_i\} &= p_{i\cdot} = \sum_{j=1}^{\infty} p_{ij} \quad (i=1,2,\cdots), \\ P\{Y=y_j\} &= p_{\cdot j} = \sum_{i=1}^{\infty} p_{ij} \quad (j=1,2,\cdots). \end{aligned} $$<br>
*考点*：

- 用**归一性**求参
- 已知联合分布律，**写出分布函数** $F(x,y)$: 两个随机变量取值分段讨论

<u>例题</u>:

> **SHL**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)

<u>例题</u>: @[[ps-ex#E3-3 由联合分布律求联合分布函数:|E3-3]]

<img src="attachment/56ff0620310a74d6dcba9178c59f9268.png" width="431" alt="">

<u>例题</u>:

> **X2**: M2025四T2

<img src="attachment/bb9e1c045b6c04ee39237be961917733.png" width="429" alt=""> 

###### 二维连续型 $f(x,y)$:

*性质*：

> **AoOPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)

- 非负性
  $$ f(x,y)\geqslant 0 $$<br>
- **合一性**
  $$ \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty}f(x,y)\,\mathrm{d}x \,\mathrm{d}y =1$$<br>
- **概率公式**
  $$ P\{ (X,Y)\in G \}=\iint_{G}f(x,y)\,\mathrm{d}\sigma $$<br>
- **边缘概率密度**
  $$ f_{X}(x)=\int_{-\infty}^{+\infty} f(x,y) \, \mathrm{d}y  $$<br>

其中，满足**前两条性质**即可判断一个二元函数 $f(x,y)$ 是某个二维随机变量的联合概率密度

*考点*：

- 使用**合一性求未知参数**：进行二重积分获得等式
- **求概率**：利用概率公式，将问题转换为一个已知区域 $G$ (由 $X$ 和 $Y$ 的关系描述）上的**二重积分**

<u>例题</u>: @[[ps-ex#E3-4 抛物线区域上的联合概率密度:|E3-4]]

<img src="attachment/cd43d9a8f5bdaa1b3b9a6ac598b80138.png" width="619" alt=""> 

<u>例题</u>: 与 $\rho=0$ 的二维标准正态分布结合 @[[ps-ex#E3-7 二维标准正态分布在圆内的概率:|E3-7]]

使用**极坐标**求二重积分

<img src="attachment/c98e8f0e2ab8e24fd414dcec0dd83cb9.png" width="497" alt=""> 

###### 连续型联合分布函数 $F(x,y)$:

*转换关系*：

- 概率密度与联合分布函数的关系
  $$ F(x,y)=\int_{-\infty}^{x}\int_{-\infty}^{y}f(u,v)\,\mathrm{d}v\,\mathrm{d}u $$
- 边缘分布函数与联合分布函数的关系
  $$ F_X(x)=\lim_{y\to+\infty}F(x,y)=P\{X\le x\} $$
- $n$ 维联合分布函数的前 $k$ 维边缘分布函数
  $$
  F_{X_1,\ldots,X_k}(x_1,\ldots,x_k)
  =F(x_1,\ldots,x_k,+\infty,\ldots,+\infty).
  $$

> **Fre**: [[#总结-概率公式互化:]]

*概率计算*:

$$ \mathbb{P}\{x_{1}<X\leqslant x_{2},\;y_{1}<Y\leqslant y_{2}\} =F(x_{2},y_{2})-F(x_{2},y_{1})-F(x_{1},y_{2})+F(x_{1},y_{1})$$

> **X2**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.58](attachment/概率论与数理统计教材%28第四版%29.pdf#page=74)

<img src="attachment/e7a082b117ac7371110f7863f0f11e97.png" width="476" alt="">

但是**没人这么算**，都是直接用[[#连续型概率密度 $f(x)$:|概率密度函数]]二重积分求面积

*连续型联合分布函数的性质*:

> **AoOPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.58](attachment/概率论与数理统计教材%28第四版%29.pdf#page=74)

- 分量单调不降：斜坡向上
- 分量右连续
  $$ \lim_{ x \to x_{0}^{+} } F(x,y)=F(x_{0},y),\quad (y\in \mathbb{R}) $$<br>
- 非负有界 $0\leqslant F(x,y)\leqslant 1$
  $$ \left\{\begin{aligned}\,  \lim_{\substack{x\rightarrow+\infty\\y\rightarrow+\infty} }F(x,y)&=1 \\ \lim_{ x \to -\infty } F(x,y)&=0\\\lim_{ y \to -\infty } F(x,y)&=0 \end{aligned}\right.$$<br>
- 面积对应非负值
  $$ \mathbb{P}\{x_{1}<X\leqslant x_{2},\;y_{1}<Y\leqslant y_{2}\} =F(x_{2},y_{2})-F(x_{2},y_{1})-F(x_{1},y_{2})+F(x_{1},y_{1})\geqslant 0 $$<br>
若二元函数 $F(x,y)$ 满足上述四条性质，则一定存在二维随机变量 $(X,Y)$ 以其为联合分布函数

<u>例题</u>: @[[ps-ex#E3-1 联合分布函数的系数与边缘分布函数:|E3-1]]

<img src="attachment/e93176391fa9df3a50e0d1fedaed34df.png" width="581" alt="">

#### 常见二维分布

###### 二维均匀分布（几何概率）:

> **X2OPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80) 

*公式*：求出所描述区域的面积 $S(G)$ 然后代入公式求得概率密度

$$ f(x,y)=\left\{\begin{aligned}\, &\frac{1}{S(G)},&&(x,y)\in G \\ &0,&&(x,y)\notin G \,\end{aligned}\right.\, $$

在这个区域上求概率（对概率密度积分积分）相当于找到所求概率区域的面积 $S(D)$ 和 $S(G)$ 作比

$$ P\{ (X,Y)\in D \}=\frac{1}{S(G)}\cdot \iint_{D} \,\mathrm{d}\sigma = \frac{S(D)}{S(G)}$$

<u>例题</u>:

> **Sa**: [[ps-ex#E3-11 正方形上的均匀分布与条件概率:|E3-11]]: 第（2）问中用了上述的求概率方法

###### 二维正态分布 $N(\mu_{1},\sigma_{1}^{2};\,\mu_{2},\sigma_{2}^{2};\,\rho )$:

> **AoOPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)

*相关系数为 $\rho$ 的二维标准正态分布*：

$$ f(x,y) = \frac{1}{2\pi\sqrt{1-\rho^2}} \exp\left\{ -\frac{x^2 - 2\rho xy + y^2}{2(1-\rho^2)} \right\}  $$

当 $\rho=0$ 时 ($(X,Y)\sim N(0,1;0,1;0)$)

$$ f(x,y) = \frac{1}{2\pi} e^{-\frac{x^2+y^2}{2}}  $$

<u>例题</u>: 求 $\varphi_{X}(x)$ 和 $\varphi_{Y}(y)$

> **SHL**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)

$$ \varphi_{X}(x)=\frac{1}{\sqrt{ 2\pi }}e^{-x^{2}/2} =\varphi(x)$$

*边缘分布的性质*：

$$(X,Y) \sim N(\mu_1, \sigma_1^2; \mu_2, \sigma_2^2; \rho)\quad \dashrightarrow \quad X \sim N(\mu_1, \sigma_1^2),\;Y \sim N(\mu_2, \sigma_2^2)$$

- 二维正态随机变量的**边缘分布仍为正态分布**，二维联合概率密度完全确定了边缘概率密度
- 反之，由两个边缘概率密度 $\varphi_X(x)$ 和 $\varphi_Y(y)$ 却**不能确定** $(X,Y)$ 的联合概率密度 $\varphi(x,y)$
- 二维正态分布的二维随机变量相互独立的充要条件是 $\rho=0$：[概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.68](attachment/概率论与数理统计教材%28第四版%29.pdf#page=84)
- $n$ 维随机变量为正态分布的充要条件是它是**分量随机变量的线性组合服从一维正态分布**

> **Fre**: [[#常见分布的可加性:]] 正态分布的可加性

#### 二维独立性

###### 二维相互独立 $F(x,y)=F_{X}(x)\cdot F_{Y}(y)$:

*概率公式*：

$$ P\{ X\leqslant x,\,Y\leqslant  y \}=P\{ X\leqslant x \}\cdot P\{ Y\leqslant y \} $$

*分布函数公式*：

$$ F(x,y)=F_{X}(x)\cdot F_{Y}(y) $$

<u>例题</u>: 独立性的证明

- $P\{ x_{1}\leqslant X\leqslant x_{2},\,y_{1}\leqslant Y\leqslant y_{2} \}=P\{  x_{1}\leqslant X\leqslant x_{2}\}\cdot P\{ y_{1}\leqslant Y\leqslant y_{2} \}$: 使用[[#连续型联合分布函数 $F(x,y)$:|连续型联合分布函数的概率公式]]^[**SaREC**: 其中的 *概率计算* 小点]
- $X$, $Y$ 独立，则 $X^{2}$, $Y^{2}$ 也独立: 基于上一题的结论

> **Co**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.66](attachment/概率论与数理统计教材%28第四版%29.pdf#page=82) 

> **Fre**: [[#总结-概率公式互化:]]: $F(x,y)=F_{X}(x)\cdot F_{Y}(y)$

###### 二维离散型独立性判断:

*离散型的判断*：充要条件为对任意一对 $(X,Y)$ 的取值 $(x_{i},y_{i})$ 都有

$$ P\{ X=x_{i} ,\,Y=y_{j}  \}=P\{ X=x_{i}  \}\cdot P\{ Y=y_{j}  \} $$

<u>例题</u>: 利用独立性获得等式求参 @[[ps-ex#E3-8 由独立性确定联合分布律中的参数:|E3-8]]

<img src="attachment/30cfcb8d2f91a2a42f42d351d5ca8092.png" width="577" alt=""> 

###### 二维连续型独立性判断:

*连续型的判断*：充要条件为对平面上**除去“面积”为零的集合外**均有

$$ f(x,y)=f_{X}(x)\cdot f_{Y}(y) $$

<u>例题</u>:

> **REC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=83)

*利用独立性*:

- $X,Y$ 相互独立时，**条件概率密度可化作边缘概率密度**
  $$ f_{Y|X}(y \mid x)=f_{y}(y),\quad  f_{X|Y}(x \mid y)=f_{X}(x) $$
- $X,Y$ 相互独立时，可以由两个**边缘概率密度求联合概率密度**
  $$ f(x,y)=f_{X}(x)\cdot f_{Y}(y) $$

> **Fre**: [[#总结-概率公式互化:]]

<u>例题</u>: 利用独立性 @[[ps-ex#E3-13 独立指数变量的条件密度与大小比较:|E3-13]]

> **Pre**: [[#连续型条件概率 $F_{X Y}(x mid y)$ 和 $f_{X Y}(x mid y)$:|连续型条件概率]]: 连续型二维随机变量的条件概率密度 $f_{Y|X}(y \mid x)$ 和条件分布函数 $F_{Y|X}(y\mid x)$

还有要注意这个 $P\{ Z=0 \}=1-P\{ Z=1 \}$ 用概率性质求概率的技巧

<img src="attachment/2ddb198913c2d5eb35d03c02c5bf846f.png" width="462" alt="">

*注意事项*：

- ! 判断 $X,Y$ 不独立要求的是**面积非零**的区域上等式不成立，即使是无穷多个点或线，只要面积为零都不能据此判断不独立

> **CoOPT**: 多维随机变量独立性: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.68](attachment/概率论与数理统计教材%28第四版%29.pdf#page=84)

#### 二维条件分布

###### 二维条件分布律和条件概率密度的定义:

> **Co**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.69](attachment/概率论与数理统计教材%28第四版%29.pdf#page=85)

> **Sa**: [[#第三章 多维随机变量|第三章概念]]

*条件分布律*：

$$ \mathbb{P}\{ X=x_{i} \;|\;Y=y_{j}  \}= \frac{\mathbb{P}\{  X=x_{i},\;Y=y_{j}\}}{\mathbb{P}\{ Y=y_{j}  \}}=\frac{p_{ij}}{p_{\cdot j}},\quad p_{\cdot j}>0 $$

*离散型条件分布函数*:

$$
\begin{aligned}
F_{X\mid Y}(x\mid y_j)
&=\sum_{x_i\le x}P(X=x_i\mid Y=y_j)\\
&=\sum_{x_i\le x}\frac{p_{ij}}{p_{\cdot j}},\qquad p_{\cdot j}>0.
\end{aligned}
$$

###### 连续型条件概率 $F_{X | Y}(x \mid y)$ 和 $f_{X|Y}(x \mid y)$:

*公式*：

条件分布函数 $F_{\small X|Y}(x\;|\;y)$：

当 $f_Y(y)>0$ 且相关密度在相应邻域内连续时，

$$
\begin{aligned}
F_{X\mid Y}(x\mid y)
&=\lim_{\Delta y\to0^+}
\frac{\displaystyle\int_{-\infty}^{x}\int_y^{y+\Delta y}f(u,v)\,\mathrm{d}v\,\mathrm{d}u}
{\displaystyle\int_y^{y+\Delta y}f_Y(v)\,\mathrm{d}v}\\
&=\int_{-\infty}^{x}\frac{f(u,y)}{f_Y(y)}\,\mathrm{d}u.
\end{aligned}
$$

条件概率密度 $f_{\small X|Y}(x\;|\;y)$： 

$$ f_{\small X|Y}(x\;|\;y)= F'_{\small X|Y}(x\;|\;y)=\frac{f(x,y)}{f_{\small Y}(y)}$$

> **Fre**: [[#总结-概率公式互化:]]

<u>例题</u>: 条件概率的应用

> **PreOPT**: [[#均匀分布 $X\sim U(a,b)$:|均匀分布]]

> **X2**: M2025三T3

<img src="attachment/4c5c8f634ba6832a482f4da5004a98af.jpg" width="562" alt="">

> **Sa**: [[#CH2T7(时代天街):]]：同样是由变量间的**依赖关系**直接给出**条件概率的值**，再从条件概率继续转化

条件概率公式：

$$ P\{ x_{1}<X\leqslant x_{2} \mid Y=y \}=\int_{x_{1}}^{x_{2}} f_{X|Y}(x \mid y) \, \mathrm{d}x  $$

#### 随机变量的函数

##### 离散型的函数

###### 离散型随机变量的函数:

求离散型随机变量 $X$ 的函数 $Y=g(X)$ 的分布律就是把每个 $X=x_{i}$ 都带入到那个函数中算出来对应的 $Y=y_{i}$ 的取值（$y_{i}=g(x)$）然后写分布律即可

<u>例题</u>: @[[ps-ex#E3-14 离散型随机变量的线性变换与余弦变换:|E3-14]]

<img src="attachment/6cb1547af23e1b7e6142192e994b5723.png" width="601" alt="">

###### 常见分布的可加性:

*二项分布与泊松分布可加性*：

> **OPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.75](attachment/概率论与数理统计教材%28第四版%29.pdf#page=91)

对于离散型的和函数（常常是二项或泊松的和函数），我们直接由和的分布对应的概率 $P\{ X+Y=n \}$ 得到分开的算式

$$ \left\{\begin{aligned}\, \mathbb{P}\{ X=k \}& =p(k) \\ \mathbb{P}\{ Y=r \} & =q(r) \,\end{aligned}\right.\, \implies \mathbb{P}\{ X+Y=m \}=\sum_{k=0}^{m}\,p(k)\cdot q(m-k)$$

<u>例题</u>:

> **REC**: [[ps-ex#E3-20 独立泊松变量的和与给定和的条件分布:|E3-20]]: 证明泊松分布可加性

*正态分布的线性性和可加性*：

> **OPT**:
> 
> - [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.78](attachment/概率论与数理统计教材%28第四版%29.pdf#page=94): 例 3.4.7 - 线性性
> - [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96): 例 3.4.11 - 可加性

- $X\sim N(\mu,\sigma^{2})\implies Y=aX+b\sim N(a\mu+b,(a\sigma )^{2})$
- $X,Y\sim N(\mu,\sigma^{2})\implies X+Y\sim N(2\mu,2\sigma^{2})$ ($X,Y$ 相互独立)

> **Sa**: [[#和的分布 $Z=X+Y$:]]：连续型的“可加性”

##### 连续型的函数

###### 连续型随机变量的函数 $Y=g(X)$:

*$Y=g(X)$ 型*：

1. $F_{Y}(y)=P\{ g(X)\leqslant y \}$
2. 将集合表示为一个与 $X$ 有关的不等式
3. 求出来这个概率
4. $f_{Y}(y)=F'_{Y}(y)$ 不连续的地方单独计算概率

<u>例题</u>:

> **REC**: [[ps-ex#E3-18 半波整流后的电压振幅:|E3-18]]

$Z=G(X,Y)$ 型：

1. $F_{Z}(z)=P\{ G(X,Y)\leqslant z \}$
2. 算出来
   $$ \iint\limits_{\{ (x,y)\mid G(x,y)\leqslant z \}}f(x,y)\,\mathrm{d}x\,\mathrm{d}y $$<br>
3. $f_{Z}(z)=F'_{Z}(z)$ 不连续的地方单独计算概率

<u>例题</u>:

> **OPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.77](attachment/概率论与数理统计教材%28第四版%29.pdf#page=93)

###### 连续型概率函数定理 $f_{Y}(y)=f_{X}[h(y)]\cdot \left\vert h'(y)\right\vert$:

> **BoREC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.77](attachment/概率论与数理统计教材%28第四版%29.pdf#page=93)

*推广定理*：在 $X$ 的密度函数的**非零取值**区间（有效取值区间）$(a,b)$ 上（其中 $a,b$ 可以为正负无穷），满足 **$y=g(x)$ 在此 $(a,b)$ 区间上连续且严格单调**这一条件时我们定义以下符号：

 - $h$ 是 $g$ 的**反函数**（由于单调所以必定有），即 $x=g^{-1}(y)=h(y)$
 - $\alpha$ 和 $\beta$ 分别表示 $g(x)$ 的**一小一大的两个端点值**，即 $$\begin{aligned} \alpha&=\min\{g(a^+),g(b^-)\},\\\ \beta&=\max\{g(a^+),g(b^-)\}. \end{aligned}$$

则有如下关系：

$$ \begin{equation}
f_Y(y) = \begin{cases}
f_X[h(y)] \, \cdot|h'(y)| \ , & \alpha < y < \beta, \\
0 \ , & \text{其他},
\end{cases} \tag{3.4.6}
\end{equation}
$$

*题眼*：

> [!r] 典型题述
> 
> - 已知 $X$ 的概率密度 $f_{X}(x)$
> - 求 $Y$ 的概率密度 $f_{Y}(y)$
> - 在 $X$ 的有效取值区间上 $Y=G(X)$ 是一个严格单调的连续函数

<u>例题</u>:

> **OPT**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.78](attachment/概率论与数理统计教材%28第四版%29.pdf#page=94): 例 3.4.7; 例 3.4.8

<u>例题</u>: @[[ps-ex#E3-16 正态变量的指数与绝对值的概率密度:|E3-16]]

<img src="attachment/d42423c8e6a100bcc2bdb5c3cd0eb9ae.png" width="453" alt="">

第二问另解：

<img src="attachment/84931641ef7464b3e79e60e4af726554.png" width="455" alt="">

<u>例题</u>:

> **X2**: M2025T5

<img src="attachment/cc59e5ad3b7658e2a56d2937705a23b4.jpg" width="547" alt=""> 

<u>例题</u>:

> **X2**: M2025三T4

其中由于一点处的概率密度不影响概率分布，所以写成开区间闭区间都可以

<img src="attachment/a0156238f89e9d2b7ee197fa86b0fc41.png" width="496" alt="">

##### 随机变量函数的常见分布 $Z=G(X,Y)$

###### 极值分布 $Z=\min/\max(X,Y)$:

*注意*：

- ! 极值分布公式需要 $X,Y$ **相互独立**

*极值分布*：

- 最大值的分布 $Z_{2}=\max \{ X,Y \}$
  $$ F_{Z_{2}}(z)=F_{X}(z)\cdot F_{Y}(z) $$
- 最小值的分布 $Z_{1}=\min \{ X,Y \}$
  $$ F_{Z_{1}}(z)=1-[1-F_{X}(z)]\cdot[1-F_{Y}(z)] $$

实际做题中也常用根据极值关系直接写出算式而不是套用公式

<u>例题</u>: 使用极值分布公式

> **REC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.79](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)

<u>例题</u>: 使用极值关系分段讨论

> **REC**: [[ps-ex#E3-19 指数变量截断后的分布函数与类型:|E3-19]]

<u>例题</u>: 超级分段讨论

> **REC**: [[ps-ex#E3-24 两个独立指数变量的最小值与最大值的联合分布函数\*:|E3-24]]

###### 和的分布 $Z=X+Y$:

*（连续型）和的分布 $Z=X+Y$*：

$$ f_{Z}(z)=\int_{-\infty}^{+\infty} f(x,z-x) \, \mathrm{d}x = \int_{-\infty}^{\infty}f(z-y,y)\,\mathrm{d}y$$

<u>例题</u>:

> **REC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96) 

*注意事项*：

- ! 注意代换后的取值范围: **$z-x / z-y$ 的取值范围同原来的 $y / x$**

<u>例题</u>: 取值范围问题

> **X2**: M2025二T5

<img src="attachment/8379a8d01dfe3223a8c5f1e26eebc3e2.png" width="598" alt="">

<u>例题</u>: 直接推导 #Pending

> **SHL**: M2024四T1

> **Sa**: [[#常见分布的可加性:]]：**离散型**的和的分布

> **Sa**: [[ps-ex#E3-22 两点分布与均匀分布之和:|E3-22]]：**离散性和连续型结合**的和的分布

###### 商的分布 $Z=\dfrac{X}{Y}$:

*商的分布*：

$Z=\dfrac{X}{Y}$:

$$ f_{Z}(z)=\int_{-\infty}^{+\infty} \left\vert { y } \right\vert \cdot f(zy,\,y)\, \mathrm{d}y  $$

<u>例题</u>:

> **REC**: [概率论与数理统计 - 电子科大 - 徐全智 吕恕（第四版）, p.82](attachment/概率论与数理统计教材%28第四版%29.pdf#page=98)

### 常见问题

###### 总结-概率公式互化:

*Mermaid diagram*: <span style="display:inline-block;padding:4px 8px;border:0px solid;border-radius:999px;background:#fee2e2;color:#E4433F;font-size:0.8em;font-weight:500;line-height:1.0;">AI GENERATED</span>

```mermaid

flowchart TB
    %% ===== 节点 =====
    CX["$$F_{X\mid Y}(x\mid y)$$"]
    cx["$$f_{X\mid Y}(x\mid y)$$"]
    FX["$$F_X(x)$$"]
    fx["$$f_X(x)$$"]
    FXY["$$F(x,y)$$"]
    fxy["$$f(x,y)$$"]
    fz["$$f_Z(z)$$"]

    %% ===== 条件分布函数 <-> 条件密度 =====
    CX -->|"$$f_{X\mid Y}(x\mid y)=\frac{\partial F_{X\mid Y}(x\mid y)}{\partial x}$$"| cx
    cx -->|"$$F_{X\mid Y}(x\mid y)=\int_{-\infty}^{x}f_{X\mid Y}(t\mid y)\,\mathrm{d}t$$"| CX

    %% ===== 联合分布函数 <-> 联合密度 =====
    FXY -->|"$$f(x,y)=\frac{\partial^2 F(x,y)}{\partial x\,\partial y}$$"| fxy
    fxy -->|"$$F(x,y)=\int_{-\infty}^{x}\int_{-\infty}^{y}f(u,v)\,\mathrm{d}v\,\mathrm{d}u$$"| FXY

    %% ===== 联合分布函数 <-> 边缘分布函数 =====
    FXY -->|"$$F_X(x)=\lim_{y\to+\infty}F(x,y)$$"| FX
    FX -->|"$$X\perp Y:\quad F(x,y)=F_X(x)F_Y(y)$$"| FXY

    %% ===== 联合密度 <-> 边缘密度 =====
    fxy -->|"$$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm{d}y$$"| fx
    fx -->|"$$X\perp Y:\quad f(x,y)=f_X(x)f_Y(y)$$"| fxy

    %% ===== 联合密度 -> 条件密度 =====
    fxy -->|"$$f_{X\mid Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}$$"| cx

    %% ===== 联合密度 -> 条件分布函数 =====
    fxy -->|"$$F_{X\mid Y}(x\mid y)=\int_{-\infty}^{x}\frac{f(t,y)}{f_Y(y)}\,\mathrm{d}t$$"| CX

    %% ===== 条件密度与边缘密度：独立性 =====
    cx ---|"$$X\perp Y\iff f_{X\mid Y}(x\mid y)=f_X(x)$$"| fx

    %% ===== 一维随机变量函数变换 =====
    fx -->|"$$Z=g(X),\ h=g^{-1}$$<br/>$$f_Z(z)=f_X(h(z))\lvert h'(z)\rvert$$"| fz

```

*manuscript*:

<img src="attachment/7cb5fc609d684f9a718bc4b28176cffd.png" width="619" alt="">

###### 总结-可加性问题:

*六种分布的可加性*：以下假设 $X,Y$ **相互独立**

| 分布   | 可加性   | 条件/说明         |
| ---- | ----- | ------------- |
| 两点分布 | 没有    | $p$ 同可以变成二项   |
| 二项分布 | **有** | 成功概率 $p$ 必须相同 |
| 泊松分布 | **有** | 参数可以不同        |
| 均匀分布 | 没有    | 想都知道          |
| 指数分布 | 没有    | 可能服从伽马分布      |
| 正态分布 | **有** | 参数可以不同        |

*数学形式表示*：以下假设 $X,Y$ **相互独立**

- 泊松分布
  $$X\sim P(\lambda_1),\quad Y\sim P(\lambda_2) \implies\boxed{X+Y\sim P(\lambda_1+\lambda_2)}$$<br>
- 二项分布
  $$X\sim B(n_1,p),\quad Y\sim B(n_2,p)\implies\boxed{X+Y\sim B(n_1+n_2,p)}$$<br>
- 正态分布
  $$\left\{\begin{aligned}\,X\sim N(\mu_1,\sigma_1^2)\\ Y\sim N(\mu_2,\sigma_2^2)\,\end{aligned}\right.\implies\boxed{X+Y\sim N(\mu_1+\mu_2,\sigma_1^2+\sigma_2^2)}$$<br>

*补充*：

- ! 前提都是 $X,Y$ **相互独立**，选择题经常不说相互独立来设坑
- ! 两个二项分布的**成功概率 $p$ 必须相同**。
- udst/ 正态分布的两个参数都不必相同。
- udst/ 两点分布与二项分布： 两点分布实际上是 $n=1$ 时的特殊二项分布。多个独立两点分布随机变量相加，可以**得到二项分布**（相互独立且成功概率 $p$ 相同时），但**不再是两点分布**。

###### 总结-分段讨论:

常见需要分段讨论的情形：

- 用 $\displaystyle\,\int_{-\infty}^{+\infty} \dots$ 公式时需要**根据实际范围确定有效（非零）积分**的边界 $$ \int_{-\infty}^{+\infty} \dots=\underbrace{ \int_{-\infty}^{a} \dots \,  }_{ =\,0 }+\int_{a}^{b}\dots +\underbrace{ \int_{b}^{+\infty}\dots  }_{ =\,0 } =\int_{a}^{b}\dots$$
- **概率密度分段**，则求概率或分布函数时也需要按照其原有分段分别求值，经常用到 “**其他**” 来指示值为零的区域
- 使用[[#连续型概率函数定理 $f_{Y}(y)=f_{X}[h(y)]\cdot \left\vert h'(y)\right\vert$:]] 时分段
- 求[[#离散型联合分布函数 $F(x,y)$:|离散型随机变量的联合分布函数]]时分段讨论两个随机变量 $X,Y$ 取值对应的 $F(x,y)$ 的值

<u>例题</u>: 横切与竖切确定积分限（变式图） @[[ps-ex#E3-12 由边缘密度和条件分布求联合密度:|E3-12]]

---

## 第四章 随机变量的数字特征

*概念*:

- **数学期望**(均值) $E(X)$ @[p.93-94](attachment/概率论与数理统计教材%28第四版%29.pdf#page=109)
- **随机变量函数的数学期望** $E[g(X)]$ @[p.95-97](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
- 标准柯西分布 $C(0,1)$ @[p.94-95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=110)
- **方差** $D(X)$ @[p.99-100](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)
	- **标准差**(均方差) $\sigma(X)$ @[p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)
	- **标准化随机变量** $X^*$ @[p.101](attachment/概率论与数理统计教材%28第四版%29.pdf#page=117)
- **协方差** $\operatorname{cov}(X,Y)$ @[p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
	- 协方差矩阵 $C$ @[p.104-105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
- **相关系数** $\rho_{XY}$ @[p.105-106](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)
	- **不相关** $\rho_{XY}=0$ @[p.106-108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=122)
	- 完全正相关 $\rho_{XY}=1$ @[p.106](attachment/概率论与数理统计教材%28第四版%29.pdf#page=122)
	- 完全负相关 $\rho_{XY}=-1$ @[p.106](attachment/概率论与数理统计教材%28第四版%29.pdf#page=122)
- <u>矩</u>: @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
	- $k$ **阶原点矩** $\gamma_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
	- $k$ 阶绝对原点矩 $\alpha_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
	- $k$ **阶中心矩** $\mu_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
	- $k$ 阶绝对中心矩 $\beta_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
- $n$ 维正态分布(多维正态分布) $N(\boldsymbol\mu,C)$ @[p.109-110](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
	- 均值向量 $\boldsymbol\mu$ @[p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
	- 退化正态分布(奇异正态分布) $\det C=0$ @[p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
	- **正态分布的线性不变性** @[p.110-111](attachment/概率论与数理统计教材%28第四版%29.pdf#page=126)
- 风险决策 @[p.111-112](attachment/概率论与数理统计教材%28第四版%29.pdf#page=127)
- 报童问题 @[p.112-113](attachment/概率论与数理统计教材%28第四版%29.pdf#page=128)

#### 概念理解

###### 数学期望是否存在:

期望是用**概率**作权的平均值。无限求和或反常积分时，先看 $E(|X|)<+\infty$ 是否成立。只有绝对收敛，才可以放心地调换次序、利用对称性消项。

<u>例题</u>:

- 对称性 @[[ps-ex#E4-3 拉普拉斯分布的期望与方差:|E4-3]]
- **绝对收敛**条件不满足 @[例4.1.2](attachment/概率论与数理统计教材%28第四版%29.pdf#page=110) @[例4.1.4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=110)

### 基本公式

#### 数学期望

###### 离散型与连续型的数学期望 $E(X)$:

$$
E(X)=
\begin{cases}
\displaystyle\sum_i x_i p_i,&\text{离散型},\\[4pt]
\displaystyle\int_{-\infty}^{+\infty}x f_X(x)\,\mathrm{d}x,&\text{连续型}.
\end{cases}
$$

<u>例题</u>:

- [[#“不放回抽取”:|不放回抽取]]；[[#超几何分布:|超几何分布]] @[[ps-ex#E4-1 不放回抽样的次品数:|E4-1]]
- **连续型** @[[ps-ex#E4-2 三角形密度的期望与方差:|E4-2]]

###### 一元函数的期望 $E[g(X)]$:

直接用 **$X$ 的分布** 对 $g(x)$ 加权。离散型保留原概率 $p_i$，连续型保留原密度 $f_X(x)$ 和积分区间。以下均假设相应期望存在。

$$
E[g(X)]=\sum_i g(x_i)p_i
\quad\text{或}\quad
E[g(X)]=\int_{-\infty}^{+\infty}g(x)f_X(x)\,\mathrm{d}x.
$$

一般不能将 $E(X)$ 直接代入 $g$，即 $E[g(X)]$ 未必等于 $g(E(X))$。

<u>例题</u>:

- 连续型 @[[ps-ex#E4-7 指数变量的指数函数的期望:|E4-7]] @[[ps-ex#F23-2-2: 分段线性密度的参数与指数矩|F23-2-2]]
- [[#指数分布:|指数分布]]；[[#总结-分段讨论:|分段讨论]] @[[ps-ex#F21-4-1: 设备保换期与净盈利的数学期望|F21-4-1]]

###### 二元函数的期望 $E[G(X,Y)]$:

离散型按联合分布律逐格相加。连续型先画出联合密度非零的区域 $\Omega$。

$$
E[G(X,Y)]=\sum_{i,j}G(x_i,y_j)p_{ij}
\quad\text{或}\quad
E[G(X,Y)]=\iint_\Omega G(x,y)f(x,y)\,\mathrm{d}x\,\mathrm{d}y.
$$

<u>例题</u>: [[#二维均匀分布（几何概率）:|二维均匀分布]]；**对称性** @[[ps-ex#E4-8 单位线段上两点间的平均长度:|E4-8]]

###### 期望的线性性与乘积的期望:

- *和*: 无需独立
   $$E\!\left(b+\sum_{i=1}^n a_iX_i\right)=b+\sum_{i=1}^n a_iE(X_i)$$
- *积*: 若 $X_1,\ldots,X_n$ 相互独立
   $$E(X_1\cdots X_n)=\prod_{i=1}^nE(X_i)$$

<u>例题</u>: [[#示性函数求平均次数:|示性函数]]；**线性性**无需独立；[[#协方差的运算与线性组合的方差:|协方差]] @[[ps-ex#E4-13 随机配对数的期望与方差:|E4-13]]

###### 示性函数求平均次数:

把“有多少个”写成 $X=\sum_i I_{A_i}$。事件 $A_i$ 发生时 $I_{A_i}=1$，否则为 $0$，故 $E(X)=\sum_iP(A_i)$

<u>例题</u>:

- 对立事件 @[[ps-ex#E4-12 机场送客汽车的平均停车次数:|E4-12]]
- **[[#贝叶斯公式 $P(B_{i}\mid A)$:|全概率公式]]** @[[ps-ex#E4-9 电梯停止次数的期望\*:|E4-9]]

#### 方差与标准化

###### 方差 $D(X)$ 和标准差 $\sigma(X)$:

$$
D(X)=E\!\left[(X-E(X))^2\right]=E(X^2)-[E(X)]^2,\qquad
\sigma(X)=\sqrt{D(X)}.
$$

方差衡量偏离均值的程度，标准差与 $X$ 同单位。$D(X)\ge0$，且 $D(X)=0\iff P\{X=E(X)\}=1$。

<u>例题</u>: [[#极值分布 $Z=\min/\max(X,Y)$:|极值分布]]与[[#原点矩与中心矩:|原点矩]] @[[ps-ex#E4-11 均匀样本最大值的期望与方差:|E4-11]]

###### 平移、伸缩与标准化 $X^*$:

$$
D(aX+b)=a^2D(X),\qquad \sigma(aX+b)=|a|\sigma(X).
$$

设 $E(X)=\mu$，$0<D(X)=\sigma^2<+\infty$。先减均值，再除以**标准差**。

$$X^*=\frac{X-\mu}{\sigma},\qquad E(X^*)=0,\qquad D(X^*)=1.$$

标准化只保证均值为 $0$、方差为 $1$，不能保证正态性。

<u>例题</u>: **标准化**；[[#正态分布的对称性:|对称性]] @[[ps-ex#F23-1-4: 正态分布集中程度与标准差|F23-1-4]]

###### 独立随机变量的和与平均值:

若 $X_1,\ldots,X_n$ 相互独立，方差均存在，则

$$
D\!\left(\sum_{i=1}^n a_iX_i\right)=\sum_{i=1}^n a_i^2D(X_i).
$$

若各项均值为 $\mu$、方差为 $\sigma^2$，则

$$\overline X_n=\frac1n\sum_{i=1}^n X_i,\qquad E(\overline X_n)=\mu,\qquad D(\overline X_n)=\frac{\sigma^2}{n}.$$

<u>例题</u>: 平均值的[[#平移、伸缩与标准化 $X^*$:|标准化]]；反求 $n$ @[[ps-ex#F23-2-3: 由样本均值的精度确定样本容量|F23-2-3]]

#### 常见分布的数学期望和方差

###### 常见分布的数字特征速查:

| $X$ 的分布 | $E(X)$ | $D(X)$ |
| --- | --- | --- |
| 两点分布 $B(1,p)$ | $p$ | $p(1-p)$ |
| 二项分布 $B(n,p)$ | $np$ | $np(1-p)$ |
| 泊松分布 $P(\lambda)$ | $\lambda$ | $\lambda$ |
| 均匀分布 $U(a,b)$ | $(a+b)/2$ | $(b-a)^2/12$ |
| 指数分布 $f(x)=\lambda e^{-\lambda x}$，$x>0$ | $1/\lambda$ | $1/\lambda^2$ |
| 正态分布 $N(\mu,\sigma^2)$ | $\mu$ | $\sigma^2$ |

<u>例题</u>:

- 二项分布；[[#原点矩与中心矩:|二阶原点矩]] @[[ps-ex#F22-2-4: 二项分布的二阶原点矩|F22-2-4]]
- [[#指数分布:|指数分布]] @[[ps-ex#E4-4 雷达发现飞机的平均搜索时间:|E4-4]]

###### 泊松分布的换指标求和:

遇到 $k^2/k!$，先把 $k^2$ 写成 $k(k-1)+k$，便能与分母的阶乘约掉。

若 $X$ 服从[[#泊松分布 $X\sim P(\lambda)$:|泊松分布]] $P(\lambda)$，则 $E[X(X-1)]=\lambda^2$，故 $E(X^2)=\lambda^2+\lambda$。

<u>例题</u>: [[#一元函数的期望 $E[g(X)]$:|函数期望]]；合并阶乘；**换指标** @[[ps-ex#E4-5 泊松变量的倒数型函数的期望:|E4-5]]

###### 平移后的指数分布:

看清指数上 $x$ 的系数。密度写成 $\dfrac1\theta e^{-x/\theta}$ 时，速率 $\lambda=1/\theta$，平均寿命为 $\theta$。

若 $Y=X-\mu$ 服从上述指数分布，则 $E(X)=\mu+\theta$，$D(X)=\theta^2$。

<u>例题</u>: 平移换元 @[例4.3.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=119)

#### 协方差、相关系数与矩

###### 协方差 $\operatorname{cov}(X,Y)$:

$$
\begin{aligned}
\operatorname{cov}(X,Y)
&=E\!\left[(X-E(X))(Y-E(Y))\right]\\
&=E(XY)-E(X)E(Y).
\end{aligned}
$$

*计算顺序* 先算 $E(X),E(Y),E(XY)$。若只给边缘分布，通常还缺 $E(XY)$。

<u>例题</u>: 拓展；由[[#二元函数的期望 $E[G(X,Y)]$:|乘积的期望]]求协方差 @[[ps-ex#E4-10 三角形区域上二维变量的各阶矩:|E4-10]]

###### 协方差的运算与线性组合的方差:

协方差关于两个变量对称，对每个变量都满足线性性。常数项与任意变量的协方差为 $0$，$\operatorname{cov}(X,X)=D(X)$。

$$
\begin{aligned}
\operatorname{cov}(aX+bY,cZ+d)&=ac\operatorname{cov}(X,Z)+bc\operatorname{cov}(Y,Z),\\
D(aX+bY)&=a^2D(X)+b^2D(Y)+2ab\operatorname{cov}(X,Y).
\end{aligned}
$$

<u>例题</u>:

- **不相关**；线性组合的方差 @[[ps-ex#F23-1-5: 不相关标准正态变量的性质|F23-1-5]]
- 和与差的协方差；[[#正态向量的线性变换与独立性:|联合正态]] @[[ps-ex#F22-1-3: 二维正态变量和与差独立的条件|F22-1-3]]

###### 相关系数 $\rho_{XY}$:

在 $X,Y$ 方差都有限且大于 $0$ 时，

$$
\rho_{XY}=\frac{\operatorname{cov}(X,Y)}{\sqrt{D(X)D(Y)}}
=E(X^*Y^*),\qquad -1\le\rho_{XY}\le1.
$$

标准化后单位消掉，便能用同一尺度比较线性相关程度。由 $D(X^*\pm Y^*)=2\pm2\rho_{XY}\ge0$ 可直接得到取值范围。

<u>例题</u>: 拓展；由[[#协方差 $\operatorname{cov}(X,Y)$:|协方差]]求相关系数 @[[ps-ex#E4-10 三角形区域上二维变量的各阶矩:|E4-10]]

###### 相关系数取等号的条件:

$$
|\rho_{XY}|=1\iff \text{存在常数 }a\ne0,b\text{ 使 }P\{Y=aX+b\}=1.
$$

斜率 $a>0$ 时 $\rho_{XY}=1$，$a<0$ 时 $\rho_{XY}=-1$。反过来，已知相关系数为 $\pm1$ 时，可以从 $Y^*=\rho_{XY}X^*$ 还原直线。

<u>例题</u>: **完全负相关** @[[ps-ex#F24-2-4: 正反面次数的相关系数|F24-2-4]]

###### 不相关与相互独立:

在相关系数存在时，下列三个条件等价。

$$E(XY)=E(X)E(Y)\iff\operatorname{cov}(X,Y)=0\iff\rho_{XY}=0.$$

| 条件 | 独立与不相关的关系 |
| --- | --- |
| 一般情形 | 独立推出不相关，逆命题未必成立 |
| **联合正态** | 独立与不相关等价 |
| 仅两个边缘分布正态 | 仍不能由不相关推出独立 |

<u>例题</u>:

- 对称性；[[#二维连续型独立性判断:|独立性判断]] @[[ps-ex#E4-14 不相关与独立的判别:|E4-14]]
- **边缘正态**与[[#二维正态分布 $N(\mu_{1},\sigma_{1}^{2};\,\mu_{2},\sigma_{2}^{2};\,\rho )$:|联合正态]] @[[ps-ex#F24-1-3: 边缘正态与联合正态|F24-1-3]] @[[ps-ex#F21-1-5: 正态边缘分布与独立正态变量之和|F21-1-5]]

###### 原点矩与中心矩:

$k$ 为正整数。以 $0$ 为基准取原点矩，以 $E(X)$ 为基准取中心矩。绝对矩要先取绝对值再乘方。

$$
\begin{array}{c|cc}
 &\text{普通矩}&\text{绝对矩}\\ \hline
\text{原点矩}&\gamma_k=E(X^k)&\alpha_k=E(|X|^k)\\
\text{中心矩}&\mu_k=E[(X-E(X))^k]&\beta_k=E(|X-E(X)|^k)
\end{array}
$$

高阶矩存在则低阶矩存在。常用 $\gamma_1=E(X)$，$\mu_1=0$，$\mu_2=D(X)=\gamma_2-\gamma_1^2$。

<u>例题</u>:

- 二阶原点矩 @[[ps-ex#F21-1-4: 命中次数的二阶原点矩|F21-1-4]]
- 一阶**绝对中心矩**；[[#正态分布的对称性:|对称性]] @[[ps-ex#E4-6 正态变量的平均绝对离差:|E4-6]]

###### 正态分布的高阶中心矩:

设 $X\sim N(\mu,\sigma^2)$。关于 $\mu$ 对称，故奇数阶中心矩为 $0$。偶数阶用分部积分递推，记 $\mu_0=1$。

$$\mu_{2k}=(2k-1)\sigma^2\mu_{2k-2}=(2k-1)(2k-3)\cdots 1\cdot\sigma^{2k}.$$

<u>例题</u>: 偶数阶递推 @[例4.4.7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)

#### 多维正态随机变量

###### 均值向量与协方差矩阵:

把各分量的期望排成列向量，把两两协方差排成方阵。对 $\mathbf X=(X_1,\ldots,X_n)^{\mathrm T}$，

$$
\boldsymbol\mu=E(\mathbf X),\qquad C=(C_{ij})_{n\times n},\qquad C_{ij}=\operatorname{cov}(X_i,X_j).
$$

主对角线填方差，其余位置填协方差，$C=C^{\mathrm T}$。对任意常向量 $\mathbf a$，$\mathbf a^{\mathrm T}C\mathbf a=D(\mathbf a^{\mathrm T}\mathbf X)\ge0$。

<u>例题</u>: 由[[#相关系数 $\rho_{XY}$:|相关系数]]求非对角元 @[[ps-ex#E4-15 二维正态变量的线性组合与独立性:|E4-15]]

###### 多维正态分布 $N(\boldsymbol\mu,C)$ 的密度:

当 $C$ 正定时，令 $\mathbf u=\mathbf x-\boldsymbol\mu$，则

$$
f(\mathbf x)=\frac{1}{(2\pi)^{n/2}\sqrt{\det C}}
\exp\!\left(-\frac12\mathbf u^{\mathrm T}C^{-1}\mathbf u\right).
$$

若正态向量的 $\det C=0$，则存在方差为 $0$ 的非平凡线性组合，取值被限制在低维空间内，不能用上式写出 $n$ 维密度。

<u>例题</u>: [[#均值向量与协方差矩阵:|均值向量与协方差矩阵]] @[例4.5.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)

###### 正态向量的线性变换与独立性:

若 $\mathbf X\sim N(\boldsymbol\mu,C)$，则任一子向量仍服从正态分布，且

$$B\mathbf X+\mathbf b\sim N(B\boldsymbol\mu+\mathbf b,\,BCB^{\mathrm T}).$$

对**联合正态**的各分量，协方差矩阵为对角阵 $\iff$ 各分量相互独立。要判断两个线性组合是否独立，只需求变换后的非对角元。

<u>例题</u>: **线性不变性**；[[#不相关与相互独立:|不相关与相互独立]] @[[ps-ex#E4-15 二维正态变量的线性组合与独立性:|E4-15]]

### 考点解析

###### 风险决策与临界概率:

按期望收益选择方案时，把每个方案的收益写成同一个概率参数的函数。令两者相等，找出最优方案发生变化的分界点。

<u>例题</u>: 期望收益 @[例4.6.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=127)

###### 报童问题与最优订货量:

设需求量 $R$ 的分布函数为 $F$，进货 $n$ 份的期望利润为 $G(n)$。售价 $a$、进价 $b$、退回价 $c$ 满足 $a>b>c$。

| 多进一份 | 概率（整数需求） | 利润增量 |
| --- | --- | --- |
| 卖出 | $1-F(n)$ | $a-b$ |
| 退回 | $F(n)$ | $c-b$ |

$$
G(n+1)-G(n)=(a-b)[1-F(n)]-(b-c)F(n).
$$

整数需求下取使 $F(n)\ge\dfrac{a-b}{a-c}$ 的最小非负整数 $n$。若刚好取等，则 $n+1$ 也最优。教材将需求连续化后，对 $G(n)$ 求导得到相同的临界比例。

<u>例题</u>: **连续化**求导 @[§4.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=128)

---

## 第五章 大数定律和中心极限定理

*概念*:

- 随机变量序列 $\{X_n\}$ @[p.116](attachment/概率论与数理统计教材%28第四版%29.pdf#page=132)
	- **依概率收敛** $X_n\xrightarrow{P}X$ @[p.116-117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=132)
	- **依分布收敛** $X_n\xrightarrow{L}X$ @[p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
		- 极限分布 $F(x)$ @[p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
- **切比雪夫不等式** @[p.117-118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
- **大数定律** @[p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)
	- **切比雪夫大数定律** @[p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)
	- 独立同分布大数定律 @[p.119](attachment/概率论与数理统计教材%28第四版%29.pdf#page=135)
	- 辛钦大数定律 @[p.119](attachment/概率论与数理统计教材%28第四版%29.pdf#page=135)
	- **伯努利大数定律** @[p.119-120](attachment/概率论与数理统计教材%28第四版%29.pdf#page=135)
- 小概率实际推断原理 @[p.120](attachment/概率论与数理统计教材%28第四版%29.pdf#page=136)
	- 三倍标准差原理($3\sigma$ 原理) @[p.120](attachment/概率论与数理统计教材%28第四版%29.pdf#page=136)
- **中心极限定理** @[p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)
	- **独立同分布中心极限定理**(列维–林德伯格中心极限定理) @[p.121-122](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)
	- **棣莫弗–拉普拉斯中心极限定理** @[p.122-123](attachment/概率论与数理统计教材%28第四版%29.pdf#page=138)
- 蒙特卡罗模拟(统计试验法) @[p.124-125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=140)
	- 频率法 $\hat p$ @[p.124-125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=140)
		- 置信度 $1-\alpha$ @[p.125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=141)
		- 估计精度 $\varepsilon$ @[p.125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=141)

#### 概念理解

###### 依概率收敛 $X_n\xrightarrow{P}X$:

任取固定的 $\varepsilon>0$，看**偏差超过容许范围的概率**。

$$
P\{|X_n-X|\ge\varepsilon\}\longrightarrow0
\iff P\{|X_n-X|<\varepsilon\}\longrightarrow1.
$$

$X$ 也可以是常数。即使 $n$ 很大，个别试验仍可能出现很大偏差。

<u>例题</u>: 用[[#切比雪夫不等式:|切比雪夫不等式]]证明 @[[ps-ex#E5-2 对称两点分布序列的大数定律:|E5-2]]

###### 依分布收敛 $X_n\xrightarrow{L}X$:

记 $X_n,X$ 的分布函数为 $F_n,F$。只需在 **$F$ 的每个连续点** $x$ 验证 $F_n(x)\to F(x)$，此时称 $X$ 的分布为极限分布。

<u>例题</u>: 对比[[#依概率收敛 $X_n\xrightarrow{P}X$:|依概率收敛]]与依分布收敛 @[[ps-ex#E5-3 大数定律与中心极限定理的联系与区别:|E5-3]]

### 基本公式

#### 切比雪夫不等式与大数定律

###### 切比雪夫不等式:

已知 $E(X)=\mu$、$D(X)=\sigma^2<+\infty$，对任意 $\varepsilon>0$，

$$
\begin{aligned}
P\{|X-\mu|\ge\varepsilon\}&\le\frac{\sigma^2}{\varepsilon^2},\\
P\{|X-\mu|<\varepsilon\}&\ge1-\frac{\sigma^2}{\varepsilon^2}.
\end{aligned}
$$

*关键步骤* 在事件 $|X-\mu|\ge\varepsilon$ 上，$(X-\mu)^2\ge\varepsilon^2$。所以 $D(X)\ge\varepsilon^2P\{|X-\mu|\ge\varepsilon\}$。

<u>例题</u>:

- [[#独立随机变量的和与平均值:|独立随机变量和的方差]] @[[ps-ex#E5-1 叠加噪声电压的切比雪夫估计:|E5-1]]
- 区间内；**下界** @[[ps-ex#F24-1-4: 切比雪夫不等式给出的概率下界|F24-1-4]]
- 双尾；**上界** @[[ps-ex#F23-1-6: 切比雪夫不等式估计双尾概率|F23-1-6]]

###### 大数定律与切比雪夫大数定律:

记 $S_n=\sum_{i=1}^n X_i$，$\overline X_n=S_n/n$。按教材定义，序列服从大数定律是指

$$
\overline X_n-E(\overline X_n)
=\frac1n\sum_{i=1}^n [X_i-E(X_i)]\xrightarrow{P}0.
$$

*切比雪夫大数定律* 若各项相互独立，期望存在，且方差**一致有界**，即对所有 $i$ 有 $D(X_i)\le C<+\infty$，则

$$
D(\overline X_n)=\frac1{n^2}\sum_{i=1}^nD(X_i)\le\frac Cn,\qquad
P\{|\overline X_n-E(\overline X_n)|\ge\varepsilon\}\le\frac{C}{n\varepsilon^2}\to0.
$$

<u>例题</u>: 方差**一致有界** @[[ps-ex#E5-2 对称两点分布序列的大数定律:|E5-2]]

###### 独立同分布大数定律与辛钦大数定律:

设 $X_1,X_2,\ldots$ 相互独立且同分布，$E(X_i)=\mu$。此时 $E(\overline X_n)=\mu$，故结论简化为 $\overline X_n\xrightarrow{P}\mu$。

- *独立同分布大数定律* 教材定理 5.2.3 还假设方差有限，可直接用切比雪夫不等式证明。
- *辛钦大数定律* 定理 5.2.4 只要求有限期望，方差可以不存在。

<u>例题</u>: 对比[[#独立同分布中心极限定理:|中心极限定理]] @[[ps-ex#E5-3 大数定律与中心极限定理的联系与区别:|E5-3]]

###### 伯努利大数定律:

在 $n$ 重伯努利试验中，记事件 $A$ 发生的次数为 $m$，每次发生的概率为 $p$。把 $m$ 写成 $n$ 个独立同分布的示性函数之和，就得到

$$
\frac mn\xrightarrow{P}p,\qquad
\forall \varepsilon>0,\quad P\!\left\{\left|\frac mn-p\right|<\varepsilon\right\}\longrightarrow1.
$$

<u>例题</u>: [[#同一概率用切比雪夫不等式还是正态近似:|频率误差]] @[[ps-ex#E5-4 抛硬币频率误差的两种估计:|E5-4]]

###### 小概率实际推断原理与 $3\sigma$ 原理:

概率很小的事件，在一次试验中通常可视为几乎不会发生。若 $X\sim N(\mu,\sigma^2)$，则

$$
P\{|X-\mu|<3\sigma\}=2\Phi(3)-1\approx0.9973.
$$

<u>例题</u>: [[#平移、伸缩与标准化 $X^*$:|标准化]]与集中程度 @[[ps-ex#F23-1-4: 正态分布集中程度与标准差|F23-1-4]]

#### 中心极限定理

###### 前 $n$ 项和的标准化:

若各项相互独立且方差有限，令 $A_n=\sum_{i=1}^n E(X_i)$，$B_n^2=\sum_{i=1}^n D(X_i)>0$，取 $B_n>0$，则

$$
Z_n=\frac{S_n-A_n}{B_n},\qquad E(Z_n)=0,\quad D(Z_n)=1.
$$

若对任意 $x\in\mathbb R$，$P\{Z_n\le x\}\to\Phi(x)$，即 $Z_n\xrightarrow{L}N(0,1)$，就称该序列服从中心极限定理。**只做标准化还不能推出正态极限。**

<u>例题</u>: 标准化；[[#独立同分布中心极限定理:|正态近似]] @[[ps-ex#E5-9 用均匀随机数模拟标准正态变量:|E5-9]]

###### 独立同分布中心极限定理:

$X_i$ 独立同分布，$E(X_i)=\mu$，$0<D(X_i)=\sigma^2<+\infty$，则

$$
\frac{S_n-n\mu}{\sqrt n\,\sigma}
=\frac{\overline X_n-\mu}{\sigma/\sqrt n}
\xrightarrow{L}N(0,1).
$$

$n$ 充分大时，**总量**用 $N(n\mu,n\sigma^2)$ 近似，**平均量**用 $N(\mu,\sigma^2/n)$ 近似。若原变量就服从正态分布，这两个分布对任意 $n$ 都精确成立。

<u>例题</u>:

- **适用条件** @[[ps-ex#F22-1-4: 列维–林德伯格中心极限定理的条件|F22-1-4]]
- [[#指数分布:|指数分布]]；右尾 @[[ps-ex#E5-7 指数分布元件的寿命总和:|E5-7]] @[[ps-ex#F24-3-2: 电器元件寿命总和的正态近似|F24-3-2]]
- 双侧区间 @[[ps-ex#E5-5 一百次炮击的命中总数:|E5-5]]
- 均匀分布；右尾 @[[ps-ex#F21-5-1: 千户居民每日总用电量的正态近似|F21-5-1]]

###### 棣莫弗–拉普拉斯中心极限定理:

若 $Y_n\sim B(n,p)$，$0<p<1$ 固定，把 $Y_n$ 看成 $n$ 个独立的两点分布变量之和，则

$$\frac{Y_n-np}{\sqrt{np(1-p)}}\xrightarrow{L}N(0,1).$$

当 $np$ 和 $n(1-p)$ 都足够大时，按教材的直接近似，令 $s=\sqrt{np(1-p)}$，则

$$P\{a<Y_n\le b\}\approx\Phi\!\left(\frac{b-np}{s}\right)-\Phi\!\left(\frac{a-np}{s}\right).$$

<u>例题</u>:

- [[#独立同分布中心极限定理:|总量]]与**计数** @[[ps-ex#E5-6 快餐店收入与套餐销量:|E5-6]]
- 双侧区间 @[[ps-ex#F23-1-7: 抛硬币正面次数的正态近似|F23-1-7]]
- 右尾；注意**端点** @[[ps-ex#F22-5-1: 二项分布的通过概率与正态近似|F22-5-1]]

### 考点解析

###### 同一概率用切比雪夫不等式还是正态近似:

| 题目问法 | 选用方法 | 得到的结论 |
| --- | --- | --- |
| 至少能保证多少 | [[#切比雪夫不等式:\|切比雪夫不等式]] | 概率下界 |
| 约为多少 | [[#独立同分布中心极限定理:\|中心极限定理]] | 正态近似值 |
| 平均量趋向哪里 | [[#独立同分布大数定律与辛钦大数定律:\|大数定律]] | 依概率收敛的极限 |

<u>例题</u>: [[#切比雪夫不等式:|概率界]]与[[#棣莫弗–拉普拉斯中心极限定理:|正态近似]] @[[ps-ex#E5-4 抛硬币频率误差的两种估计:|E5-4]]

###### 已知可靠性反求最少部件数:

1. 用[[#棣莫弗–拉普拉斯中心极限定理:|正态近似]]估计所需部件数。
2. **首次达标** 按整数门槛分组，用[[#二项分布 $X\sim B(n,p)$:|二项分布]]验算。可靠性未必随 $n$ 单调增加。
3. **持续达标** 可用[[#切比雪夫不等式:|切比雪夫不等式]]保证充分大的 $n$ 达标，再检查剩余各组。

<u>例题</u>: **首次达标**与持续达标 @[[ps-ex#E5-8 系统可靠性与最少部件数:|E5-8]]

#### 蒙特卡罗模拟

###### 频率法估计概率:

把待求量改写为某个事件概率的函数。独立重复试验 $n$ 次，记录事件发生次数 $k$，用频率 $\hat p=k/n$ 估计 $p$，依据是伯努利大数定律。

<u>例题</u>: [[#二维均匀分布（几何概率）:|几何概率]]与[[#伯努利大数定律:|伯努利大数定律]] @[§5.4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=140)

###### 给定置信度与精度反求试验次数:

要使 $P\{|\hat p-p|<\varepsilon\}$ 约为 $1-\alpha$，把 $\hat p$ 的标准差 $\sqrt{p(1-p)/n}$ 代入正态近似。用[[#上侧分位数与查表:|上侧分位数]] $u_{\alpha/2}$，即 $\Phi(u_{\alpha/2})=1-\alpha/2$。

$$
\begin{aligned}
P\{|\hat p-p|<\varepsilon\}
&\approx2\Phi\!\left(\frac{\sqrt n\,\varepsilon}{\sqrt{p(1-p)}}\right)-1,\\
n&\approx\frac{p(1-p)}{\varepsilon^2}u_{\alpha/2}^2.
\end{aligned}
$$

- **$p$ 未知** 用 $p(1-p)\le1/4$ 估算，试验次数向上取整。
- **置信度固定** 允许误差缩小为原来的 $1/10$，试验次数约增至 $100$ 倍。

<u>例题</u>: 变式；由精度反求 $n$ @[[ps-ex#E5-4 抛硬币频率误差的两种估计:|E5-4]]

---

## 第六章 数理统计的基本概念

*概念*:

- **总体**(母体) $X$ @[p.127-128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
	- 个体 @[p.127](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
	- 总体分布 $F(x)$ @[p.127-128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
- **样本** $X_1,\ldots,X_n$ @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
	- 抽样 @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
	- 样本容量(样本大小) $n$ @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
	- 样本观测值 $x_1,\ldots,x_n$ @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
	- **简单随机样本** @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
- **统计量** $g(X_1,\ldots,X_n)$ @[p.128-129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
	- **样本均值** $\bar X$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- **样本方差** $S^2$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- 样本标准差 $S$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- 样本 $k$ 阶原点矩 $A_k$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- 样本 $k$ 阶中心矩 $M_k$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
- **抽样分布** @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- **自由度** $\nu$ @[p.130](attachment/概率论与数理统计教材%28第四版%29.pdf#page=146)
	- **上侧分位数**(上侧临界值) @[p.130-133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=146)
	- **卡方分布** $\chi^2(\nu)$ @[p.129-131](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- $\Gamma$ 函数 $\Gamma(s)$ @[p.130](attachment/概率论与数理统计教材%28第四版%29.pdf#page=146)
	- **$t$ 分布** $t(\nu)$ @[p.131-132](attachment/概率论与数理统计教材%28第四版%29.pdf#page=147)
	- **$F$ 分布** $F(\nu_1,\nu_2)$ @[p.132-133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=148)
	- 合并样本方差 $S_w^2$ @[p.134](attachment/概率论与数理统计教材%28第四版%29.pdf#page=150)
- **顺序统计量** $X_{(k)}$ @[p.134-135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=150)
	- 极差 $W$ @[p.135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)
	- 样本中位数 $M$ @[p.135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)
	- 极小值、极大值 $X_{(1)},X_{(n)}$ @[p.135-136](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)

#### 概念理解

###### 总体、简单随机样本与观测值:

- **总体**是研究对象的全体，个体是其中的一个单位。用 $X$ 表示所关心的指标。
- **代表性** 每个 $X_i$ 与总体 $X$ 同分布。
- **独立性** 各 $X_i$ 相互独立。

同时满足代表性与独立性的样本称为简单随机样本，联合分布函数为

$$F_{X_1,\ldots,X_n}(x_1,\ldots,x_n)=\prod_{i=1}^n F(x_i)$$

| 总体类型 | 简单随机样本的联合分布 |
| --- | --- |
| 离散型 | $\prod_i p(x_i)$ |
| 连续型 | $\prod_i f(x_i)$ |

抽样前写随机变量 $X_i$，抽样后记录观测值 $x_i$。

<u>例题</u>: [[#指数分布:|指数分布]]；联合密度 @[[ps-ex#E6-1 电子元件寿命的总体、样本与统计量:|E6-1]]

###### 统计量与抽样分布:

| 对象 | 判断依据 |
| --- | --- |
| 统计量 $T=g(X_1,\ldots,X_n)$ | 计算式中**不含未知参数** |
| 统计量的观测值 $t=g(x_1,\ldots,x_n)$ | 已代入观测数据 |
| 抽样分布 | 统计量 $T$ 的概率分布，可以含未知参数 |

例如 $\mu$ 未知时，$\bar X$ 是统计量，$\bar X-\mu$ 不是统计量。

<u>例题</u>:

- **未知参数**；[[#无偏性与偏差:|无偏性]] @[[ps-ex#F22-2-6: 统计量、无偏性与有效性|F22-2-6]]
- 统计量的观测值 @[[ps-ex#E6-1 电子元件寿命的总体、样本与统计量:|E6-1]]

### 基本公式

#### 样本的数字特征

###### 样本均值、样本方差与样本矩:

$$
\begin{aligned}
\bar X&=\frac1n\sum_i X_i,\qquad S^2=\frac1{n-1}\sum_i(X_i-\bar X)^2,\qquad S=\sqrt{S^2},\\
A_k&=\frac1n\sum_i X_i^k,\qquad M_k=\frac1n\sum_i(X_i-\bar X)^k.
\end{aligned}
$$

- 对照[[#原点矩与中心矩:|总体矩]]，$A_1=\bar X$，$M_1=0$。**二阶中心矩** $M_2=A_2-\bar X^2=\dfrac{n-1}{n}S^2$。
- 若总体均值、方差为 $\mu,\sigma^2$，$n\ge2$，由[[#独立随机变量的和与平均值:|独立样本平均值]]及[[#无偏性与偏差:|样本方差的无偏性]]可得（无需正态）

$$E(\bar X)=\mu,\qquad D(\bar X)=\frac{\sigma^2}{n},\qquad E(S^2)=\sigma^2.$$

<u>例题</u>:

- 样本均值与样本方差 @[[ps-ex#E6-1 电子元件寿命的总体、样本与统计量:|E6-1]]
- **分母** $n$ 与 $n-1$ @[[ps-ex#F21-1-8: 总体方差的无偏估计|F21-1-8]] @[[ps-ex#F24-1-5: 总体方差的无偏估计量|F24-1-5]]

###### 离差平方和与离差乘积和:

由 $\sum_i(x_i-\bar x)=0$ 消去交叉项。已给 $\sum x_i^2,\sum x_iy_i$ 时直接用右式。

$$
\begin{aligned}
L_{xx}&=\sum_i(x_i-\bar x)^2=\sum_i x_i^2-n\bar x^2=(n-1)s_x^2,\\
L_{xy}&=\sum_i(x_i-\bar x)(y_i-\bar y)=\sum_i x_iy_i-n\bar x\bar y,\\
\sum_i(x_i-c)^2&=L_{xx}+n(\bar x-c)^2.
\end{aligned}
$$

<u>例题</u>:

- 恒等式 @[[ps-ex#E6-2 离差平方和与离差乘积和的恒等式:|E6-2]]
- [[#最小二乘法与正规方程组:|最小二乘法]] @[[ps-ex#F24-2-5: 得率对反应温度的回归|F24-2-5]]

#### 三个重要分布

###### 上侧分位数与查表:

沿用教材的**右尾**记号。对连续分布，$P\{W>w_\alpha\}=\alpha$，即 $F_W(w_\alpha)=1-\alpha$。下标越小，临界值越大。

$$P\{w_{1-\alpha/2}<W<w_{\alpha/2}\}=1-\alpha$$

| 分布 | 左尾概率为 $\alpha$ 的临界值 |
| --- | --- |
| 标准正态 | $-u_\alpha$ |
| $t(\nu)$ | $-t_\alpha(\nu)$ |
| $\chi^2(\nu)$ | $\chi^2_{1-\alpha}(\nu)$ |
| $F(\nu_1,\nu_2)$ | $1/F_\alpha(\nu_2,\nu_1)$ |

**查表** 以[[#给定置信度与精度反求试验次数:|双侧误差]]为例，置信度 $95\%$ 时每侧留 $0.025$，查左侧累积概率 $0.975$。

$$u_\alpha=\Phi^{-1}(1-\alpha),\qquad u_{0.025}=\Phi^{-1}(0.975)\approx1.96.$$

<u>例题</u>:

- **单尾**与**双尾**；自由度 @[[ps-ex#F24-3-4: 长度均值单侧检验与方差区间估计|F24-3-4]]
- [[#F 分布与倒数公式:|倒数公式]] @[[ps-ex#E7-16 两位化验员测量方差比的置信区间:|E7-16]]

###### 卡方分布与自由度:

若 $Z_1,\dots,Z_\nu$ 相互独立且均服从 $N(0,1)$，则

$$Q=\sum_{i=1}^\nu Z_i^2\sim\chi^2(\nu),\qquad E(Q)=\nu,\quad D(Q)=2\nu.$$

- **自由度**为独立标准正态项的个数。
- 独立的卡方变量相加，自由度相加。
- $\nu$ 充分大时，由[[#独立同分布中心极限定理:|中心极限定理]]得 $\chi^2_\alpha(\nu)\approx\nu+\sqrt{2\nu}\,u_\alpha$。

*密度* 令 $\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\,\mathrm dt$（$s>0$），则

$$f_Q(x)=\frac{x^{\nu/2-1}e^{-x/2}}{2^{\nu/2}\Gamma(\nu/2)}\quad(x>0),\qquad f_Q(x)=0\quad(x\le0).$$

<u>例题</u>:

- 标准正态的平方 @[[ps-ex#F23-1-9: 标准正态变量的平方分布|F23-1-9]]
- **独立性** @[[ps-ex#F22-1-5: 两个标准正态变量的分布性质|F22-1-5]]
- [[#常见分布的可加性:|可加性]] @[[ps-ex#F21-1-6: 分布的可加性|F21-1-6]]

###### t 分布的构造:

若 $Z\sim N(0,1)$，$Q\sim\chi^2(\nu)$，且 $Z,Q$ **相互独立**，则

$$T=\frac{Z}{\sqrt{Q/\nu}}\sim t(\nu).$$

先将分子标准化，再把分母写成卡方变量除以自由度后开方。$\nu$ 充分大时 $t_\alpha(\nu)\approx u_\alpha$。

<u>例题</u>:

- 由[[#卡方分布与自由度:|平方和]]确定自由度 @[[ps-ex#F21-1-10: 正态样本构造的统计量|F21-1-10]]
- 新观测值与[[#单个正态总体的抽样分布:|样本均值]]之差 @[[ps-ex#E6-7 新观测值与样本均值之差的抽样分布:|E6-7]]

###### F 分布与倒数公式:

若 $Q_1\sim\chi^2(\nu_1),Q_2\sim\chi^2(\nu_2)$ 且相互独立，则

$$
F=\frac{Q_1/\nu_1}{Q_2/\nu_2}\sim F(\nu_1,\nu_2),\qquad
\frac1F\sim F(\nu_2,\nu_1).
$$

| 变换 | 结果 |
| --- | --- |
| 取倒数，**交换自由度** | $F_{1-\alpha}(\nu_1,\nu_2)=1/F_\alpha(\nu_2,\nu_1)$ |
| [[#t 分布的构造:\|t 变量]]平方 | $T\sim t(\nu)\Rightarrow T^2\sim F(1,\nu)$ |

<u>例题</u>:

- 两组平方和；**各除以自由度** @[[ps-ex#F24-3-3: 三组样本差构造的 F 分布|F24-3-3]]
- [[#协方差的运算与线性组合的方差:|协方差]]；[[#正态向量的线性变换与独立性:|和与差的独立性]] @[[ps-ex#E6-8 正态样本的差与和的平方比\*:|E6-8]]

#### 抽样分布定理

###### 单个正态总体的抽样分布:

设 $X_i$ 为来自 $N(\mu,\sigma^2)$ 的简单随机样本，$n\ge2$。关键结论是 **$\bar X$ 与 $S^2$ 相互独立**。

$$
\begin{aligned}
\bar X&\sim N\!\left(\mu,\frac{\sigma^2}{n}\right),&
U&=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1),\\
Q&=\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1),&
T&=\frac{\bar X-\mu}{S/\sqrt n}\sim t(n-1).
\end{aligned}
$$

- 围绕已知的 $\mu$ 求平方和，有 $\sum_i(X_i-\mu)^2/\sigma^2\sim\chi^2(n)$。
- 改用 $\bar X$ 后，$\sum_i(X_i-\bar X)=0$ 使自由度少 $1$。

<u>例题</u>:

- 样本均值；[[#正态分布的对称性:|双尾概率]] @[[ps-ex#E6-3 正态总体样本均值的尾概率:|E6-3]]
- [[#置信区间长度与样本容量:|反求样本容量]] @[[ps-ex#E6-4 由样本均值的区间概率确定样本容量:|E6-4]] @[[ps-ex#F23-2-3: 由样本均值的精度确定样本容量|F23-2-3]]
- **样本方差**；[[#卡方分布与自由度:|自由度]] @[[ps-ex#E6-6 正态总体样本方差的区间概率:|E6-6]]

###### 两个正态总体的抽样分布:

两组样本独立，分别来自 $N(\mu_1,\sigma_1^2),N(\mu_2,\sigma_2^2)$。记 $d=\bar X-\bar Y$，$\Delta=\mu_1-\mu_2$，$\nu_i=n_i-1$。

$$d\sim N\!\left(\Delta,\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}\right),\qquad
\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}\sim F(\nu_1,\nu_2).$$

当两总体**方差相等**时，按自由度加权合并方差。令 $\nu=\nu_1+\nu_2$，则

$$S_w^2=\frac{\nu_1S_1^2+\nu_2S_2^2}{\nu},\qquad
T=\frac{d-\Delta}{S_w\sqrt{1/n_1+1/n_2}}\sim t(\nu).$$

<u>例题</u>:

- 均值作差，[[#独立随机变量的和与平均值:|方差相加]] @[[ps-ex#E6-5 两个独立样本均值差的概率:|E6-5]]
- **合并方差**；[[#两个总体均值差的置信区间:|均值差区间]] @[[ps-ex#E7-18 两市新生平均身高差的置信区间:|E7-18]]
- [[#两个总体方差比的置信区间:|方差比区间]] @[[ps-ex#E7-16 两位化验员测量方差比的置信区间:|E7-16]]

### 考点解析

###### 顺序统计量、极差与中位数:

- 按大小排序 $X_{(1)}\le\dots\le X_{(n)}$。
- **区别** $X_{(k)}$ 是第 $k$ 小的值，$X_k$ 是第 $k$ 次抽到的值。

$$W=X_{(n)}-X_{(1)},\qquad
M=\begin{cases}X_{(m+1)},&n=2m+1,\\
(X_{(m)}+X_{(m+1)})/2,&n=2m.\end{cases}$$

连续总体中，第 $k$ 个位置左边有 $k-1$ 项，右边有 $n-k$ 项，故

$$f_{(k)}(x)=\frac{n!}{(k-1)!(n-k)!}F(x)^{k-1}[1-F(x)]^{n-k}f(x).$$

<u>例题</u>: 取 $k=n$；[[#方差 $D(X)$ 和标准差 $\sigma(X)$:|方差]] @[[ps-ex#E4-11 均匀样本最大值的期望与方差:|E4-11]]

###### 样本极值的分布:

由[[#极值分布 $Z=\min/\max(X,Y)$:|极值分布]]及样本的独立性，

| 统计量 | 事件转化 | 分布函数 |
| --- | --- | --- |
| 最大值 | $X_{(n)}\le x$ 等价于全部 $\le x$ | $F(x)^n$ |
| 最小值 | $X_{(1)}>x$ 等价于全部 $>x$ | $1-[1-F(x)]^n$ |

同一样本的最大值与最小值一般不独立。求它们的比值时，可回到原样本，按大小关系拆分积分区域。

<u>例题</u>:

- [[#指数分布:|指数分布]]；[[#二维连续型 $f(x,y)$:|区域概率]]；**对称性** @[[ps-ex#E6-9 两个指数样本的最小值与最大值之比\*:|E6-9]]
- [[#均匀分布 $X\sim U(a,b)$:|均匀分布]]；最大值 @[[ps-ex#F24-2-3: 两个独立均匀变量的最大值|F24-2-3]]
- [[#参数决定取值范围:|均匀分布上端点]] @[[ps-ex#F21-1-7: 均匀分布上端点的最大似然估计|F21-1-7]] @[[ps-ex#F23-3-1: 均匀分布上端点的估计及无偏性|F23-3-1]]

---

## 第七章 参数估计

*概念*:

- 参数估计 @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
	- **点估计** @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
		- 估计量 $\hat\theta(X_1,\ldots,X_n)$ @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
		- 估计值 $\hat\theta(x_1,\ldots,x_n)$ @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
	- **矩估计法** @[p.139-141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
	- **最大似然估计法**(极大似然估计法) @[p.141-144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
		- 似然函数 $L(\theta)$ @[p.141-142](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
		- 似然方程 @[p.142](attachment/概率论与数理统计教材%28第四版%29.pdf#page=158)
- <u>估计量的优良性准则</u>: @[p.144-147](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
	- **无偏性** @[p.144-145](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
		- 无偏估计量、有偏估计量 @[p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
		- 偏差(系统误差) $E(\hat\theta)-\theta$ @[p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
	- **有效性** @[p.145-146](attachment/概率论与数理统计教材%28第四版%29.pdf#page=161)
		- 最小方差无偏估计量 @[p.146](attachment/概率论与数理统计教材%28第四版%29.pdf#page=162)
	- **相合性**(一致性) @[p.146-147](attachment/概率论与数理统计教材%28第四版%29.pdf#page=162)
- **区间估计** @[p.148-156](attachment/概率论与数理统计教材%28第四版%29.pdf#page=164)
	- **置信区间** $[L,U]$ @[p.148](attachment/概率论与数理统计教材%28第四版%29.pdf#page=164)
	- **枢轴变量** $W$ @[p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)
	- 大样本方法、小样本方法 @[p.153-155](attachment/概率论与数理统计教材%28第四版%29.pdf#page=169)
	- 双侧置信区间 @[p.155](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)
	- **单侧置信区间** @[p.155-156](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)
		- 单侧置信下限、单侧置信上限 @[p.155-156](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)
- 总体中位数 @[p.156-157](attachment/概率论与数理统计教材%28第四版%29.pdf#page=172)

### 基本公式

#### 参数的点估计

###### 估计量与估计值:

| 对象 | 记号 | 含义 |
| --- | --- | --- |
| 待估参数 | $\theta$ | 固定、未知 |
| 估计量 | $\hat\theta(X_1,\ldots,X_n)$ | 用来估计 $\theta$ 的[[#统计量与抽样分布:\|统计量]]，抽样前随机 |
| 估计值 | $\hat\theta(x_1,\ldots,x_n)$ | 代入观测值后的数值 |

<u>例题</u>: **估计量**与**估计值** @[[ps-ex#E7-3 指数分布参数的极大似然估计值与矩估计量:|E7-3]]

###### 矩估计法:

1. 选取与未知参数有关且存在的[[#原点矩与中心矩:|总体矩]]。
2. 用相应的[[#样本均值、样本方差与样本矩:|样本矩]]替换。估计 $m$ 个参数时，通常列 $m$ 个独立方程。
3. 解方程，核对参数范围。若一阶矩不含待估参数，改用其他矩。

$$
E_\theta(X^k)=A_k=\frac1n\sum_{i=1}^n X_i^k,\qquad k=1,\ldots,m.
$$

| 待估参数 | 矩估计量 |
| --- | --- |
| 总体均值 $\mu$ | $\bar X$ |
| 总体方差 $\sigma^2$（均值未知） | $M_2=A_2-\bar X^2$，分母为 **$n$** |
| $U(a,b)$ 的两个端点 | $\hat a=\bar X-\sqrt{3M_2}$，$\hat b=\bar X+\sqrt{3M_2}$ |

<u>例题</u>:

- 样本矩与总体矩 @[[ps-ex#F22-1-6: 矩估计的定义|F22-1-6]]
- 一阶矩；[[#指数二次项积分的处理 $\displaystyle\,\int e^{-x^{2}}\,\mathrm{d}x$:|高斯积分]] @[[ps-ex#E7-1 瑞利分布的矩估计与极大似然估计:|E7-1]]
- [[#二项分布的变体:|几何分布]] @[[ps-ex#E7-2 几何分布参数的两种估计:|E7-2]]
- 离散型；**参数范围** @[[ps-ex#E7-5 离散分布参数的矩估计值与极大似然估计值:|E7-5]]

###### 最大似然估计与似然方程:

固定观测值，把[[#总体、简单随机样本与观测值:|联合分布律或联合密度]]看作参数的函数。

$$
L(\theta)=
\begin{cases}
\displaystyle\prod_i p(x_i;\theta),&\text{离散型},\\[3pt]
\displaystyle\prod_i f(x_i;\theta),&\text{连续型}.
\end{cases}
\qquad
\hat\theta=\mathop{\arg\max}_{\theta\in\Theta}L(\theta).
$$

1. 先写**参数范围**，只略去与参数无关的正常数因子。
2. $L>0$ 时取对数 $\ell=\ln L$，乘积变求和。内点可导时解 $\partial\ell/\partial\theta_j=0$。
3. 比较驻点、边界和不可导点。若最大值只能在被排除的端点达到，最大似然估计不存在。

下表假设样本使估计值落在参数空间内。正态模型要求样本不全相同。

| 总体 | 似然中与参数有关的部分 | 常用结果 |
| --- | --- | --- |
| $B(1,p)$ | $p^{\sum x_i}(1-p)^{n-\sum x_i}$ | $\hat p=\bar x$ |
| $P(\lambda)$ | $e^{-n\lambda}\lambda^{\sum x_i}$ | $\hat\lambda=\bar x$ |
| [[#指数分布:\|指数分布]]，速率 $\lambda$ | $\lambda^n e^{-\lambda\sum x_i}$ | $\hat\lambda=1/\bar x$ |

*正态总体，两参数未知* 先对 $\mu$ 求极值，再对 $\sigma^2$ 求极值。

$$
\begin{aligned}
\ell(\mu,\sigma^2)&=-\frac n2\ln(2\pi\sigma^2)-\frac{\sum_i(x_i-\mu)^2}{2\sigma^2},\\
\hat\mu&=\bar x,\qquad \hat\sigma^2=\frac1n\sum_i(x_i-\bar x)^2=m_2.
\end{aligned}
$$

<u>例题</u>:

- 按频数合并同类项 @[[ps-ex#E7-4 产品次品率的极大似然估计:|E7-4]] @[[ps-ex#E7-5 离散分布参数的矩估计值与极大似然估计值:|E7-5]]
- 与[[#矩估计法:|矩估计法]]对照 @[[ps-ex#E7-1 瑞利分布的矩估计与极大似然估计:|E7-1]] @[[ps-ex#E7-2 几何分布参数的两种估计:|E7-2]] @[[ps-ex#E7-3 指数分布参数的极大似然估计值与矩估计量:|E7-3]]
- 绝对值与尺度参数 @[[ps-ex#F22-6-1: 拉普拉斯分布参数的极大似然估计与无偏性|F22-6-1]]
- [[#连续型随机变量的函数 $Y=g(X)$:|函数密度]]；[[#正态分布的对称性:|对称性]] @[[ps-ex#F24-4-2: 正态测量绝对误差的密度与极大似然估计|F24-4-2]]

###### 参数决定取值范围:

*均匀分布* 若总体为 $U(a,b)$，按教材取闭区间上的密度，则

$$L(a,b)=(b-a)^{-n}\mathbf 1_{\{a\le x_{(1)},\ b\ge x_{(n)}\}}.$$

- 先用[[#样本极值的分布:|样本极值]]写出使 $L>0$ 的约束。
- 再让区间尽量短。当 $x_{(1)}<x_{(n)}$ 时，$\hat a=x_{(1)},\hat b=x_{(n)}$。
- 若总体为 $U(0,\theta)$，则 $\hat\theta=X_{(n)}$。由 $E(X_{(n)})=n\theta/(n+1)$ 可作无偏修正。

<u>例题</u>:

- **边界取最大值** @[[ps-ex#F21-1-7: 均匀分布上端点的最大似然估计|F21-1-7]]
- [[#矩估计法:|矩估计]]；[[#无偏性与偏差:|无偏修正]] @[[ps-ex#F23-3-1: 均匀分布上端点的估计及无偏性|F23-3-1]]

#### 估计量的优良性准则

###### 无偏性与偏差:

$$\operatorname{Bias}_\theta(\hat\theta)=E_\theta(\hat\theta)-\theta,\qquad
\text{无偏}\iff \forall\theta\in\Theta,\ E_\theta(\hat\theta)=\theta.$$

| 估计量 | 期望 | 结论 |
| --- | --- | --- |
| $A_k$ | $E(X^k)$ | 总体原点矩的无偏估计 |
| $M_2$ | $(n-1)\sigma^2/n$ | 低估总体方差 |
| $S^2$ | $\sigma^2$ | 总体方差的无偏估计 |
| $S$ | 一般小于 $\sigma$ | 开方后未必无偏 |

*分母的来源* 用[[#离差平方和与离差乘积和:|离差平方和]]拆掉 $\bar X$，再取期望。

$$
E\!\left[\sum_i(X_i-\bar X)^2\right]
=n\sigma^2-nD(\bar X)=(n-1)\sigma^2.
$$

<u>例题</u>:

- [[#期望的线性性与乘积的期望:|期望的线性性]]；**标准差**与方差 @[[ps-ex#E7-6 相邻样本差的平方和能否无偏估计标准差:|E7-6]]
- [[#二项分布 $X\sim B(n,p)$:|频数]]；[[#示性函数求平均次数:|示性函数]] @[[ps-ex#E7-7 用样本频数构造无偏估计量:|E7-7]]
- 已知均值与未知均值 @[[ps-ex#F21-1-8: 总体方差的无偏估计|F21-1-8]] @[[ps-ex#F24-1-5: 总体方差的无偏估计量|F24-1-5]]

###### 有效性与最小方差无偏估计:

- **先验证无偏性，再比方差**。对同一参数的两个无偏估计量，若任意参数值下 $D(\hat\theta_1)\le D(\hat\theta_2)$，则按教材称前者较有效。
- 若对所有无偏估计量都成立，才称为最小方差无偏估计量。
- 独立同分布样本的线性估计量 $\hat\mu=\sum c_iX_i$，要求对任意 $\mu$ 无偏时须有 $\sum c_i=1$。此时

$$
D(\hat\mu)=\sigma^2\sum_i c_i^2\ge\frac{\sigma^2}{n}=D(\bar X).
$$

<u>例题</u>:

- [[#独立随机变量的和与平均值:|系数平方和]] @[[ps-ex#E7-8 三个均值估计量的有效性:|E7-8]] @[[ps-ex#F23-1-8: 均值线性估计量的有效性|F23-1-8]]
- 统计量、无偏性与有效性 @[[ps-ex#F22-2-6: 统计量、无偏性与有效性|F22-2-6]]

###### 相合性与依概率收敛:

相合性要求估计量随样本容量增加而[[#依概率收敛 $X_n\xrightarrow{P}X$:|依概率收敛]]到真值。

$$\hat\theta_n\xrightarrow{P}\theta
\iff \forall\varepsilon>0,\quad P\{|\hat\theta_n-\theta|\ge\varepsilon\}\to0.$$

- **平均值型** 用[[#独立同分布大数定律与辛钦大数定律:|大数定律]]。
- **无偏且方差趋于零** 用[[#切比雪夫不等式:|切比雪夫不等式]]。
- **有偏也可相合** 若 $E(X^2)<\infty$，对 $X_i^2$ 和 $X_i$ 分别用大数定律。

$$M_2=A_2-\bar X^2\xrightarrow{P}E(X^2)-[E(X)]^2=\sigma^2.$$

- **充分条件** 若均方误差趋于 $0$，则估计量相合。

$$E[(\hat\theta_n-\theta)^2]=D(\hat\theta_n)+[E(\hat\theta_n)-\theta]^2.$$

<u>例题</u>:

- [[#伯努利大数定律:|伯努利大数定律]] @[[ps-ex#E7-9 伯努利样本二阶原点矩的相合性:|E7-9]]
- 正态总体；**有偏**与相合 @[例7.2.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=163)

#### 区间估计

###### 置信水平与枢轴变量:

$$P_\theta\{L(X_1,\dots,X_n)\le\theta\le U(X_1,\dots,X_n)\}=1-\alpha.$$

- **置信水平** 描述反复抽样构造的区间覆盖真值的长期比例。给定观测值后，区间与参数都已固定。
- **枢轴变量** $W(X_1,\dots,X_n;\theta)$ 可含待估参数，其分布不依赖未知参数。
- **构造** 按[[#上侧分位数与查表:|上侧分位数]]写出概率为 $1-\alpha$ 的不等式，再解出 $\theta$。以下双侧区间均取等尾，$[c\pm h]$ 表示 $[c-h,c+h]$。

<u>例题</u>:

- 置信度的含义 @[[ps-ex#F22-1-8: 置信度的含义|F22-1-8]]
- 由区间反求置信度 @[[ps-ex#F22-7-1: 总体均值的置信区间与给定区间的置信度|F22-7-1]]

###### 单个总体均值的置信区间:

设总体正态。由[[#单个正态总体的抽样分布:|单个正态总体的抽样分布]]，先看**总体方差**是否已知。

| 条件 | 枢轴变量 | $\mu$ 的双侧置信区间 |
| --- | --- | --- |
| $\sigma^2$ 已知 | $U=(\bar X-\mu)/(\sigma/\sqrt n)$ | $[\bar X\pm u_{\alpha/2}\sigma/\sqrt n]$ |
| $\sigma^2$ 未知 | $T=(\bar X-\mu)/(S/\sqrt n)$ | $[\bar X\pm t_{\alpha/2}(n-1)S/\sqrt n]$ |

<u>例题</u>:

- **已知**与**未知**方差 @[[ps-ex#E7-10 清漆干燥时间均值的置信区间:|E7-10]]
- 与[[#单个总体方差与标准差的置信区间:|标准差区间]]联立 @[[ps-ex#E7-14 加工时间均值与标准差的置信区间:|E7-14]]

###### 置信区间长度与样本容量:

正态总体方差已知，记允许的**全长**为 $L$，允许的半宽为 $\delta=L/2$。

$$
2u_{\alpha/2}\frac{\sigma}{\sqrt n}\le L
\quad\Longrightarrow\quad
n_{\min}=\left\lceil\left(\frac{2u_{\alpha/2}\sigma}{L}\right)^2\right\rceil.
$$

- 固定 $n$，置信水平越高，区间越长。
- 固定置信水平，半宽减半需要 $4$ 倍样本量。

<u>例题</u>:

- **全长**与半宽 @[[ps-ex#E7-13 由均值置信区间长度确定样本容量:|E7-13]]
- 置信度与区间长度 @[[ps-ex#F22-1-7: 均值置信区间长度与置信度|F22-1-7]] @[[ps-ex#F22-7-1: 总体均值的置信区间与给定区间的置信度|F22-7-1]]

###### 单个总体方差与标准差的置信区间:

设总体正态。先按均值是否已知选平方和 $Q$ 与自由度 $\nu$。

| 条件 | $Q$ | $\nu$ |
| --- | --- | --- |
| $\mu$ 已知 | $\sum_i(X_i-\mu)^2$ | $n$ |
| $\mu$ 未知 | $\sum_i(X_i-\bar X)^2=(n-1)S^2$ | $n-1$ |

由 $Q/\sigma^2\sim\chi^2(\nu)$，反解后**大分位数作下限的分母**。

$$I_{\sigma^2}=\left[\frac Q{\chi^2_{\alpha/2}(\nu)},\ \frac Q{\chi^2_{1-\alpha/2}(\nu)}\right].$$

求 $\sigma$ 的区间，分别对两端开方。

<u>例题</u>:

- [[#卡方分布与自由度:|自由度]] $n$ 与 $n-1$ @[[ps-ex#E7-11 月销量方差的置信区间:|E7-11]]
- 方差与标准差 @[[ps-ex#E7-14 加工时间均值与标准差的置信区间:|E7-14]] @[[ps-ex#F22-2-7: 正态总体方差的区间估计|F22-2-7]] @[[ps-ex#F24-3-4: 长度均值单侧检验与方差区间估计|F24-3-4]]

###### 两个总体均值差的置信区间:

两组独立正态样本，沿用[[#两个正态总体的抽样分布:|两个正态总体的抽样分布]]中的 $d=\bar X-\bar Y$、$S_w$ 与 $\nu=n_1+n_2-2$。

$$
I_{\mu_1-\mu_2}=
\begin{cases}
\displaystyle\left[d\pm u_{\alpha/2}\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}\right],&\text{两方差已知},\\[6pt]
\displaystyle\left[d\pm t_{\alpha/2}(\nu)S_w\sqrt{\frac1{n_1}+\frac1{n_2}}\right],&\text{两方差未知且相等}.
\end{cases}
$$

调换总体次序时两端变号并互换。判断有无显著差异时看区间是否包含 **$0$**。

<u>例题</u>:

- 合并方差 @[[ps-ex#E7-15 男女平均身高差的置信区间:|E7-15]] @[[ps-ex#E7-18 两市新生平均身高差的置信区间:|E7-18]]
- 与[[#两个总体均值差的检验:|单侧检验]]对照 @[[ps-ex#F23-3-2: 两门物理课的均值差区间与单侧检验|F23-3-2]]

###### 两个总体方差比的置信区间:

设两独立正态总体均值未知。令 $R=S_1^2/S_2^2$，$\nu_i=n_i-1$。由[[#F 分布与倒数公式:|F 分布与倒数公式]]，

$$
\begin{aligned}
\frac{R}{\sigma_1^2/\sigma_2^2}&\sim F(\nu_1,\nu_2),\\
I_{\sigma_1^2/\sigma_2^2}
&=\left[\frac R{F_{\alpha/2}(\nu_1,\nu_2)},\ R F_{\alpha/2}(\nu_2,\nu_1)\right].
\end{aligned}
$$

- 两均值均已知时，分别改用 $n_i^{-1}\sum_j(X_{ij}-\mu_i)^2$，自由度改为 $n_i$。
- 比较两总体方差是否相等，看区间是否包含 **$1$**。

<u>例题</u>:

- 方差比 @[[ps-ex#E7-16 两位化验员测量方差比的置信区间:|E7-16]]
- **交换自由度** @[例7.3.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=169)

###### 单侧置信上限与下限:

只保留一侧的有限端点，尾概率用 $\alpha$。记 $q_\alpha$ 与 $e$ 分别为均值区间的上侧临界值与标准误，$Q,\nu$ 同[[#单个总体方差与标准差的置信区间:|方差区间]]。

| 待估参数 | 下限 $L$，要求 $P(L\le\theta)=1-\alpha$ | 上限 $U$，要求 $P(\theta\le U)=1-\alpha$ |
| --- | --- | --- |
| $\mu$ | $\bar X-q_\alpha e$ | $\bar X+q_\alpha e$ |
| $\sigma^2$ | $Q/\chi^2_\alpha(\nu)$ | $Q/\chi^2_{1-\alpha}(\nu)$ |
| $\sigma$ | $\sqrt{Q/\chi^2_\alpha(\nu)}$ | $\sqrt{Q/\chi^2_{1-\alpha}(\nu)}$ |

<u>例题</u>:

- **下限** @[[ps-ex#E7-12 出租车行驶时间标准差的单侧置信下限:|E7-12]]
- **上限** @[[ps-ex#E7-17 电子管寿命标准差的单侧置信上限:|E7-17]]

###### 大样本近似置信区间:

- **总体均值** 独立同分布且方差有限、非零时，用[[#独立同分布中心极限定理:|独立同分布中心极限定理]]和 $S$ 的相合性，得近似区间 $[\bar X\pm u_{\alpha/2}S/\sqrt n]$。
- **比例与泊松参数** 令 $z=u_{\alpha/2}$，把参数留在标准误中，平方后解二次不等式，取两根之间的可行部分。

| 总体 | 不等式 |
| --- | --- |
| 伯努利，$\hat p=m/n$ | $n(\hat p-p)^2\le z^2p(1-p)$ |
| 泊松，参数 $\lambda$ | $n(\bar X-\lambda)^2\le z^2\lambda$ |

<u>例题</u>:

- [[#棣莫弗–拉普拉斯中心极限定理:|二项分布]] @[例7.3.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=169)
- 泊松分布 @[例7.3.7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=170)

### 考点解析

###### 用顺序统计量估计位置参数:

- *柯西总体* [[#数学期望是否存在:|期望不存在]]，用[[#顺序统计量、极差与中位数:|样本中位数]]估计对称中心 $\theta$。
- *不完全正态样本* 若保留了对称秩的两个观测 $A=X_{(n-r+1)},B=X_{(r)}$，其中 $(n+1)/2<r<n$，则可用

$$H=\frac{A+B-2\mu}{B-A}.$$

将各顺序统计量标准化后，$\mu,\sigma$ 同时消去，故 $H$ 可作[[#置信水平与枢轴变量:|枢轴变量]]。若 $P\{|H|\le h\}=1-\alpha$，则区间为 $[(A+B)/2\pm h(B-A)/2]$。

<u>例题</u>:

- 总体中位数 @[§7.4（一）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=172)
- 不完全样本 @[§7.4（二）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=173)

---

## 第八章 假设检验

*概念*:

- **假设检验** @[p.162-164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=178)
	- 原假设(零假设) $H_0$ @[p.162](attachment/概率论与数理统计教材%28第四版%29.pdf#page=178)
	- **备择假设**(对立假设) $H_1$ @[p.162](attachment/概率论与数理统计教材%28第四版%29.pdf#page=178)
	- 单侧检验、双侧检验 @[p.163-164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
	- 检验统计量 $W$ @[p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
	- 接受域(不拒绝域)、**拒绝域** $\mathcal R$ @[p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
	- **第一类错误**(弃真) @[p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
	- **第二类错误**(纳伪) @[p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
	- 显著性水平(检验水平) $\alpha$ @[p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
- 参数检验 @[p.163-164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
	- **$U$ 检验法** @[p.165](attachment/概率论与数理统计教材%28第四版%29.pdf#page=181)
	- **$t$ 检验法** @[p.165-166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=181)
	- **$\chi^2$ 检验法** @[p.167](attachment/概率论与数理统计教材%28第四版%29.pdf#page=183)
	- 两样本 $U$ 检验、两样本 $t$ 检验 @[p.168-169](attachment/概率论与数理统计教材%28第四版%29.pdf#page=184)
	- 配对检验 @[p.170](attachment/概率论与数理统计教材%28第四版%29.pdf#page=186)
	- **$F$ 检验法**、方差齐性检验 @[p.171-172](attachment/概率论与数理统计教材%28第四版%29.pdf#page=187)
	- 大样本检验 @[p.172-173](attachment/概率论与数理统计教材%28第四版%29.pdf#page=188)
- 非参数检验 @[p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
	- **分布的假设检验**(拟合优度检验) @[p.173-177](attachment/概率论与数理统计教材%28第四版%29.pdf#page=189)
		- 理论频数 $np_i$、经验频数 $\nu_i$ @[p.174](attachment/概率论与数理统计教材%28第四版%29.pdf#page=190)
		- 皮尔逊 $\chi^2$ 统计量 @[p.174-175](attachment/概率论与数理统计教材%28第四版%29.pdf#page=190)
	- 符号检验 @[p.179](attachment/概率论与数理统计教材%28第四版%29.pdf#page=195)
- 异常值 @[p.178](attachment/概率论与数理统计教材%28第四版%29.pdf#page=194)
	- 格拉布斯检验(Grubbs 检验) @[p.178-179](attachment/概率论与数理统计教材%28第四版%29.pdf#page=194)

#### 概念理解

###### 原假设、备择假设与拒绝域:

依据[[#小概率实际推断原理与 $3\sigma$ 原理:|小概率实际推断原理]]，若观测结果落入 $H_0$ 下预先选定的小概率区域，就拒绝 $H_0$。

1. 从题意确定要找证据支持的方向，写出 $H_1$，把等号放在 $H_0$ 一侧。
2. 在 $H_0$ 下确定统计量的分布。下表中的单侧检验按边界 $\theta=\theta_0$ 定临界值。
3. 用显著性水平 $\alpha$ 定拒绝域，最后代入样本。未落入拒绝域时写**不拒绝 $H_0$**，不能断言 $H_0$ 已被证明。

*方向速查* 设 $W$ 随参数增大倾向于变大，$w_\alpha$ 为边界分布的[[#上侧分位数与查表:|上侧分位数]]。

| 题意 | $H_0$ | $H_1$ | 拒绝域 |
| --- | --- | --- | --- |
| 有无变化 | $\theta=\theta_0$ | $\theta\ne\theta_0$ | $W<w_{1-\alpha/2}$ 或 $W>w_{\alpha/2}$ |
| 是否增大 | $\theta\le\theta_0$ | $\theta>\theta_0$ | $W>w_\alpha$ |
| 是否减小 | $\theta\ge\theta_0$ | $\theta<\theta_0$ | $W<w_{1-\alpha}$ |

对标准正态或 $t$ 分布，左侧临界值为 $-w_\alpha$，双侧拒绝域可写成 $|W|>w_{\alpha/2}$。

<u>例题</u>:

- **双侧**与右侧；[[#单个总体均值的检验:|单样本 t 检验]] @[[ps-ex#E8-7 平均睡眠时间增加三小时的检验:|E8-7]]
- 拒绝域方向与显著性水平 @[[ps-ex#E8-11 三个拒绝域的显著性水平与合理性:|E8-11]]

###### 两类错误与显著性水平:

| 实际情况 | 拒绝 $H_0$ | 不拒绝 $H_0$ |
| --- | --- | --- |
| $H_0$ 为真 | **第一类**，弃真 | 正确 |
| $H_1$ 为真 | 正确 | **第二类**，纳伪 |

记拒绝域为 $\mathcal R$。水平为 $\alpha$ 的检验要求 $H_0$ 下犯第一类错误的概率不超过 $\alpha$。

$$
\sup_{\theta\in\Theta_0}P_\theta\{W\in\mathcal R\}\le\alpha,\qquad
\beta(\theta_1)=P_{\theta_1}\{W\notin\mathcal R\},\quad\theta_1\in\Theta_1.
$$

- 求 $\alpha$ 时按原假设计算。求 $\beta$ 时**拒绝域不动**，改用指定备择值下的分布。
- 若不拒绝域为 $a\le\bar X\le b$，总体正态且 $\sigma$ 已知，则

$$
\beta(\mu_1)=\Phi\!\left(\frac{b-\mu_1}{\sigma/\sqrt n}\right)
-\Phi\!\left(\frac{a-\mu_1}{\sigma/\sqrt n}\right).
$$

- 固定样本量，缩小拒绝域通常使 $\beta$ 增大。固定 $\alpha$，可通过增加样本量提高检出差异的能力。

<u>例题</u>:

- 第一类错误 @[[ps-ex#F21-1-9: 第一类错误|F21-1-9]] @[[ps-ex#E8-11 三个拒绝域的显著性水平与合理性:|E8-11]]
- **更换分布**；[[#平移、伸缩与标准化 $X^*$:|标准化]] @[[ps-ex#E8-12 拒绝域与第二类错误概率:|E8-12]]

### 基本公式

#### 正态总体的参数检验

###### 单个总体均值的检验:

由[[#单个正态总体的抽样分布:|单个正态总体的抽样分布]]，在 $\mu=\mu_0$ 下选取统计量。

| 条件 | 统计量 | 分布 | 双侧拒绝域 |
| --- | --- | --- | --- |
| $\sigma^2$ 已知 | $U=(\bar X-\mu_0)/(\sigma/\sqrt n)$ | $N(0,1)$ | $\lvert U\rvert>u_{\alpha/2}$ |
| $\sigma^2$ 未知 | $T=(\bar X-\mu_0)/(S/\sqrt n)$ | $t(n-1)$ | $\lvert T\rvert>t_{\alpha/2}(n-1)$ |

- 给出**样本**标准差 $s$ 仍属总体方差未知。
- 双侧检验与同一水平的[[#单个总体均值的置信区间:|双侧置信区间]]对应。$\mu_0$ 落在区间外即拒绝 $H_0$。

<u>例题</u>:

- $U$ 检验 @[[ps-ex#E8-1 已知标准差时的总体均值检验:|E8-1]]
- 双侧 $t$ 检验 @[[ps-ex#E8-2 矿砂平均含镍量的检验:|E8-2]] @[[ps-ex#F21-6-1: 考试平均成绩的双侧检验|F21-6-1]]
- 单侧 $t$ 检验 @[[ps-ex#E8-5 溶液水分的均值与标准差单侧检验:|E8-5]] @[[ps-ex#F24-3-4: 长度均值单侧检验与方差区间估计|F24-3-4]]

###### 单个总体方差的检验:

检验标准差时先将假设中的 $\sigma_0$ **平方**。在 $\sigma^2=\sigma_0^2$ 下，沿用[[#单个总体方差与标准差的置信区间:|平方和与自由度]]。

$$
K=\frac Q{\sigma_0^2}\sim\chi^2(\nu),\qquad
(Q,\nu)=
\begin{cases}
(\sum_i(X_i-\mu)^2,n),&\mu\text{ 已知},\\
((n-1)S^2,n-1),&\mu\text{ 未知}.
\end{cases}
$$

| $H_1$ | 拒绝域 |
| --- | --- |
| $\sigma^2\ne\sigma_0^2$ | $K<\chi^2_{1-\alpha/2}(\nu)$ 或 $K>\chi^2_{\alpha/2}(\nu)$ |
| $\sigma^2>\sigma_0^2$ | $K>\chi^2_\alpha(\nu)$ |
| $\sigma^2<\sigma_0^2$ | $K<\chi^2_{1-\alpha}(\nu)$ |

<u>例题</u>:

- 双侧；[[#样本均值、样本方差与样本矩:|方差分母]] @[[ps-ex#E8-3 保险丝熔化时间的方差检验:|E8-3]] @[[ps-ex#E8-4 包装物品重量的方差是否变化:|E8-4]]
- 左尾与右尾 @[[ps-ex#E8-5 溶液水分的均值与标准差单侧检验:|E8-5]] @[[ps-ex#E8-6 自动装罐机是否需要检修:|E8-6]]
- 与[[#单个总体均值的检验:|均值检验]]对照 @[[ps-ex#E8-9 食盐包装机的均值与方差检验:|E8-9]]

###### 两个总体均值差的检验:

两组独立正态样本。先固定顺序 $d=\bar X-\bar Y$，设原假设的边界为 $\mu_1-\mu_2=\Delta_0$。

| 条件 | 标准误 $e$ | $(d-\Delta_0)/e$ 的分布 |
| --- | --- | --- |
| 两方差已知 | $\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}$ | $N(0,1)$ |
| 两方差未知且相等 | $S_w\sqrt{1/n_1+1/n_2}$ | $t(n_1+n_2-2)$ |

*补充：不假定等方差* 可用 Welch 近似。令 $v_i=S_i^2/n_i$，则

$$
T=\frac{d-\Delta_0}{\sqrt{v_1+v_2}},\qquad
\nu\approx\frac{(v_1+v_2)^2}{v_1^2/(n_1-1)+v_2^2/(n_2-1)}.
$$

用 $t(\nu)$ 近似查表。若交换样本顺序，差值与检验方向要同时改变。

<u>例题</u>:

- [[#两个正态总体的抽样分布:|合并方差]]；单侧检验 @[[ps-ex#F23-3-2: 两门物理课的均值差区间与单侧检验|F23-3-2]]
- **不假定等方差**；[[#大样本检验与正态近似:|大样本近似]] @[[ps-ex#E8-8 两种枪弹平均速度的单侧比较:|E8-8]]

###### 配对样本与独立样本:

| 数据来源 | 处理 | 自由度 |
| --- | --- | --- |
| 独立两组，正态等方差且方差未知 | [[#两个总体均值差的检验:\|两样本 t 检验]] | $n_1+n_2-2$ |
| 同一对象前后测量或逐对匹配 | 先作差 $D_i=X_i-Y_i$ | $n-1$，$n$ 为对数 |

若各对差值独立同分布于正态总体，检验 $E(D_i)=\Delta_0$ 时用[[#单个总体均值的检验:|单样本 t 检验]]。分母用**差值的样本标准差**。

$$T=\frac{\bar D-\Delta_0}{S_D/\sqrt n}\sim t(n-1).$$

<u>例题</u>: 配对 $t$ 检验与[[#符号检验:|符号检验]] @[§8.4（二）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=195)

###### 方差齐性检验:

两组独立正态样本，均值未知。检验 $H_0:\sigma_1^2=\sigma_2^2$ 时，令 $\nu_i=n_i-1$。

$$F=\frac{S_1^2}{S_2^2}\sim F(\nu_1,\nu_2).$$

| $H_1$ | 拒绝域 |
| --- | --- |
| $\sigma_1^2>\sigma_2^2$ | $F>F_\alpha(\nu_1,\nu_2)$ |
| $\sigma_1^2<\sigma_2^2$ | $1/F>F_\alpha(\nu_2,\nu_1)$ |
| $\sigma_1^2\ne\sigma_2^2$ | 上两行取并集，$\alpha$ 均换成 $\alpha/2$ |

<u>例题</u>:

- [[#F 分布与倒数公式:|交换自由度]] @[例8.2.4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=187)
- 对照[[#两个总体方差比的置信区间:|方差比区间]] @[[ps-ex#E7-16 两位化验员测量方差比的置信区间:|E7-16]]

#### 大样本与分布检验

###### 大样本检验与正态近似:

| 检验对象 | 边界条件 | 近似标准正态统计量 |
| --- | --- | --- |
| 独立两总体均值差 | $\mu_1-\mu_2=\Delta_0$ | $(\bar X-\bar Y-\Delta_0)/\sqrt{S_1^2/n_1+S_2^2/n_2}$ |
| 伯努利成功概率 | $p=p_0$ | $(m-np_0)/\sqrt{np_0(1-p_0)}$ |

- 均值差要求两组样本量均充分大，且各总体方差有限、非零。
- 比例检验用[[#棣莫弗–拉普拉斯中心极限定理:|二项分布的正态近似]]，标准误用 **$p_0$**。若 $np_0$ 或 $n(1-p_0)$ 很小，优先按[[#二项分布 $X\sim B(n,p)$:|二项分布]]直接求尾概率。

<u>例题</u>:

- 不等方差；[[#独立同分布中心极限定理:|正态近似]] @[例8.2.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=188)
- 比例检验；**正态近似的局限** @[例8.2.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=189)

###### 卡方拟合优度检验:

$H_0$ 给出总体分布或分布族。偏差越大越不利于 $H_0$，故用**右尾**。

1. 分组覆盖全部取值范围。连续型分组 $(a_{i-1},a_i]$ 的概率为 $p_i=F_0(a_i)-F_0(a_{i-1})$。
2. 按 $H_0$ 计算理论频数 $np_i$，记实际频数为 $\nu_i$。理论频数过小时合并相邻组，通常使各组理论频数至少为 $5$。
3. 以**合并后**的组数 $k$ 计算自由度。完全指定分布时 $r=0$。按教材的常规分组估计法，拟合 $r$ 个独立参数时再减 $r$。须有 **$k\ge r+2$**，保证自由度为正。
4. 计算统计量，按大样本近似判定。

$$
K=\sum_{i=1}^k\frac{(\nu_i-np_i)^2}{np_i},\qquad
K>\chi^2_{\alpha}(k-1-r)\ \Longrightarrow\ \text{拒绝 }H_0.
$$

| 分布假设 | 待估参数个数 $r$ | 自由度 |
| --- | --- | --- |
| 各组概率已知 | $0$ | $k-1$ |
| 泊松分布，$\lambda$ 未知 | $1$ | $k-2$ |
| 正态分布，$\mu,\sigma^2$ 未知 | $2$ | $k-3$ |

<u>例题</u>:

- 理论频数已知 @[例8.3.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=190)
- [[#最大似然估计与似然方程:|估参]]与尾组合并 @[例8.3.2](attachment/概率论与数理统计教材%28第四版%29.pdf#page=192)
- 区间分组；**自由度** @[例8.3.3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=193)

### 考点解析

###### 异常值的格拉布斯检验:

正态样本中检验单个可疑极端值，$H_0$ 为无异常值。用全样本的 $\bar X,S$ 计算。

| 检验方向 | 统计量 |
| --- | --- |
| 极小值可疑 | $G_{\min}=(\bar X-X_{(1)})/S$ |
| 极大值可疑 | $G_{\max}=(X_{(n)}-\bar X)/S$ |
| 未预定方向 | $G=\max(G_{\min},G_{\max})$ |

按样本量、显著性水平及单侧或双侧方向查相应临界值。超过临界值后还需核查观测和记录过程。

<u>例题</u>: [[#顺序统计量、极差与中位数:|极小值]] @[例8.4.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=194)

###### 符号检验:

1. 对独立的配对差 $D_i=X_i-Y_i$ 只记正负号，剔除零差后记有效对数为 $n$。
2. 原假设为正负号等可能。连续且中位数为 $0$ 时满足此条件。
3. 令 $W$ 为正号数，则 $W\sim B(n,1/2)$。正号过多看右尾，过少看左尾。双侧时合计两端概率，离散分布的实际水平可小于 $\alpha$。

<u>例题</u>: [[#配对样本与独立样本:|配对差]]；[[#二项分布 $X\sim B(n,p)$:|二项分布]] @[§8.4（二）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=195)

---

## 第九章 回归分析

*概念*:

- **回归分析** @[p.183-184](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
	- 确定性关系、相关关系 @[p.183](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
	- 自变量 $X$、因变量 $Y$ @[p.183](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
	- 随机误差 $\varepsilon$ @[p.183](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
	- **回归函数** $\mu(x)$、回归方程 @[p.183-184](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
	- 一元回归、多元回归 @[p.184](attachment/概率论与数理统计教材%28第四版%29.pdf#page=200)
- **一元线性回归模型** @[p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
	- 一元正态线性回归模型 @[p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
	- 回归常数 $a$、**回归系数** $b$ @[p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
	- 残差 $e_i$、**残差平方和** $Q_E$ @[p.185-186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
	- **最小二乘法** @[p.185-186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
		- 正规方程组 @[p.186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=202)
		- **经验回归方程** $\hat y=\hat a+\hat b x$ @[p.186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=202)
	- 散点图 @[p.187](attachment/概率论与数理统计教材%28第四版%29.pdf#page=203)
	- 回归系数估计量的抽样分布 @[p.188-189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=204)
- **回归显著性检验** @[p.189-192](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)
	- 总离差平方和 $Q_T$ @[p.190](attachment/概率论与数理统计教材%28第四版%29.pdf#page=206)
	- 回归离差平方和 $Q_R$ @[p.190-191](attachment/概率论与数理统计教材%28第四版%29.pdf#page=206)
	- **样本相关系数** $R$ @[p.191-192](attachment/概率论与数理统计教材%28第四版%29.pdf#page=207)
	- 相关系数检验法 @[p.191-192](attachment/概率论与数理统计教材%28第四版%29.pdf#page=207)
- 多元线性回归模型 $\mathbf Y=X\mathbf b+\boldsymbol\varepsilon$ @[p.193](attachment/概率论与数理统计教材%28第四版%29.pdf#page=209)
	- 偏回归系数 $b_j$ @[p.193](attachment/概率论与数理统计教材%28第四版%29.pdf#page=209)
	- 多元回归的整体显著性检验 @[p.197-198](attachment/概率论与数理统计教材%28第四版%29.pdf#page=213)
	- 复相关系数 $R^*$ @[p.198-199](attachment/概率论与数理统计教材%28第四版%29.pdf#page=214)
- 非线性回归的线性化 @[p.199-205](attachment/概率论与数理统计教材%28第四版%29.pdf#page=215)
	- 变量替换 @[p.200-204](attachment/概率论与数理统计教材%28第四版%29.pdf#page=216)
	- 一元多项式回归 @[p.205-206](attachment/概率论与数理统计教材%28第四版%29.pdf#page=221)
- **预测区间** @[p.206-208](attachment/概率论与数理统计教材%28第四版%29.pdf#page=222)
- 控制区间 @[p.208](attachment/概率论与数理统计教材%28第四版%29.pdf#page=224)
- 交调、信噪比 $\mathrm{SNR}$ @[p.208-211](attachment/概率论与数理统计教材%28第四版%29.pdf#page=224)

#### 概念理解

###### 回归函数与线性回归模型:

| 对象 | 表达式 | 含义 |
| --- | --- | --- |
| 理论回归函数 | $\mu(x)=E(Y\mid X=x)$ | 给定 $x$ 时的平均响应 |
| 一元线性回归 | $Y_i=a+bx_i+\varepsilon_i$ | 截距 $a$，斜率 $b$ |
| 经验回归方程 | $\hat y=\hat a+\hat b x$ | 由样本拟合的直线 |
| 随机误差 | $\varepsilon_i=Y_i-(a+bx_i)$ | 相对真实均值的偏差 |
| 残差 | $e_i=y_i-\hat y_i$ | 相对拟合值的偏差 |

- 固定 $x_i$，假设各误差相互独立、均值为 $0$、方差同为 $\sigma^2$。正态线性模型再假设 $\varepsilon_i\sim N(0,\sigma^2)$。
- 散点图先看方向、弯曲和离群点。求 **$Y$ 对 $X$** 的回归时最小化纵向残差平方和，交换变量后一般要重新拟合。

<u>例题</u>:

- 散点图与经验回归方程 @[[ps-ex#E9-1 挂物质量与弹簧长度的线性回归:|E9-1]]
- 正态误差；[[#最大似然估计与似然方程:|极大似然]] @[[ps-ex#E9-3 一元线性正态回归模型的极大似然估计:|E9-3]]

### 基本公式

#### 一元线性回归

###### 最小二乘法与正规方程组:

1. 设 $Q(a,b)=\sum_i(y_i-a-bx_i)^2$。分别对 $a,b$ 求偏导并令其为 $0$。
2. 解正规方程组。记 $l_{xx},l_{xy},l_{yy}$ 为[[#离差平方和与离差乘积和:|离差平方和与离差乘积和]]中的 $L_{xx},L_{xy},L_{yy}$。

$$
\begin{cases}
n\hat a+\hat b\sum_i x_i=\sum_i y_i,\\
\hat a\sum_i x_i+\hat b\sum_i x_i^2=\sum_i x_iy_i.
\end{cases}
$$

$$
\hat b=\frac{l_{xy}}{l_{xx}},\quad \hat a=\bar y-\hat b\bar x\quad(l_{xx}>0).
$$

*验算* 写出 $\hat y=\bar y+\hat b(x-\bar x)$。带截距的直线必过 **$(\bar x,\bar y)$**，且 $\sum_i e_i=\sum_i x_ie_i=0$。

<u>例题</u>:

- 先斜率后截距 @[[ps-ex#F24-2-5: 得率对反应温度的回归|F24-2-5]]
- **$a$ 为斜率**；误差均值 @[[ps-ex#F22-2-8: 回归斜率与截距的最小二乘估计|F22-2-8]]
- 样本中心 @[[ps-ex#F23-1-10: 经验回归直线通过样本中心|F23-1-10]]

###### 平方和分解与误差方差估计:

一元线性回归含截距，$l_{xx}>0,n>2$。由 $\sum_i e_i(\hat y_i-\bar y)=0$ 得 $Q_T=Q_R+Q_E$。

| 平方和       | 定义                          | 计算式                               | 自由度   |
| --------- | --------------------------- | --------------------------------- | ----- |
| 总离差 $Q_T$ | $\sum_i(y_i-\bar y)^2$      | $l_{yy}$                          | $n-1$ |
| 回归 $Q_R$  | $\sum_i(\hat y_i-\bar y)^2$ | $\hat b^2 l_{xx}=l_{xy}^2/l_{xx}$ | $1$   |
| 残差 $Q_E$  | $\sum_i(y_i-\hat y_i)^2$    | $Q_T-Q_R$                         | $n-2$ |

| 对 $\sigma^2$ 的估计 | 结果 | 分母的来源 |
| --- | --- | --- |
| 正态模型的最大似然估计（$Q_E>0$） | $Q_E/n$ | 对数似然中的 $n$ |
| **无偏估计** | $\hat\sigma^2=Q_E/(n-2)$ | 估计 $a,b$ 消耗两个自由度 |

<u>例题</u>:

- [[#最大似然估计与似然方程:|极大似然]] @[[ps-ex#E9-3 一元线性正态回归模型的极大似然估计:|E9-3]]
- [[#无偏性与偏差:|无偏修正]] @[[ps-ex#E9-4 单位成本对制作数量倒数的回归:|E9-4]]
- 平方和分解 @[[ps-ex#F21-7-1: 产量与总成本的线性回归及显著性检验|F21-7-1]]

###### 回归系数的抽样分布:

正态线性模型下，固定各 $x_i$。$\hat a,\hat b$ 是 $Y_i$ 的线性组合。

$$
\begin{aligned}
\hat b&\sim N\!\left(b,\frac{\sigma^2}{l_{xx}}\right),\\
\hat a&\sim N\!\left(a,\sigma^2\left(\frac1n+\frac{\bar x^2}{l_{xx}}\right)\right),\\
\frac{Q_E}{\sigma^2}&\sim\chi^2(n-2).
\end{aligned}
$$

- $\hat\sigma^2$ 与 $(\hat a,\hat b)$ 独立。$\hat a$ 与 $\hat b$ 一般不独立。
- $l_{xx}$ 越大，斜率估计的方差越小。
- 用[[#t 分布的构造:|t 分布的构造]]可得 $b$ 的双侧置信区间。

$$
\left[\hat b\pm t_{\alpha/2}(n-2)\frac{\hat\sigma}{\sqrt{l_{xx}}}\right].
$$

<u>例题</u>: 斜率的标准误；[[#回归显著性的三种检验:|斜率检验]] @[[ps-ex#E9-5 腐蚀深度对腐蚀时间的回归与斜率检验:|E9-5]]

###### 样本相关系数与回归斜率:

设 $l_{xx},l_{yy}>0$。用样本的离差和计算[[#相关系数 $\rho_{XY}$:|相关系数]]。

$$R=\frac{l_{xy}}{\sqrt{l_{xx}l_{yy}}},\qquad
\hat b=R\sqrt{\frac{l_{yy}}{l_{xx}}},\qquad R^2=\frac{Q_R}{Q_T}.$$

- $R$ 与 $\hat b$ **同号**。$R$ 无量纲，$\hat b$ 带有 $Y$ 单位与 $X$ 单位之比。
- $R^2$ 表示直线解释的总离差平方和比例。$R=0$ 仍可能有非线性关系。

<u>例题</u>:

- 相关系数与经验回归方程 @[[ps-ex#E9-2 回收率与原材料有效成分的相关性:|E9-2]]
- 相关系数；[[#回归显著性的三种检验:|显著性检验]] @[[ps-ex#E9-6 生产费用对产量的回归与预测:|E9-6]]

###### 回归显著性的三种检验:

一元正态线性模型含截距。检验 $H_0:b=0$ 对 $H_1:b\ne0$，自由度 $\nu=n-2$。

| 方法 | 统计量 | 拒绝域 |
| --- | --- | --- |
| $t$ 检验 | $T=\hat b\sqrt{l_{xx}}/\hat\sigma$ | $\lvert T\rvert>t_{\alpha/2}(\nu)$ |
| $F$ 检验 | $F=Q_R/(Q_E/\nu)$ | $F>F_\alpha(1,\nu)$ |
| 相关系数检验 | $R=l_{xy}/\sqrt{l_{xx}l_{yy}}$ | $\lvert R\rvert>R_\alpha(\nu)$ |

$$
F=T^2=\frac{\nu R^2}{1-R^2},\qquad
R_\alpha(\nu)=\sqrt{\frac{F_\alpha(1,\nu)}{\nu+F_\alpha(1,\nu)}}.
$$

- 由[[#F 分布与倒数公式:|t 分布与 F 分布的关系]]，三种方法的双侧斜率检验等价。要判断斜率是否为正，保留 $T$ 的符号，改用右侧检验。
- 对二维正态总体的独立样本，也可用 $R$ 检验 $H_0:\rho=0$。查教材相关系数临界值表时直接用 $\alpha$。

<u>例题</u>:

- **斜率** $t$ 检验 @[[ps-ex#E9-5 腐蚀深度对腐蚀时间的回归与斜率检验:|E9-5]]
- 相关系数检验 @[[ps-ex#E9-2 回收率与原材料有效成分的相关性:|E9-2]] @[[ps-ex#E9-6 生产费用对产量的回归与预测:|E9-6]]
- [[#平方和分解与误差方差估计:|平方和]]与回归显著性 @[[ps-ex#F21-7-1: 产量与总成本的线性回归及显著性检验|F21-7-1]]

#### 多元线性回归

###### 多元线性回归的矩阵形式:

$n$ 次观测，$k$ 个自变量。$X$ 的第 $i$ 行为 $(1,x_{i1},\ldots,x_{ik})$，第一个 $1$ 对应截距。其余自变量固定时，$x_j$ 每增加一个单位，平均响应改变 $b_j$。

$$
\mathbf Y=X\mathbf b+\boldsymbol\varepsilon,\qquad
X^{\mathrm T}X\hat{\mathbf b}=X^{\mathrm T}\mathbf Y.
$$

- **满列秩**时，正规方程有唯一解。若不满秩，最小二乘系数不唯一，拟合值仍唯一。
- 满列秩、$n>k+1$、误差独立同方差且均值为 $0$ 时，

$$
\begin{aligned}
\hat{\mathbf b}&=(X^{\mathrm T}X)^{-1}X^{\mathrm T}\mathbf Y,\\
Q_E&=\mathbf Y^{\mathrm T}\mathbf Y-\hat{\mathbf b}^{\mathrm T}X^{\mathrm T}\mathbf Y,\qquad
\hat\sigma^2=\frac{Q_E}{n-k-1},\\
E(\hat{\mathbf b})&=\mathbf b,\qquad C_{\hat{\mathbf b}}=\sigma^2(X^{\mathrm T}X)^{-1}.
\end{aligned}
$$

正态误差下，$\hat{\mathbf b}$ 服从[[#多维正态分布 $N(\boldsymbol\mu,C)$ 的密度:|多维正态分布]]，$Q_E/\sigma^2\sim\chi^2(n-k-1)$。

<u>例题</u>: 矩阵求解；**残差自由度** @[例9.3.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=211)

###### 多元回归的整体显著性与复相关系数:

含截距、设计矩阵满列秩，误差独立同分布于 $N(0,\sigma^2)$。检验 $H_0:b_1=\cdots=b_k=0$，不检验截距 $b_0$。

$$
F=\frac{Q_R/k}{Q_E/(n-k-1)},\qquad
R^*=\sqrt{\frac{Q_R}{Q_T}},\qquad Q_R=Q_T-Q_E.
$$

| 判断 | 结论 |
| --- | --- |
| $F>F_\alpha(k,n-k-1)$ | 至少一个斜率非零，不能推出每个都显著 |
| $k=1$ | 还原为一元回归，$R^*=\lvert R\rvert$ |
| $Q_T>0$ | $0\le R^*\le1$，不保留回归方向 |

<u>例题</u>: 整体 $F$ 检验；复相关系数 @[例9.3.2](attachment/概率论与数理统计教材%28第四版%29.pdf#page=214)

### 考点解析

#### 非线性回归的线性化

###### 变量替换与参数还原:

先把曲线写成 $v=A+Bu$，在变换后的数据上用[[#最小二乘法与正规方程组:|最小二乘法]]，最后还原参数。取倒数须非零，取对数须为正。

| 曲线 | $u$ | $v$ | $(A,B)$ |
| --- | --- | --- | --- |
| $y=a+b/x$ | $1/x$ | $y$ | $(a,b)$ |
| $1/y=a+b/x$ | $1/x$ | $1/y$ | $(a,b)$ |
| $y=a+b\ln x$ | $\ln x$ | $y$ | $(a,b)$ |
| $y=ax^b$ | $\ln x$ | $\ln y$ | $(\ln a,b)$ |
| $y=ae^{bx}$ | $x$ | $\ln y$ | $(\ln a,b)$ |
| $y=ae^{b/x}$ | $1/x$ | $\ln y$ | $(\ln a,b)$ |
| $y=1/(a+be^{-x})$ | $e^{-x}$ | $1/y$ | $(a,b)$ |

- 只变换自变量时，原来的加性误差结构保留。
- 变换因变量后，最小化的是变换尺度上的残差平方和。套用显著性检验前须重新检查误差假设。

<u>例题</u>:

- **自变量取倒数** @[[ps-ex#E9-4 单位成本对制作数量倒数的回归:|E9-4]]
- 因变量取对数；截距还原 @[例9.4.4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=220)

###### 一元多项式回归:

- 将 $x,x^2,\ldots,x^k$ 当作 $k$ 个自变量。曲线对 $x$ 可非线性，对待估系数仍是线性的。
- 设计矩阵第 $i$ 行为 $(1,x_i,x_i^2,\dots,x_i^k)$，用[[#多元线性回归的矩阵形式:|正规方程]]求解。满列秩时残差自由度为 $n-k-1$。

$$Y_i=b_0+b_1x_i+\dots+b_kx_i^k+\varepsilon_i.$$

<u>例题</u>: 二次项；[[#多元回归的整体显著性与复相关系数:|整体检验]] @[例9.4.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=221)

###### 过定点的回归直线:

已知直线必须过 $(x_0,y_0)$，令 $u_i=x_i-x_0$，$v_i=y_i-y_0$，只拟合 $v_i=bu_i+\varepsilon_i$。

$$
\hat b=\frac{\sum_i u_iv_i}{\sum_i u_i^2},\qquad
\hat y=y_0+\hat b(x-x_0),\qquad
\hat\sigma^2=\frac{\sum_i(v_i-\hat b u_i)^2}{n-1}.
$$

只估计一个斜率，故残差自由度为 $n-1$。过原点时取 $x_0=y_0=0$。

<u>例题</u>:

- 过定点；**自由度** @[习题九·1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=227)
- 交调建模；过原点的多项式 @[§9.5（二）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=226)

#### 预测与控制

###### 点预测与预测区间:

一元正态线性模型下，给定 $x_0$，令

$$
\hat y_0=\hat a+\hat b x_0,\qquad
h_0=\frac1n+\frac{(x_0-\bar x)^2}{l_{xx}},\qquad q=t_{\alpha/2}(n-2).
$$

| 估计对象 | 区间 |
| --- | --- |
| 平均响应 $a+bx_0$ 的置信区间 | $[\hat y_0\pm q\hat\sigma\sqrt{h_0}]$ |
| **一次独立新观测** $Y_0$ 的预测区间 | $[\hat y_0\pm q\hat\sigma\sqrt{1+h_0}]$ |

- 根号下多出的 **$1$** 来自新观测自身的随机误差。用[[#t 分布的构造:|t 分布]]确定区间半宽。
- 同一组数据下，$x_0=\bar x$ 时区间最短。超出观测范围是外推，须留意线性关系能否延续。

<u>例题</u>:

- 点预测；**外推** @[[ps-ex#E9-1 挂物质量与弹簧长度的线性回归:|E9-1]] @[[ps-ex#E9-6 生产费用对产量的回归与预测:|E9-6]]
- 类比[[#t 分布的构造:|新观测与样本均值之差]] @[[ps-ex#E6-7 新观测值与样本均值之差的抽样分布:|E6-7]]
- 预测区间 @[例9.5.1](attachment/概率论与数理统计教材%28第四版%29.pdf#page=223)

###### 由预测区间反求控制区间:

按教材的大样本近似，$x$ 靠近 $\bar x$ 且 $h(x)$ 很小时，取[[#点预测与预测区间:|预测半宽]] $c=u_{\alpha/2}\hat\sigma$。

1. **先判宽度** 若 $d_2-d_1\le 2c$，不存在非空的开控制区间。
2. 要求预测区间落在 $(d_1,d_2)$ 内，解 $d_1+c<\hat a+\hat b x<d_2-c$。
3. 若 $\hat b\ne0$，先算两个边界，再按大小排序。

$$
\begin{aligned}
x_1&=\frac{d_1+c-\hat a}{\hat b},\qquad x_2=\frac{d_2-c-\hat a}{\hat b},\\
(c_1,c_2)&=\bigl(\min(x_1,x_2),\max(x_1,x_2)\bigr).
\end{aligned}
$$

若 $\hat b=0$，只需检查 $d_1+c<\hat a<d_2-c$。

<u>例题</u>: **区间宽度**；端点次序 @[§9.5（一）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=224)

###### 非线性交调的频率设计:

1. 用[[#一元多项式回归:|一元多项式回归]]拟合输入与输出。若无输入就无输出，考虑去掉常数项。
2. 将输入的余弦分量代入多项式。二次项产生倍频与和差频，三次项还会产生 $2f_i\pm f_j$ 等分量。
3. 先按接收带排除干扰频率，再比较信号振幅 $B_i$ 与交调振幅 $C_\omega$。

$$\mathrm{SNR}=10\log_{10}\frac{B_i^2}{C_\omega^2}\quad(\mathrm{dB}).$$

<u>例题</u>: 频带约束与信噪比 @[§9.5（二）](attachment/概率论与数理统计教材%28第四版%29.pdf#page=225)

---

## 专题汇总

### 概念清单

1. **[[#第一章 概率论基本概念|概率论的基本概念]]**
	- **随机现象**与统计规律性 @[p.1-2](attachment/概率论与数理统计教材%28第四版%29.pdf#page=17)
	- **随机试验** $E$ @[p.2-3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=18)
		- **随机事件** $A$ @[p.2-3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=18)
			- 必然事件 $\Omega$、不可能事件 $\varnothing$ @[p.3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)
			- 基本事件、复合事件 @[p.3](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)
		- **样本空间** $\Omega$、样本点 $\omega$ @[p.3-4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=19)
		- 随机变量 $X(\omega)$ @[p.4](attachment/概率论与数理统计教材%28第四版%29.pdf#page=20)
	- <u>事件的关系与运算</u>: @[p.5-7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
		- 包含 $A\subseteq B$、相等 $A=B$ @[p.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
		- **和事件** $A\cup B$、**积事件** $A\cap B=AB$ @[p.5](attachment/概率论与数理统计教材%28第四版%29.pdf#page=21)
		- **互不相容**(互斥) $AB=\varnothing$ @[p.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=22)
		- **对立事件**(逆事件) $\overline A$、差事件 $A-B=A\overline B$ @[p.6](attachment/概率论与数理统计教材%28第四版%29.pdf#page=22)
		- 交换律、结合律、分配律、吸收律、**德摩根公式** @[p.6-7](attachment/概率论与数理统计教材%28第四版%29.pdf#page=22)
	- **概率** $P(A)$ @[p.8-9](attachment/概率论与数理统计教材%28第四版%29.pdf#page=24)
		- 频率 $f_n(A)=m/n$ @[p.8-9](attachment/概率论与数理统计教材%28第四版%29.pdf#page=24)
		- **古典概型**(有限等可能) $P(A)=|A|/|\Omega|$ @[p.9-10](attachment/概率论与数理统计教材%28第四版%29.pdf#page=25)
			- 不放回抽样、分组抽取模型 @[p.11](attachment/概率论与数理统计教材%28第四版%29.pdf#page=27)
		- **概率公理**(非负性、规范性、可列可加性) @[p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)
			- 有限可加性、对立事件的概率、单调性 @[p.12](attachment/概率论与数理统计教材%28第四版%29.pdf#page=28)
		- **加法公式**(容斥公式) @[p.13](attachment/概率论与数理统计教材%28第四版%29.pdf#page=29)
	- **条件概率** $P(A\mid B)$，$P(B)>0$ @[p.14-15](attachment/概率论与数理统计教材%28第四版%29.pdf#page=30)
		- **乘法公式** $P(AB)=P(B)P(A\mid B)$，$P(B)>0$ @[p.16-17](attachment/概率论与数理统计教材%28第四版%29.pdf#page=32)
		- 样本空间的划分、**全概率公式** @[p.18](attachment/概率论与数理统计教材%28第四版%29.pdf#page=34)
		- **贝叶斯公式** @[p.19-20](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)
			- 先验概率 $P(B_i)$、后验概率 $P(B_i\mid A)$ @[p.19-20](attachment/概率论与数理统计教材%28第四版%29.pdf#page=35)
	- **事件的独立性** $P(AB)=P(A)P(B)$ @[p.21-22](attachment/概率论与数理统计教材%28第四版%29.pdf#page=37)
		- 两两独立、**相互独立** @[p.22-24](attachment/概率论与数理统计教材%28第四版%29.pdf#page=38)
		- 串联系统、并联系统的可靠性 @[p.24-25](attachment/概率论与数理统计教材%28第四版%29.pdf#page=40)
	- <u>应用</u>: @[p.26-28](attachment/概率论与数理统计教材%28第四版%29.pdf#page=42)
		- 患者的选择与条件概率 @[p.26-27](attachment/概率论与数理统计教材%28第四版%29.pdf#page=42)
		- 常染色体遗传模型 @[p.27-28](attachment/概率论与数理统计教材%28第四版%29.pdf#page=43)
2. **[[#第二章 随机变量的分布|随机变量的分布]]**
	- **随机变量** $X=X(\omega)$ @[p.33](attachment/概率论与数理统计教材%28第四版%29.pdf#page=49)
		- **分布函数** $F_X(x)$、$F(x)$ @[p.34](attachment/概率论与数理统计教材%28第四版%29.pdf#page=50)
	- **离散型随机变量** @[p.36](attachment/概率论与数理统计教材%28第四版%29.pdf#page=52)
		- **分布律** $p_i=P(X=x_i)$ @[p.36](attachment/概率论与数理统计教材%28第四版%29.pdf#page=52)
		- 伯努利试验 @[p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)
			- **两点分布**($0\text{-}1$ 分布) @[p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)
		- 伯努利概型($n$ 重伯努利试验) @[p.38](attachment/概率论与数理统计教材%28第四版%29.pdf#page=54)
			- **二项分布** $X\sim B(n,p)$ @[p.39](attachment/概率论与数理统计教材%28第四版%29.pdf#page=55)
		- **泊松分布** $X\sim P(\lambda)$ @[p.40](attachment/概率论与数理统计教材%28第四版%29.pdf#page=56)
	- **连续型随机变量** @[p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
		- **概率密度** $f(x)$ @[p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
		- 连续型随机变量的分布函数 $F(x)$ @[p.43](attachment/概率论与数理统计教材%28第四版%29.pdf#page=59)
		- **均匀分布** $X\sim U(a,b)$ @[p.45](attachment/概率论与数理统计教材%28第四版%29.pdf#page=61)
		- **指数分布** (速率参数 $\lambda$) @[p.46](attachment/概率论与数理统计教材%28第四版%29.pdf#page=62)
		- **正态分布**(高斯分布) $X\sim N(\mu,\sigma^2)$ @[p.47](attachment/概率论与数理统计教材%28第四版%29.pdf#page=63)
			- **标准正态分布** $X\sim N(0,1)$ @[p.47-48](attachment/概率论与数理统计教材%28第四版%29.pdf#page=63)
3. **[[#第三章 多维随机变量|多维随机变量]]**
	- $n$ **维随机变量**($n$ 维随机向量) $(X_1,\ldots,X_n)$ @[p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
		- 联合事件 $\{X\le x,Y\le y\}$ @[p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
		- **联合分布函数** $F(x,y)$ @[p.57-58](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
		- **边缘分布函数** $F_X(x)$、$F_Y(y)$ @[p.57](attachment/概率论与数理统计教材%28第四版%29.pdf#page=73)
			- $k$ 维边缘分布函数 $F_{X_1,\ldots,X_k}(x_1,\ldots,x_k)$ @[p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
	- **二维离散型随机变量** $(X,Y)$ @[p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
		- **联合分布律** $p_{ij}$ @[p.59](attachment/概率论与数理统计教材%28第四版%29.pdf#page=75)
		- 二维两点分布 @[p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
	- **二维连续型随机变量** $(X,Y)$ @[p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
		- **联合概率密度** $f(x,y)$ @[p.61-62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
		- 连续型联合分布函数 $F(x,y)$ @[p.61](attachment/概率论与数理统计教材%28第四版%29.pdf#page=77)
		- **边缘概率密度** $f_X(x)$、$f_Y(y)$ @[p.62](attachment/概率论与数理统计教材%28第四版%29.pdf#page=78)
		- **二维均匀分布** @[p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
			- 几何概率 $S(D)/S(G)$ @[p.64](attachment/概率论与数理统计教材%28第四版%29.pdf#page=80)
		- **二维正态分布** $N(\mu_1,\sigma_1^2;\mu_2,\sigma_2^2;\rho)$ @[p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
			- 标准二维正态分布 $N(0,1;0,1;\rho)$ @[p.65](attachment/概率论与数理统计教材%28第四版%29.pdf#page=81)
	- **随机变量的独立性** $X\perp Y$ @[p.66-67](attachment/概率论与数理统计教材%28第四版%29.pdf#page=82)
		- 多个随机变量相互独立 @[p.68-69](attachment/概率论与数理统计教材%28第四版%29.pdf#page=84)
	- **条件分布律** $P(X=x_i\mid Y=y_j)$ @[p.69](attachment/概率论与数理统计教材%28第四版%29.pdf#page=85)
	- <u>条件分布函数</u>: @[p.70-71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=86)
		- 离散型条件分布函数 $F_{X\mid Y}(x\mid y_j)$ @[p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
		- 连续型条件分布函数 $F_{X\mid Y}(x\mid y)$ @[p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
			- **条件概率密度** $f_{X\mid Y}(x\mid y)$ @[p.71](attachment/概率论与数理统计教材%28第四版%29.pdf#page=87)
	- **可加性**(再生性) @[p.75-76](attachment/概率论与数理统计教材%28第四版%29.pdf#page=91)
	- <u>特殊函数的分布</u>: @[p.79-82](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)
		- **极值分布** $\min(X,Y)$、$\max(X,Y)$ @[p.79-80](attachment/概率论与数理统计教材%28第四版%29.pdf#page=95)
		- **和的分布** $X+Y$ @[p.80-81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=96)
			- 三角分布(辛普森分布) @[p.81](attachment/概率论与数理统计教材%28第四版%29.pdf#page=97)
4. **[[#第四章 随机变量的数字特征|随机变量的数字特征]]**
	- **数学期望**(均值) $E(X)$ @[p.93-94](attachment/概率论与数理统计教材%28第四版%29.pdf#page=109)
	- **随机变量函数的数学期望** $E[g(X)]$ @[p.95-97](attachment/概率论与数理统计教材%28第四版%29.pdf#page=111)
	- 标准柯西分布 $C(0,1)$ @[p.94-95](attachment/概率论与数理统计教材%28第四版%29.pdf#page=110)
	- **方差** $D(X)$ @[p.99-100](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)
		- **标准差**(均方差) $\sigma(X)$ @[p.99](attachment/概率论与数理统计教材%28第四版%29.pdf#page=115)
		- **标准化随机变量** $X^*$ @[p.101](attachment/概率论与数理统计教材%28第四版%29.pdf#page=117)
	- **协方差** $\operatorname{cov}(X,Y)$ @[p.104](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
		- 协方差矩阵 $C$ @[p.104-105](attachment/概率论与数理统计教材%28第四版%29.pdf#page=120)
	- **相关系数** $\rho_{XY}$ @[p.105-106](attachment/概率论与数理统计教材%28第四版%29.pdf#page=121)
		- **不相关** $\rho_{XY}=0$ @[p.106-108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=122)
		- 完全正相关 $\rho_{XY}=1$ @[p.106](attachment/概率论与数理统计教材%28第四版%29.pdf#page=122)
		- 完全负相关 $\rho_{XY}=-1$ @[p.106](attachment/概率论与数理统计教材%28第四版%29.pdf#page=122)
	- <u>矩</u>: @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
		- $k$ **阶原点矩** $\gamma_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
		- $k$ 阶绝对原点矩 $\alpha_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
		- $k$ **阶中心矩** $\mu_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
		- $k$ 阶绝对中心矩 $\beta_k$ @[p.108](attachment/概率论与数理统计教材%28第四版%29.pdf#page=124)
	- $n$ 维正态分布(多维正态分布) $N(\boldsymbol\mu,C)$ @[p.109-110](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
		- 均值向量 $\boldsymbol\mu$ @[p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
		- 退化正态分布(奇异正态分布) $\det C=0$ @[p.109](attachment/概率论与数理统计教材%28第四版%29.pdf#page=125)
		- **正态分布的线性不变性** @[p.110-111](attachment/概率论与数理统计教材%28第四版%29.pdf#page=126)
	- 风险决策 @[p.111-112](attachment/概率论与数理统计教材%28第四版%29.pdf#page=127)
	- 报童问题 @[p.112-113](attachment/概率论与数理统计教材%28第四版%29.pdf#page=128)
5. **[[#第五章 大数定律和中心极限定理|大数定律和中心极限定理]]**
	- 随机变量序列 $\{X_n\}$ @[p.116](attachment/概率论与数理统计教材%28第四版%29.pdf#page=132)
		- **依概率收敛** $X_n\xrightarrow{P}X$ @[p.116-117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=132)
		- **依分布收敛** $X_n\xrightarrow{L}X$ @[p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
			- 极限分布 $F(x)$ @[p.117](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
	- **切比雪夫不等式** @[p.117-118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=133)
	- **大数定律** @[p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)
		- **切比雪夫大数定律** @[p.118](attachment/概率论与数理统计教材%28第四版%29.pdf#page=134)
		- 独立同分布大数定律 @[p.119](attachment/概率论与数理统计教材%28第四版%29.pdf#page=135)
		- 辛钦大数定律 @[p.119](attachment/概率论与数理统计教材%28第四版%29.pdf#page=135)
		- **伯努利大数定律** @[p.119-120](attachment/概率论与数理统计教材%28第四版%29.pdf#page=135)
	- 小概率实际推断原理 @[p.120](attachment/概率论与数理统计教材%28第四版%29.pdf#page=136)
		- 三倍标准差原理($3\sigma$ 原理) @[p.120](attachment/概率论与数理统计教材%28第四版%29.pdf#page=136)
	- **中心极限定理** @[p.121](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)
		- **独立同分布中心极限定理**(列维–林德伯格中心极限定理) @[p.121-122](attachment/概率论与数理统计教材%28第四版%29.pdf#page=137)
		- **棣莫弗–拉普拉斯中心极限定理** @[p.122-123](attachment/概率论与数理统计教材%28第四版%29.pdf#page=138)
	- 蒙特卡罗模拟(统计试验法) @[p.124-125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=140)
		- 频率法 $\hat p$ @[p.124-125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=140)
			- 置信度 $1-\alpha$ @[p.125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=141)
			- 估计精度 $\varepsilon$ @[p.125](attachment/概率论与数理统计教材%28第四版%29.pdf#page=141)
6. **[[#第六章 数理统计的基本概念|数理统计的基本概念]]**
	- **总体**(母体) $X$ @[p.127-128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
		- 个体 @[p.127](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
		- 总体分布 $F(x)$ @[p.127-128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=143)
	- **样本** $X_1,\ldots,X_n$ @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
		- 抽样 @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
		- 样本容量(样本大小) $n$ @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
		- 样本观测值 $x_1,\ldots,x_n$ @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
		- **简单随机样本** @[p.128](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
	- **统计量** $g(X_1,\ldots,X_n)$ @[p.128-129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=144)
		- **样本均值** $\bar X$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
		- **样本方差** $S^2$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
		- 样本标准差 $S$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
		- 样本 $k$ 阶原点矩 $A_k$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
		- 样本 $k$ 阶中心矩 $M_k$ @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
	- **抽样分布** @[p.129](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
		- **自由度** $\nu$ @[p.130](attachment/概率论与数理统计教材%28第四版%29.pdf#page=146)
		- **上侧分位数**(上侧临界值) @[p.130-133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=146)
		- **卡方分布** $\chi^2(\nu)$ @[p.129-131](attachment/概率论与数理统计教材%28第四版%29.pdf#page=145)
		- $\Gamma$ 函数 $\Gamma(s)$ @[p.130](attachment/概率论与数理统计教材%28第四版%29.pdf#page=146)
		- **$t$ 分布** $t(\nu)$ @[p.131-132](attachment/概率论与数理统计教材%28第四版%29.pdf#page=147)
		- **$F$ 分布** $F(\nu_1,\nu_2)$ @[p.132-133](attachment/概率论与数理统计教材%28第四版%29.pdf#page=148)
		- 合并样本方差 $S_w^2$ @[p.134](attachment/概率论与数理统计教材%28第四版%29.pdf#page=150)
	- **顺序统计量** $X_{(k)}$ @[p.134-135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=150)
		- 极差 $W$ @[p.135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)
		- 样本中位数 $M$ @[p.135](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)
		- 极小值、极大值 $X_{(1)},X_{(n)}$ @[p.135-136](attachment/概率论与数理统计教材%28第四版%29.pdf#page=151)
7. **[[#第七章 参数估计|参数估计]]**
	- 参数估计 @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
		- **点估计** @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
			- 估计量 $\hat\theta(X_1,\ldots,X_n)$ @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
			- 估计值 $\hat\theta(x_1,\ldots,x_n)$ @[p.139](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
		- **矩估计法** @[p.139-141](attachment/概率论与数理统计教材%28第四版%29.pdf#page=155)
		- **最大似然估计法**(极大似然估计法) @[p.141-144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
			- 似然函数 $L(\theta)$ @[p.141-142](attachment/概率论与数理统计教材%28第四版%29.pdf#page=157)
			- 似然方程 @[p.142](attachment/概率论与数理统计教材%28第四版%29.pdf#page=158)
	- <u>估计量的优良性准则</u>: @[p.144-147](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
		- **无偏性** @[p.144-145](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
			- 无偏估计量、有偏估计量 @[p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
			- 偏差(系统误差) $E(\hat\theta)-\theta$ @[p.144](attachment/概率论与数理统计教材%28第四版%29.pdf#page=160)
		- **有效性** @[p.145-146](attachment/概率论与数理统计教材%28第四版%29.pdf#page=161)
			- 最小方差无偏估计量 @[p.146](attachment/概率论与数理统计教材%28第四版%29.pdf#page=162)
		- **相合性**(一致性) @[p.146-147](attachment/概率论与数理统计教材%28第四版%29.pdf#page=162)
	- **区间估计** @[p.148-156](attachment/概率论与数理统计教材%28第四版%29.pdf#page=164)
		- **置信区间** $[L,U]$ @[p.148](attachment/概率论与数理统计教材%28第四版%29.pdf#page=164)
		- **枢轴变量** $W$ @[p.149](attachment/概率论与数理统计教材%28第四版%29.pdf#page=165)
		- 大样本方法、小样本方法 @[p.153-155](attachment/概率论与数理统计教材%28第四版%29.pdf#page=169)
		- 双侧置信区间 @[p.155](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)
		- **单侧置信区间** @[p.155-156](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)
			- 单侧置信下限、单侧置信上限 @[p.155-156](attachment/概率论与数理统计教材%28第四版%29.pdf#page=171)
	- 总体中位数 @[p.156-157](attachment/概率论与数理统计教材%28第四版%29.pdf#page=172)
8. **[[#第八章 假设检验|假设检验]]**
	- **假设检验** @[p.162-164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=178)
		- 原假设(零假设) $H_0$ @[p.162](attachment/概率论与数理统计教材%28第四版%29.pdf#page=178)
		- **备择假设**(对立假设) $H_1$ @[p.162](attachment/概率论与数理统计教材%28第四版%29.pdf#page=178)
		- 单侧检验、双侧检验 @[p.163-164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
		- 检验统计量 $W$ @[p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
		- 接受域(不拒绝域)、**拒绝域** $\mathcal R$ @[p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
		- **第一类错误**(弃真) @[p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
		- **第二类错误**(纳伪) @[p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
		- 显著性水平(检验水平) $\alpha$ @[p.164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=180)
	- 参数检验 @[p.163-164](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
		- **$U$ 检验法** @[p.165](attachment/概率论与数理统计教材%28第四版%29.pdf#page=181)
		- **$t$ 检验法** @[p.165-166](attachment/概率论与数理统计教材%28第四版%29.pdf#page=181)
		- **$\chi^2$ 检验法** @[p.167](attachment/概率论与数理统计教材%28第四版%29.pdf#page=183)
		- 两样本 $U$ 检验、两样本 $t$ 检验 @[p.168-169](attachment/概率论与数理统计教材%28第四版%29.pdf#page=184)
		- 配对检验 @[p.170](attachment/概率论与数理统计教材%28第四版%29.pdf#page=186)
		- **$F$ 检验法**、方差齐性检验 @[p.171-172](attachment/概率论与数理统计教材%28第四版%29.pdf#page=187)
		- 大样本检验 @[p.172-173](attachment/概率论与数理统计教材%28第四版%29.pdf#page=188)
	- 非参数检验 @[p.163](attachment/概率论与数理统计教材%28第四版%29.pdf#page=179)
		- **分布的假设检验**(拟合优度检验) @[p.173-177](attachment/概率论与数理统计教材%28第四版%29.pdf#page=189)
			- 理论频数 $np_i$、经验频数 $\nu_i$ @[p.174](attachment/概率论与数理统计教材%28第四版%29.pdf#page=190)
			- 皮尔逊 $\chi^2$ 统计量 @[p.174-175](attachment/概率论与数理统计教材%28第四版%29.pdf#page=190)
		- 符号检验 @[p.179](attachment/概率论与数理统计教材%28第四版%29.pdf#page=195)
	- 异常值 @[p.178](attachment/概率论与数理统计教材%28第四版%29.pdf#page=194)
		- 格拉布斯检验(Grubbs 检验) @[p.178-179](attachment/概率论与数理统计教材%28第四版%29.pdf#page=194)
9. **[[#第九章 回归分析|回归分析]]**
	- **回归分析** @[p.183-184](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
		- 确定性关系、相关关系 @[p.183](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
		- 自变量 $X$、因变量 $Y$ @[p.183](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
		- 随机误差 $\varepsilon$ @[p.183](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
		- **回归函数** $\mu(x)$、回归方程 @[p.183-184](attachment/概率论与数理统计教材%28第四版%29.pdf#page=199)
		- 一元回归、多元回归 @[p.184](attachment/概率论与数理统计教材%28第四版%29.pdf#page=200)
	- **一元线性回归模型** @[p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
		- 一元正态线性回归模型 @[p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
		- 回归常数 $a$、**回归系数** $b$ @[p.185](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
		- 残差 $e_i$、**残差平方和** $Q_E$ @[p.185-186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
		- **最小二乘法** @[p.185-186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=201)
			- 正规方程组 @[p.186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=202)
			- **经验回归方程** $\hat y=\hat a+\hat b x$ @[p.186](attachment/概率论与数理统计教材%28第四版%29.pdf#page=202)
		- 散点图 @[p.187](attachment/概率论与数理统计教材%28第四版%29.pdf#page=203)
		- 回归系数估计量的抽样分布 @[p.188-189](attachment/概率论与数理统计教材%28第四版%29.pdf#page=204)
	- **回归显著性检验** @[p.189-192](attachment/概率论与数理统计教材%28第四版%29.pdf#page=205)
		- 总离差平方和 $Q_T$ @[p.190](attachment/概率论与数理统计教材%28第四版%29.pdf#page=206)
		- 回归离差平方和 $Q_R$ @[p.190-191](attachment/概率论与数理统计教材%28第四版%29.pdf#page=206)
		- **样本相关系数** $R$ @[p.191-192](attachment/概率论与数理统计教材%28第四版%29.pdf#page=207)
		- 相关系数检验法 @[p.191-192](attachment/概率论与数理统计教材%28第四版%29.pdf#page=207)
	- 多元线性回归模型 $\mathbf Y=X\mathbf b+\boldsymbol\varepsilon$ @[p.193](attachment/概率论与数理统计教材%28第四版%29.pdf#page=209)
		- 偏回归系数 $b_j$ @[p.193](attachment/概率论与数理统计教材%28第四版%29.pdf#page=209)
		- 多元回归的整体显著性检验 @[p.197-198](attachment/概率论与数理统计教材%28第四版%29.pdf#page=213)
		- 复相关系数 $R^*$ @[p.198-199](attachment/概率论与数理统计教材%28第四版%29.pdf#page=214)
	- 非线性回归的线性化 @[p.199-205](attachment/概率论与数理统计教材%28第四版%29.pdf#page=215)
		- 变量替换 @[p.200-204](attachment/概率论与数理统计教材%28第四版%29.pdf#page=216)
		- 一元多项式回归 @[p.205-206](attachment/概率论与数理统计教材%28第四版%29.pdf#page=221)
	- **预测区间** @[p.206-208](attachment/概率论与数理统计教材%28第四版%29.pdf#page=222)
	- 控制区间 @[p.208](attachment/概率论与数理统计教材%28第四版%29.pdf#page=224)
	- 交调、信噪比 $\mathrm{SNR}$ @[p.208-211](attachment/概率论与数理统计教材%28第四版%29.pdf#page=224)

### 练习题

> **To**: @[[ps-ex]]

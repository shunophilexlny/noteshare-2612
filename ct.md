# 编译原理

## 第一章 编译技术概述

*概念*：

- <u>语言</u>: @[[#语言的分类:]]
	- 低级语言
	- 高级语言
	- 机器语言
	- 汇编语言
- <u>程序</u>: @[[#程序分类:]]
	- **翻译程序**
	- 编译程序
	- **解释程序**
- **编译**(过程) @[[#编译的基本过程/结构:]]
- 编译器的**前端**、**后端** @[[#编译器的前后端:]]

###### 语言的分类:

> **另见**: @[CT_CAL_PPT, p.13](attachment/CT_CAL_PPT.pdf#page=13)

- 低级语言
	- 机器语言 @[CT_CAL_PPT, p.14](attachment/CT_CAL_PPT.pdf#page=14)
	- 汇编语言 @[CT_CAL_PPT, p.15](attachment/CT_CAL_PPT.pdf#page=15)
- 高级语言 @[CT_CAL_PPT, p.16](attachment/CT_CAL_PPT.pdf#page=16)
- 自然语言

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 程序分类:

- **翻译程序**：能够将用某种编程语言编写的程序转换成另一种编程语言的程序，而且后者与前者的保持**逻辑上是等价**的。
  > **摘录**(图像): @[CT_DFH_PPT, p.7](attachment/CT_DFH_PPT.pdf#page=7)

   <img src="attachment/d2f6c963725b5ecdc77bf7b48ab6bd73.png" width="375" alt="">

   （不一定要转换成低级语言，可能是高级语言间相互转换）
- **编译程序**：将**高级程序设计语言**程序翻译成逻辑上等价的**低级语言**(汇编语言,机器语言)程序的**翻译程序**。
  > **摘录**(图像): @[CT_CAL_PPT, p.19](attachment/CT_CAL_PPT.pdf#page=19)

   <img src="attachment/093b0a6c7a3f5287e4fe872b1db0dd1f.png" width="536" alt="">

- **解释程序**：将源程序的某一条语句翻译后立即执行这一条语句，**边解释边执行**源程序本身，而**不产生目标程序**的翻译程序。
  > **摘录**(图像): @[CT_CAL_PPT, p.20](attachment/CT_CAL_PPT.pdf#page=20)

   <img src="attachment/f53f0a8bd09bda662874a92f8c334dca.png" width="356" alt="">

*翻译器与解释器的区别*：

> **摘录**(图像): @[CT_DFH_PPT, p.9](attachment/CT_DFH_PPT.pdf#page=9)
  
  <img src="attachment/e38e9826060c1b0ca54df65a5f7ebacd.png" width="383" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 编译的基本过程/结构:

基本过程：

1. 词法分析
2. 语法分析
3. 语义分析
4. 中间代码生成
5. 中间代码优化
6. 目标代码生成
7. 目标代码优化

贯穿始终：

- 符号表管理器
- 错误诊断处理器

<img src="attachment/c62b61cdcef71e7196fc155a453775c6.png" width="537" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 编译器的前后端:

前端和后端以中间代码为界

> **摘录**(图像): @[CT_CAL_PPT, p.34](attachment/CT_CAL_PPT.pdf#page=34)

<img src="attachment/6a6b778923fe96ffc6fef6cecbfe6bbb.png" width="525" alt="">

编译器划分为前端和后端的优点
- **前端**：只依赖于源程序，独立于目标机器 （生成中间代码）
- **后端**：依赖于目标机器，与源程序无关，只与中间语言有关（从中间代码生成目标代码）
- **好处**：提高开发编译器的效率
- 取一个编译器的前端，重写它的后端以产生同一源语言在另一机器上的编译器
- 不同的前端使用同一个后端，从而得到一个机器上的几个编译器（采用同一中间语言）

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

---

## 第二章 词法分析

*概念*：

1. **[词法分析概述](attachment/CT_CAL_PPT.pdf#page=41)**
	- **词法分析**： @[CT_CAL_PPT, p.41](attachment/CT_CAL_PPT.pdf#page=41)  
	  *词法分析器* 使用 *正则表达式* 来匹配源代码中的 *词法单元* 从而转换为 *标记* 序列，为后续的 *语法分析* 和 *语义分析* 阶段提供输入
	- 词法分析器 @[CT_CAL_PPT, p.41](attachment/CT_CAL_PPT.pdf#page=41)
	- **单词**：一个语言中具有独立含义的最小代码单元 @[CT_CAL_PPT, p.43](attachment/CT_CAL_PPT.pdf#page=43)
	- **词法单元**： @[CT_CAL_PPT, p.43](attachment/CT_CAL_PPT.pdf#page=43)  
	  编程语言中的基本单元，是由词法分析器从源程序中识别并返回的 *单词*
	- **标记**：*词法分析* 将 *词法单元* 转为 *标记*(*Token*)，也就是 *词法单元* 的另一种表现形式 @[CT_CAL_PPT, p.48](attachment/CT_CAL_PPT.pdf#page=48)
	- 标记序列 @[CT_CAL_PPT, p.49](attachment/CT_CAL_PPT.pdf#page=49)
	- 词法分析器生成器： @[CT_CAL_PPT, p.46](attachment/CT_CAL_PPT.pdf#page=46)  
	  根据用户定义的 *正则表达式* 和词法规则自动生成 *词法分析器* 代码的工具
2. **[正则表达式](attachment/CT_CAL_PPT.pdf#page=55)**：
	- **正则表达式**(概念) @[[#正则表达式/概念:]]
	- 字母表 $\Sigma=\{\dots\}$ @[CT_CAL_PPT, p.57](attachment/CT_CAL_PPT.pdf#page=57)
	- **符号** $a \in \Sigma$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
	- **串** $s$ @[CT_CAL_PPT, p.57](attachment/CT_CAL_PPT.pdf#page=57)
	- 串长(记号) $\left\vert { s } \right\vert$
	- **空串** $\varepsilon$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
	- **闭包** $a^{*}$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
	- **正闭包** $a^{+}$ @[CT_CAL_PPT, p.62](attachment/CT_CAL_PPT.pdf#page=62)
	- 正则表达式(记号) $(s)$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
	- 语言 $L=\{s_{1},s_{2},\dots\},\quad \left\vert { s_{i} } \right\vert<+\infty$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
3. **[[#FSM|有限状态自动机]]**
	- **有限状态自动机** @[CT_CAL_PPT, p.69](attachment/CT_CAL_PPT.pdf#page=69)  
	  有限自动机  
	  (有限)状态机  
	  FA  
	  FSM
		- 状态 @[CT_CAL_PPT, p.45](attachment/CT_CAL_PPT.pdf#page=45)
		- 状态转移 @[CT_CAL_PPT, p.45](attachment/CT_CAL_PPT.pdf#page=45)
		- **状态转换图** @[[#状态转换图/概念:]] @[CT_CAL_PPT, p.70](attachment/CT_CAL_PPT.pdf#page=70)
			- **接收状态**  
			  结束状态  
			  末状态
			- **开始状态**  
			  初始状态
	- **NFA** @[CT_CAL_PPT, p.75](attachment/CT_CAL_PPT.pdf#page=75) @[[#NFA vs. DFA]]  
	  不确定的有限自动机
	- **DFA** @[CT_CAL_PPT, p.78](attachment/CT_CAL_PPT.pdf#page=78) @[[#NFA vs. DFA]]  
	  确定的有限自动机
	- **(状态集 $I$ 的)空串闭包 $\varepsilon \text{-closure(I)}$**：@[CT_CAL_PPT, p.80](attachment/CT_CAL_PPT.pdf#page=80) @[[#子集法:]]  
	  从 $I$ 中任意状态出发，通过**空转移**（$\varepsilon$-转移）可以到达的所有**状态的集合**。
	- **(状态集 $I$ 的) $a$ 弧转移 $\mathrm{Move}(I,a)$**：@[CT_CAL_PPT, p.80](attachment/CT_CAL_PPT.pdf#page=80) @[[#子集法:]]  
	  从 $I$ 中任意状态出发，通过一条边 $a$ 可以到达的所有**状态的集合**。
	- **子集法** @[[#子集法:]]
	- **Hopcroft 算法** @[[#Hopcroft 算法:]]
	- **Thompson 算法** @[[#Thompson 算法:]]

*总结*：

**[[#词法分析的过程:|词法分析]]** 把源程序看作字母表 $\Sigma$ 上的一个*串*。*词法分析器*从左到右扫描这个串，识别出一个个**单词**（*词法单元*），将它们转换为包含类别和属性值的[[#Token 的结构:|标记]]，再把**标记序列**交给[[#第三章 语法分析|语法分析]]，拿来干嘛现在不用管。

主要的技术按照下面的路线将 *正则表达式* 写成代码拿来用

$$ \text{正则表达式} \rightarrow \text{NFA}\rightarrow \text{DFA}\rightarrow \text{化简的 DFA}\rightarrow 代码 $$

1. **Regex**　用[[#正则表达式/概念:|正则表达式]]描述每类单词的**语言**，即这一类单词所有可能的*串*组成的集合。例如，用 $d$ 表示任一十进制数字，则*正闭包* $d^{+}$ 匹配一个或多个连续的数字。
2. **NFA**　用[[#Thompson 算法:|Thompson 算法]]为单个*符号*构造基本的[[#NFA vs. DFA:|不确定的有限自动机]]，再按连接、或、闭包等运算组合，使它恰好接受正则表达式所描述的串。
3. **DFA**　用[[#子集法:|子集法]]把 NFA 的每个可达**状态集**作为 DFA 的一个**状态**。从状态集 $I$ 读入符号 $a$ 时，先求 $a$ 弧转移 $\mathrm{Move}(I,a)$，再取*空串闭包*，就得到唯一的下一状态。
4. **Minimized DFA**　删去不可达状态，用[[#Hopcroft 算法:|Hopcroft 算法]]反复细分等价类，最后**合并等价状态**，使识别同一语言所需的状态数最少。若要区分多类单词，返回不同标记的接收状态也要分开。
5. **Codes**　*词法分析器生成器*根据最小化后的 DFA 生成词法分析器的代码。扫描时从*开始状态*出发，逐个读入符号，按**状态转移表**转移，记住最近一次到达*接收状态*的位置。

###### 词法分析/复习题:

*考点*：

- **解释概念** @[[#第二章 词法分析|上面的概念清单]]
- 描述一个单词模式，写出匹配这一模式的**正则表达式** @[[#正则表达式/概念:]]
- 给定正则表达式，用 **Thompson 算法**组合单字符、连接、或、闭包对应的子图，画出 **NFA** @[[#Thompson 算法:]]
- 用**子集法**将 NFA 转为 **DFA**，并画出它的状态转移图 @[[#子集法:]]
- 用 **Hopcroft 算法化简 DFA**，并画出它的状态转换图 @[[#Hopcroft 算法:]]

*提示词*：

```yaml
note := D:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md
pdf  := D:/__VAULTS/RES/CS-CT/CT_CAL_PPT.pdf

参照 [词法分析]($(note)#第二章 词法分析) 这一章的笔记和 [课件]($(pdf)) 对应部分（笔记中也有页码标注参考），设计一个有一定难度的将给出的正则表达式转NFA，再转DFA，再化简的练习题。

输出要求：

- 在回复中给出题目的详细分步解答
- 需要提供必要的答案图形或表格
```

> **也见**: 课件里的题
> 
> - @[[#总结 - 从 Regex 到化简后的 DFA:]]

### 词法分析基础

###### 词法分析的过程:

> **To**: @[CT_CAL_PPT, p.48](attachment/CT_CAL_PPT.pdf#page=48)

1. 识别词法单元
2. 生成标记
3. 构建标记序列

> **摘录**(图像): @[CT_CAL_PPT, p.42](attachment/CT_CAL_PPT.pdf#page=42)

<img src="attachment/22f6b58d5a46d778bd58c81cc3671d72.png" width="598" alt="">

###### Token 的结构:

```js
<token> ::= '<' <词法单元类别> ',' <词法单元属性值> '>'
```

> **摘录**(图像): @[CT_CAL_PPT, p.50](attachment/CT_CAL_PPT.pdf#page=50)

![](attachment/c7239bbd9daa13f06fe83bbf5a98e87a.png)

###### 正则表达式/概念:

> **Ao**: @[CT_CAL_PPT, p.55](attachment/CT_CAL_PPT.pdf#page=55)

- **简介**：一种用于描述字符串模式的形式语言，它可以精确地匹配文本中的特定模式。正则表达式由普通字符（如字母、数字）和特殊字符（如元字符）组成，可以用来进行字符串匹配、查找、替换等操作。在编译器中，正则表达式通常用于词法分析阶段，用于定义词法单元（tokens）的模式。
- **特点**：
	- 适用于多种编程语言和工具，是一种通用的字符串匹配工具
	- 丰富的语法和操作符，可以描述各种复杂的模式
	- 较短的表达式就能描述复杂的匹配规则，简化了模式匹配的过程
- **准确描述**：可以通过**有限**步骤**确定**性地判断一个字符串是否符合该正则表达式的模式。匹配过程是**可预测**且有限的，**不会出现歧义或无限循环**的情况。
- **归纳描述** @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
- 正则表达式的**代数性质** @[CT_CAL_PPT, p.58](attachment/CT_CAL_PPT.pdf#page=58)

> __*Back to*__... <!-- omn@backlinks:v2:dbeacfa176791735 -->
>
> - **See also**(UD):
>     - @[[#词法分析/复习题:]]
>     - @[[#知识点索引:]]

### FSM

#### 涉及的概念

###### 状态转换图/概念:

> **Ao**: @[CT_CAL_PPT, p.70](attachment/CT_CAL_PPT.pdf#page=70)

*状态转移图* 是一个**有向图**:

- **结点**（圆圈）表示**状态**
	- 有一个**初始状态**
	- **双圆圈**的状态为**结束状态**
	- 结束状态上打一个**星号** '\*' 表示识别结束且需要回退一个字符
- (有向)**边**及边上标记指示**状态转移**
- **边上的标记**表示在一个 *状态* 下可能**输入**的 *符号*

具体看下面的示例

<u>示例</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.71](attachment/CT_CAL_PPT.pdf#page=71)

<img src="attachment/5f6235f33be5346a8dcb635d34917d88.png" width="481" alt="">

<u>示例</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.73](attachment/CT_CAL_PPT.pdf#page=73)

<img src="attachment/3d54784fd727be50723dbd4f7cc362cc.png" width="385" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:743712af85d37d0f -->
>
> - **See also**(UD):
>     - @[[#子集法:]]
>     - @[[#知识点索引:]]
> - **Further reading**: @[[#Hopcroft 算法:]]

###### NFA vs. DFA:

*一句话总结*：

- **NFA** 每个 *状态* 的 *状态转移* 输入可以是 ***空串*** 或任意 *符号*，**一个 *符号* 输入可以转移到不同 *状态* 上**
- **DFA** 每个 *状态* 的一个输入只能有**唯一 *状态转移***

<img src="attachment/1170351fc3641e51362bc12c50799c16.png" width="668" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 涉及的算法

###### 子集法:

*所用记号*：

- $S$: 所有 *状态* 的集合
- $T_{i}$: $T_{i}\subseteq S$ 是在算法过程中挑出来的 $S$ 的子集
- $T$: $T=\{T_{1},\,T_{2},\,\dots\}$ 收集 $T_{i}$ 以备后用
- $s_{0}$: *初始状态* @[[#状态转换图/概念:]]
- $\varepsilon \text{-closure(I)}$: @[CT_CAL_PPT, p.80](attachment/CT_CAL_PPT.pdf#page=80)
- $\mathrm{Move}(I,a)$ @[CT_CAL_PPT, p.80](attachment/CT_CAL_PPT.pdf#page=80)
- $N$: 算法的输入；原来的 NFA
- $D$: 算法的输出；构造出的 DFA，和 $N$ 等价
- $T$ 中的 $T_{i}$ 可被标记

*$\varepsilon \mathrm{-closure}(I)$ 和 $\mathrm{Move}(I,a)$*:

> **摘录**(图像): @[CT_CAL_PPT, p.81](attachment/CT_CAL_PPT.pdf#page=81)

   <img src="attachment/19cd63eb1b28ee120401387949461219.png" width="561" alt="">

*形式算法*：

> **Ao**: @[CT_CAL_PPT, p.82](attachment/CT_CAL_PPT.pdf#page=82)

1. **初始化**：取 *初始状态* $s_{0}$ 的 *空串闭包* $\varepsilon \text{-closure}(s_{0})$ 加入 $T$，不做标记
   $$T\leftarrow\{T_{0}\leftarrow\varepsilon \text{-closure}(\{s_{0}\})\}$$
   它是一个只有一个 *状态集合* 的集合
2. **构造 DFA 循环**：

   ```python
   while hasUntagged(T):
       T_i = selectUntagged(T)
       tag(T_i)
   
       for symbol in input_set:
           U = eps_closure(Move(T_i, symbol))
   
           if U not in T:
               T.add(U)  # 未标记
   
           # 无论是否为新状态，都要记录转移
           transition[T_i, symbol] = U
   ```

   *讲解释*：

    1. 看到那个 $T$ 集合，随便**标记一个没被标过的**元素 $T_{i}$ ($T_{i}$ 是一个 *状态* 的集合)
    2. 对每一个图中存在的 *符号* $a$ 计算
       $$U_{a}=\varepsilon \mathrm{-closure}(\mathrm{Move}(T_{i},a))$$
       得到一个 $U=\{ U_{a_{1}},U_{a_{2}},\dots,U_{a_{n}} \}$，它是一堆 *状态集合* 的集合；注意记住用到的这个符号 $a$
    3. 取 $T$ 和这个 $U$ 的**并集**；注意 $U$ 中每一个元素都**没被标记**

   重复这一步直到直到 $T$ 中所有元素**都被标记**。

3. **状态重命名**：现在得到的 $T$ 中的每一个元素 $T_{i}$ （它是原 NFA $N$ 的一个 *状态子集*）都是新构造出的 DFA $D$ 的一个 *状态*，根据过程中使用的 $\mathrm{Move}()$ 画出 *状态转移图*

   $$ \varepsilon \text{-closure}(\mathrm{Move(T_{i},a)})=T_{j}\in T\;\longrightarrow\;(T_{i} \;\substack{a\\\longrightarrow}\; T_{j})\subset D $$

*手搓算法*：

- 建表
- 只看 $\mathrm{Move}(I,a)$ 集查重

<u>示例</u>:

> **Bo**: @[CT_CAL_PPT, p.83](attachment/CT_CAL_PPT.pdf#page=83)

<img src="attachment/8cec9d1da8243de179afa94f24a84db6.png" width="680" alt="">

*注意事项*：

- 注意 $\mathrm{Move(T_{i},a)}$ 的定义
- 注意不是 $\mathrm{Move(T_{i},a)}$ 而是 $\varepsilon \text{-closure}(\mathrm{Move(T_{i},a)})$，要不然会得到一大堆怎么都**重不了**的 *状态集合* 算死你
- 虽然重复的不产生新状态，**但边还是要记下来**
- 注意检查新加入的 $U_{a}$ 是否**已经存在**

<u>例题</u>:

> **To**: @[CT_CAL_PPT, p.83](attachment/CT_CAL_PPT.pdf#page=83)

$$(a\mid b)^*abb$$

NFA:

> **摘录**(图像): @[CT_CAL_PPT, p.83](attachment/CT_CAL_PPT.pdf#page=83)

<img src="attachment/aaa92cfcfc2b99d6357968eba90622bd.png" width="499" alt="">

DFA:

> **摘录**(图像): @[CT_CAL_PPT, p.86](attachment/CT_CAL_PPT.pdf#page=86)

<img src="attachment/7040a23972dd0442b15eedb0fb723f55.png" width="331" alt="">

> **也见**: 化简 DFA (后续任务) @[[#Hopcroft 算法:]]

> __*Back to*__... <!-- omn@backlinks:v2:85c76cb6ff289145 -->
>
> - **See also**(UD):
>     - @[[#词法分析/复习题:]]
>     - @[[#知识点索引:]]
> - **Further reading**: @[[#总结 - 从 Regex 到化简后的 DFA:]]

###### Hopcroft 算法:

> **前置**: @[[#状态转换图/概念:]]

*标识*：

- $\Sigma$: *字母表*（所有输入符号的集合）
- $a$: 输入 *符号*，$a\in\Sigma$
- $G$ 表示当前划分中的一组 *状态*，$g\in G$ 表示其中一个状态
- $\delta(g,a)=d$ 表示从 $g$ 出发读入 $a$ 后到达 $d$，即 $g\xrightarrow{a}d$
- $[d]$ 表示 $d$ 当前所在的组。若 $d\in G_j$，则 $[d]=G_j$

*算法*：

> **Ao**: @[CT_CAL_PPT, p.89](attachment/CT_CAL_PPT.pdf#page=89)

1. **初始化**  
   先去掉从 *初始状态* 出发无法到达的死状态。将剩下的状态分为两组：
	- $G_1$ 放所有 *接受状态*
	- $G_2$ 放所有 *非接受状态*
2. **迭代细分**
	1. 每一轮都检查所有包含**两个及以上**状态的组 $G_i$。这一轮统一用**本轮开始时的分组**来判断目标状态属于哪一组。
	2. 固定一个输入符号 $a\in\Sigma$，让 $G_i$ 里的每个状态都读入这个 $a$。假设其中两个状态 $p,q$ 的转移为
	   $$p\xrightarrow{a}r,\quad q\xrightarrow{a}s$$
	   如果 $[r]\ne[s]$，就要把**出发状态** $p,q$ 分到不同的组里。即使 $r\ne s$，只要 $[r]=[s]$，这一列就还区分不了 $p,q$。
	3. 对每个输入符号都这样比较。对于原来在同一组的两个状态，**只要有一列的目标组不同就拆开，所有列的目标组都相同才留在一起**。
	4. 检查完所有组，统一更新划分。如果这一轮拆出了新组，就用新划分再检查一轮。**完整一轮没有任何组被拆开**时停止，此时一个组里仍然可以有多个状态。
3. **合并状态**  
   把最终的每个 *等价类* 合并为一个新状态。原 *初始状态* 所在的组是新的初始状态，含有原 *接受状态* 的组都是新的接受状态。  
   从每组任选一个代表 $g$，沿原图中标有 $a$ 的边走一步，落在哪一组，就把新边连到哪一组。
   $$\delta'([g],a)=[\delta(g,a)]$$

*手搓算法*： #Pending 

每个状态占一行，每个输入符号占一列。先填转移到的**状态**，再把每个格子里的状态换成它所在的**组号**。只在原来的同一组内比较各行，整行相同的留在一起。下一轮保留原转移表，按新划分重填目标组号。

<u>例题</u>:

> **To**: @[CT_CAL_PPT, p.90-91](attachment/CT_CAL_PPT.pdf#page=90-91)

原 DFA:

<img src="attachment/4eae6593c6ce7a76a230aac7a80937ae.png" width="289" alt="">

化简后:

<img src="attachment/bae0813f70a066fed41451fb2aa176e5.png" width="291" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:555c1fb33c114eac -->
>
> - **See also**(UD):
>     - @[[#词法分析/复习题:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#子集法:]]
> - **Further reading**:
>     - @[[#总结 - 从 Regex 到化简后的 DFA:]]
>     - @[[#合并同心集算法与 LALR:]]

###### Thompson 算法:

反正就按照下面的规则画就完了:

- **单字符**：简单双状态
  > **摘录**(图像): @[CT_CAL_PPT, p.93](attachment/CT_CAL_PPT.pdf#page=93)

   <img src="attachment/be6ed496f6858d4115ebdcef9b949a7f.png" width="189" alt=""> <img src="attachment/94db2a6d6e5fd75dd10b9475558dce29.png" width="194" alt="">

- **连接**：接受状态连初始状态
  > **摘录**(图像): @[CT_CAL_PPT, p.94](attachment/CT_CAL_PPT.pdf#page=94)

   <img src="attachment/7bba2d2ae7d426beeb49758687012b37.png" width="348" alt="">

- **或运算**：用空串转移岔开来
  > **摘录**(图像): @[CT_CAL_PPT, p.95](attachment/CT_CAL_PPT.pdf#page=95)

   <img src="attachment/a7b45dda194d7862ef9ee230485657a3.png" width="436" alt="">

- **闭包**: 空串连接始末状态，加自环和捷径
  > **摘录**(图像): @[CT_CAL_PPT, p.96](attachment/CT_CAL_PPT.pdf#page=96)

   <img src="attachment/f6663fa02a81b17ef051f895ad4ee84a.png" width="396" alt="">

<u>示例</u>:

> **To**: @[CT_CAL_PPT, p.98-104](attachment/CT_CAL_PPT.pdf#page=98-104)

$$ (a \mid b)^{*}abb $$

> **摘录**(图像): @[CT_CAL_PPT, p.104](attachment/CT_CAL_PPT.pdf#page=104)

<img src="attachment/b875d43d4bcbf3f9eb2b3c8a2c54a714.png" width="552" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:85c76cb6ff289145 -->
>
> - **See also**(UD):
>     - @[[#词法分析/复习题:]]
>     - @[[#知识点索引:]]
> - **Further reading**: @[[#总结 - 从 Regex 到化简后的 DFA:]]

###### 总结 - 从 Regex 到化简后的 DFA:

> **前置**:
> 
> - @[[#Thompson 算法:]]
> - @[[#子集法:]]
> - @[[#Hopcroft 算法:]]

词法分析器的构造器结合了之前正则表达式和有限自动机的所有内容，一般流程是：

1. 用**正则表达式**对程序设计语言单词模式进行描述
2. 使用Thompson构造法，根据**正则表达式构建对应的NFA**。包括构建基本的 NFA，连接操作、或操作和闭包操作等
3. 使用子集构造法将 **NFA 转换为 DFA**
4. Hopcroft **简化 DFA**，使其状态数最少
5. 从化简后的DFA**写代码构**造词法分析程序

<u>例题</u>:

6. **Thompson 算法**: 从 *正则表达式* 到 NFA @[CT_CAL_PPT, p.98-104](attachment/CT_CAL_PPT.pdf#page=98-104)
7. **子集法**: 从 NFA 到 DFA  @[CT_CAL_PPT, p.83](attachment/CT_CAL_PPT.pdf#page=83)
8. **Hopcroft 算法**: 化简 DFA @[CT_CAL_PPT, p.90-91](attachment/CT_CAL_PPT.pdf#page=90-91)
9. 编码实现: @[CT_CAL_PPT, p.109](attachment/CT_CAL_PPT.pdf#page=109)

> __*Back to*__... <!-- omn@backlinks:v2:15ded147d1cc5083 -->
>
> - **See also**: @[[#词法分析/复习题:]]

###### DFA 转换为等价的正则表达式 #Pending

使用**状态消除法（State Elimination）**。

_核心思想_：逐个删除中间状态，同时用正则表达式代替经过这些状态的路径，直到只剩下起点和终点。

*算法步骤*:

1. **初始化**
    
    - 新建唯一的初始状态 $S$，用 $\varepsilon$ 边连接到原初始状态。
    - 新建唯一的接受状态 $F$，将所有原接受状态通过 $\varepsilon$ 边连接到 $F$。
    - 将相同起点和终点之间的多条边用**或运算** $\mid$ 合并。
2. **迭代消除**
    
    任意选择一个除 $S,F$ 以外的状态 $k$，对于所有剩余状态对 $i,j$，更新它们之间的边：
    
    $$\boxed{R_{ij}\leftarrow R_{ij}\mid R_{ik}(R_{kk})^*R_{kj}}$$
    
    然后删除状态 $k$ 及其关联的边。
    
    其中 $R_{ij}$ 表示从 $i$ 到 $j$ 的边上的正则表达式，没有边时记为 $\varnothing$。
    
3. **结束**
    
    重复上述步骤，直到只剩下 $S,F$，此时 $R_{SF}$ 就是所求的正则表达式。
    

*手搓算法*:

记住三种基本操作即可。

| 结构  | 消除前                                               | 消除后       |
| --- | ------------------------------------------------- | --------- |
| 串联  | $i\xrightarrow{a}k\xrightarrow{b}j$               | $ab$      |
| 并联  | $i\xrightarrow{a}j,\ i\xrightarrow{b}j$           | $a\mid b$ |
| 自环  | $i\xrightarrow{a}k\xrightarrow{b}j$，且 $k$ 有自环 $c$ | $ac^*b$   |

以上三种情况组合起来就是：

$$\underbrace{R_{ij}}_{\text{原有路径}} \mid \underbrace{R_{ik}}_{\text{进入}} \underbrace{(R_{kk})^*}_{\text{自环任意次}} \underbrace{R_{kj}}_{\text{离开}}$$


---

## 第三章 语法分析

*概念*：

1. **[[#语法分析基础|语法分析基础]]**
2. **[[#自上而下分析常见考点|自上而下分析技术]]**
3. **[[#自下而上分析常见考点|自下而上分析技术]]**

### 语法分析基础

*概念*:

- **语法分析**(概念) @[[#概念 - 语法分析]]
  解析器
- **CFG** $G=\langle\,V_{T},\;V_{N},\;S,\;P\,\rangle$ @[CT_CAL_PPT, p.124](attachment/CT_CAL_PPT.pdf#page=124)
  （上下文无关）**文法**
- **开始符号** $S$
- **非终结符** $A\in V_{N}$
- **终结符** $a\in V_{T}$
- **产生式** $(A\rightarrow \alpha)\in P,\quad A\in V_{N},\;\alpha\in V_{N}\cup V_{T}$
- **推导** @[CT_CAL_PPT, p.129](attachment/CT_CAL_PPT.pdf#page=129)
	- ${0}$ 步或多步推导(记号) $S\substack{ *\\ \implies\\ {\,}}\alpha$
	- ${1}$ 步或多步推导(记号) $S\substack{ +\\ \implies\\ {\,}}\alpha$
	- **最左推导** $S\substack{{}\\\implies\\lm}\alpha$ @[CT_CAL_PPT, p.131](attachment/CT_CAL_PPT.pdf#page=131)
	- **最右推导** $S\substack{{}\\\implies\\rm}\alpha$ @[CT_CAL_PPT, p.132](attachment/CT_CAL_PPT.pdf#page=132) 
	  **规范推导** 
	- **句型** $G(S),\;S\substack{ *\\ \implies\\ {\,}}\boxed{\alpha\beta\dots}$ @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
	- **短语**：$G(S),\;S\substack{ *\\ \implies\\ {\,}}\alpha A\dots,\;A\substack{ +\\ \implies\\ {\,}}\boxed{\beta}$ @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
	- **直接短语**：$G(S),\;S\substack{ *\\ \implies\\ {\,}}\alpha A\dots,\;A\substack{ {\,}\\ \implies\\ {\,}}\boxed{\beta}$ @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
	- **句柄**:某个 *句型* 的 最左 *直接短语* @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
- **规约**: @[CT_CAL_PPT, p.135](attachment/CT_CAL_PPT.pdf#page=135)
- **规范规约** @[CT_CAL_PPT, p.136](attachment/CT_CAL_PPT.pdf#page=136)
- **活前缀** $S \substack{ *\\ \implies\\ {\,}}\alpha \boxed{A}\gamma\substack{{\;}\\\implies\\rm}\boxed{\alpha\delta\theta}\gamma$ @[[#概念 - 前缀]]  @[CT_CAL_PPT, p.137](attachment/CT_CAL_PPT.pdf#page=137)
  **可行前缀** 
- **语法分析树** @[CT_CAL_PPT, p.139](attachment/CT_CAL_PPT.pdf#page=139)
- 文法的**二义性** @[CT_CAL_PPT, p.145](attachment/CT_CAL_PPT.pdf#page=145)
- **左递归文法** @[CT_CAL_PPT, p.147](attachment/CT_CAL_PPT.pdf#page=147)
	- 直接左递归 $A\rightarrow A\alpha$
	- 间接左递归 $\begin{align}\, & A\rightarrow \delta\alpha\\ & \delta\rightarrow A\beta \,\end{align},\quad \text{i.e.,}\quad A\substack{ +\\ \implies\\ {\,}}A\alpha$
- **消除左递归** @[[#消除左递归]]
	- 直接消除 @[[#直接消除左递归:]]
	- 间接消除 @[[#间接消除左递归:]]
- **提取公共左因子**: @[CT_CAL_PPT, p.154](attachment/CT_CAL_PPT.pdf#page=154))

###### 符号规范:

- **空串** $\varepsilon$
- **开始符号** $S$
- A Capital letter for a **Non-terminal** $A$
- A Lowercase letter for a **terminal** $a$
- A Greek letter for **any valid string** (including $\varepsilon$) the writer intended $\alpha$

###### 概念 - 语法分析:

> **Ao**: @[CT_CAL_PPT, p.121](attachment/CT_CAL_PPT.pdf#page=121)

根据源代码中识别出的 *词法单元* 序列，按照给定的语法规则来构建 *抽象语法树*（AST) 或 *语法分析树*（Parse Tree），以便后续的语义分析、中间代码生成等阶段使用。

*语法分析* 也叫 *解析器*.

*主要任务*：

> **To**: @[CT_CAL_PPT, p.122](attachment/CT_CAL_PPT.pdf#page=122)

- 确定语法结构
- 错误检测
- 构建语法树

*具体方法*：

> **Ao**: @[CT_CAL_PPT, p.123](attachment/CT_CAL_PPT.pdf#page=123)

- 通常根据给定的语法规则（通常是 CFG）来进行分析，算法可分为自顶向下分析法（Top-Down Parsing）和自底向上分析法（Bottom-Up Parsing）两类，具体算法见下文
- 语法分析输出一个**抽象语法树**

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 概念 - 前缀:

*前缀*：

<u>例</u>：$abc$

$abc$ 的前缀有：$\varepsilon$, $a$, $ab$, $abc$

*活前缀*：一次 *规范推导* 产生的 *句型* 的 *句柄* 及之前的字符串的任一 *前缀*

<u>例</u>: [CT_CAL_PPT, p.137](attachment/CT_CAL_PPT.pdf#page=137)

> **摘录**(图像): @[CT_CAL_PPT, p.137](attachment/CT_CAL_PPT.pdf#page=137)

<img src="attachment/66a7a8660f8ca7033979468c9c27642d.png" width="561" alt="">

*与 LR 分析*：

活前缀与句柄的关系在 LR 分析中的作用 @[CT_CAL_PPT, p.138](attachment/CT_CAL_PPT.pdf#page=138)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 消除左递归

###### 提取公共左因子:

 $$ A\rightarrow\delta\beta_{1}\;\vert\;\delta\beta_{2}\;\vert\;\dots \;\vert\;\delta\beta_{m}\;\vert\;\gamma_{1}\;\vert\;\gamma_{2}\;\vert\;\dots \;\vert\;\gamma_{n} $$
   After the pull-out ( $\delta\beta_{1}\;\vert\;\delta\beta_{2}\;\vert\;\dots \;\vert\;\delta\beta_{m}\;\equiv \;\delta\cdot\underbrace{ (\beta_{1}\;\vert\;\beta_{2}\;\vert\;\dots \;\vert\;\beta_{m}) }_{\huge A' }$ )
   $$ \begin{align}\, & A\rightarrow\delta A'\;\vert\;\;\gamma_{1}\;\vert\;\gamma_{2}\;\vert\;\dots \;\vert\;\gamma_{n}\,\\ \\  & A'\rightarrow\beta_{1}\;\vert\;\beta_{2}\;\vert\;\dots \;\vert\;\beta_{n}\end{align} $$

> __*Back to*__... <!-- omn@backlinks:v2:881dae0f8f3bdd2b -->
>
> - **See also**(UD): @[[#自上而下分析/复习题:]]

###### 直接消除左递归:

$A$ 全部推导完后只能以 $\beta_{i}$ 开头附上任意多的 $\alpha_{i}$

*消除方法*：

原始式：

$$ A\rightarrow A\alpha_{1}\;\vert\;A\alpha_{2}\;\vert\;\dots \;\vert\;A\alpha_{m}\;\vert\;\beta_{1}\;\vert\;\beta_{2}\;\vert\;\dots \;\vert\;\beta_{n}\quad (\beta_{i}[0]\neq A,\;\alpha_{i}\neq \varepsilon)$$

消除左递归：

$$ \begin{align}\, & A\rightarrow\beta_{1}A'\;\vert\;\beta_{2}A'\;\vert\;\dots \;\vert\;\beta_{n}A' \\ \\  & A'\rightarrow\alpha_{1}A'\;\vert\;\alpha_{2}A'\;\vert\;\dots \;\vert\;\alpha_{m}A' \;\vert\;\varepsilon\,\end{align}$$

<u>例题</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.150](attachment/CT_CAL_PPT.pdf#page=150)

<img src="attachment/6f3f3a5b46653a7515558cf63a8c519a.png" width="194" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8d8cf61135eb21e8 -->
>
> - **See also**(UD):
>     - @[[#间接消除左递归:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

###### 间接消除左递归:

1. **指定非终结符排序**
   $$ (A,B,C,\dots)\rightarrow(A_{1},A_{2},A_{3},\dots)$$
2. 顺序检查，**处理错序产生式**  
   找到这些产生式:
	   
	- $A_{i}\rightarrow \boxed{A_{j}}\gamma \;\vert\;\xi,\quad j\in[1,\;i-1]$ （错序，即有“排后边的” $A_{i}$ 现在产生“排前边的” $A_{j}$）
	- $\boxed{A_{j}}\rightarrow\delta_{1}\;\vert\;\delta_{2}\;\vert\;\dots \;\vert\;\delta_{k}$ （其中“排前边的” $A_{j}$ 长这样）
	
   代入 $A_{j}$:  
      $$ A_{i} \rightarrow [(\delta_{1}\;\vert\;\delta_{2}\;\vert\;\dots \;\vert\;\delta_{k})\cdot\gamma ]\;\vert\;\xi \;\equiv \;\delta_{1}\gamma\;\vert\;\delta_{2}\gamma\;\vert\;\dots \;\vert\;\delta_{k}\gamma \;\vert\;\xi$$
3. **消除**由上一步产生的**直接左递归**
   找到上一步得到的结果: 
   (假设 $A_{i} \rightarrow \;\delta_{1}\gamma\;\vert\;\delta_{2}\gamma\;\vert\;\dots \;\vert\;\delta_{k}\gamma$ 展开为)$$A_{i}\rightarrow A_{i}\alpha_{1}\;\vert\;A_{i}\alpha_{2}\;\vert\;\dots \;\vert\;A_{i}\alpha_{m}\;\vert\;\beta_{1}\;\vert\;\beta_{2}\;\vert\;\dots \;\vert\;\beta_{n}$$
   看到这个自然想到要[[#直接消除左递归:|直接消除左递归]]
4. **化简**，删除不可达及无用产生式

<u>示例</u>:

> **To**: @[[260915 - 消除间接左递归]]

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

### 自上而下分析常见考点

- 自上而下分析(概念)  @[[#概念 - 自上而下分析技术]]
- **递归下降分析**  @[[#递归下降分析法:]]
- 预测分析法 @[CT_CAL_PPT, p.164](attachment/CT_CAL_PPT.pdf#page=164)
	- **输入缓冲区**
	- （预测）**分析表** @[[#预测分析表]]
	- （预测）分析栈 @[[#预测分析栈:]]
	- **FIRST()** 集 @[[#FIRST() 集]]
	- **FOLLOW()** 集 @[[#FOLLOW() 集]]
- LL 分析
- $\text{LL}(1)$ 文法 @[[#LL(1) 分析]]

###### 自上而下分析/复习题:

*考点*：

- **解释概念** @[[#自上而下分析常见考点|上面的概念清单]]
- 给定文法，**消除左递归**并**提取公共左因子**，写出改写后的产生式 @[[#消除左递归]] @[[#提取公共左因子:]]
- 计算各非终结符的 **FIRST() 集**和 **FOLLOW() 集** @[[#计算 FIRST() 和 FOLLOW() 集]]
- 判断改写后的文法是否为 **LL(1) 文法**，若有冲突，指出发生冲突的候选式和输入符号 @[[#判断 LL(1) 文法:]]
- **构建预测分析表** @[[#构建预测分析表:]]
- 给定输入串，逐步写出**分析栈、剩余输入串和分析动作** @[[#使用预测分析表:]]

*提示词*：

```yaml
note := D:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md
pdf  := D:/__VAULTS/RES/CS-CT/CT_CAL_PPT.pdf

参照 [自上而下分析]($(note)#自上而下分析常见考点) 这一节的笔记和 [课件]($(pdf)) 对应部分（笔记中也有页码标注参考），设计一道有一定难度、适合手算的 LL(1) 预测分析综合题。

给出一个既有直接左递归又有公共左因子的文法和一个合法输入串。要求消除左递归、提取公共左因子，计算改写后各非终结符的 FIRST() 集和 FOLLOW() 集，判断改写后的文法是否为 LL(1) 文法，再构建预测分析表并用它分析给出的输入串。

出题时保证改写后的文法是 LL(1) 文法，且分析该串时至少用到一次 ε 产生式。

输出要求：

- 先给出完整题目，再给出详细分步解答
- 列出 FIRST() 集、FOLLOW() 集和预测分析表，说明候选式能推出 ε 时如何根据 FOLLOW() 集填表
- 用表格逐步列出分析栈、剩余输入串和所用产生式或匹配动作，注明栈顶在哪一侧
```

> *提示词的提示词*："给自上而下和自下而上分析都搞一个 `###### .../复习题:` 小节，参考第二章的范例"

> **也见**: 课件里的题
> 
> - @[[#计算 FIRST() 和 FOLLOW() 集]]
> - @[[#构建预测分析表:]]
> - @[[#使用预测分析表:]]
> - @[[#判断 LL(1) 文法:]]

###### 概念 - 自上而下分析技术:

*预习顺序*：

1. [[#计算 FIRST() 和 FOLLOW() 集]]
2. [[#预测分析表]]
3. [[#LL(1) 分析]]
4. 回顾自上而下分析 @[CT_CAL_PPT, p.157](attachment/CT_CAL_PPT.pdf#page=157)

*概念*：



*联系*：

<img src="attachment/f9cc5d3011d002ae245eb4bf77c71a43.png" width="446" alt="">

**LL(1) 是一种特殊的 LL 分析方法，预测分析是实现 LL 分析的一种方式，而 LL 分析属于自顶向下语法分析。**

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 递归下降分析法:

> **Ao**: @[CT_CAL_PPT, p.158](attachment/CT_CAL_PPT.pdf#page=158)

1. **准备工作**：
	- 消除左递归
	- 提取公共左因子
	- 每个非终极符定义一个函数 $A\implies$ `void A() {...}`
2. **编写分析函数**：
   根据文法中相关产生式完善函数（涉及反复调用其他函数）
3. **匹配终结符**：
   如果遇到一个终结符（如标识符、关键字等）则匹配输入字符串中的相应部分，以确保输入符合文法规则
4. **错误处理**：
   catch 输入字符串不符合文法规则
5. 通过递归调用各个分析函数，逐步分析整个输入字符串，直到达到文法的终结符或无法继续推导。

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 计算 FIRST() 和 FOLLOW() 集

###### FIRST() 集:

*一句话总结*：从任意字符串 $\alpha$ 可能推导出的所有首 *终结符* 或 *空串* $\varepsilon$，也就是你把 $\alpha$ 推导完后**所有可能在第一个位置出现的字符组成的集合**，也包括根本没得（*空串* '$\varepsilon$'）的情况

*形式化描述*：

对于一个 $\alpha=X_{1}X_{2}\dots X_{n}\alpha',\quad X_{i}\in V_{N},\;\alpha'[0]\in V_{T}$，用深度优先搜索求 FIRST($\alpha$):

0. FIRST($\alpha$) = $\{  \}$
1. FIRST($\alpha$) += (FIRST($X_{i}$) - $\{ \varepsilon \}$) UNTIL $\varepsilon\notin$ FIRST($X_{i}$)
2. FIRST($\alpha$) += $\{ \varepsilon \}$ IF $\varepsilon\in$ FIRST($X_{i}$) FOR $i=[1:n]$

自底向上用上面的方法计算给出文法中所有非终止符的 FIRST() 集

<u>例题</u>: @[CT_CAL_PPT, p.171](attachment/CT_CAL_PPT.pdf#page=171)

> **摘录**(图像): @[CT_CAL_PPT, p.171](attachment/CT_CAL_PPT.pdf#page=171)

<img src="attachment/0d25d1a478d8162e824d048b2a757d05.png" width="736" alt="">

*手算*：

1. 随便拿一个需要求的 *非终结符* $A$
2. 把它的 *推导式* 中的每个**非空 *候选式* 的首字母**取出来列成一颗**树**
3. 对每个子结点执行同样的操作，直到**推出叶节点**（包括 *非终结符*，或遇到 $X\rightarrow \varepsilon$ 时为 *空串* $\varepsilon$）
4. 每个父结点的 FIRST() 集为**在它以下的所有叶节点中的内容**
5. 如果列完一棵树没有遍历完所有需要求的 *非终结符*，就再选一个没求过的 *非终结符* $B$ 从第一步重新开始，直到全部求出来

<u>示例</u>:

> **Bo**: @@[CT_CAL_PPT, p.171](attachment/CT_CAL_PPT.pdf#page=171)

<img src="attachment/27f03204efa089343059d0b60f6bdefb.png" width="426" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:31e066b026ccc4b4 -->
>
> - **Further reading**:
>     - @[[#FOLLOW() 集:]]
>     - @[[#CLOSURE(I) 有效项集:]]
> - **See also**(UD): @[[#知识点索引:]]
 
###### FOLLOW() 集:

*一句话总结*：*非终结符* $A$ 的后继符号集，也就是说你把 $A$ 推导完后，比如最终产生了字符串 $\alpha$，那 FOLLOW() 集就是**所有可能在 $\alpha$ 后一个位置出现的字符组成的集合**，不可能根本没得，最少也是有 *串终止符* '$\$$'。

*形式化描述+手搓算法*：

> **前置**: [[#FIRST() 集]]

自顶向下计算给出文法中所有非终止符的 FOLLOW() 集：

0. 先找出文法的相关 **FIRST() 集**；再画出涉及的 *非终结符* 间 **"可推出"这一关系的图 $G$**
1. 从 *开始符号* $S$ 的 FOLLOW() 集立刻获得 *串终止符* '$\$$'
   $$ \mathrm{FOLLOW}(S) \;\small +\hspace{-3pt}=\;\normalsize \{ \$ \} $$
2. 令本轮的 *非终结符* 为 $A$，从 *开始符号* 开始（$A=S$），从图 $G$ 中**找出所有能推出 $A$ 的式子** (所有指向 $A$ 的结点，$X\rightarrow\alpha,\;A\in\alpha$):
	- 对于 $X\rightarrow\gamma A\beta,\quad \beta\neq\varepsilon$（**非空串结尾**）:   
	   $$ \mathrm{FOLLOW}(A) \;\small +\hspace{-3pt}=\;\normalsize \mathrm{FIRST}(\beta )-\{ \varepsilon  \}$$
	   *讲解释*：
		- 当 $A$ 后面跟了个 *终结符* 时 ($\beta=x$)，FIRST($x$)=$\{ x  \}$，即不管 $A$ 自己能推出啥，当由 $X$ 推导时，后面一定可能会紧跟一个 $x$，故加入 FOLLOW($A$)
		- 当 $A$ 后面跟了个 *非终结符* 时，不管 $A$ 自己能推出啥，当由 $X$ 推导时，后面一定可能会紧跟 $\beta$ 可能推出的第一个字符，也即 FIRST($\beta$) 故加入 FOLLOW($A$)
	- 对于 $X\rightarrow\gamma A\beta,\quad \beta \substack{ *\\ \implies\\ {\,}}\varepsilon$（**结尾推得出空串**）:  
	   $$ \mathrm{FOLLOW}(A) \;\small +\hspace{-3pt}=\;\normalsize \mathrm{FOLLOW}(X )$$
	   *讲解释*：因为 $X$ 可能推出形似 $X\rightarrow\gamma A$ 的式子，也即 $A$ 在末尾，此时 $X$ 自己推完后，后面紧邻的字符也是 $A$ 后面的字符，故把 FOLLOW($X$) 加入 FOLLOW($A$)
3. 搞定 $A$ 后循着 $A$ 的箭头继续找下一个目标的 FOLLOW() 集（除非遇到上述第二种情况，此时最好找那个 FOLLOW($X$) 先），直到找完全部所求非终结符的 FOLLOW() 集

注意**非空串结尾**和**结尾推得出空串**并不矛盾，是两种相容的不同情况，如下例中的 FOLLOW(F) 的 $T\rightarrow FT_{1}$

*注意事项*：注意**自己产生自己**的情况

> e.g. $T\rightarrow T^{*}F$ $\dashrightarrow$ $*\in$FOLLOW(T)

<u>示例</u>:

<img src="attachment/76336876de32cc4d7cd7a9eb218468c9.png" width="629" alt="">

<u>例题</u>: @[CT_CAL_PPT, p.174](attachment/CT_CAL_PPT.pdf#page=174)

> **摘录**(图像): @[CT_CAL_PPT, p.174](attachment/CT_CAL_PPT.pdf#page=174)

<img src="attachment/f9784224708ba97e515fa136884ce053.png" width="525" alt="">

> *勘误*：最后一行少了个 `/` (在 FIRST($T_{1}$) 中出现，加入到 FOLLOW(F) 中)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 预测分析表

###### 预测分析表的概念:

*预测分析表*：

一个普通的表格：

- **竖列表头**：非终结符
- **横列表头**：终结符

**每个格子**表示 “遇到这个符号后应该如何操作符号栈”

<u>例</u>: @[CT_CAL_PPT, p.176](attachment/CT_CAL_PPT.pdf#page=176)

> **摘录**(图像): @[CT_CAL_PPT, p.176](attachment/CT_CAL_PPT.pdf#page=176)

<img src="attachment/7630d215c9f30712b6df5ecae73706cf.png" width="555" alt="">

###### 构建预测分析表:

> **前置**: [[#计算 FIRST() 和 FOLLOW() 集]]

> **Ao**: @[CT_CAL_PPT, p.175](attachment/CT_CAL_PPT.pdf#page=175)

记 $\mathrm{M}(X,y)$ 表示 *分析表* 对应 *非终结符* 为 $X$ 且 *终结符* 为 $y$ 的那一格

1. 计算给出 *文法* 中每个 *非终结符* 的 FIRST() 和 FOLLOW() 集
2. **从 *产生式* 填表**：
   找出 *文法* 中的每个 *非终结符* $A_{i}$ 的每个 *产生式* $A_{i}\rightarrow\alpha_{ij}$，依次按照下面两步填表（记 $A_{i}$ 为 $A$，$\alpha _{ij}$ 为 $\alpha$）
3. **从 FIRST($\alpha$) 填**：
   找到 FIRST($\alpha$)，它是一个可能包含 *空串* 的 FIRST($\alpha$)$=\{ a_{1},a_{2},\dots,a_{n},\varepsilon \}$，看到 $A$ 的那一行，照着 FIRST($\alpha$) 中每个 *非终结符* $a_{i}$ 把这个 *产生式* 填到对应格子里
   $$\mathrm{M}(A,a)=A\rightarrow\alpha \quad \text{where} \;a\in \text{FIRST}(\alpha)$$
   注意：**不能带有 '$\;\vert\;$' 符号，选出一个分支填写**
   也就是说，若 $A\rightarrow\alpha \;\vert\;\beta$, $\alpha=a\delta_{a}$, $\beta=b\delta_{b}$, 故 FIRST($A$)$=\{ a,b \}$, 但填的时候只能像 $\mathrm{M}(A,a)=A\rightarrow\alpha$, $\mathrm{M}(A,b)=A\rightarrow \beta$ 
4. **从 FOLLOW($A$) 填**: 找到可能包含 *串终止符* 的 FOLLOW($A$) $=\{ b_{1},b_{2},\dots ,b_{n},\$ \}$：  
   如果刚才找的那个 FIRST($\alpha$) 里面有 *空串* $\varepsilon$，那就照着 FOLLOW($A$) 把里面的每个 *非终结符* $b_{i}$ 或 *串终止符* $\$$ 把这个 *产生式* 填到对应格子里
   $$\mathrm{M}(A,a)=A\rightarrow\alpha \quad \text{where} \;a\in \text{FOLLOW}(A) \land \varepsilon \in \text{FIRST}(\alpha)$$
   同样是不能带 '$\;\vert\;$'

<u>示例</u>:

<img src="attachment/b910d606d2eed486ef284054c33972a2.png" width="680" alt="">

<u>例题</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.176](attachment/CT_CAL_PPT.pdf#page=176)

<img src="attachment/050e10af538f84d744f28c304580ff51.png" width="609" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:5dc5fbaacc7bcb3a -->
>
> - **See also**(UD): @[[#自上而下分析/复习题:]]
> - **See also**: @[[#自上而下分析/复习题:]]
> - **Further reading**: @[[#使用预测分析表:]]

###### 预测分析栈:

*预测分析栈*：@[CT_CAL_PPT, p.177](attachment/CT_CAL_PPT.pdf#page=177)

1. 启动时存储一个栈底符号（*串终结符*） '$\$$' 和一个 *开始符号* $S$.
   > **摘录**(图像): @[CT_CAL_PPT, p.177](attachment/CT_CAL_PPT.pdf#page=177)

    <img src="attachment/9bda7d2959e4f59b64cc6ad6ed5b55e1.png" width="72" alt="">

2. 记当前栈顶指针指向 '$X$'，*输入缓冲区* 给出的输入符号为 '$a$'，*预测分析表* 的某一格则用 $\mathrm{M}(X,a)$ 表示。我们从输入的字符串的**左边**开始依次读入
   > **摘录**(图像): @[CT_CAL_PPT, p.177](attachment/CT_CAL_PPT.pdf#page=177)

    <img src="attachment/038db3b4ef0b503615f6a5e27c0dd7b0.png" width="171" alt="">

3. 后续遇到的输入会有三种情况：
	- 输入 '$\$$'，栈顶 '$\$$' （符号**匹配**且是 ***串终结符***）$\dashrightarrow$ 分析**成功**，**停止**分析
	- 输入 '$a$'，栈顶 '$a$' （符号**匹配**） $\dashrightarrow$ **出栈**一次，继续分析**下一个输入**
	- 栈顶为 ***非终结符*** （记 $X=A$）$\dashrightarrow$ 查找 *预测分析表* 中的 $\mathrm{M(X,a)}$，里面会有一个 $A$ 的 *推导式*，它可能是以下几种情况:
		- '$A\rightarrow y_{1}y_{2}\dots y_{k}$'（推出一堆 ***终结符*** 或 ***空串***）$\dashrightarrow$ A **出栈**，推出的串**反序入栈**（$\mathrm{push}(y_{k}, y_{k-1}, \dots y_{1})$），如果是推出**空串就跳过**（相当于滚木入栈）。然后继续分析**当前输入**
		- 空白（格子里是**滚木**，即推出**错误**）$\dashrightarrow$ 错误处理，**停止**分析

> __*Back to*__... <!-- omn@backlinks:v2:020c61ce620437fe -->
>
> - **Further reading**: @[[#使用预测分析表:]]
> - **See also**(UD): @[[#知识点索引:]]

###### 使用预测分析表:

> **前置**: 需要了解前面几个知识点
> 
> - [[#构建预测分析表:]]
> - [[#预测分析栈]]

总之就是先构建 *预测分析表*，再使用 *预测分析栈* 逐个分析 *输入缓冲区* 给出的输入符号，直到成功或错误而停止分析

<u>例题</u>:

> **To**: @[CT_CAL_PPT, p.179-181](attachment/CT_CAL_PPT.pdf#page=179-181) 

> __*Back to*__... <!-- omn@backlinks:v2:196678cb09870c8e -->
>
> - **See also**(UD): @[[#自上而下分析/复习题:]]
> - **See also**: @[[#自上而下分析/复习题:]]

#### LL(1) 分析

###### 判断 LL(1) 文法:

*判断 LL(1) 文法*：@[CT_CAL_PPT, p.184](attachment/CT_CAL_PPT.pdf#page=184)

满足以下条件的文法称 LL(1) 文法：

- 不含左递归
- 对于每个 *推导式* 形似 $A\rightarrow\alpha \mid \beta \mid \dots$ 的 *非终结符* $A$ 的**各个候选式**（即 '$\mid$' 连接的 $\alpha$, $\beta$ 等）的 **FIRST() 集两两不相交**:
   $$ \begin{gather}\,A\rightarrow\alpha_{1} \mid \alpha_{2} \mid \dots \mid \alpha_{n},\quad \forall i,j\,(1\leqslant i,j\leqslant n,\;i\neq j)\\ \\\text{FIRST}(\alpha_{i})\cap \text{FIRST}(\alpha_{j})=\varnothing\,\end{gather}$$
- 对于每个 *非终结符* $A$，若它某个**候选式的 FIRST() 集包含 *空串* $\varepsilon$** 则有
   $$ \mathrm{FIRST(A)} \cap \mathrm{FOLLOW(A)}=\varnothing$$

<u>例题</u>: @[CT_CAL_PPT, p.185](attachment/CT_CAL_PPT.pdf#page=185)

> **摘录**(图像): @[CT_CAL_PPT, p.185](attachment/CT_CAL_PPT.pdf#page=185)

<img src="attachment/b7fb42556d741539242b27555d10059c.png" width="339" alt="">

<u>例题</u>: @[CT_CAL_PPT, p.186](attachment/CT_CAL_PPT.pdf#page=186)

> **摘录**(图像): @[CT_CAL_PPT, p.186](attachment/CT_CAL_PPT.pdf#page=186)

<img src="attachment/00d2c556c840a9454b66b5e55c71025c.png" width="340" alt="">

<u>例题</u>: @[CT_CAL_PPT, p.187](attachment/CT_CAL_PPT.pdf#page=187)

判断给出的文法是否为 LL(1) 文法，如果不是，改写成 LL(1) 文法并给出预测分析表

> **摘录**(图像): @[CT_CAL_PPT, p.187](attachment/CT_CAL_PPT.pdf#page=187)

<img src="attachment/5183143c139efb7ef30e7219ecfe53e9.png" width="532" alt="">

<u>例题</u>: 二义性文法不是 LL(1) 文法 @[CT_CAL_PPT, p.188](attachment/CT_CAL_PPT.pdf#page=188)

> **摘录**(图像): @[CT_CAL_PPT, p.188](attachment/CT_CAL_PPT.pdf#page=188)

<img src="attachment/d7c49279985ad75737c72195af1ad16f.png" width="528" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:d2aae02b0d5d2a4f -->
>
> - **See also**(UD):
>     - @[[#自上而下分析/复习题:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#自上而下分析/复习题:]]

###### LL(1) 分析的实现:

> **前置**: [[#预测分析表]]

使用预测分析表可以实现 LL(1) 分析。

### 自下而上分析常见考点

- 自下而上分析(概念) @[CT_CAL_PPT, p.190](attachment/CT_CAL_PPT.pdf#page=190)
- **移进** @[CT_CAL_PPT, p.191](attachment/CT_CAL_PPT.pdf#page=191)
- **归约** @[CT_CAL_PPT, p.191](attachment/CT_CAL_PPT.pdf#page=191)
- LR 分析
	- LR 分析技术 @[CT_CAL_PPT, p.193](attachment/CT_CAL_PPT.pdf#page=193)
	- $\text{LR}$ 分析器 @[CT_CAL_PPT, p.194](attachment/CT_CAL_PPT.pdf#page=194)
- **CLOSURE(I) 项集** @[[#CLOSURE(I) 项集:]]
- **GOTO(I,X) 项集** @[[#GOTO(I,X) 项集:]]
- **项集规范族** @[[#LR(0) 状态机与项集规范族:]]
- **LR(0) 分析** @[[#LR(0) 分析]]
	- LR(0) 文法 @[[#概念 - LR(0) 文法:]]
	- **LR(0) 分析表** @[[#构建 LR(0) 分析表:]]
	- LR(0) 分析过程 @[[#LR(0) 分析的一般过程:]]
	- **LR(0) 项目冲突** @[[#LR(0) 项目冲突:]] @[[#LR(0) 冲突解决:]]
		- 移进-归约冲突
		- 归约-归约冲突
- **SLR(1) 分析** @[[#SLR(1) 分析]]
	- **SLR(1) 分析表** @[[#构造 SLR(1) 分析表:]]
	- SLR(1) 分析过程 @[[#SLR(1) 分析过程:]]
	- **SLR(1) 项目冲突** @[[#SLR(1) 冲突分析:]]
- LR(1) 和 LALR 分析: @[[#LR(1) 和 LALR 分析]]
	- 向前搜索串
	- **LR(1) 项目** @[[#LR(1) 项目:]]  
	  有效项目
	- **CLOSURE(I) 有效项集** @[[#CLOSURE(I) 项集:]]
	- **GOTO(I,X) 有效项集** @[[#GOTO(I,X) 有效项集:]]
	- LR(1) 分析 @[[#LR(1) 分析过程:]]
	- 同心集 @[[#合并同心集算法与 LALR:]]
	- LALR 分析 @[[#合并同心集算法与 LALR:]]

###### 自下而上分析/复习题:

*考点*：

- **解释概念** @[[#自下而上分析常见考点|上面的概念清单]]
- 给定文法，写出**增广文法**，用 CLOSURE(I) 和 GOTO(I,X) 构造 **LR(0) 项集规范族**并画出状态机 @[[#LR(0) 状态机与项集规范族:]]
- 构建 **LR(0) 分析表**，在 ACTION 表中标出冲突的格子，区分**移进-归约冲突**和**归约-归约冲突** @[[#构建 LR(0) 分析表:]] @[[#LR(0) 项目冲突:]]
- 根据产生式左部的 **FOLLOW() 集**限制归约动作，构建 **SLR(1) 分析表**，判断原来的冲突能否消除 @[[#构造 SLR(1) 分析表:]]
- 给定输入串，逐步写出**状态栈、符号栈、剩余输入串和分析动作**，说明归约后如何查 GOTO 表得到新状态 @[[#SLR(1) 分析过程:]]
- 构造 **LR(1) 项集规范族**，说明对项目 $[A\rightarrow\alpha\cdot B\beta,a]$ 求闭包时，如何用 $\mathrm{FIRST}(\beta a)$ 确定新增项目的**向前搜索符** @[[#CLOSURE(I) 有效项集:]] @[[#GOTO(I,X) 有效项集:]]
- 找出**同心集**，对相应项目的向前搜索符集合取并集，合并状态并重画转移边，得到 **LALR(1) 状态机** @[[#合并同心集算法与 LALR:]]

*提示词*：

```md
note := D:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md
pdf  := D:/__VAULTS/RES/CS-CT/CT_CAL_PPT.pdf

参照 [自下而上分析]($(note)#自下而上分析常见考点) 这一节的笔记和 [课件]($(pdf)) 对应部分（笔记中也有页码标注参考），设计一道有一定难度、适合手算的 LR 分析综合题。

给出一个文法和一个合法输入串。要求写出增广文法，用 CLOSURE(I) 和 GOTO(I,X) 构造 LR(0) 项集规范族，构建 LR(0) 分析表并找出冲突，再利用 FOLLOW() 集构建 SLR(1) 分析表并用它分析给出的输入串。最后构造 LR(1) 项集规范族，合并同心集得到 LALR(1) 状态机。

出题时保证 LR(0) 分析表中存在移进-归约冲突，SLR(1) 分析表无冲突，且 LR(1) 项集规范族中至少有一组可以合并的同心集。

输出要求：

- 先给出完整题目，再给出详细分步解答
- 给产生式和项集编号，画出状态转换图，列出 LR(0) 和 SLR(1) 的 ACTION 表、GOTO 表，标出发生冲突的表项并解释冲突如何消除
- 用表格逐步列出状态栈、符号栈、剩余输入串和分析动作
- 标出 LR(1) 项目的向前搜索符，说明合并同心集时如何处理向前搜索符和转移边
```

> *提示词的提示词*："给自上而下和自下而上分析都搞一个 `###### .../复习题:` 小节，参考第二章的范例"

> **也见**: 课件里的题
> 
> - @[[#LR(0) 项目冲突:]]
> - @[[#构造 SLR(1) 分析表:]]
> - @[[#SLR(1) 分析过程:]]
> - @[[#LR(1) 分析过程:]]
> - @[[#合并同心集算法与 LALR:]]

###### 概念 - 自下而上分析技术:

*建议预习顺序*：
1. 移进-规约的意义
2. 回顾自下而上分析 @[CT_CAL_PPT, p.190](attachment/CT_CAL_PPT.pdf#page=190)
*概念*：
*冲突的含义*：
对于一个输入串，可能存在多条移进-归约路径，如果其中至少有一条能够成功归约到开始符号，那这个输入串就是合法的。但如果分析器在某个冲突位置选择了错误的操作，并且不允许回溯，就可能最终错误地判定输入串不合法。因此，如果允许回溯，只有当遍历了所有可能的路线后仍无法归约到开始符号，才能证明这个输入就是不合法的。
有二义性的文法其实是增加了归约路线的选择，但以下介绍的方法由于它们的设计，都无法解决由此产生的冲突
有二义性的文法必然不是 LR(k) 文法
###### 概念 - LR(0) 文法:
> **Ao**: @[CT_CAL_PPT, p.197](attachment/CT_CAL_PPT.pdf#page=197)
- '$\;\cdot\;$' 记号 $A\rightarrow\alpha \cdot \beta$  
*LR(0) 文法* 的每一个 *推导式* 右部中的一个**圆点指示识别的位置**。
- 项目：*LR(0) 文法* 下的各种待 *规约* 的 *推导式*；直观上说，项指明了在分析过程的某个时刻**能看到产生式的多大部分**。分为以下几类：@[CT_CAL_PPT, p.198](attachment/CT_CAL_PPT.pdf#page=198)
	- **规约项目** $A\rightarrow\alpha\cdot$
	- **移进项目** $A\rightarrow\alpha\cdot a\beta,\;a\in V_{T}$
	反正圆点右边要有一个 *终结符* $a$，其他地方不管
	- **待约项目** $A\rightarrow\alpha\cdot B\beta,\;B\in V_{N}$
	反正圆点右边要有一个 *非终结符* $B$，其他地方不管
	- **接受项目** $S'\rightarrow\alpha\cdot$
		注意一个 *项目* 包括 ***推导式*** 和**识别位置**（那个圆点），所以 $A\rightarrow \alpha\cdot \beta$ 与 $A\rightarrow\alpha\beta\cdot$ 尽管推导式相同，仍是不同的项目
- **项集** $I_{i}$：项项的集
- 项集的**闭包** $\mathrm{CLOSURE(I)}$ @[CT_CAL_PPT, p.199](attachment/CT_CAL_PPT.pdf#page=199) @[[#CLOSURE(I) 项集]]
- GOTO(I,X)=CLOSURE(J) @[CT_CAL_PPT, p.201](attachment/CT_CAL_PPT.pdf#page=201) @[[#GOTO(I,X) 项集:]]
GO(I,X)
- **LR(0) 状态机**: @[[#LR(0) 状态机:]]
- **项集规范族** @[CT_CAL_PPT, p.202](attachment/CT_CAL_PPT.pdf#page=202) @[[#LR(0) 状态机:]]
- 内核项、非内核项 @[CT_CAL_PPT, p.204](attachment/CT_CAL_PPT.pdf#page=204)
- LR 分析表 @[CT_CAL_PPT, p.195](attachment/CT_CAL_PPT.pdf#page=195)
	- ACTION 表
	- GOTO 表
	- $s_{n}$: 移进
	- $r_{n}$: 规约

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### LR(0) 分析预备

###### CLOSURE(I) 项集 :

> **Ao**: [CT_CAL_PPT, p.199](attachment/CT_CAL_PPT.pdf#page=199)

CLOSURE(I) 是一个由已知 *项集* I 产生的新 *项集*。

*初始项目*：

除了之前说的四个项目类型(@[CT_CAL_PPT, p.198](attachment/CT_CAL_PPT.pdf#page=198))，在此补充一个临时项目类型 “初始项目”：

$$ A\rightarrow\cdot \gamma   $$

也即识别位置（小圆点）在一个 *推导式* 右边最左端的 *项目*；也即 $\alpha=\varepsilon$ 的 *待约项目*

*算法*：

1. **初始化**：
	1. 构造一个 *增广文法*，说白了就是假设**有一个符号 $S'$ 能产生 *开始符号* $S$**，即 $S'\rightarrow S$ 且 $S'$ 成为 *增广文法的开始符号*
	2. 构造一个 ***初始项集***: 选一个 *开始符号*，比如说 $S=E$，再由 $E$ 产生一个 “初始项目”，得到如下 *项目*： $i_{0}:S'\rightarrow\cdot E$，再根据下文的方法构造 $i_{0}$ 产生的 CLOSURE($I_{0}$) 即为 *初始项集*
2. **循环**：计算一个 *项集* $I$ 的闭包 CLOSURE(I):
	1. **$I$ 自己的任何 *项目*** 都属于 CLOSURE(I)
	   $$ \forall i\in I,\quad i\in \mathrm{CLOSURE}(I) $$
	2. 完成上一步后，目前 CLOSURE(I) 中的**每一个 *待约项目* 的所有 “初始项目”** 也加入到 CLOSURE(I) 中
	   $$ \forall A\rightarrow\alpha B\beta,\;B\rightarrow\gamma\implies \mathrm{CLOSURE}(I)\;\small+\hspace{-3pt}=\; \normalsize B\rightarrow\cdot \gamma   $$
	3. 重复执行刚才的两步直至 CLOSURE(I) 不再增大为止

<u>例题</u>: @[CT_CAL_PPT, p.200](attachment/CT_CAL_PPT.pdf#page=200)

> **摘录**(图像): @[CT_CAL_PPT, p.200](attachment/CT_CAL_PPT.pdf#page=200)

<img src="attachment/d83dc8f469c1fce7c38f458589e9452a.png" width="491" alt="">

###### GOTO(I,X) 项集:

> **Ao**: [CT_CAL_PPT, p.201](attachment/CT_CAL_PPT.pdf#page=201)

*定义与计算*：

- GOTO(I,X) 中 'I' 为一个 *项集*，'X' 为一个 输入符号
- 记 *项集* J 为 *项集* I 中每一个 *待约项目* $i$ 的识别位置（小圆点）后移一位产生的所有新 *项目* 的集合
   $$ \forall \;\left\{\begin{aligned}\,i&=A\rightarrow\alpha \cdot X\beta \in I,\\ \;j&=A\rightarrow\alpha X\cdot \beta\,\end{aligned}\right.,\quad J \;\small+\hspace{-3pt}=\; \normalsize j $$
- 这个 J 的 *闭包* 就是 GOTO(I,X)
   $$ \mathrm{GOTO}(I,X)=\mathrm{CLOSURE}(J) $$

*注意事项*：

- 不要忘记**求闭包**
- 求完第一个 *非终结符* 的“初始项目”后要看下其中是否存在 *待约项目*，有的话还要加上*待约项目* 的"初始项目"

> __*Back to*__... <!-- omn@backlinks:v2:fba99fca1a930743 -->
>
> - **See also**(UD):
>     - @[[#概念 - LR(0) 文法:]]
>     - @[[#知识点索引:]]
> - **Further reading**:
>     - @[[#LR(0) 状态机与项集规范族:]]
>     - @[[#GOTO(I,X) 有效项集:]]

###### LR(0) 状态机与项集规范族:

> **前置**: 之前的两点
> 
> - [[#CLOSURE(I) 项集:]]
> - [[#GOTO(I,X) 项集:]]

*状态机*：

- 每个算出来的 ***闭包*** 对应 LR(0) 自动机的一个**状态**
- ***初始项集*** 的 ***闭包*** CLOSURE($I_{0}$) 为 LR(0) 自动机的**初始状态**
- **GOTO(I,X)** 规定**状态转移规则**
- **输入符号 X**触发**状态转移**

*项集规范族*：以下是定义

1. **初始化**：计算 LR(0) 状态机的**初始状态**
   $$ (I_{0}):\mathrm{CLOSURE(\{ S'\rightarrow S \})} $$
2. **循环**:  
   从 $(I)=(I_{0})$ 开始，对当前 *闭包* $(I)$ 中每一个 *项目* $i:\alpha\cdot X\beta$（$\alpha,\beta$ 可能为 $\varepsilon$），计算 GOTO(I,X)，每个由此产生的新 *项集* $I_{j}$ 都为 LR(0) 状态机的一个**新状态**
      $$ \mathrm{GOTO}(I,X)=\mathrm{CLOSURE}(J) $$
   本轮结束后，再从新状态中逐个依此方法计算新的新状态，直到没有新的 *项集* 出现
3. **定义**：经过以上步骤**构造出的 *项集* 的全体即为 *LR(0) 项集规范族***

*技巧*：

- 待约项目的初始项目可以复用

*注意事项*：**先查重**再写新状态

<u>示例</u>:

<img src="attachment/da4d07e60651a849cad4fff1ca50fc61.png" width="655" alt="">

<u>例题</u>:

> **To**: [CT_CAL_PPT, p.203](attachment/CT_CAL_PPT.pdf#page=203)

最终产生的 LR(0) 状态机：

> **摘录**(图像): @[CT_CAL_PPT, p.205](attachment/CT_CAL_PPT.pdf#page=205)

<img src="attachment/038b8f513cc86d63a8ab666916dfc8f9.png" width="387" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:5a29e654c1d48167 -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#知识点索引:]]

#### LR(0) 分析

###### 构建 LR(0) 分析表:

*LR(0) 分析表*：

一个包含两个子表的普通的表格：

- **竖列表头**：计算得到的 LR(0) 状态机的各个状态 $(I_{k})$
- **ACTION 表头**：所有输入中可能包含的**终结符**
  ACTION 表中的**格子**表示在某个状态 $(I_{k})$ 下遇到某个终结符输入 $x$ 后应该干啥（*移进* $s_{j}$ 或 *规约* $r_{i}$）
- **GOTO 表头**：所有输入中可能包含的**非终结符**
  GOTO 表中的**格子**表示在某个状态 $(I_{k})$ 下遇到某个非终结符输入 $X$ 后应该将转到哪个状态（比如格子里填入的状态为 $(I_{j})$ 则 $(I_{k})\rightarrow (I_{j})$）

- ! LR(0) 分析表不是 *预测分析表*，后者通常指 *LL(1) 预测分析表*

<u>例</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.195](attachment/CT_CAL_PPT.pdf#page=195)

<img src="attachment/a53f0f4abdc8f65c5638bd13f42bc1b3.png" width="328" alt="">

*构建算法*：@[CT_CAL_PPT, p.206](attachment/CT_CAL_PPT.pdf#page=206)

给每个格子规定一个符号：

- $\mathrm{ACTION}[k,x]$ 表示 *ACTION 表* 对应竖列状态 为 $(I_{k})$ 且横列 *终结符* 为 $x$ 的那一格
- $\mathrm{GOTO}[k,X]$ 表示 *GOTO 表* 对应竖列状态为 $(I_{k})$ 且横列 *非终结符* 为 $X$ 的那一格

然后开始计算：

1. **初始化**：先把横列的表头和竖列的状态填好
2. **循环**：从**初始状态** $(I_{0})$ 开始，本轮状态记为 $(I_{k})$，看到 $(I_{k})$ 这个 *闭包* 里面存的各个 ***项目***，按他们的**类型**填写相应表格：
	- 这是一个 ***待约项目***（$A\rightarrow\alpha\cdot B\beta$）: 也即圆点**左边**是个 ***非终结符***，猜猜哪个的表头也是 *非终结符*，找到 $(I_{j})=\mathrm{GOTO}(I_{k},B)$，将 '$(I_{j})$' 填入格子 $\mathrm{GOTO}[k,B]$
	- 这是一个 ***移进项目***（$A\rightarrow\alpha\cdot b\beta$）: 也即圆点**左边**是个 ***终结符***，说明下次再输入匹配的 *终结符* 就需要 *移进*，找到 $(I_{j})=\mathrm{GOTO}(I_{k},b)$，将 '$s_{j}$' 填入格子 $\mathrm{ACTION}[k,b]$
	- 这是一个***规约项目***（$A\rightarrow\alpha\cdot$）: 也即圆点**右边**是个**滚木**，说明可以下轮要规个约先，所以不管输入啥 *非终结符* 都要等再下一轮再处理而本次先规约，将 $r_{i}$ （$i$ 是这个 *规约项目* 对应的 *推导式* $[i]:A\rightarrow\alpha$ 的编号）填入 ACTION 表下本行所有格子
	   $$\forall\;x \text{ under ACTION},\quad  \mathrm{ACTION}[k,x]=i $$
	- 如果本轮刚好有 *项集规范族* 中包含的**唯一的 $S'\rightarrow S\cdot$**（*增广文法开始符号推导式* 的 *规约项目*），那么将一个表示“**接受**”的符号填入 $\mathrm{ACTION}[k,\$]$
	- **剩下**没填过的地方留白，表示**错误**。

*讲解释*：

- 棍母格子表示按照给出的 *文法* 下根本就没有这种规则，你输入这个 *终结符* 你这不捣乱的吗，于是报错
- ACTION 表有些格子按照上述 "*移进项目*" 和 "*规约项目*" 的规则可能被填了两次，导致各种冲突，见 [[#LR(0) 项目冲突:]]

*注意事项*：

- 别忘记 accept
- accept 的一行只允许有 accept 和可能的 *移进*

<u>示例</u>:

<img src="attachment/56e00dca2ad4fc2eaf7fbeb29e850ad9.png" width="666" alt="">

<u>例题</u>: @[CT_CAL_PPT, p.207](attachment/CT_CAL_PPT.pdf#page=207)

> **摘录**(图像): @[CT_CAL_PPT, p.207](attachment/CT_CAL_PPT.pdf#page=207)

<img src="attachment/4e9ceb0e9133667ad1b555566f3eb64d.png" width="629" alt="">

> *勘误*：状态 1 一行应该只有 $\mathrm{ACTION}[1,+]=s_{6}$ 和 $\mathrm{ACTION}[1,\$]=\text{accept}$ 两格，其余格留空，表示遇到这些输入时报错

> __*Back to*__... <!-- omn@backlinks:v2:0d6ceb03f4c95a93 -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#LR(0) 项目冲突:]]
>     - @[[#知识点索引:]]
> - **Further reading**: @[[#构造 SLR(1) 分析表:]]

###### LR(0) 分析的一般过程:

> **To**: @[CT_CAL_PPT, p.208](attachment/CT_CAL_PPT.pdf#page=208)

<u>例题</u>: @[CT_CAL_PPT, p.209](attachment/CT_CAL_PPT.pdf#page=209)

> **摘录**(图像): @[CT_CAL_PPT, p.209](attachment/CT_CAL_PPT.pdf#page=209)

<img src="attachment/b84e6e2ace5794c9ac57529aad8646fd.png" width="570" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### LR(0) 项目冲突:

> **Ao**: [CT_CAL_PPT, p.210](attachment/CT_CAL_PPT.pdf#page=210)

- ! 存在冲突的 *文法* 一定不是 *LR(0) 文法*

按照 [[#构建 LR(0) 分析表]] 中的规则，当在 *LR(0) 项集规范族* 中遇到有如下 *项集* 时就会有“一个格子挨写了多遍”的问题：

- 形如 $I=\{X\rightarrow\alpha\cdot b\beta,\ A\rightarrow\gamma\cdot\}$ 的 *项集* $\dashrightarrow$ **移进-归约冲突**；
- 形如 $I=\{A\rightarrow\gamma\cdot,\ B\rightarrow\delta\cdot\}$ 的 *项集* $\dashrightarrow$ **归约-归约冲突**。
- 形如 $I=\{X\rightarrow\alpha\cdot b\beta,\ A\rightarrow\gamma\cdot,\ B\rightarrow\delta\cdot\}$ 的 *项集* $\dashrightarrow$ 同时含有**移进-归约冲突**和**归约-归约冲突**

*讲解释*：

假设：

- 现在的状态的为 $(I_{k})$
- $(I_{j})=\mathrm{GOTO}(I_{k},X )$
- $[i]:A\rightarrow\gamma$
- $[j]:B\rightarrow\delta$

则对于 $\mathrm{ACTION[k,b]}$ 这一格：

- $X\rightarrow\alpha\cdot b\beta$：$\mathrm{ACTION}[k,b]=s_{j}$
- $A\rightarrow\gamma\cdot$: $\mathrm{ACTION}[k,b]=r_{i}$
- $B\rightarrow\delta\cdot$: $\mathrm{ACTION}[k,b]=r_{n}$

也就是说，一个状态（本身是一个 *闭包*，也就是一种 *项集*）内**同时存在 *规约项目* 和 *移进项目*，或存在多个 *规约项目* 时**会能产生冲突

<u>例题</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.211](attachment/CT_CAL_PPT.pdf#page=211)

<img src="attachment/b8aa4f20ba04dd0c15ef8061008e66db.png" width="538" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:fca70d931df6f3ab -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#构建 LR(0) 分析表:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#自下而上分析/复习题:]]

###### LR(0) 冲突解决:

> **Ao**: [CT_CAL_PPT, p.212](attachment/CT_CAL_PPT.pdf#page=212)

*典型情况*：

假设确实有形如 $I=\{X\rightarrow\alpha\cdot b\beta,\ A\rightarrow\gamma\cdot,\ B\rightarrow\delta\cdot\}$ 的 *项集* 存在，也即同时含有**移进-归约冲突**和**归约-归约冲突**。检查 $A$, $B$ 这两个 *非终结符* 的 FOLLOW() 集是否满足以下条件：

- FOLLOW() 集**不相交**：$\mathrm{FOLLOW}(A)\cap \mathrm{FOLLOW}(B)=\varnothing$
- 二者的 FOLLOW() 集中**都没有待移进的 *终结符***：$\mathrm{FOLLOW}(A)\cap\{b\}=\varnothing$, $\mathrm{FOLLOW}(B)\cap\{b\}=\varnothing$

若全部满足，且在状态 $(I_{k})$ 时面临的输入符号为 $a$，则动作可由下列规定决策：

- 若 $a=b$，则**移进**。
- $a$ 在哪个 *非终结符* 的 FOLLOW() 集中就用哪个的 *推导式* **归约**
	- 若 $a\in FOLLOW(A)$，则用产生式 $A\rightarrow\gamma$ 进行归约；
	- 若 $a\in FOLLOW(B)$，则用产生式 $B\rightarrow\delta$ 进行归约；
- 此外，**报错**。

*讲解释*：

- 第一个条件在确保...
- 第二个条件在确保...
- 当遇到 $a=b$ 时，我们希望用 *移进项目* 来稳稳接住这个 $b$

*一般情况*：

若 LR(0) 规范族含有 $m$ 个移进项目：

$$
A_1\rightarrow\alpha_1\cdot a_1\beta_1,\quad
A_1\rightarrow\alpha_2\cdot a_2\beta_2,\quad
\ldots,\quad
A_m\rightarrow\alpha_m\cdot a_m\beta_m
$$

同时含有 $n$ 个归约项目：

$$
B_1\rightarrow\gamma_1\cdot,\quad
B_2\rightarrow\gamma_2\cdot,\quad
\ldots,\quad
B_n\rightarrow\gamma_n\cdot
$$

则如果集合 $\{a_1,a_2,\ldots,a_m\}$ 和 $FOLLOW(B_1), FOLLOW(B_2), \ldots, FOLLOW(B_n)$ 两两交集都为空，那么上述规则仍可用于解决 LR(0) 规范族中的冲突。

- 若 $a\in\{a_1,a_2,\ldots,a_m\}$，则移进；
- 若 $a\in FOLLOW(B_i)$，$i=1,2,\ldots,n$，则用 $B_i\rightarrow\gamma_i$ 进行归约；
- 此外，报错。

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### SLR(1) 分析

###### SLR(1) vs. LR(0):

> **To**: @[CT_CAL_PPT, p.214](attachment/CT_CAL_PPT.pdf#page=214)

###### 构造 SLR(1) 分析表:

> **前置**: [[#构建 LR(0) 分析表]]

> **Ao**: @[CT_CAL_PPT, p.215](attachment/CT_CAL_PPT.pdf#page=215)

*构建策略*：

SLR(1) 分析对 *归约项目* 的处理做了一点小改进来降低冲突可能，其余均与 *LR(0) 分析表* 的构建方法一样：

- 对于***归约项目***（$A\rightarrow\alpha\cdot$）: 只在**属于 FOLLOW($A$) 的 *终结符*** 的对应格子中填入 $r_{i}$（$i$ 是这个 *规约项目* 对应的 *推导式* $[i]:A\rightarrow\alpha$ 的编号）而且 $A$ 不能是 *增广文法的开始符号* ($A=S'$，否则应该是 "接受" 符号的情况)
   $$\forall\;(x \text{ under ACTION}) \cap (x\in \mathrm{FOLLOW}(A)),\quad  \mathrm{ACTION}[k,x]=i $$
- 理由：这样就相当于多往前看一个字符("1")，提前解决冲突

<u>示例</u>: 从 LR(0) 转到 SLR(1)

在求出的各个 FOLLOW() 集旁写上 *产生式* 序号对应然后删掉不允许的 $r_{i}$

<img src="attachment/18a9933075e6052268cc2f93246526b1.png" width="651" alt="">

<u>例题</u>: @[CT_CAL_PPT, p.217](attachment/CT_CAL_PPT.pdf#page=217)

> **摘录**(图像): @[CT_CAL_PPT, p.217](attachment/CT_CAL_PPT.pdf#page=217)

<img src="attachment/f4439a286da1ae37826fbe2c1abe1110.png" width="610" alt="">

> *勘误*: 状态 2 的 $\mathrm{GOTO}[2,E]=3$ 应该改成 $\mathrm{GOTO}[2,E]=\varnothing$ (留空)

*判断 SLR(1) 文法*：能用 SLR(1) 构建**无冲突**的分析表的文法都是 SLR(1) 文法

- LR(0) 文法 均为 SLR(1) 文法
- 含有冲突的 LR(0) 文法，要是能用 SLR(1) 处理 *归约项目* 的策略来解决它的冲突，那它就是 SLR(1) 文法

<u>例题</u>: @[CT_CAL_PPT, p.218](attachment/CT_CAL_PPT.pdf#page=218)

> **摘录**(图像): @[CT_CAL_PPT, p.218](attachment/CT_CAL_PPT.pdf#page=218)

<img src="attachment/88d1fa0e29adc892f2da3a03cca03067.png" width="605" alt="">

<u>例题</u>: SLR(1) 文法是无二义性的，但无二义性文法可能不是 SLR(1) 文法的例子（不能用 SLR(1) 的策略解决冲突例）

> **To**: @[CT_CAL_PPT, p.222](attachment/CT_CAL_PPT.pdf#page=222)

> **To**: @[CT_CAL_PPT, p.225](attachment/CT_CAL_PPT.pdf#page=225)

> __*Back to*__... <!-- omn@backlinks:v2:046fc8e57a9b7643 -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#自下而上分析/复习题:]]

###### SLR(1) 分析过程:

> **To**: @[CT_CAL_PPT, p.219](attachment/CT_CAL_PPT.pdf#page=219)

<u>例题</u>: @[CT_CAL_PPT, p.221](attachment/CT_CAL_PPT.pdf#page=221)

> **摘录**(图像): @[CT_CAL_PPT, p.221](attachment/CT_CAL_PPT.pdf#page=221)

<img src="attachment/2bc8be473122584257c100e9c157e1be.png" width="591" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:046fc8e57a9b7643 -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#自下而上分析/复习题:]]

###### SLR(1) 冲突分析:

> **To**: @[CT_CAL_PPT, p.226](attachment/CT_CAL_PPT.pdf#page=226)

冲突的原因在于 SLR(1) 不知道要不要转成 *非终结符* 再进行移进

用 FOLLOW() 的办法解决的冲突带来了新的问题：

<img src="attachment/660947f13da3712de1229fc96f0b0e53.png" width="480" alt="">

> **To**: [[261204 - LR(0) to SLR(1) to LR(1)]]

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### LR(1) 和 LALR 分析

###### LR(1) 项目:

> **Ao**: @[CT_CAL_PPT, p.228](attachment/CT_CAL_PPT.pdf#page=228)

如下 *归约项目*:

$$ [A\rightarrow\alpha\cdot,a], \quad a\in \mathrm{FOLLOW(A)}$$

表示仅当下一个输入符号为 $a$ 时才允许用 $A\rightarrow\alpha$ 来归约。

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### CLOSURE(I) 有效项集:

> **前置**: 
> 
> - @[[#CLOSURE(I) 项集:]]
> - @[[#FIRST() 集]]

> **Ref**: @[CT_CAL_PPT, p.230](attachment/CT_CAL_PPT.pdf#page=230)

与一般 *项集* 的 *闭包* 计算类似，*有效项集* 是为了有*向前搜索字符串的项目*（如 $[A\rightarrow\alpha\cdot,a]$）的 *闭包*：

1. **初始化**：构造一个 *增广文法* 和 初始项集: 选一个 *开始符号*，比如说 $S=E$，再由 $E$ 产生一个 “初始项目”，得到如下 *项目*： $i_{0}:[S'\rightarrow\cdot E,\$]$，再根据下文的方法构造 $i_{0}$ 产生的 CLOSURE($I_{0}$) 即为 *初始项集*
   $$ (I_{0}):\{ \mathrm{CLOSURE}(\{ [S'\rightarrow \cdot E,\$] \}) \} $$
2. **循环**：计算一个 *有效项集* $I$ 的 *闭包* CLOSURE(I):
	1. **$I$ 自己的任何 *有效项目*** 都属于 CLOSURE(I)
	   $$ \forall i\in I,\quad i\in \mathrm{CLOSURE}(I) $$
	2. 完成上一步后，找到目前 CLOSURE(I) 中的**每一个 *待约有效项目* $[A\rightarrow\alpha\cdot B\beta,a]$ 的所有 “初始项目” $[B\rightarrow\gamma ]$**，再找到这个 ***非终结符* $B$ 后面的字符串跟着那个 *向前搜索字符* 的 FIRST() 集**，让他变成 *有效项目*，加入到 CLOSURE(I) 中
	   $$ \begin{gather}\,\forall [A\rightarrow\alpha\cdot B\beta,a]\in \mathrm{CLOSURE}(I),\;B\rightarrow\gamma, \;b\in \mathrm{FIRST(\beta a)}\\\implies \\\mathrm{CLOSURE}(I)\;\small+\hspace{-3pt}=\; \normalsize [B\rightarrow\cdot \gamma,b]\\ \,\end{gather} $$
	3. 重复执行刚才的两步直至 CLOSURE(I) 不再增大为止

<u>例题</u>: @[CT_CAL_PPT, p.231](attachment/CT_CAL_PPT.pdf#page=231)

> **摘录**(图像): @[CT_CAL_PPT, p.231](attachment/CT_CAL_PPT.pdf#page=231)

<img src="attachment/19f3d9b2db492782e0a42471c9fe4fb8.png" width="538" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:759d7eadfcd63a79 -->
>
> - **See also**(UD): @[[#自下而上分析/复习题:]]

###### GOTO(I,X) 有效项集:

> **前置**: [[#GOTO(I,X) 项集:]]

也就是加上 *向前搜索字符* $a$ 就完事了

<u>例题</u>: @[CT_CAL_PPT, p.233](attachment/CT_CAL_PPT.pdf#page=233)

> **摘录**(图像): @[CT_CAL_PPT, p.233](attachment/CT_CAL_PPT.pdf#page=233)

<img src="attachment/36176f21d07228ad7dccc5c9ea0a5669.png" width="555" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:5a29e654c1d48167 -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#知识点索引:]]

###### LR(1) 分析过程:

<u>例题</u>: @[CT_CAL_PPT, p.235-236](attachment/CT_CAL_PPT.pdf#page=235-236)

> **摘录**(图像): @[CT_CAL_PPT, p.235](attachment/CT_CAL_PPT.pdf#page=235)

<img src="attachment/7d861b8d6dab791ed3827fda02d9750e.png" width="579" alt="">

> **摘录**(图像): @[CT_CAL_PPT, p.236](attachment/CT_CAL_PPT.pdf#page=236)

<img src="attachment/ddaa3e503a949b447d19caf6f8ba36fe.png" width="583" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:3f56bc1975d8a9f2 -->
>
> - **See also**: @[[#自下而上分析/复习题:]]
> - **See also**(UD): @[[#知识点索引:]]

###### 合并同心集算法与 LALR:

*LR(1) 的不足*：@[CT_CAL_PPT, p.237](attachment/CT_CAL_PPT.pdf#page=237)

*合并点*：

<u>例题</u>: @[CT_CAL_PPT, p.240](attachment/CT_CAL_PPT.pdf#page=240)

> **摘录**(图像): @[CT_CAL_PPT, p.240](attachment/CT_CAL_PPT.pdf#page=240)

<img src="attachment/27fdb46a6bbc8abb3f2dbc7f15058d15.png" width="600" alt="">

*合并边*：

> **前置**: [[#Hopcroft 算法:]]

<u>例题</u>: @[CT_CAL_PPT, p.241](attachment/CT_CAL_PPT.pdf#page=241)

> **摘录**(图像): @[CT_CAL_PPT, p.241](attachment/CT_CAL_PPT.pdf#page=241)

<img src="attachment/e7b2594dc711fd3c6808fffa47a75a46.png" width="578" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:046fc8e57a9b7643 -->
>
> - **See also**(UD):
>     - @[[#自下而上分析/复习题:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#自下而上分析/复习题:]]

###### 总结 - 自下而上分析四种方法:

$$ LR(0)\subsetneq SLR(1)\subsetneq LALR(1)\subsetneq LR(1) $$

| 方法     | 归约时依据什么？                           |
| ------ | ---------------------------------- |
| LR(0)  | 产生式右部是否识别完成                        |
| SLR(1) | 产生式右部是否识别完成，以及下一个符号是否属于全局 FOLLOW 集 |
| LR(1)  | 产生式右部是否识别完成，以及当前项目对应的具体向前看符号       |

---

## 第四章 语义分析

*概念*：

- 语义分析 @[[#总结 - 语义分析的任务:]] @[CT_CAL_PPT, p.249](attachment/CT_CAL_PPT.pdf#page=249)
- 符号表 @[CT_DFH_PPT, p.306](attachment/CT_DFH_PPT.pdf#page=306)
- SDT @[CT_CAL_PPT, p.250](attachment/CT_CAL_PPT.pdf#page=250) @[CT_CAL_PPT, p.252](attachment/CT_CAL_PPT.pdf#page=252)
  语法制导翻译
- SDD @[CT_CAL_PPT, p.253-254](attachment/CT_CAL_PPT.pdf#page=253)
  语法制导定义
- 语法制导翻译方案 @[CT_CAL_PPT, p.253](attachment/CT_CAL_PPT.pdf#page=253)
- 下标的含义(记号) @[[#属性文法的计算（构建注释分析树）]] @[CT_CAL_PPT, p.256](attachment/CT_CAL_PPT.pdf#page=256)
- 注释分析树 @[[#第四章概念讲解释 Pending]]
- **属性文法** @[CT_CAL_PPT, p.255](attachment/CT_CAL_PPT.pdf#page=255)
- **综合属性** @[CT_CAL_PPT, p.258](attachment/CT_CAL_PPT.pdf#page=258)
- **继承属性** @[CT_CAL_PPT, p.260](attachment/CT_CAL_PPT.pdf#page=260)
- **S 属性文法**，**L 属性文法** @[CT_DFH_PPT, p.317](attachment/CT_DFH_PPT.pdf#page=317) @[CT_CAL_PPT, p.263](attachment/CT_CAL_PPT.pdf#page=263)
- **AST**  
  **抽象语法树**
- **语法树构造函数** @[[#构造抽象语法树:]] @[CT_CAL_PPT, p.266](attachment/CT_CAL_PPT.pdf#page=266)
	- $\mathrm{node(op, left,right)}$
	- $\mathrm{leaf(id,entry)}$
	- $\mathrm{leaf(num,val)}$

###### 第四章概念讲解释: #Pending

*概念层级*:

语法分析 $\dashrightarrow$ SDD/属性文法 $\dashrightarrow$ SDT 方案 $\dashrightarrow$ SDT 方案的实施

*抽象语法树 vs. 语法分析树*：

- 语法分析树：本章用的是带注释的语法分析树，也叫“注释分析树” @[[#属性文法的计算（构建注释分析树）]]
- 抽象语法树：[[#构造抽象语法树:]]

*AST vs. SDT*:

> **To**: @[CT_DFH_PPT, p.311](attachment/CT_DFH_PPT.pdf#page=311)

SDT 和 AST 并不冲突，SDT 可以用来构建 AST，AST 也可以作为后续语义分析的处理对象。

*S 属性文法/定义*：

- SDD = A CFG with matching syntax rule for each term
- S 属性定义 = A **SDD** but all synthesized
- S 属性文法 = A **CFG** with matching syntax rule for each term but all synthesized

| 对比   | S 属性定义                  | S 属性文法               |
| ---- | ----------------------- | -------------------- |
| 英文   | S-attributed Definition | S-attributed Grammar |
| 强调对象 | 语义规则                    | 文法及其语义规则             |
| 核心特征 | 只使用综合属性                 | 只使用综合属性              |
| 本质   | SDD 的一种类型               | 附带 S 属性定义的文法         |

###### 语义分析/复习题:

*考点*：

- **解释概念** @[[#第四章 语义分析|上面的概念清单]]
- **设计 SDT**：给定文法，根据文法的意义写出每条推导式对应的**语义规则** @[[#语义制导定义与属性文法:]]
- 根据属性文法写出**抽象语法树**，解释**构建过程**(使用**构造函数**) @[[#构造抽象语法树:]]
- 根据属性文法写出**注释语法树** @[[#属性文法的计算（构建注释分析树）]]
- 给出左递归文法，**消除左递归**并给出**消除后的语义规则** @[[#左递归文法的翻译方案:]]

*提示词*：

```yaml
note := D:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md
pdf  := D:/__VAULTS/RES/CS-CT/CT_CAL_PPT.pdf

参照 [语义分析]($(note)#第四章 语义分析) 这一章的笔记和 [课件]($(pdf)) 对应部分（笔记中也有页码标注参考），设计一道有一定难度、适合手算的语义分析综合题。

给出一个含直接左递归的算术表达式文法和一个合法输入串。要求先为原文法写出只用综合属性的语法制导定义（SDD），求出表达式的值并构造抽象语法树（AST）。再消除左递归，用继承属性传递累计值和已构造的左子树，写出相应的 L 属性定义和语法制导翻译方案（SDT）。

出题时规定乘法优先于减法，减法左结合。输入串形如 a-b*c-d，把 a、b、c、d 换成具体的正整数，保证算错优先级或结合性时能从结果看出差别。

输出要求：

- 先给出完整题目，再给出详细分步解答
- 逐条列出改写前后的产生式和语义规则，标明哪些是综合属性、哪些是继承属性，说明两套定义分别满足 S 属性或 L 属性条件的理由；使用 `$(note)#属性文法的计算（构建注释分析树）` 中规定的书写格式，不要自己规定符号。
- 分别画出改写前后带属性值的语法分析树，按求值顺序说明属性如何传递，尤其是遇到 ε 产生式时如何返回结果
- 在翻译方案中标出语义动作的执行位置，用 node() 和 leaf() 构造并画出 AST，核对改写前后的 AST 和求值结果是否一致
```

> *提示词的提示词*："给第四章语义分析也搞一个 `###### .../复习题:` 小节，参考前三章的范例"

> **也见**: 课件里的题
> 
> - @[[#综合属性的计算]]
> - @[[#继承属性的计算]]
> - @[[#s 属性文法和 l 属性文法:]]
> - @[[#构造抽象语法树]]
> - @[[#左递归文法的翻译方案:]]

###### 语义制导定义与属性文法:

> **Ao**: @[CT_CAL_PPT, p.254](attachment/CT_CAL_PPT.pdf#page=254) @[CT_CAL_PPT, p.255](attachment/CT_CAL_PPT.pdf#page=255)

*一句话总结*：先看<u>示例</u>。

*语义制导定义* (**S**yntax-**d**irected **D**efinition, SDD)，就是说我们假设一个 CFG 中出现的每个 *符号* 都有至少一个“属性”，它是通过在那个 CFG 中人为**给每个 *推导式* 规定一个妙妙语义规则**来确定的，也就是下文<u>示例</u>中那些绿色的东西。加上了这些规则的 CFG 整体称 SDD。

然后 ***属性文法*** 基本上就是和 SDD 等价的，把两者**当成一个东西就行**，搞清楚它们的 nuance 考试不加分。

*属性*：一种 *属性* 包含一系列合法的**值**，机器并不关心你的 “*属性*” 在字面上是啥意思，它只知道是啥类型，有啥值；属性通过 *符号表* 记录

<u>示例</u>: @[CT_CAL_PPT, p.256](attachment/CT_CAL_PPT.pdf#page=256)

> **摘录**(图像): @[CT_CAL_PPT, p.256](attachment/CT_CAL_PPT.pdf#page=256)

<img src="attachment/69636e2c04d70b29154432da2529d1b8.png" width="421" alt="">

先看最后一行，$F\rightarrow id,\quad\{ F.val=id.val \}$，后面花括号里的就是这个 *推导式* 对应的语义规则。它的意思是：

1. 比如输入一个 `3`，它对应 `id`，可以用 $F\rightarrow id$ 把这个 `3` *归约* 成 `F`。  
   然后语义层面上我们通过 `id.val=3` 就知道了 `F.val=3`
2. 后续假设 `F` 又根据 $T\rightarrow F$ 和 $E\rightarrow T$ 被 *归约* 两次变成 `E`。  
   通过这两次 *归约* 用到的 *推导式* 对应的语义规则我们可以推知 `E.val=3`（`id.val` 自底向上传递到 *开始符号*）

也就是如下这颗树：

> **摘录**(图像): @[CT_CAL_PPT, p.259](attachment/CT_CAL_PPT.pdf#page=259)

<img src="attachment/444d21feb4846b7e62c56378dc8cd871.png" width="92" alt="">

注意第一行中 $E_{1}$ 和 $E$ 是原 CFG 中的同一个符号（**下标是hyw**：看下面那幅图，虽然用的符号是一样的，但实际分析过程中**符号在不同的位置分析出来的值不同**，你要是不带下标，把第一行的语义规则写成 `E.val=E.val+T.val` 就搞得跟 `E.val+=T.val` 一样，为了"严谨"地描述语义规则，我们需要做点手脚区分两个符号，这里选择用下标）

> **摘录**(图像): @[CT_CAL_PPT, p.259](attachment/CT_CAL_PPT.pdf#page=259)

<img src="attachment/439c376b8d2ecf0d4b3fdc0a2b4ec2dd.png" width="264" alt="">

> **另见**: 完整的示例语义分析树：@[CT_CAL_PPT, p.259](attachment/CT_CAL_PPT.pdf#page=259)
> 
> <img src="attachment/aecb2d164e16a429b0d02a606aaaedca.png" width="313" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:27a7d3ae69fe69f8 -->
>
> - **See also**(UD):
>     - @[[#语义分析/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

#### 属性文法的计算（构建注释分析树）

通过 *语法分析树* 计算两种不同类型的 *属性文法*

<u>示例</u>:

我们可以通过上一章中的 *语法树* 来可视化语义分析，它展现的是一个合法输入被分析的过程，之前学的 *语法分析树* 长这样：

> **摘录**(图像): @[CT_CAL_PPT, p.140](attachment/CT_CAL_PPT.pdf#page=140)

<img src="attachment/3146181a11b00dcb143556c55e64d7e2.png" width="127" alt="">

现在我们把里面每个符号替换成他的 *属性*，比如 `E` 替换成 `E.val`，再根据实际的分析过程依次填入 *属性* 的值，从而最终决定这棵树中所有的出现的符号的属性的值，然后我们就赢了。具体的方法见下文示例。

###### 综合属性的计算:

*"值" 的三种写法*：

每个作者都有自己喜欢的写 “值” 属性的方式：

- `.val` 值
- `.lexval` 也是值
- `.lexeme` 还是值 (seen @[CT_CAL_PPT, p.312](attachment/CT_CAL_PPT.pdf#page=312))

没有规定的话都用 `.val` 就行

*综合属性的特点*：

- *推导式* **右边的东西**的 *属性* 值能**完全决定左边**的东西的 *属性* 值的 *属性* 为 *综合属性*。
- 能“**自底向上**”传递值的属性为 *综合属性*。

<u>示例</u>: @[CT_CAL_PPT, p.259](attachment/CT_CAL_PPT.pdf#page=259)

下图的 SDD 随便挑一行来说，比如 $E\rightarrow E_{1}+T,\quad\{ E.val=E_{1}.val+T.val \}$，他的语法规则的特征是 “*推导式* 右边的东西的 *属性* 值能完全决定左边的东西的 *属性* 值”，体现为 *语法分析树* 中每个父节点的值都可以用子节点的值计算出来，有这样特征的 *属性* 叫做 *综合属性*（**S**ynthesized Attribute，S属性）。这里的 `val` *属性* 就是一个 *综合属性*。

> **摘录**(图像): @[CT_CAL_PPT, p.259](attachment/CT_CAL_PPT.pdf#page=259)

<img src="attachment/7d2a491284a680909ba13890a5a191c2.png" width="574" alt="">

我们从 *开始符号* 开始后序遍历这棵树（也就是“自底向上”），就能从每个输入的 `id` *终结符* 的 `.val` 不断向上填充其他 *非终结符* 的值，最后一定可以全部填完，得到 *开始符号* 的 *属性* 的值为 `14`。

> __*Back to*__... <!-- omn@backlinks:v2:059b744f9dddd890 -->
>
> - **See also**: @[[#语义分析/复习题:]]
> - **See also**(UD): @[[#知识点索引:]]

###### 继承属性的计算:

能“**自顶向下**”或“同级”传递值的属性为 *继承属性*。

<u>示例</u>: @[CT_CAL_PPT, p.262](attachment/CT_CAL_PPT.pdf#page=262) @[CT_DFH_PPT, p.315](attachment/CT_DFH_PPT.pdf#page=315)

> **摘录**(图像): @[CT_CAL_PPT, p.261](attachment/CT_CAL_PPT.pdf#page=261)

![](attachment/3c15b631de900f157e415772364e04ae.png)

> **摘录**(图像): @[CT_CAL_PPT, p.262](attachment/CT_CAL_PPT.pdf#page=262)

<img src="attachment/bcc5677bdd392214e42cc4e615370a34.png" width="618" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:98f9296bb0cc8c05 -->
>
> - **See also**: @[[#语义分析/复习题:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

###### S 属性文法和 L 属性文法:

*定义*：

- 全都是 *综合属性*，**没有 *继承属性*** 的文法是 *S 属性文法*
- **包含 *继承属性*** 的文法大多是 *L 属性文法*

> **另见**: @[CT_DFH_PPT, p.316](attachment/CT_DFH_PPT.pdf#page=316)

<u>例题</u>:

- S @[CT_DFH_PPT, p.321](attachment/CT_DFH_PPT.pdf#page=321)
- L @[CT_DFH_PPT, p.322](attachment/CT_DFH_PPT.pdf#page=322)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 翻译方案

###### 构造抽象语法树:

*抽象语法树构造函数*:

> **To**: @[CT_CAL_PPT, p.266](attachment/CT_CAL_PPT.pdf#page=266)

- $\mathrm{node(op, left,right)}$
- $\mathrm{leaf(id,entry)}$
- $\mathrm{leaf(num,val)}$

<u>例题</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.268](attachment/CT_CAL_PPT.pdf#page=268)

<img src="attachment/f655a26cff50ce399c97ae6a28f3e8d9.png" width="619" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:3007962fa007201a -->
>
> - **See also**(UD):
>     - @[[#第四章概念讲解释: #Pending]]
>     - @[[#语义分析/复习题:]]
>     - @[[#构造 DAG:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#语义分析/复习题:]]

###### 左递归文法的翻译方案:

> **To**: @[CT_CAL_PPT, p.273](attachment/CT_CAL_PPT.pdf#page=273)

注意课件的 $h()$, $f()$ 等函数是根据题目给出的实际算术运算确定的

如下图：

> **摘录**(图像): @[CT_CAL_PPT, p.273](attachment/CT_CAL_PPT.pdf#page=273)

<img src="attachment/8cca8f46bcd92b0346f52546d4f348cf.png" width="233" alt="">

如果实际上我们得到 `A->A1+Y`，那就是 `A.a=A1.a+Y.y`

<u>示例</u>:

假设输入是：

$$XY_1Y_2Y_3$$

原来的左递归文法

> **摘录**(图像): @[CT_CAL_PPT, p.273](attachment/CT_CAL_PPT.pdf#page=273)

<img src="attachment/8cca8f46bcd92b0346f52546d4f348cf.png" width="233" alt="">

计算过程：

$$\begin{aligned} a_0 &= f(X.x)\\\ a_1 &= h(a_0,Y_1.y)\\\ a_2 &= h(a_1,Y_2.y)\\\ a_3 &= h(a_2,Y_3.y) \end{aligned}$$

消除左递归后，

> **摘录**(图像): @[CT_CAL_PPT, p.273](attachment/CT_CAL_PPT.pdf#page=273)

<img src="attachment/76f25be5a5a06c015d9029d23c3652d0.png" width="202" alt="">

计算过程如下：

1. **初始化**
   $$R.i=f(X.x)=a_0$$
2. 处理 $Y_{1}.y$
   $$R_1.i=h(R.i,Y_1.y)=a_1$$
3. 处理 $Y_{2}.y$
   $$R_2.i=h(R_1.i,Y_2.y)=a_2$$
4. 处理 $Y_{3}.y$
   $$R_3.i=h(R_2.i,Y_3.y)=a_3$$
5. **遇到空产生式**
   $$R_3.s=R_3.i=a_3$$
6. **逐层返回**
   $$R_2.s=R_3.s$$
   $$R_1.s=R_2.s$$
   $$R.s=R_1.s$$
7. **最终**
   $$\boxed{A.a=R.s=a_3}$$

可以看到，最终计算结果仍然是：

$$\boxed{ A.a=h(h(h(f(X.x),Y_1.y),Y_2.y),Y_3.y) }$$

与原来的左递归翻译方案一致

> __*Back to*__... <!-- omn@backlinks:v2:8908e8adcca98250 -->
>
> - **See also**(UD):
>     - @[[#语义分析/复习题:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#语义分析/复习题:]]

###### 翻译方案的实现:

> **To**: @[CT_CAL_PPT, p.276](attachment/CT_CAL_PPT.pdf#page=276)

基于修改 LL 预测分析

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 第四章总结

###### 总结 - SDT:

> **To**: @[CT_CAL_PPT, p.250](attachment/CT_CAL_PPT.pdf#page=250)

SDD: decl; **rule**
SDT: call; **order**

<img src="attachment/728dcdc8ee66bd053c5b7e6101aee30e.png" width="528" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 总结 - 语义分析的任务:

> **Ao**: @[CT_CAL_PPT, p.249](attachment/CT_CAL_PPT.pdf#page=249)

- **语义检查**：语义分析阶段负责对源程序进行语义检查，确保程序中的语义符合语言规范和语义约束
- **类型检查**： 语义分析阶段进行类型检查，验证表达式、操作符和函数调用等的类型是否匹配，以确保程序在运行时不会出现类型错误。例如，a+b,要求a和b 都是算术型（整型或实型），当a和b不是同一种类型时，需进行类型转换。
- **作用域分析**： 语义分析阶段进行作用域分析，确定变量、函数等标识符的作用域和可见性范围。
- **中间代码生成**： 语义分析阶段生成中间表示形式，将源程序转换为更容易进行优化和目标代码生成的形式。(next chap)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

---

## 第五章 中间代码生成

- 中间语言 @[CT_CAL_PPT, p.287](attachment/CT_CAL_PPT.pdf#page=287)
- 逆波兰式 @[CT_CAL_PPT, p.288](attachment/CT_CAL_PPT.pdf#page=288)
  后缀式
- DAG @[CT_CAL_PPT, p.289](attachment/CT_CAL_PPT.pdf#page=289)
- **三地址代码** @[CT_CAL_PPT, p.293](attachment/CT_CAL_PPT.pdf#page=293)  
- 三元式、四元式、间接三元式、静态单赋值 @[CT_CAL_PPT, p.301](attachment/CT_CAL_PPT.pdf#page=301)
- 布尔表达式和控制流 @[CT_CAL_PPT, p.321](attachment/CT_CAL_PPT.pdf#page=321)
- 回填技术 @[CT_CAL_PPT, p.344](attachment/CT_CAL_PPT.pdf#page=344)

###### 中间代码生成/复习题:

*考点*：**给定 C 语言代码片段，将其翻译成对应的三地址代码** @[[#C 语言直出三地址代码]]

*提示词*：

```md
note := D:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md
pdf  := D:/__VAULTS/RES/CS-CT/CT_CAL_PPT.pdf

参照 [中间代码生成]($(note)#第五章 中间代码生成) 这一章的笔记和 [课件]($(pdf)) 对应部分（笔记中也有页码标注参考），设计一道有一定难度、适合手算的 C 语言代码片段翻译题。

给出一段在 `while`、`do-while` 或 `for` 循环中嵌套 `if-else` 的 C 代码，要求按 [C 语言直出三地址代码]($(note)#C 语言直出三地址代码) 中的写法，直接将其翻译成等价的三地址代码，无需设计文法或 SDT。

出题时让循环条件包含一个每轮都要重新计算的算术表达式，`if` 条件中同时用到 `&&` 和 `||`，循环体中安排一处 `break` 或 `continue`。给出一组具体初值，使两个分支都能执行到，至少发生一次短路求值，且循环能在几轮内结束。

让一个分支读一维数组、写多维数组（如二维数组），另一个分支反过来。至少一个下标用 `i + 1` 这样的表达式。给出各数组的声明、元素所占字节数和用到的元素初值，保证下标不越界。

输出要求：

- 先给出完整题目，再给出详细分步解答
- 按 [C 语言直出三地址代码]($(note)#C 语言直出三地址代码) 中的方法和规范作答
	- 从外往里拆，先用 `L1`、`L2`、… 标出循环入口、出口和分支汇合点，再说明每个子条件为真或为假时跳到哪里，哪些情况下会跳过右操作数，以及 `break` 或 `continue` 的跳转目标
	- 若选 `do-while`，参照 [循环语句]($(note)#循环语句:) 的模板，先执行循环体，再判断末尾的条件。`continue` 跳到计算条件的第一条指令，条件为真才回到循环体开头
	- 参照 [一维和多维数组的元素赋值]($(note)#一维和多维数组的元素赋值:)，按行优先顺序把每组下标换算成一个字节偏移量，分开写取值 `x = a[t]`、运算和存值 `b[u] = y` 的指令
	- 用 `t1`、`t2`、… 保存中间结果，每条赋值语句的右侧至多有一个运算符。用 `if x rel-op y goto L` 和 `goto L` 实现控制流，保留 C 的短路求值顺序
	- 最后给出从第 100 条开始连续编号的完整三地址代码，把所有跳转目标换成对应的指令编号，标号本身不占指令。用题给初值逐轮核对原代码和三地址代码的执行路径、变量值和写入的数组元素（作为解析而不是题目要求）
```

#### 中间代码的形式

###### 计算后缀式:

*逆波兰式*（*后缀表达式*）的运算量在前,运算符在后，可以省略括号

建立一个运算栈，读入运算量时压栈，读入运算符时出栈两次并计算结果并将结果压栈，如此往复直到算完，栈中最后的元素为最终结果

<u>例题</u>: @[CT_CAL_PPT, p.288](attachment/CT_CAL_PPT.pdf#page=288)

> **摘录**(图像): @[CT_CAL_PPT, p.288](attachment/CT_CAL_PPT.pdf#page=288)

<img src="attachment/8c6cf1a5ddb3b732487fa5cf8239c0c4.png" width="279" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 构造 DAG:

基本上就是看着给出的输入去猜 DAG 的结构，反正也不难猜。

使用 [[#构造抽象语法树|抽象语法树构造函数]] 描述：

- 先用 $\mathrm{leaf(id,entry)}$ 列出所有 *非终结符*
- 用 $\mathrm{node(op,left,right)}$ 连接这些叶节点

<u>例题</u>: @[CT_CAL_PPT, p.291](attachment/CT_CAL_PPT.pdf#page=291)

> **摘录**(图像): @[CT_CAL_PPT, p.291](attachment/CT_CAL_PPT.pdf#page=291)

<img src="attachment/556b77ae91c1000d24302ffa02b4b1f4.png" width="473" alt="">

> **后续**: DAG 的存储结构：静态链表 @[CT_CAL_PPT, p.292](attachment/CT_CAL_PPT.pdf#page=292)

> __*Back to*__... <!-- omn@backlinks:v2:ec6acf469d007671 -->
>
> - **See also**(UD):
>     - @[[#算术表达式:]]
>     - @[[#知识点索引:]]

###### 三地址代码的概念:

*三地址代码*，他是一种 *中间代码*，能用来统一地表示和存储 *语义分析* 和之前环节中得到的信息以供后续使用。

如下形式的 三地址代码 最常见，其中 `:=` 和 `=` 是一个意思，没啥别的意思，大概是因为有人觉得像 BNF 的那种“等号”更有意思，所以就用了

```txt
x := y op z
```

*规则*：一条指令的右侧**最多有一个运算符**（e.g., `+`, `-`, `*`, `/`），有多个运算符组合的算术表达式是通过将其他 *三地址代码* 作为运算数表示的^[e.g., `a+b-c` $\dashrightarrow$ `t1=a+b; t2=t1-c`，则 `t2` 就表示了 `a+b-c` 这个由两个运算符组合的算术表达式]

<u>示例</u>: 

用 *三地址代码* 表示上面的 DAG (`a + a * (b - c) + (b - c) * d`)

> **摘录**(图像): @[CT_CAL_PPT, p.294](attachment/CT_CAL_PPT.pdf#page=294)

<img src="attachment/192d43ec14d8ffa6d3f8b93ab65a1514.png" width="319" alt="">

*其他知识点*：

- 生成三地址代码时，**临时变量**的名字对应抽象语法树的**内部结点**
- 三地址代码可以看成是 *抽象语法树* 或 DAG 的一种**线性表示**

> [!info] &nbsp
> 考试一般考你把给出的 C 语言代码翻译成这种玩意。注意到 C 中除了简单的计算赋值还有 `while`, `for`, `if` 等控制流语句，所以三地址代码也得有对应的东西处理

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 三地址代码种类:

*种类*：

> **Ao**: @[CT_CAL_PPT, p.295](attachment/CT_CAL_PPT.pdf#page=295)

规定 *三地址代码* 有以下几种:

- 赋值语句
	- **双目赋值** `x = y op z`  
	  >  e.g. `t1=b-c`
	- **单目赋值** `x = op y`  
	  > e.g. `t2=-b`
	- **直接赋值** `x = y`  
	  > e.g. `t3=t2`
	- **索引赋值** `x = a[t]` 或 `a[t] = x` @[CT_CAL_PPT, p.297](attachment/CT_CAL_PPT.pdf#page=297)
	  > `t` 是字节偏移量，具体算法见 @[[#一维和多维数组的元素赋值:]]
	- **地址和指针赋值** (使用 `&` 和 `*`)  
	  > e.g. `x = &y`, `x = *y`, `*x=y`
	
	赋值语句允许出现 `i=i+1`, `i=-i` 等左右有相同符号的形式
- 转移语句
	- **无条件转移** `goto L`  
	  > e.g. `goto t2`
	- **条件转移** `if x rel-op y goto L` (`rel-op` 指 `>, >=, ==, <` 等 **Rel**ational **Op**erators)
	  > e.g. `if a>b goto t1` 
- 过程语句 @[CT_CAL_PPT, p.296](attachment/CT_CAL_PPT.pdf#page=296)
	- 过程调用 `p(x1, x2, ..., xn)`
	- 过程返回 `return y`

> __*Back to*__... <!-- omn@backlinks:v2:20d8af80591e2ef7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

###### 总结 - 三地址代码翻译语义规则中的记号:

> **Ao**: @[CT_CAL_PPT, p.298](attachment/CT_CAL_PPT.pdf#page=298)

> [!NOTE]
> 根据搜集到的考题，往年**并无直接让你写三地址翻译的语义规则的题**，都是直接给出 C 代码，让你转为三地址代码，这些记号在考试中貌似不会直接考

要是规定 *语义分析* 产出的翻译结果是 *三地址代码*，我们就要定义如下几种 *属性* 和函数：

- `.place` 属性：表示“放置”这个符号
- `.code` 属性：表示对应的三地址代码
- `.addr` 属性：表示存放表达式结果的地址 @[CT_CAL_PPT, p.312](attachment/CT_CAL_PPT.pdf#page=312)
- `new Temp()`, `newtemp` 函数：产生一个临时变量
- `gen()` 函数：表示产出一条三地址代码
- `' '` 记号：表示这个 `'` 包裹的符号用字面义，其中 `''` 表示空串 $\varepsilon$
- `top.get()` 函数：@[CT_CAL_PPT, p.313](attachment/CT_CAL_PPT.pdf#page=313)
- `||`, `;` 记号：**这个 `||` 不是“或”的意思**。这两个符号都表示连接两个连续执行的动作，依作者今天早上吃了啥选用。
  > e.g. 下例 SDD 第一行的语义规则[^symbol-connector]

[^symbol-connector]:
	语义规则：
	
	```
	S.code = E.code || gen(id.place = E.place)
	```
	
	意思是：
	
	先执行表达式 E 的计算代码，然后把 E 的计算结果赋值给 id。
	
	例如：
	
	```
	x = a + b
	```
	
	假设：
	
	```
	E.code = t1 = a + b
	E.place = t1
	id.place = x
	```
	
	那么：
	
	```
	S.code = E.code || gen(x = t1)
	```
	
	最终得到：
	
	```
	t1 = a + b
	x = t1
	```

<u>示例</u>: @[CT_CAL_PPT, p.299](attachment/CT_CAL_PPT.pdf#page=299)

> **摘录**(图像): @[CT_CAL_PPT, p.299](attachment/CT_CAL_PPT.pdf#page=299)

<img src="attachment/fd284e6868dc22ba3f17ae21456d8c11.png" width="586" alt="">

用这个规则翻译一些 C 语言语句

> **摘录**(图像): @[CT_CAL_PPT, p.300](attachment/CT_CAL_PPT.pdf#page=300)

<img src="attachment/2e87978ff35740cd335b2ed5d579a5e1.png" width="480" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### 三地址代码的实现

其实就是把 *三地址代码* 换了几种写法

###### 四元式表示法:

不如 [[#三元式表示法:|三元式]]

> **To**: @[CT_CAL_PPT, p.302](attachment/CT_CAL_PPT.pdf#page=302)

```c
(i) (op, arg1, arg2, result)
```

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 三元式表示法:

> **To**: @[CT_CAL_PPT, p.303](attachment/CT_CAL_PPT.pdf#page=303)

```c
(i) (op, arg1, arg2)
```

*间接三元式*：

> **To**: @[CT_CAL_PPT, p.304](attachment/CT_CAL_PPT.pdf#page=304)

> __*Back to*__... <!-- omn@backlinks:v2:d2e4409b192b8ab9 -->
>
> - **See also**(UD):
>     - @[[#四元式表示法:]]
>     - @[[#知识点索引:]]

###### 静态单赋值形式:

其实就是和 *语义分析* 里加下标一样

> **To**: @[CT_CAL_PPT, p.305](attachment/CT_CAL_PPT.pdf#page=305)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

#### C 语言翻译实例(LESS)

以 C 语言的语法为例解释如何形式化地将代码翻译为三元式形式的三地址中间代码

- 翻译表达式与赋值语句
- 翻译控制流语句

这部分主要是在给**程序设计**提供引导，考试里其实都可以稀里糊涂猜出来，根本不用那么麻烦，具体见[[#C 语言直出三地址代码]]里的方法

###### 变量声明文法的翻译:

> **摘录**: @[CT_CAL_PPT, p.308](attachment/CT_CAL_PPT.pdf#page=308)

<img src="attachment/ab8259540e9349cecaa4522b82b7643f.png" width="272" alt="">

<u>例题</u>: 二维数组声明的语义分析 @[CT_CAL_PPT, p.311](attachment/CT_CAL_PPT.pdf#page=311)

> __*Back to*__... <!-- omn@backlinks:v2:20d8af80591e2ef7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

###### 表达式和带数组代码的翻译:

- SDT 方案 @[CT_CAL_PPT, p.312](attachment/CT_CAL_PPT.pdf#page=312)
- 增量式方案 @[CT_CAL_PPT, p.313](attachment/CT_CAL_PPT.pdf#page=313)
- **涉及数组**：处理数组引用的翻译方案 @[CT_CAL_PPT, p.316](attachment/CT_CAL_PPT.pdf#page=316)
	- `L → id[E]` 处理第一个下标，`L → L₁[E]` 继续处理后面的下标。每个下标乘以它选出的子数组或元素的字节数，各项相加得到偏移量 `L.addr`。 @[CT_CAL_PPT, p.317](attachment/CT_CAL_PPT.pdf#page=317)
	- `E → L` 从 `L.array.base[L.addr]` 取值，`S → L = E ;` 把 `E.addr` 存入这个位置。 @[CT_CAL_PPT, p.318-319](attachment/CT_CAL_PPT.pdf#page=318)

<u>例题</u> 把 `c + a[i][j]` 翻译为三地址代码 @[CT_CAL_PPT, p.320](attachment/CT_CAL_PPT.pdf#page=320)，手算见 @[[#一维和多维数组的元素赋值:]]

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 布尔表达式的数值翻译方法:

@[CT_CAL_PPT, p.324](attachment/CT_CAL_PPT.pdf#page=324)

*一些定义*:

> **Ao**: [CT_CAL_PPT, p.325](attachment/CT_CAL_PPT.pdf#page=325)

- `nextstat`

<u>例题</u>: @[CT_CAL_PPT, p.326](attachment/CT_CAL_PPT.pdf#page=326)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 控制流语句中布尔表达式的翻译:

@[CT_CAL_PPT, p.333](attachment/CT_CAL_PPT.pdf#page=333)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 布尔表达式的控制流翻译方法:

*一些定义*：

> **摘录**(图像): @[CT_CAL_PPT, p.331](attachment/CT_CAL_PPT.pdf#page=331)

<img src="attachment/e2b480463750d1c9aa36f9a8ee88efb0.png" width="375" alt="">

<u>例题</u>: @[CT_CAL_PPT, p.337](attachment/CT_CAL_PPT.pdf#page=337)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 回填技术:

> **To**: @[CT_CAL_PPT, p.345](attachment/CT_CAL_PPT.pdf#page=345)

> __*Back to*__... <!-- omn@backlinks:v2:d9b36e11f8dd05f5 -->
>
> - **Related knowledge**: @[[#复合布尔表达式:]]
> - **See also**(UD): @[[#知识点索引:]]

#### C 语言直出三地址代码

> [!TIP] 考试用
> 题目只让你**直接把一段 C 代码翻译成三地址代码** 的话，直接写结果就行，没必要真的去自己设计个文法，再写出 SDT 再照着跑一遍。
>
> 其实就是：**我能在只有赋值、`goto` 和 `if` 语句j的情况下重写 C 语言语法吗?**  

只用[[#三地址代码种类:|这几种赋值语句]]改写给出的 C 语言片段

1. **从外往里拆**。先给最外层的 `if`、`while`、`do-while`、`for` 标好入口和出口，里面不管套了几层，先把一整个语句块当成一条语句 `S`，等会再拆
2. **看条件**。条件成立去哪（`E.true`），不成立去哪（`E.false`），碰到 `&&`、`||` 等见 @[[#复合布尔表达式:]]
3. **填语句**。把 `S` 展开，遇到赋值语句就拆成一次只做一个运算的 *三地址代码*，涉及下标时见 @[[#一维和多维数组的元素赋值:]]

标号直接取 `L1`、`L2`、…，临时变量取 `t1`、`t2`、…，嵌套时别把外层用过的名字又取一遍。要是题目规定从第 100 条开始编号，最后再把标号换成对应的指令编号，**标号本身不占一条指令**。

###### 算术表达式:

- **瞪眼法**，优先级高的先算出来赋给**临时变量**给后面用
- 实在不行把表达式表示成 **DAG 形式** @[[#构造 DAG:]]

<u>示例</u>: `x = a + b * (c - d);`

```txt
t1 = c - d
t2 = b * t1
t3 = a + t2
x = t3
```

> __*Back to*__... <!-- omn@backlinks:v2:b4d4238108256f7f -->
>
> - **See also**(UD):
>     - @[[#一维和多维数组的元素赋值:]]
>     - @[[#知识点索引:]]

###### 一维和多维数组的元素赋值:

> **另见**: @[CT_CAL_PPT, p.314-315](attachment/CT_CAL_PPT.pdf#page=314) @[CT_CAL_PPT, p.318-319](attachment/CT_CAL_PPT.pdf#page=318)

*`[]` 记号*:

**三地址代码中的 `a[i]` 不是 C 里的 `a[i]`**

课件的三地址代码 `a[t]` 里填的是相对数组首地址的**字节偏移量** `t`，指的是访问的地址是 `base(a) + t`

*计算*：

**算偏移量**。C 数组下标从 `0` 开始，按行连续存放。设每个元素占 `w` 字节（若没明说就当是 `w=4` 的 `int` 类型）。下标里有 `j + 1` 之类的式子，先按[[#算术表达式:|算术表达式的写法]]拆开算。

- 一维数组 `a[N]`，取 `a[i]` 要跳过 `i` 个元素，偏移量为 `i * w`
- 二维数组 `a[M][N]`，取 `a[i][j]` 要跳过 `i` 整行，再跳过 `j` 个元素，偏移量为 `(i * N + j) * w`。这里乘的是**列数** `N`
- 三维数组 `a[M][N][P]`，取 `a[i][j][k]` 的偏移量为 `((i * N + j) * P + k) * w`

多维数组从第一个下标开始，每多读一个下标，就把已有结果乘以这一维的长度，再加上这个下标。最后乘一次 `w`，把元素个数换成字节数。 @[CT_DFH_PPT, p.339](attachment/CT_DFH_PPT.pdf#page=339)

**看数组在等号哪边**。多维下标算完也只剩一对 `[]`。

- **右边取值**，先写 `x = a[t]`，再拿 `x` 参与运算
- **左边存值**，算好偏移量 `t` 和右边的结果 `x`，直接写 `a[t] = x`
- 碰到 `a[i] += c`，同一个位置既要读又要写。算一次偏移量 `t`，再依次写 `x = a[t]`、`y = x + c`、`a[t] = y`

<u>例题</u>: 把冒泡排序里的一步改成 C 的 `a[j] = a[j + 1];`，设每个元素占 4 字节。 @(MISSING:`CT_ZEQ_PPT.pdf`)

课件这道题的下标从 `1` 开始，所以要用 `(j - 1) * 4`。改成从 `0` 开始的 C 数组后，左边的偏移量直接用 `j * 4`。

```txt
t1 = j * 4
t2 = j + 1
t3 = t2 * 4
t4 = a[t3]
a[t1] = t4
```

<u>例题</u>: 给课件里的 `c + a[i][j]` 加上赋值左部，得到 `b[j][i] = c + a[i][j];`。设 `int a[2][3], b[3][2];`，每个 `int` 占 4 字节。 @[CT_CAL_PPT, p.311](attachment/CT_CAL_PPT.pdf#page=311) @[CT_CAL_PPT, p.320](attachment/CT_CAL_PPT.pdf#page=320)

`a` 一行占 `3 * 4 = 12` 字节，`b` 一行占 `2 * 4 = 8` 字节。照课件的写法，直接把行偏移和列偏移加起来就行。

```txt
t1 = i * 12
t2 = j * 4
t3 = t1 + t2
t4 = a[t3]
t5 = c + t4
t6 = j * 8
t7 = i * 4
t8 = t6 + t7
b[t8] = t5
```

拿 `i = 1, j = 0` 验算一下。读 `a[1][0]` 要跳过一整行，偏移量是 `12`。写 `b[0][1]` 只跳过一个元素，偏移量是 `4`。

> __*Back to*__... <!-- omn@backlinks:v2:dd3a60a8d383d806 -->
>
> - **See also**(UD):
>     - @[[#三地址代码种类:]]
>     - @[[#表达式和带数组代码的翻译:]]
>     - @[[#知识点索引:]]

###### 条件语句:

> **另见**: @[CT_DFH_PPT, p.377](attachment/CT_DFH_PPT.pdf#page=377)

*一般形式*：`if (E) S1; else S2;`

直接转换成如下形式，具体 `E`, `S1`, `S2` 是啥先不用管

```txt
    if E goto L1
    goto L2
L1: S1 的代码
    goto L3
L2: S2 的代码
L3:
```

注意这是一个为了方便写的临时形式，最后需要组合起来按题目要求给出完整三地址代码序列

<u>例题</u>: `if (a < b) a = a + b; else a = a - b;` @(MISSING:`CT_ZEQ_PPT.pdf`)

```txt
100: if a < b goto 102
101: goto 105
102: t1 = a + b
103: a = t1
104: goto 107
105: t2 = a - b
106: a = t2
107:
```

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 循环语句:

*`while`*:

> **另见**: @[CT_DFH_PPT, p.386](attachment/CT_DFH_PPT.pdf#page=386)

一般形式：`while (E) S;`

```txt
L1: if E goto L2
    goto L3
L2: S 的代码
    goto L1
L3:
```

注意 `L1` 要标在**计算条件的第一条指令**上

> e.g., `while (i + 1 < n)` 得从 `L1: t1 = i + 1` 开始，回去时要是直接跳到 `if t1 < n goto L2`，用的就一直是第一次算出来的 `t1`。

*`do-while`*:

> **另见**: @[CT_CAL_PPT, p.300](attachment/CT_CAL_PPT.pdf#page=300) @[CT_CAL_PPT, p.424](attachment/CT_CAL_PPT.pdf#page=424)

`do { S } while (E);` 先执行 `S`，再判断 `E`，所以**循环体至少执行一次**。条件为真就回到循环体开头，条件为假就退出。

```txt
L1: S 的代码
L2: if E goto L1
    goto L3
L3:
```

展开 `E` 时，把 `L2` 标在**计算条件的第一条指令**上。循环体里的 `continue` 跳到 `L2`，直接跳到 `L1` 会漏掉这一次判断。

<u>例题</u> 给第 300 页的循环加上边界检查。设 `i` 是初值为 `-1` 的 `int`，`a` 有 `n` 个元素。这里沿用每个元素占 8 字节的设定。

```c
do {
    i = i + 1;
} while (i < n && a[i] < v);
```

```txt
L1: t1 = i + 1
    i = t1
L2: if i < n goto L4
    goto L3
L4: t2 = i * 8
    t3 = a[t2]
    if t3 < v goto L1
    goto L3
L3:
```

第一轮先把 `i` 加到 `0`，才检查 `i < n`。一旦 `i == n` 就直接跳到 `L3`，连 `a[i]` 都不会读，这里用到了[[#复合布尔表达式:|短路求值]]。

> 第 424 页也有这个循环，元素宽度换成了 4 字节，所以那里的偏移量用 `i * 4`。

*`for`*:

> **另见**: @[CT_DFH_PPT, p.382-383](attachment/CT_DFH_PPT.pdf#page=382)

`for (E1; E2; E3) S;` 里面的东西按**执行顺序**排一次就出来了。`E1` 只执行一次，之后反复做的是 `判断 E2 → 执行 S → 执行 E3`。

```txt
    E1 的代码
L1: if E2 goto L2
    goto L4
L2: S 的代码
L3: E3 的代码
    goto L1
L4:
```

<u>示例</u>: `for (i = 0; i < n; i++)` 里面遇到 `continue`，还要不要执行 `i++`？**要**。就拿下面这段代码来说，`i == k` 时跳过 `s = s + i`，但不能把 `i++` 也跳过去了，否则 `i` 就一直等于 `k` 了

```c
for (i = 0; i < n; i++) {
    if (i == k) continue;
    s = s + i;
}
```

```txt
    i = 0
L1: if i < n goto L2
    goto L4
L2: if i == k goto L3
    goto L5
L5: t1 = s + i
    s = t1
L3: t2 = i + 1
    i = t2
    goto L1
L4:
```

*`continue` & `break`*: 对照上面三个模板，同样是 `continue`，跳到的地方不一样

- `while` 里面的 `continue` 跳到 `L1` 重新判断条件，`break` 跳到 `L3`
- `do-while` 里面的 `continue` 跳到 `L2` 判断末尾的条件，`break` 跳到 `L3`
- `for` 里面的 `continue` 跳到 `L3` 执行 `E3`，`break` 跳到 `L4`

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 复合布尔表达式:

> **Ao**: @[CT_CAL_PPT, p.333-336](attachment/CT_CAL_PPT.pdf#page=333)

先看**整个表达式**的真、假出口分别在哪儿，记为 `T`、`F`。利用 C 的 *短路求值*，每判断完一个条件就问一句，**还用不用看右边？**

- `A && B`，`A` 为假就已经知道整个式子为假了，直接跳 `F`。只有 `A` 为真才去判断 `B`
- `A || B`，`A` 为真直接跳 `T`。只有 `A` 为假才去判断 `B`
- `!A`，把 `T`、`F` 对调了再翻译 `A` 即可

<u>例题</u>: @[CT_CAL_PPT, p.343](attachment/CT_CAL_PPT.pdf#page=343)

```c
if (x < 100 || x > 200 && x != y)
    x = 0;
```

`&&` 的优先级比 `||` 高，给它补上括号就是 `(x < 100) || ((x > 200) && (x != y))`。整个式子为真去执行 `x = 0`（`L2`），为假直接跳过这条赋值（`L1`）。

```txt
    if x < 100 goto L2
    goto L3
L3: if x > 200 goto L4
    goto L1
L4: if x != y goto L2
    goto L1
L2: x = 0
L1:
```

<u>例题</u>: 15-16 期末第六题，`while` 里面套 `if-else`，原题改写成 C 如下 @(MISSING:`15-16期末试题.pdf`)

```c
while (A < X && B > 0) {
    if (A >= 1)
        B = B - 1;
    else
        A = A + 2;
}
```

1. **`while`**，把整个 `if-else` 当成 `S`。循环从 `100` 开始，`S` 执行完就回 `100`。先把循环出口空着，写完发现是 `112`，再填回去 @[[#回填技术:]]
2. **`&&`**，`A < X` 和 `B > 0` 只要有一个不成立就跳 `112`。第一个成立才判断第二个，两个都成立才进循环体
3. **`if-else`**，`A >= 1` 成立去 `106` 做减法，否则去 `109` 做加法。减完得跳过加法，两个分支最后都回去判断 `A < X`

```txt
100: if A < X goto 102
101: goto 112
102: if B > 0 goto 104
103: goto 112
104: if A >= 1 goto 106
105: goto 109
106: t1 = B - 1
107: B = t1
108: goto 111
109: t2 = A + 2
110: A = t2
111: goto 100
112:
```

> __*Back to*__... <!-- omn@backlinks:v2:f77d2f9ef9d8cda1 -->
>
> - **See also**(UD):
>     - @[[#循环语句:]]
>     - @[[#知识点索引:]]

---

## 第六章 运行时环境

- 内存管理 @[CT_CAL_PPT, p.359](attachment/CT_CAL_PPT.pdf#page=359)
	- 内存分配
	- 内存访问
	- 内存释放
- 内存分配的典型方式：堆、栈、静态区 @[CT_CAL_PPT, p.360](attachment/CT_CAL_PPT.pdf#page=360)
  > **摘录**(图像): @[CT_CAL_PPT, p.360](attachment/CT_CAL_PPT.pdf#page=360)

   <img src="attachment/86c17667dd2f1b345cfa5c3f542f8945.png" width="145" alt="">

- 储存分配方式
	- 静态分配：编译时刻就可以做出存储分配决定，不需要考虑程序运行时刻的情形  
	  @[CT_CAL_PPT, p.361](attachment/CT_CAL_PPT.pdf#page=361) @[CT_CAL_PPT, p.363](attachment/CT_CAL_PPT.pdf#page=363)
	- 动态分配 @[CT_CAL_PPT, p.362](attachment/CT_CAL_PPT.pdf#page=362)
		- **栈式存储**：值的生命期和过程生命期相同 @[[#栈式存储分配相关概念]]
		- **堆式存储**：生命期比相应过程调用的生命期更长的调用
- 活动 @[CT_CAL_PPT, p.365](attachment/CT_CAL_PPT.pdf#page=365)
- 生存期 @[CT_CAL_PPT, p.365](attachment/CT_CAL_PPT.pdf#page=365)

###### 栈式存储分配相关概念:

- 活动树 @[CT_CAL_PPT, p.366](attachment/CT_CAL_PPT.pdf#page=366)
- **活动记录** @[CT_CAL_PPT, p.368](attachment/CT_CAL_PPT.pdf#page=368)  
  > **摘录**(图像): @[CT_CAL_PPT, p.368](attachment/CT_CAL_PPT.pdf#page=368)

   <img src="attachment/a2cbc55d6c89e6d522e3f79e4222bc2f.png" width="170" alt="">

	- **控制链**  
	  **动态链接**
	- **访问链**  
	  **静态链接**
- 控制栈 @[CT_CAL_PPT, p.369](attachment/CT_CAL_PPT.pdf#page=369)  
  例 @[CT_CAL_PPT, p.371](attachment/CT_CAL_PPT.pdf#page=371)
	- `top`: 唯一栈顶指针
	- `sp`: 各个栈中活动记录的指针
	- `top_sp`: 唯一栈顶活动记录内容指针 @[CT_CAL_PPT, p.372](attachment/CT_CAL_PPT.pdf#page=372)
- 调用序列与返回序列 @[CT_CAL_PPT, p.372](attachment/CT_CAL_PPT.pdf#page=372)  
  例 @[CT_CAL_PPT, p.373](attachment/CT_CAL_PPT.pdf#page=373) @[CT_CAL_PPT, p.375](attachment/CT_CAL_PPT.pdf#page=375)  
  解释 @[CT_CAL_PPT, p.374](attachment/CT_CAL_PPT.pdf#page=374)
- 栈中变长数组 @[CT_CAL_PPT, p.377](attachment/CT_CAL_PPT.pdf#page=377)
- 嵌套过程 @[CT_CAL_PPT, p.378](attachment/CT_CAL_PPT.pdf#page=378)
- 嵌套过程的符号表: 可用 *访问链* 或 *Display 表* 来实现  
  @[CT_CAL_PPT, p.380](attachment/CT_CAL_PPT.pdf#page=380)
- **嵌套深度** @[CT_CAL_PPT, p.381](attachment/CT_CAL_PPT.pdf#page=381)
- **访问链** @[CT_CAL_PPT, p.382](attachment/CT_CAL_PPT.pdf#page=382)
- 显示表 @[CT_CAL_PPT, p.387](attachment/CT_CAL_PPT.pdf#page=387)  
  例 @[CT_CAL_PPT, p.388](attachment/CT_CAL_PPT.pdf#page=388)
  > **摘录**(图像): @[CT_CAL_PPT, p.389](attachment/CT_CAL_PPT.pdf#page=389)

   <img src="attachment/17fe68798bde95fa73c591c0ebc90834.png" width="228" alt="">


*活动树*：@[CT_CAL_PPT, p.366](attachment/CT_CAL_PPT.pdf#page=366)

- 后调用的先返回 $\dashrightarrow$ 栈式分配
- 程序运行的所有活动可以用树表示

<u>示例</u>: @[CT_CAL_PPT, p.367](attachment/CT_CAL_PPT.pdf#page=367)

> **摘录**(图像): @[CT_CAL_PPT, p.367](attachment/CT_CAL_PPT.pdf#page=367)

<img src="attachment/58e14cfc307484efd3beb06fe27d85b7.png" width="645" alt="">

*嵌套深度和调用层数*：

嵌套深度由源码静态决定，调用层数在运行时动态决定

- ! 在一个过程中调用自己，***嵌套深度* 不变**（递归调用不增加嵌套深度）
- ! 在 *显示表* 中很重要

```txt
s
 └── q(1,9)
       └── q(1,3)
```

- 虽然 q 被调用了两次，但是它们都是同一个过程 q，定义位置没有改变，所以 `q()` 的嵌套深度为 ${2}$ 
- 但是运行时 `q(1,3)` 的调用层数为 ${3}$ 

*动态链接和静态链接*：

也即**控制链**和**访问链**：直接看<u>示例</u>

- **控制链**：**指向运行过程中调用者**活动记录的指针。用于当调用返回时，将当前栈顶正确切换到调用者的活动记录  
- **访问链**：指向当前过程在**源程序中的直接外层过程**的活动记录的指针。用于在可嵌套定义的过程中指示**访问非本地数据**  

<u>示例</u>:

```embed
title: "控制链和访问链示例"
image: ""
description: ""
url: "https://chatgpt.com/share/e/6b279728-0f1c-83e9-bf5a-23f770f3f900"
favicon: ""
```

*显示表*：@[CT_CAL_PPT, p.387](attachment/CT_CAL_PPT.pdf#page=387)

- 多来一个新的过程的调用就增加一个表项，指向它的活动记录有
- 多来一个已经出现的过程的调用就在原来那个过程的活动记录中保存原来的表项，并显示表的表项指向新来的这个的活动记录

> __*Back to*__... <!-- omn@backlinks:v2:20d8af80591e2ef7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

###### 堆式存储相关概念(LESS):

- 堆管理 @[CT_CAL_PPT, p.391](attachment/CT_CAL_PPT.pdf#page=391)
- 堆空间
- 存储管理器 @[CT_CAL_PPT, p.392](attachment/CT_CAL_PPT.pdf#page=392)
- 堆空间的碎片问题 @[CT_CAL_PPT, p.393](attachment/CT_CAL_PPT.pdf#page=393)
- 分配方法 @[CT_CAL_PPT, p.394](attachment/CT_CAL_PPT.pdf#page=394)
	- First-Fit
	- Best-Fit
- 使用容器的堆管理 @[CT_CAL_PPT, p.395](attachment/CT_CAL_PPT.pdf#page=395)
- 接合空闲空间 @[CT_CAL_PPT, p.396](attachment/CT_CAL_PPT.pdf#page=396)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

---

## 第七章 代码优化

- 代码优化 @[CT_CAL_PPT, p.400](attachment/CT_CAL_PPT.pdf#page=400)
- **基本块**：单入单出，内部顺序执行（无控制流）的代码块  
  @[CT_CAL_PPT, p.404](attachment/CT_CAL_PPT.pdf#page=404) @[[#基本块划分:]]
- （程序）**流图**：节点是 *基本块*，边表示控制流的转移的图  
  @[CT_CAL_PPT, p.407](attachment/CT_CAL_PPT.pdf#page=407) @[[#程序流图的构建:]]
- DAG：这里特指用于表示基本块内部计算关系的 DAG @[[#DAG 的构建:]]  
  @[CT_CAL_PPT, p.416](attachment/CT_CAL_PPT.pdf#page=416)
- 基本块优化 @[CT_CAL_PPT, p.419](attachment/CT_CAL_PPT.pdf#page=419) @[[#基本块优化:]]
- 目标代码生成 @[CT_CAL_PPT, p.442](attachment/CT_CAL_PPT.pdf#page=442)
	- 指令选择 @[CT_CAL_PPT, p.445](attachment/CT_CAL_PPT.pdf#page=445)
	- 寄存器分配 @[CT_CAL_PPT, p.452](attachment/CT_CAL_PPT.pdf#page=452)
	- 指令调度
	- 生成目标代码
- **活跃变量** @[[#活跃变量分析:]]
- 图着色算法 @[CT_CAL_PPT, p.467](attachment/CT_CAL_PPT.pdf#page=467)
- 寄存器分配问题 @[CT_CAL_PPT, p.470](attachment/CT_CAL_PPT.pdf#page=470)

###### 代码优化/复习题:

*考点*：

- **解释概念** @[[#第七章 代码优化|上面的概念清单]]
- 区分**局部优化**和**全局优化**。前者只看一个基本块，后者要跨基本块分析。若想跨块复用 `a + b`，得确认每条到达路径上都算过它，之后操作数的值没变，结果也还可用 @[[#基本块优化:]] @[[#补充知识点:|补充知识点第 8 点]]
- 给定三地址代码，把首句、跳转目标和跳转语句的下一句标为**入口语句**，据此**划分基本块**并画出**程序流图（CFG）**。条件转移要画出跳转和顺序执行两条边 @[[#基本块划分:]] @[[#CFG 的构建:]]
- 逐句**构建基本块的 DAG**。遇到 `x = y` 就把名字 `x` 挂到 `y` 当前的结点上，`x` 被重新赋值时再移走。运算符和对应的操作数结点都相同，才能复用运算结点 @[[#DAG 的构建:]]
- 根据**出口活跃变量**写出优化后的三地址代码，说明哪里做了**常量传播与折叠、复写传播、公共子表达式消除和死代码消除**。例如出口从 `{G, L, M}` 改成 `{L}`，仍要保留算出 `L` 所需的中间结果和有副作用的语句 @[[#用 DAG 优化中间代码:]] @[[#基本块优化:]]
- 找出可安全外提的**循环不变代码**，做**强度削弱**和**归纳变量删除**。若 `i` 每轮加 1，可在循环外初始化 `t = 4 * i`，每次 `i` 加 1 时让 `t` 加 4。改写循环条件等用到 `i` 的地方，确认出口也不需要 `i` 后再删去它的更新 @[[#基本块优化:]] @[[#归纳变量删除:]]
- 给定流图和出口活跃集，列出各块的 `USE`、`DEF`，逆向做**活跃变量分析**。对非出口块，把各后继的 `LiveIn` 取并集得到 `LiveOut`，去掉 `DEF` 再并上 `USE` 得到 `LiveIn`。遇到循环要迭代到各集合不再变化 @[[#活跃变量分析:]]
- 从块出口逐句倒推，遇到 `x = y + z` 就先删 `x`，再加 `y` 和 `z`。在指令间标出活跃变量集，画出各变量的**活跃区间**。做**线性扫描**时按起点排序，先回收已结束区间的寄存器，再给新区间分配 @[[#活跃变量:]] @[[#线性扫描:]]
- 把同时活跃的变量两两连边，画出**相干图**，用**图着色**证明无溢出时的**最少寄存器数**。找出 $k$ 个两两冲突的变量可说明至少要 $k$ 个，再给出全图的合法 $k$ 着色说明 $k$ 个够用 @[[#图的 $k$ 着色问题:]] @[[#补充知识点:|补充知识点第 9 点]]

*提示词*：

```md
note := D:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md
pdf  := D:/__VAULTS/RES/CS-CT/CT_CAL_PPT.pdf

参照 [代码优化]($(note)#第七章 代码优化) 这一章的笔记和 [课件]($(pdf)) 对应部分（笔记中也有页码标注参考），设计两道有一定难度、适合手算的复习题。

1. 给出一个只含整数运算和赋值的基本块，安排可折叠的常量表达式、公共子表达式、复写语句和一次对操作数的重新赋值。分别在出口活跃变量集为 `{G, L, M}` 和 `{L}` 时用 DAG 做局部优化。保证两问能删去的语句不同，且有两处写法相同的表达式因操作数的值改变而不能合并。
2. 给出一段带 `while` 循环的三地址代码，给指令编号并指定程序出口的活跃变量集。要求划分基本块、画出 CFG、求活跃区间，并用图着色法证明无溢出时最少需要几个寄存器。至少有一个变量的值要留到下一轮使用。按课件的相干图模型，同一变量固定分配一个寄存器，同时活跃的变量不能共用寄存器。

输出要求：

- 先给出完整题目，再给出详细分步解答
- 第一题画出 DAG，标明变量重新赋值时结点上的名字如何变化。分别从两组出口活跃变量反推要保留的计算，列出优化后的两份三地址代码，解释两份答案为什么不同
- 第二题在流图上标出循环回边，按块内首次赋值前读到的变量确定 `USE`。用表格列出各块的 `USE`、`DEF` 和每轮迭代的 `LiveIn`、`LiveOut`，再逐句倒推并画出活跃区间
- 画出相干图，给出寄存器数量的下界和达到这个下界的具体分配方案，逐边核对相邻结点的颜色是否不同
```

> **也见**: 课件里的题
>
> - @[[#基本块划分:]]
> - @[[#CFG 的构建:]]
> - @[[#DAG 的构建:]]
> - @[[#用 DAG 优化中间代码:]]
> - @[[#基本块优化:]]
> - @[[#归纳变量删除:]]
> - @[[#8086 指令集:]]
> - @[[#活跃变量分析:]]
> - @[[#图的 $k$ 着色问题:]]

### 代码优化基础

###### 基本块划分:

> **摘录**: [CT_CAL_PPT, p.405](attachment/CT_CAL_PPT.pdf#page=405)

- *入口语句*:
	- 序列的**第一个语句**是入口语句
	- 能**由转移语句(`goto`)转到的语句**是入口语句
	- **紧跟在转移语句后面的语句**是入口语句
- 每个**入口语句到下一个入口语句之前**（或到程序结束）的语句序列构成一个**基本块**

<u>例题</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.406](attachment/CT_CAL_PPT.pdf#page=406)

<img src="attachment/437ea8b6d0510b388652b098034b91f6.png" width="475" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:34b57f4473be2928 -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#CFG 的构建:]]
>     - @[[#知识点索引:]]
> - **See also**: @[[#代码优化/复习题:]]

###### CFG 的构建:

> **Ao**: @[CT_CAL_PPT, p.409](attachment/CT_CAL_PPT.pdf#page=409)

1. 建立结点：识别 *基本块* ([[#基本块划分:|正上方]])
2. 建立边：根据程序中的 *控制流* 的意义建立 *基本块* 之间的边

<u>例题</u>:

> **摘录**(图像): @[CT_CAL_PPT, p.410](attachment/CT_CAL_PPT.pdf#page=410)

<img src="attachment/aab607c9a829b747de25e38f2af260e1.png" width="543" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8b77cadeceb88c16 -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#代码优化/复习题:]]
> - **Further reading**: @[[#活跃变量分析:]]

###### DAG 的构建:

> **Ao**: @[CT_CAL_PPT, p.412-414](attachment/CT_CAL_PPT.pdf#page=412)

*定义*：

- 结点可以是**操作数**或**运算符**
- 边表示操作间的**依赖关系**
- 结点被一个以上的 *三地址代码* 中的符号所指

*构建过程*：可以直接见<u>例题</u>

0. 找到一个待分析的 *基本块*
1. 从第一行 *三地址代码* 开始：
	- 若此行属于**双目赋值**(`x = y op z`)，则引入一个此行**运算符**的结点，并让这行的左侧符号指向它。
	- 若右侧的**操作数未在图中出现过**，则引入这个操作数的结点，并引入一条从刚才那个运算符到这个操作数的边
	  > **X2**(img): @[CT_CAL_PPT, p.416](attachment/CT_CAL_PPT.pdf#page=416)

	   <img src="attachment/78bfba74f9b3a13c8893a3c2a19b521f.png" width="136" alt="">
	
	   （例图为 `t1=a+b` 的表示）
	- 若右侧的**操作数已经在图中出现**，则直接引入一条从刚才那个运算符到这个已经出现的操作数的边
	- 若遇到一行与已经处理过的代码一样的三地址代码，则直接将左侧符号指向原来那个结点
	- 若此行属于**直接赋值**(`x = y`)，则引入一条边

<u>例题</u>: @[CT_CAL_PPT, p.416](attachment/CT_CAL_PPT.pdf#page=416)

> **摘录**(图像): @[CT_CAL_PPT, p.416](attachment/CT_CAL_PPT.pdf#page=416)

<img src="attachment/5dd1db2b0b1ab9261eaf7ba989494858.png" width="616" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:e02f0fa774a7503b -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#代码优化/复习题:]]

### 三地址代码优化方法

###### 用 DAG 优化中间代码:

属于一种优化中间代码的方法，通过直接看构造出来的 DAG 分析出哪些赋值语句可以被优化，但是不明确让你使用这种方法的时候**完全没必要这样做**（直接看后一小点的方法）

> **To**: @[CT_CAL_PPT, p.417](attachment/CT_CAL_PPT.pdf#page=417)

- **公共子表达式消除**: 消除同名变量。即如果一个结点被多个符号同时指向，只留下其中一个，对应替换和删除三地址代码中的语句
- **复制传播**: 如果一个中间变量指向的结点只被一个后续的变量直接指向，那么可以直接去掉这个中间变量
- **死代码消除**：没有后继结点且后续没被使用的结点对用的变量可以直接删除
- 自增减的化简：`+` 或 `-` 的结点要是向外连接同一个操作数结点：
	- `+`: 替换成赋值 `2 * ...`
	- `-`: 直接替换成单赋值语句 `... = 0`

<u>例题</u>: @[CT_CAL_PPT, p.418](attachment/CT_CAL_PPT.pdf#page=418)

- 一个运算符的两个后继节点是一样的代码行通常可以直接赋值优化

> __*Back to*__... <!-- omn@backlinks:v2:e02f0fa774a7503b -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#代码优化/复习题:]]

###### 基本块优化:

考虑到块内与块间：

- **局部公共子表达式消除** @[CT_CAL_PPT, p.419](attachment/CT_CAL_PPT.pdf#page=419)
- **死代码消除** @[CT_CAL_PPT, p.420](attachment/CT_CAL_PPT.pdf#page=420) @[CT_CAL_PPT, p.433](attachment/CT_CAL_PPT.pdf#page=433)
- **强度削减** @[CT_CAL_PPT, p.421](attachment/CT_CAL_PPT.pdf#page=421)
  > e.g. 用 `<<` 代替 `* 2^n`
  @[CT_CAL_PPT, p.422-423](attachment/CT_CAL_PPT.pdf#page=422)
- **复写传播**：在复写语句f = g后，尽可能用g代表f，但是要考虑到后续是否对 g 赋值  
  @[CT_CAL_PPT, p.431](attachment/CT_CAL_PPT.pdf#page=431) 不妥当的复写传播 @[CT_CAL_PPT, p.430](attachment/CT_CAL_PPT.pdf#page=430)
- **常量传播**/**常量折叠** @[CT_DFH_PPT, p.405](attachment/CT_DFH_PPT.pdf#page=405)
- 复写传播引起的死代码消除 @[CT_CAL_PPT, p.434](attachment/CT_CAL_PPT.pdf#page=434)
- <u>循环优化方法</u>：
	- **代码移动**/**循环不变代码外提**：循环中不会更新的代码直接放到循环外 @[CT_CAL_PPT, p.435](attachment/CT_CAL_PPT.pdf#page=435)
	- 归纳变量删除 @[[#归纳变量删除]]

*常量传播*：

- **常量传播**（常数传播）：如果编译时能确定某处读到的变量值一定是某个常量，就在这里用该常量替换变量
- **常量折叠**（合并已知量）：在编译时直接算出常量表达式的值，用计算结果替换原表达式

<u>示例</u>：假设 `x` 的值要到运行时才知道。按顺序处理同一个基本块里的四条语句。

| 语句  | 优化前         | 传播后               | 再做常量折叠      |
| --- | ----------- | ----------------- | ----------- |
| 1   | `a = 3`     | `a = 3`           | `a = 3`     |
| 2   | `b = a + 2` | `b = 3 + 2`       | `b = 5`     |
| 3   | `a = x`     | `a = x`           | `a = x`     |
| 4   | `c = a + b` | `c = a + 5`       | `c = a + 5` |
| 5   | `c = a + 5` | `c = x + 5`（复写传播） | `c = x + 5` |

第 2 句把 `a` 换成 `3` 是**传播**，再把 `3 + 2` 算成 `5` 是**折叠**。

注意后面给 `a` 赋未知值后不能再进行常量传播，但可以进行**复写传播**(属于另一个方法 @[CT_CAL_PPT, p.431](attachment/CT_CAL_PPT.pdf#page=431))

*强度削弱*：

<u>示例</u>:

| 优化前          | 优化后          | 条件                       |
| ------------ | ------------ | ------------------------ |
| `i * 8`      | `i << 3`     | 满足移位运算的等价条件              |
| `i / 8`      | `i >> 3`     | `i` 为非负整数                |
| `i % 8`      | `i & 7`      | `i` 为非负整数                |
| `t = 10 * i` | `t = t + 10` | 循环中 `i` 每次增加 1，且已初始化 `t` |

<u>例题</u>: @[CT_CAL_PPT, p.424](attachment/CT_CAL_PPT.pdf#page=424)

- 块间公共子表达式消除 @[CT_CAL_PPT, p.427-428](attachment/CT_CAL_PPT.pdf#page=427)

> __*Back to*__... <!-- omn@backlinks:v2:e02f0fa774a7503b -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#代码优化/复习题:]]

###### 归纳变量删除:

> **To**: @[CT_CAL_PPT, p.436](attachment/CT_CAL_PPT.pdf#page=436)

**归纳变量**是指在循环中按照固定步长变化的变量

*删除方法*：

0. 能削先削，先进行**强度削弱**
1. **找到归纳变量**: 寻找形如 `i = i + c` 和 `t = k * i + b` 的变量，其中 `c`、`k`、`b` 均为循环不变量
   > e.g. `i=i+1; t1=4*i`
2. **循环外初始化**: 将 `t` 的初始值计算(`t = k * i + b`)放到循环入口之前。
3. **强度削弱**: 将循环中的乘法改为增量计算 `t = t + k*c`，其中 `k*c` 提前算好。
4. **替换归纳变量**: 将循环中其他使用 `i` 的地方，包括循环控制条件，改用 `t` 表示。
5. **删除多余的归纳变量**: 确认 `i` 不再被其他语句使用，且循环出口处不需要其最终值，即可删除对 `i` 的更新

<u>例题</u>:

> **To**: @[CT_CAL_PPT, p.437](attachment/CT_CAL_PPT.pdf#page=437)

> __*Back to*__... <!-- omn@backlinks:v2:4825ef65b7106fc9 -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#基本块优化:]]
> - **See also**: @[[#代码优化/复习题:]]

###### 总结 - 代码优化:

> **To**: [CT_CAL_PPT, p.400](attachment/CT_CAL_PPT.pdf#page=400)

- 源代码优化
- 中间代码优化
- 目标代码优化

> __*Back to*__... <!-- omn@backlinks:v2:20d8af80591e2ef7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]

### 代码生成和寄存器分配

###### 8086 指令集:

> **To**: @[CT_CAL_PPT, p.446](attachment/CT_CAL_PPT.pdf#page=446)

*定义变量*：`.DATA` @[CT_CAL_PPT, p.450](attachment/CT_CAL_PPT.pdf#page=450)

*汇编代码*：`.CODE` @[CT_CAL_PPT, p.451](attachment/CT_CAL_PPT.pdf#page=451)

> **摘录**(图像): @[CT_CAL_PPT, p.451](attachment/CT_CAL_PPT.pdf#page=451)

<img src="attachment/01ae8ad5342fc92968874b231ffc9dc4.png" width="398" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:7935af935ec4560c -->
>
> - **See also**: @[[#代码优化/复习题:]]
> - **See also**(UD): @[[#知识点索引:]]

###### 活跃变量:

> **摘录**(para): @[CT_CAL_PPT, p.453](attachment/CT_CAL_PPT.pdf#page=453)

在程序的某个点上，如果一个变量在该点之后的某个地方被使用（即读取）， 则称该变量为“*活跃变量*”。

<u>示例</u>:

有如下三地址代码：

```c
1: b = 114
2: a = b + 400
3: c = a
4: return c
```

假设返回后 `c` 会被用到（规定 `c` 为 *活跃变量*），则：

- 由于 `c` 中存的值从 `3: c = a` 中来，`c` 又是有用的，所以这里 `a` 被 “**用到**” 了
- `a` 从 `2: a = b + 400` 中首次声明，在 `2:` 前我们根本**用不到** `a`
- `a` 自 `3: c = a` 被赋给 `c` 后就**没用了**
- 所以 `a` “*活跃*” 的范围就是**从 `2:` 执行后到 `4:` 执行前**

称 `a` 为这段上的 *活跃变量*，也就是说我们要确保在这个时间段给 `a` 腾个存值的位置，因为它“**有用**”（要是不存着这个 `a`，那我们假设“有用”的 `c` 的值就没法正常获取，你这不闹吗），而这个“有用”的区段就是 `a` 的 *活跃区间*

然后更改上述代码：

```c
1: b = 114
2: a = b + 400
// +++
3: t1 = 114514 + b
4: t2 = 677891 + t1
5: c = t1 / t2
// +++
6: c = a
7: return c
```

插入了大量无意义操作而没有改动 `a` 的值，`a` 的 *活跃区间* 的两个端点还是落在原来的地方（相对位置），因为无论如何你在那段时间都得把 `a` 的值存着

```c
1: b = 114
2: a = b + 400
3: t1 = 114514 + b
4: t2 = 677891 + t1
5: c = t1 / t2
// +++
6: a = 13677891
// +++
7: c = a
8: return c
```

在上次的基础上插入了一个有意义的操作，这次我们改变了 `a` 的值。在 `6: a = 13677891` 中我们覆写了 `a`，原来那句 `2: a = b + 400` 对 `a` 做的操作就相当于**被覆盖掉了**，所以其实 **`6:` 执行之前的 `a` 是“没用”的**，我们需要更新 *活跃区间* 为 `6:` 后至 `7:` 后。

所以活跃变量基本就是这样，做题的时候是用下面这个方法分析而不是像上面一样带点猜的去弄的

> __*Back to*__... <!-- omn@backlinks:v2:a425b955569b802d -->
>
> - **See also**(UD): @[[#代码优化/复习题:]]

###### 活跃变量分析:

> **前置**: [[#CFG 的构建:]]

> **To**: @[CT_CAL_PPT, p.453](attachment/CT_CAL_PPT.pdf#page=453)

*概念*：

- **活跃变量** @[CT_CAL_PPT, p.453](attachment/CT_CAL_PPT.pdf#page=453)
- **活跃变量集合** @[CT_CAL_PPT, p.455](attachment/CT_CAL_PPT.pdf#page=455)
- <u>辅助函数</u>：@[CT_CAL_PPT, p.456](attachment/CT_CAL_PPT.pdf#page=456)
	- `LiveIn()`：进入这个基本块时，在块内和后续仍然有用的变量
	- `LiveOut()`：退出这个基本块时，后续仍然有用的变量
	- `successors()`
	- `DEF()`
	- `USE()`
- 线性扫描、活跃区间 @[CT_DFH_PPT, p.465](attachment/CT_DFH_PPT.pdf#page=465) @[CT_CAL_PPT, p.472](attachment/CT_CAL_PPT.pdf#page=472)

*`USE()`*:

注意 `USE()` 是基本块内使用到的、其**值**需要由**块外提供**的变量集合

这意味着：

- **先读后写** → 计入 USE
- **只读不写** → 计入 USE
- **先写后读** → 不计入 USE
- **只写不读** → 不计入 USE

<u>示例</u>：下面两段代码各自构成一个基本块，区别只在于两条语句的顺序。

```c
1: t1 = a + b
2: t2 = t1 + a
```

第 2 句读到的 `t1` 是第 1 句刚算出来的，只有 `a` 和 `b` 的值需要由块外提供。

- `USE() = {a, b}`
- `DEF() = {t1, t2}`

```c
1: t2 = t1 + a
2: t1 = a + b
```

调换顺序后，第 1 句读的是进入基本块时 `t1` 的旧值，第 2 句才给 `t1` 赋新值，所以 `t1` **既属于 `USE()`，也属于 `DEF()`**。

- `USE() = {t1, a, b}`
- `DEF() = {t1, t2}`

两段代码里的 `t2` 都是**只写不读**，所以只计入 `DEF()`。

*方法*：@[CT_CAL_PPT, p.456](attachment/CT_CAL_PPT.pdf#page=456) @[CT_CAL_PPT, p.460](attachment/CT_CAL_PPT.pdf#page=460)

```txt
LiveIn(B) = USE(B) OR (LiveOut(B)-DEF(B))
LiveOut(B) = All-OR LiveIn(S)
```

从程序出口反向遍历 CFG，直到入口

<u>示例</u>: @[CT_CAL_PPT, p.459](attachment/CT_CAL_PPT.pdf#page=459) @[CT_CAL_PPT, p.463](attachment/CT_CAL_PPT.pdf#page=463)

> **摘录**(图像): @[CT_CAL_PPT, p.459](attachment/CT_CAL_PPT.pdf#page=459)

<img src="attachment/7e43b077fd0335f870d2b9425a847739.png" width="470" alt="">

*LiveIn and Out*:

- `LiveIn()`: 块内定义了一个 `USE()` 的肯定要用啊，仅 `DEF()` 不 `USE()` 的不用，后续 `LiveOut()` 用的肯定要用

> **摘录**(图像): @[CT_CAL_PPT, p.465](attachment/CT_CAL_PPT.pdf#page=465)

<img src="attachment/ef19b44e63138e66af7e506664f564a7.png" width="439" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:e02f0fa774a7503b -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#代码优化/复习题:]]

###### 线性扫描:

*概念联系*：

1. **活跃变量分析**：提供活跃区间分析的数据
2. **活跃区间分析**：根据活跃变量分析得到的 `LiveIn()` 或 `LiveOut()` 集合画个和甘特图一样的东西
3. **线性扫描**：根据活跃区间分析得到的图分配寄存器并处理溢出

> __*Back to*__... <!-- omn@backlinks:v2:a425b955569b802d -->
>
> - **See also**(UD): @[[#代码优化/复习题:]]

###### 图的 $k$ 着色问题:

- 活跃变量的相干图: 同一集中的变量构成完全图  
  @[CT_CAL_PPT, p.466](attachment/CT_CAL_PPT.pdf#page=466)

*算法*：@[CT_CAL_PPT, p.468](attachment/CT_CAL_PPT.pdf#page=468)（勘误：“小于 k-1” $\dashrightarrow$ “小于等于 k-1”）

1. 从度数最小的开始逐步删掉所有 $\mathrm{\deg}(v)<k$ 的结点并顺序加入一个表 $list$ 中
2. 然后要是还有结点（通常是完全图 $K_{t\geqslant k}$）那就根据题意或随便挑出一个变量给删了，（如果还不满足就多删几次）
3. 最后除了删掉的变量全部进到 $list$ 中，开始从 $list$ 底部开始着色（一定可以看出怎么着色），最后删掉的东西直接溢出

<u>例题</u>:

- @[CT_DFH_PPT, p.463](attachment/CT_DFH_PPT.pdf#page=463)
- @[CT_CAL_PPT, p.469](attachment/CT_CAL_PPT.pdf#page=469)
- @[CT_CAL_PPT, p.472](attachment/CT_CAL_PPT.pdf#page=472)

> __*Back to*__... <!-- omn@backlinks:v2:e02f0fa774a7503b -->
>
> - **See also**(UD):
>     - @[[#代码优化/复习题:]]
>     - @[[#知识点索引:]]
>     - @[[#补充知识点:]]
> - **See also**: @[[#代码优化/复习题:]]

## 专题汇总

###### 知识点索引:

1. **[[#第一章 编译技术概述|编译技术概述]]**
	- <u>语言</u>: @[[#语言的分类:]]
		- 低级语言
		- 高级语言
		- 机器语言
		- 汇编语言
	- <u>程序</u>: @[[#程序分类:]]
		- **翻译程序**
		- 编译程序
		- **解释程序**
	- **编译**(过程) @[[#编译的基本过程/结构:]]
	- 编译器的**前端**、**后端** @[[#编译器的前后端:]]
2. **[[#第二章 词法分析|词法分析]]**
	1. **[词法分析概述](attachment/CT_CAL_PPT.pdf#page=41)**
		- **词法分析**： @[CT_CAL_PPT, p.41](attachment/CT_CAL_PPT.pdf#page=41)  
		  *词法分析器* 使用 *正则表达式* 来匹配源代码中的 *词法单元* 从而转换为 *标记* 序列，为后续的 *语法分析* 和 *语义分析* 阶段提供输入
		- 词法分析器 @[CT_CAL_PPT, p.41](attachment/CT_CAL_PPT.pdf#page=41)
		- **单词**：一个语言中具有独立含义的最小代码单元 @[CT_CAL_PPT, p.43](attachment/CT_CAL_PPT.pdf#page=43)
		- **词法单元**： @[CT_CAL_PPT, p.43](attachment/CT_CAL_PPT.pdf#page=43)  
		  编程语言中的基本单元，是由词法分析器从源程序中识别并返回的 *单词*
		- **标记**：*词法分析* 将 *词法单元* 转为 *标记*(*Token*)，也就是 *词法单元* 的另一种表现形式 @[CT_CAL_PPT, p.48](attachment/CT_CAL_PPT.pdf#page=48)
		- 标记序列 @[CT_CAL_PPT, p.49](attachment/CT_CAL_PPT.pdf#page=49)
		- 词法分析器生成器： @[CT_CAL_PPT, p.46](attachment/CT_CAL_PPT.pdf#page=46)  
		  根据用户定义的 *正则表达式* 和词法规则自动生成 *词法分析器* 代码的工具
	2. **[正则表达式](attachment/CT_CAL_PPT.pdf#page=55)**：
		- **正则表达式**(概念) @[[#正则表达式/概念:]]
		- 字母表 $\Sigma=\{\dots\}$ @[CT_CAL_PPT, p.57](attachment/CT_CAL_PPT.pdf#page=57)
		- **符号** $a \in \Sigma$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
		- **串** $s$ @[CT_CAL_PPT, p.57](attachment/CT_CAL_PPT.pdf#page=57)
		- 串长(记号) $\left\vert { s } \right\vert$
		- **空串** $\varepsilon$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
		- **闭包** $a^{*}$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
		- **正闭包** $a^{+}$ @[CT_CAL_PPT, p.62](attachment/CT_CAL_PPT.pdf#page=62)
		- 正则表达式(记号) $(s)$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
		- 语言 $L=\{s_{1},s_{2},\dots\},\quad \left\vert { s_{i} } \right\vert<+\infty$ @[CT_CAL_PPT, p.56](attachment/CT_CAL_PPT.pdf#page=56)
	3. **[[#FSM|有限状态自动机]]**
		- **有限状态自动机** @[CT_CAL_PPT, p.69](attachment/CT_CAL_PPT.pdf#page=69)  
		  有限自动机  
		  (有限)状态机  
		  FA  
		  FSM
			- 状态 @[CT_CAL_PPT, p.45](attachment/CT_CAL_PPT.pdf#page=45)
			- 状态转移 @[CT_CAL_PPT, p.45](attachment/CT_CAL_PPT.pdf#page=45)
			- **状态转换图** @[[#状态转换图/概念:]] @[CT_CAL_PPT, p.70](attachment/CT_CAL_PPT.pdf#page=70)
				- **接收状态**  
				  结束状态  
				  末状态
				- **开始状态**  
				  初始状态
		- **NFA** @[CT_CAL_PPT, p.75](attachment/CT_CAL_PPT.pdf#page=75) @[[#NFA vs. DFA]]  
		  不确定的有限自动机
		- **DFA** @[CT_CAL_PPT, p.78](attachment/CT_CAL_PPT.pdf#page=78) @[[#NFA vs. DFA]]  
		  确定的有限自动机
		- **(状态集 $I$ 的)空串闭包 $\varepsilon \text{-closure(I)}$**：@[CT_CAL_PPT, p.80](attachment/CT_CAL_PPT.pdf#page=80) @[[#子集法:]]  
		  从 $I$ 中任意状态出发，通过**空转移**（$\varepsilon$-转移）可以到达的所有**状态的集合**。
		- **(状态集 $I$ 的) $a$ 弧转移 $\mathrm{Move}(I,a)$**：@[CT_CAL_PPT, p.80](attachment/CT_CAL_PPT.pdf#page=80) @[[#子集法:]]  
		  从 $I$ 中任意状态出发，通过一条边 $a$ 可以到达的所有**状态的集合**。
		- **子集法** @[[#子集法:]]
		- **Hopcroft 算法** @[[#Hopcroft 算法:]]
		- **Thompson 算法** @[[#Thompson 算法:]]
3. **[[#第三章 语法分析|语法分析]]**
	1. **[[#语法分析基础|语法分析基础]]**
		- **语法分析**(概念) @[[#概念 - 语法分析]]
		  解析器
		- **CFG** $G=\langle\,V_{T},\;V_{N},\;S,\;P\,\rangle$ @[CT_CAL_PPT, p.124](attachment/CT_CAL_PPT.pdf#page=124)
		  （上下文无关）**文法**
		- **开始符号** $S$
		- **非终结符** $A\in V_{N}$
		- **终结符** $a\in V_{T}$
		- **产生式** $(A\rightarrow \alpha)\in P,\quad A\in V_{N},\;\alpha\in V_{N}\cup V_{T}$
		- **推导** @[CT_CAL_PPT, p.129](attachment/CT_CAL_PPT.pdf#page=129)
			- ${0}$ 步或多步推导(记号) $S\substack{ *\\ \implies\\ {\,}}\alpha$
			- ${1}$ 步或多步推导(记号) $S\substack{ +\\ \implies\\ {\,}}\alpha$
			- **最左推导** $S\substack{{}\\\implies\\lm}\alpha$ @[CT_CAL_PPT, p.131](attachment/CT_CAL_PPT.pdf#page=131)
			- **最右推导** $S\substack{{}\\\implies\\rm}\alpha$ @[CT_CAL_PPT, p.132](attachment/CT_CAL_PPT.pdf#page=132) 
			  **规范推导** 
			- **句型** $G(S),\;S\substack{ *\\ \implies\\ {\,}}\boxed{\alpha\beta\dots}$ @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
			- **短语**：$G(S),\;S\substack{ *\\ \implies\\ {\,}}\alpha A\dots,\;A\substack{ +\\ \implies\\ {\,}}\boxed{\beta}$ @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
			- **直接短语**：$G(S),\;S\substack{ *\\ \implies\\ {\,}}\alpha A\dots,\;A\substack{ {\,}\\ \implies\\ {\,}}\boxed{\beta}$ @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
			- **句柄**:某个 *句型* 的 最左 *直接短语* @[CT_CAL_PPT, p.133](attachment/CT_CAL_PPT.pdf#page=133)
		- **规约**: @[CT_CAL_PPT, p.135](attachment/CT_CAL_PPT.pdf#page=135)
		- **规范规约** @[CT_CAL_PPT, p.136](attachment/CT_CAL_PPT.pdf#page=136)
		- **活前缀** $S \substack{ *\\ \implies\\ {\,}}\alpha \boxed{A}\gamma\substack{{\;}\\\implies\\rm}\boxed{\alpha\delta\theta}\gamma$ @[[#概念 - 前缀]]  @[CT_CAL_PPT, p.137](attachment/CT_CAL_PPT.pdf#page=137)
		  **可行前缀** 
		- **语法分析树** @[CT_CAL_PPT, p.139](attachment/CT_CAL_PPT.pdf#page=139)
		- 文法的**二义性** @[CT_CAL_PPT, p.145](attachment/CT_CAL_PPT.pdf#page=145)
		- **左递归文法** @[CT_CAL_PPT, p.147](attachment/CT_CAL_PPT.pdf#page=147)
			- 直接左递归 $A\rightarrow A\alpha$
			- 间接左递归 $\begin{align}\, & A\rightarrow \delta\alpha\\ & \delta\rightarrow A\beta \,\end{align},\quad \text{i.e.,}\quad A\substack{ +\\ \implies\\ {\,}}A\alpha$
		- **消除左递归** @[[#消除左递归]]
			- 直接消除 @[[#直接消除左递归:]]
			- 间接消除 @[[#间接消除左递归:]]
		- **提取公共左因子**: @[CT_CAL_PPT, p.154](attachment/CT_CAL_PPT.pdf#page=154))
	2. **[[#自上而下分析常见考点|自上而下分析技术]]**
		- 自上而下分析(概念)  @[[#概念 - 自上而下分析技术]]
		- **递归下降分析**  @[[#递归下降分析法:]]
		- 预测分析法 @[CT_CAL_PPT, p.164](attachment/CT_CAL_PPT.pdf#page=164)
			- **输入缓冲区**
			- （预测）**分析表** @[[#预测分析表]]
			- （预测）分析栈 @[[#预测分析栈:]]
			- **FIRST()** 集 @[[#FIRST() 集]]
			- **FOLLOW()** 集 @[[#FOLLOW() 集]]
		- LL 分析
		- $\text{LL}(1)$ 文法 @[[#LL(1) 分析]]
	3. **[[#自下而上分析常见考点|自下而上分析技术]]**
		- 自下而上分析(概念) @[CT_CAL_PPT, p.190](attachment/CT_CAL_PPT.pdf#page=190)
		- **移进** @[CT_CAL_PPT, p.191](attachment/CT_CAL_PPT.pdf#page=191)
		- **归约** @[CT_CAL_PPT, p.191](attachment/CT_CAL_PPT.pdf#page=191)
		- LR 分析
			- LR 分析技术 @[CT_CAL_PPT, p.193](attachment/CT_CAL_PPT.pdf#page=193)
			- $\text{LR}$ 分析器 @[CT_CAL_PPT, p.194](attachment/CT_CAL_PPT.pdf#page=194)
		- **CLOSURE(I) 项集** @[[#CLOSURE(I) 项集:]]
		- **GOTO(I,X) 项集** @[[#GOTO(I,X) 项集:]]
		- **项集规范族** @[[#LR(0) 状态机与项集规范族:]]
		- **LR(0) 分析** @[[#LR(0) 分析]]
			- LR(0) 文法 @[[#概念 - LR(0) 文法:]]
			- **LR(0) 分析表** @[[#构建 LR(0) 分析表:]]
			- LR(0) 分析过程 @[[#LR(0) 分析的一般过程:]]
			- **LR(0) 项目冲突** @[[#LR(0) 项目冲突:]] @[[#LR(0) 冲突解决:]]
				- 移进-归约冲突
				- 归约-归约冲突
		- **SLR(1) 分析** @[[#SLR(1) 分析]]
			- **SLR(1) 分析表** @[[#构造 SLR(1) 分析表:]]
			- SLR(1) 分析过程 @[[#SLR(1) 分析过程:]]
			- **SLR(1) 项目冲突** @[[#SLR(1) 冲突分析:]]
		- LR(1) 和 LALR 分析: @[[#LR(1) 和 LALR 分析]]
			- 向前搜索串
			- **LR(1) 项目** @[[#LR(1) 项目:]]  
			  有效项目
			- **CLOSURE(I) 有效项集** @[[#CLOSURE(I) 项集:]]
			- **GOTO(I,X) 有效项集** @[[#GOTO(I,X) 有效项集:]]
			- LR(1) 分析 @[[#LR(1) 分析过程:]]
			- 同心集 @[[#合并同心集算法与 LALR:]]
			- LALR 分析 @[[#合并同心集算法与 LALR:]]
4. **[[#第四章 语义分析|语义分析]]**
	- **语义分析** @[[#总结 - 语义分析的任务:|主要任务]]
		- 语义检查、类型检查、作用域分析、中间代码生成
	- 符号表 @[[#符号表: Pending|第一章]] @[CT_DFH_PPT, p.306](attachment/CT_DFH_PPT.pdf#page=306)
	- **抽象语法树（AST）** @[[#构造抽象语法树]]
		- 语法树构造函数 `node()`、`leaf()` @[CT_CAL_PPT, p.266](attachment/CT_CAL_PPT.pdf#page=266)
	- **语法制导翻译（SDT）** @[[#总结 - SDT:]]
		- AST 和 SDT 的关系 @[CT_DFH_PPT, p.311](attachment/CT_DFH_PPT.pdf#page=311)
	- **语法制导定义（SDD）**、**属性文法** @[[#语义制导定义与属性文法:|概念]] @[[#属性文法的计算（构建注释分析树）|计算]]
		- 属性、语义规则、下标的含义 @[CT_CAL_PPT, p.256](attachment/CT_CAL_PPT.pdf#page=256)
		- 综合属性 @[[#综合属性的计算]]
		- 继承属性 @[[#继承属性的计算]]
		- S 属性文法/定义、L 属性文法/定义 @[[#S 属性文法和 L 属性文法:|区别]] @[CT_DFH_PPT, p.317](attachment/CT_DFH_PPT.pdf#page=317) @[CT_CAL_PPT, p.263](attachment/CT_CAL_PPT.pdf#page=263)
	- <u>语法制导翻译方案</u> @[[#翻译方案]]
		- 左递归文法 @[[#左递归文法的翻译方案:]]
		- 实现 @[[#翻译方案的实现:]]
5. **[[#第五章 中间代码生成|中间代码生成]]**
	1. **[[#中间代码的形式]]**
		- 中间语言 @[CT_CAL_PPT, p.287](attachment/CT_CAL_PPT.pdf#page=287)
		- 逆波兰式（后缀式）@[[#计算后缀式:]]
		- 有向无环图（DAG）@[[#构造 DAG:]]
		- **三地址代码（TAC）** @[[#三地址代码的概念:]]
			- 赋值语句、转移语句、过程语句 @[[#三地址代码种类:]]
			- 翻译语义规则 @[[#总结 - 三地址代码翻译语义规则中的记号:|属性和函数]]
				- `.place`、`.code`、`.addr`
				- `new Temp()`（`newtemp`）、`gen()`、`top.get()`
	2. **[[#三地址代码的实现]]**
		- 四元式 @[[#四元式表示法:]]
		- 三元式 @[[#三元式表示法:]]
		- 间接三元式 @[CT_CAL_PPT, p.304](attachment/CT_CAL_PPT.pdf#page=304)
		- 静态单赋值形式 @[[#静态单赋值形式:]]
	3. **[[#C 语言翻译实例(LESS)]]**
		- 变量声明 @[[#变量声明文法的翻译:]]
		- 表达式、赋值语句、数组引用 @[[#表达式和带数组代码的翻译:]]
		- **布尔表达式和控制流** @[CT_CAL_PPT, p.321](attachment/CT_CAL_PPT.pdf#page=321)
			- @[[#布尔表达式的数值翻译方法:|数值翻译方法]]
			- @[[#布尔表达式的控制流翻译方法:|控制流翻译方法]]
			- @[[#控制流语句中布尔表达式的翻译:]]
		- **回填技术** @[[#回填技术:]] @[CT_CAL_PPT, p.344](attachment/CT_CAL_PPT.pdf#page=344)
	4. **[[#C 语言直出三地址代码]]**
		- [[#算术表达式:]]
		- [[#一维和多维数组的元素赋值:]]
		- [[#条件语句:]]
		- [[#循环语句:]]
		- [[#复合布尔表达式:]]
6. **[[#第六章 运行时环境|运行时环境]]**
	- 内存管理（内存分配、内存访问、内存释放）@[CT_CAL_PPT, p.359](attachment/CT_CAL_PPT.pdf#page=359)
	- 内存分配的典型方式（堆、栈、静态区）@[CT_CAL_PPT, p.360](attachment/CT_CAL_PPT.pdf#page=360)
	- <u>存储分配方式</u>
		- 静态分配 @[CT_CAL_PPT, p.361](attachment/CT_CAL_PPT.pdf#page=361) @[CT_CAL_PPT, p.363](attachment/CT_CAL_PPT.pdf#page=363)
		- 动态分配（栈式存储、堆式存储）@[CT_CAL_PPT, p.362](attachment/CT_CAL_PPT.pdf#page=362)
	- 活动、生存期 @[CT_CAL_PPT, p.365](attachment/CT_CAL_PPT.pdf#page=365)
	- **栈式存储** @[[#栈式存储分配相关概念:]]
		- 活动树 @[CT_CAL_PPT, p.366](attachment/CT_CAL_PPT.pdf#page=366)
		- **活动记录**（控制链、访问链）@[CT_CAL_PPT, p.368](attachment/CT_CAL_PPT.pdf#page=368)
		- 控制栈（`top`、`sp`、`top_sp`）@[CT_CAL_PPT, p.369](attachment/CT_CAL_PPT.pdf#page=369)
		- 调用序列与返回序列 @[CT_CAL_PPT, p.372](attachment/CT_CAL_PPT.pdf#page=372)
		- 栈中变长数组 @[CT_CAL_PPT, p.377](attachment/CT_CAL_PPT.pdf#page=377)
		- 嵌套过程 @[CT_CAL_PPT, p.378](attachment/CT_CAL_PPT.pdf#page=378)
			- 嵌套过程的符号表 @[CT_CAL_PPT, p.380](attachment/CT_CAL_PPT.pdf#page=380)
			- 嵌套深度和调用层数 @[CT_CAL_PPT, p.381](attachment/CT_CAL_PPT.pdf#page=381)
			- **访问链** @[CT_CAL_PPT, p.382](attachment/CT_CAL_PPT.pdf#page=382)
			- **显示表**（Display 表）@[CT_CAL_PPT, p.387](attachment/CT_CAL_PPT.pdf#page=387)
	- **堆式存储** @[[#堆式存储相关概念(LESS):]]
		- 堆管理、堆空间 @[CT_CAL_PPT, p.391](attachment/CT_CAL_PPT.pdf#page=391)
		- 存储管理器 @[CT_CAL_PPT, p.392](attachment/CT_CAL_PPT.pdf#page=392)
		- 堆空间的碎片问题 @[CT_CAL_PPT, p.393](attachment/CT_CAL_PPT.pdf#page=393)
		- 分配方法（First-Fit、Best-Fit）@[CT_CAL_PPT, p.394](attachment/CT_CAL_PPT.pdf#page=394)
		- 使用容器的堆管理 @[CT_CAL_PPT, p.395](attachment/CT_CAL_PPT.pdf#page=395)
		- 接合空闲空间 @[CT_CAL_PPT, p.396](attachment/CT_CAL_PPT.pdf#page=396)
7. **[[#第七章 代码优化|代码优化]]**
	- 源代码优化、中间代码优化、目标代码优化 @[[#总结 - 代码优化:]]
	- **基本块**、入口语句 @[[#基本块划分:]]
	- 程序流图（控制流图 CFG）@[[#CFG 的构建:]]
	- 基本块的 **DAG** @[[#DAG 的构建:]] @[[#用 DAG 优化中间代码:]]
	- **基本块优化** @[[#基本块优化:]]
		- 局部公共子表达式消除 @[CT_CAL_PPT, p.419](attachment/CT_CAL_PPT.pdf#page=419)
		- 块间公共子表达式消除 @[CT_CAL_PPT, p.427-428](attachment/CT_CAL_PPT.pdf#page=427)
		- 死代码消除 @[CT_CAL_PPT, p.420](attachment/CT_CAL_PPT.pdf#page=420)
		- 强度削减 @[CT_CAL_PPT, p.421](attachment/CT_CAL_PPT.pdf#page=421)
		- 代码移动（循环不变代码外提）@[CT_CAL_PPT, p.422-423](attachment/CT_CAL_PPT.pdf#page=422)
		- 复写传播（复制传播）@[CT_CAL_PPT, p.431](attachment/CT_CAL_PPT.pdf#page=431)
			- 不妥当的复写传播 @[CT_CAL_PPT, p.430](attachment/CT_CAL_PPT.pdf#page=430)
			- 复写传播引起的死代码消除 @[CT_CAL_PPT, p.434](attachment/CT_CAL_PPT.pdf#page=434)
		- 代码外提 @[CT_CAL_PPT, p.435](attachment/CT_CAL_PPT.pdf#page=435)
		- 归纳变量删除 @[CT_CAL_PPT, p.436](attachment/CT_CAL_PPT.pdf#page=436)
	- **目标代码生成** @[CT_CAL_PPT, p.442](attachment/CT_CAL_PPT.pdf#page=442)
		- 指令选择 @[CT_CAL_PPT, p.445](attachment/CT_CAL_PPT.pdf#page=445)
		- 8086 指令集 @[[#8086 指令集:]]
		- 寄存器分配 @[CT_CAL_PPT, p.452](attachment/CT_CAL_PPT.pdf#page=452)
		- 指令调度、生成目标代码
	- **活跃变量分析** @[[#活跃变量分析:]]
		- 活跃变量集合 @[CT_CAL_PPT, p.455](attachment/CT_CAL_PPT.pdf#page=455)
		- `LiveIn()`、`LiveOut()`、`successors()`、`DEF()`、`USE()` @[CT_CAL_PPT, p.456](attachment/CT_CAL_PPT.pdf#page=456)
		- 线性扫描、活跃区间 @[CT_DFH_PPT, p.465](attachment/CT_DFH_PPT.pdf#page=465) @[CT_CAL_PPT, p.472](attachment/CT_CAL_PPT.pdf#page=472)
	- **寄存器分配问题** @[CT_CAL_PPT, p.470](attachment/CT_CAL_PPT.pdf#page=470)
		- 活跃变量的相干图 @[CT_CAL_PPT, p.466](attachment/CT_CAL_PPT.pdf#page=466)
		- 图着色算法 @[[#图的 $k$ 着色问题:]] @[CT_CAL_PPT, p.467](attachment/CT_CAL_PPT.pdf#page=467)

# 计算机组成原理

#Pending Import:

- [x] chap1
- [x] chap2
- [x] chap3
- [x] chap4
- [x] chap5
- [x] sum
	- [x] index
	- [x] outline
- [x] questions (!nearly, not reviewed)
- [x] backlink cross-update
- [ ] chap3-5 review

*快速修复*：如果课件的链接打不开，可能是忘记改掉本地绝对路径了。可以叫 AI 在笔记 `ca.md` 内跑这个妙妙正则表达式

```js
%s/\[\[file:(C:|D:(?:\/Obsidian)?)\/__VAULTS\//[[file:..\/..\//g
```

在 `ca-asgn.md` 内：

```js
%s/\[\[file:(C:|D:(?:\/Obsidian)?)\/__VAULTS\//[[file:..\/..\/..\//g
```

---

## 前置: 数电基础

应该不会专门考这部分，时序逻辑虽然讲了但在后面的章节基本没用到，作业里也没得，应该不用过分关注时序逻辑那部分

> **To**: @[CS-CA-数字逻辑基础](attachment/CS-CA-数字逻辑基础-LQQ.pdf)

###### 全加器:

*全加器真值表*：

| A   | B   | Cin | S   | Cout |
| --- | --- | --- | --- | ---- |
| 0   | 0   | 0   | 0   | 0    |
| 0   | 0   | 1   | 1   | 0    |
| 0   | 1   | 0   | 1   | 0    |
| 0   | 1   | 1   | 0   | 1    |
| 1   | 0   | 0   | 1   | 0    |
| 1   | 0   | 1   | 0   | 1    |
| 1   | 1   | 0   | 0   | 1    |
| 1   | 1   | 1   | 1   | 1    |

*全加器电路*：（其中一种实现）

$$ \begin{aligned}\,S&=A+B+Cin\\ Cout&=A \cdot B+A \cdot Cin+B\cdot Cin\,\end{aligned} $$

<img src="attachment/66d5a0bcca0d3bd02bf41b03ddc48a6a.png" width="451" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:514199ac35010669 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#1-1-11. 全加器的和与进位]]

###### 译码器:

以 2-4 译码器为例

*译码器真值表*：

> **摘录**(图像): @[ysyx-f3](https://ysyx.oscc.cc/docs/2607/f/3.html#%E8%AF%91%E7%A0%81%E5%99%A8)

  <img src="attachment/416918e41be83c9f27f6fb690b1cd4de.png" width="324" alt="">

*译码器电路*：

<img src="attachment/4277dee62b43b91b5810e1612f4a89cb.png" width="449" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 基本RS触发器(SYMLINK):

> **To**:
>
> - @[基本RS触发器的工作原理, p.83-85](attachment/CS-CA-数字逻辑基础-LQQ.pdf#page=83)
> - @[低电平有效的 RS 锁存器, p.85](attachment/CS-CA-数字逻辑基础-LQQ.pdf#page=85)

<img src="attachment/01a31ae58247fe8b98bf0e21db2655a5.png" width="265" alt="">

| $\overline{S}$ | $\overline{R}$ | $Q$     |
| -------------- | -------------- | ------- |
| 1              | 1              | Keep    |
| 0              | 1              | 1       |
| 1              | 0              | 0       |
| 0              | 0              | Invalid |

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

---

## 第一章 概论

*概念*：

- <u>计算机中的信息</u>: @[CA_LQQ_PPT_Binder, p.4](attachment/CA_LQQ_PPT_Binder.pdf#page=4) 
	- 数据信息
		- 数值型数据
		- 非数值型数据
	- 控制信息
		- 指令序列
		- 控制命令(微命令序列)
- <u>电信号</u>: @[CA_LQQ_PPT_Binder, p.9](attachment/CA_LQQ_PPT_Binder.pdf#page=9)
	- 模拟信号
	- 数字信号
		- **电平信号**(电位信号) @[CA_LQQ_PPT_Binder, p.10](attachment/CA_LQQ_PPT_Binder.pdf#page=10)  
		- **脉冲信号** @[CA_LQQ_PPT_Binder, p.11](attachment/CA_LQQ_PPT_Binder.pdf#page=11)
- **存储程序的工作方式** @[[#存储程序的工作方式:]]
- **冯∙诺依曼架构** @[[#冯·诺伊曼架构:]]
- <u>计算机硬件系统 (冯∙诺依曼架构)</u>: @[[#计算机硬件结构:]]
	- <u>信息流</u>: @[CA_LQQ_PPT_Binder, p.24](attachment/CA_LQQ_PPT_Binder.pdf#page=24)
		- 控制流
		- 数据流
		- 状态流 
	- **主机** @[CA_LQQ_PPT_Binder, p.25](attachment/CA_LQQ_PPT_Binder.pdf#page=25)
	- **外设** @[CA_LQQ_PPT_Binder, p.25](attachment/CA_LQQ_PPT_Binder.pdf#page=25)
	- CPU @[[#CPU 结构:]]
		- 控制器 CU
		- 运算器 ALU
	- 存储器 @[[#存储器结构:]]
		- **主存**(**内存**)
		- **辅存**(**外存**)
	- 总线 @[CA_LQQ_PPT_Binder, p.34](attachment/CA_LQQ_PPT_Binder.pdf#page=34) @[[#总线]]
	- (I/O) 接口 @[[#接口]]
- **基本字长**: @[CA_LQQ_PPT_Binder, p.45](attachment/CA_LQQ_PPT_Binder.pdf#page=45)
- **外频**(**基频**, 系统时钟频率) @[CA_LQQ_PPT_Binder, p.46](attachment/CA_LQQ_PPT_Binder.pdf#page=46)
- **主频** @[CA_LQQ_PPT_Binder, p.46](attachment/CA_LQQ_PPT_Binder.pdf#page=46)
- MIPS
- FLOPS
- CPI
- **数据通路宽度** @[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)
- **数据传输率**(带宽) @[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)  

*知识点*：

- *计算机的分类*：
   > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.22](attachment/CA_LQQ_PPT_Binder.pdf#page=22)
   
   <img src="attachment/8e551fb201c1b8135a62446b2f14b9ef.png" width="476" alt="">
- *软硬件层次*：
   > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.42](attachment/CA_LQQ_PPT_Binder.pdf#page=42)
   
   <img src="attachment/b56276b69664e42b3d039827735e7ea0.png" width="382" alt="">
- *主频与外频的关系*：
   $$\text{主频}=\text{外频}\times\text{倍频系数}$$
- *数据传输率的计算*：@[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)
   $$ 总线带宽(数据传输率)=\frac{数据通路带宽\times总线时钟频率}{8}\quad \text{(Bps)} $$
- *提高运算速度的主要方法*: @[CA_LQQ_PPT_Binder, p.46](attachment/CA_LQQ_PPT_Binder.pdf#page=46)
	- **提高主频**
	- **改进体系结构**

###### 存储程序的工作方式:

> **摘录**: @[CA_LQQ_PPT_Binder, p.15](attachment/CA_LQQ_PPT_Binder.pdf#page=15)

1. 根据问题**事先编制程序**
2. 事先将程序和数据**存入计算机**，计算机工作时按一定顺序从存储器取出指令
3. 启动程序后，计算机**自动连续运行**程序

> __*Back to*__... <!-- omn@backlinks:v2:4ea27315b0136e57 -->
>
> - **See also**(UD):
>     - @[[#冯·诺伊曼架构:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 冯·诺伊曼架构:

*核心思想*：

> **Ao**: [CA_LQQ_PPT_Binder, p.16](attachment/CA_LQQ_PPT_Binder.pdf#page=16)

- 采用**二进制**形式表示数据和指令
- **核心**：采用**存储程序**方式工作 @[[#存储程序的工作方式:]](Pre)
- 确定硬件系统五大部分：
	- **运算器** ALU
	- **控制器** CU
	- **存储器** M
	- **输入设备** I
	- **输出设备** O
	
	并约定各部件的功能

*冯·诺伊曼架构*：

指令（程序代码）和数据设计成共用同一块内存空间、同一条总线，CPU 没法在同一时刻既读取指令又读写数据（“**冯·诺依曼瓶颈**”）

> **摘录**(图像): @[wiki](https://commons.wikimedia.org/wiki/File:Von_Neumann_Architecture.svg)

<img src="attachment/557090223b68663efb61bfce841f9e02.webp" width="525" alt="">

*主要特点与不足*：

> **To**: [CA_LQQ_PPT_Binder, p.18](attachment/CA_LQQ_PPT_Binder.pdf#page=18)

*非冯·诺伊曼架构 - 哈佛结构*：

指令和数据用的内存、总线从物理上分开，CPU 可以在取指令的同时读写数据。

> **摘录**(图像): @[wiki](https://commons.wikimedia.org/wiki/File:Harvard_architecture.svg)

<img src="attachment/4b8cb58e41dd0fec77411490fb7ff44f.webp" width="525" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 计算机硬件结构:

*硬件结构框图*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.25](attachment/CA_LQQ_PPT_Binder.pdf#page=25)

<img src="attachment/1edf6a66f3d4b8a1fe09b96599da31d2.png" width="572" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:7dc72d7adadce052 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-3-1. CPU 与主存的界限]]

###### CPU 结构:

CPU 由这两部分组成：

- **运算器** ALU: @[CA_LQQ_PPT_Binder, p.28](attachment/CA_LQQ_PPT_Binder.pdf#page=28)
- **控制器** CU: @[CA_LQQ_PPT_Binder, p.29](attachment/CA_LQQ_PPT_Binder.pdf#page=29)

> **后续**: @[[#第三章 CPU]]

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 存储器结构:

*多级存储器结构*：

- 寄存器组
- 高速缓存
- 主存（内存）
- 外存（辅存）

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.30](attachment/CA_LQQ_PPT_Binder.pdf#page=30)

<img src="attachment/189251c803b244daa43e15ac38197a77.png" width="501" alt="">

*组成*：以主储存器为例

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.31](attachment/CA_LQQ_PPT_Binder.pdf#page=31)

<img src="attachment/cd08421ecd40bc1c0e11c5d68a8e1e24.png" width="433" alt="">


> **后续**: @[[#第四章 存储子系统]]

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 数据通路结构(NOTSEEN):

> **摘录**: [CA_LQQ_PPT_Binder, p.33](attachment/CA_LQQ_PPT_Binder.pdf#page=33)

*总线结构*:

- 单总线结构：
  > **摘录**(图像): @(MISSING:`计算机组成原理 - 纪禄平 罗克露（第五版）.pdf`)

  <img src="attachment/726ec9118a21b1156adac3e6815d21c3.png" width="459" alt="">
- CPU 中心双总线
  > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.36](attachment/CA_LQQ_PPT_Binder.pdf#page=36)

   <img src="attachment/8957a15b39156ff151e4c0284baf5f59.png" width="440" alt="">
- 存储器中心双总线
  > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.37](attachment/CA_LQQ_PPT_Binder.pdf#page=37)

  <img src="attachment/eb7d370346be52ed0efe1fc07900b852.png" width="444" alt="">
- 多总线
  > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.38](attachment/CA_LQQ_PPT_Binder.pdf#page=38)

  <img src="attachment/44f9d280bbaaa6a3b00553df51daec33.png" width="444" alt="">

*采用通道*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.39](attachment/CA_LQQ_PPT_Binder.pdf#page=39)

<img src="attachment/5d7053cb075ecbceebacc9ac97a4ba28.png" width="450" alt="">
  
*采用 IOP*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.40](attachment/CA_LQQ_PPT_Binder.pdf#page=40)

<img src="attachment/b20dfe542f3f544996297f2c84d8daf8.png" width="468" alt="">

*存储器常用容量单位*：记住常用的容量单位分别的 $2^{n}$B **比特数**

> **Ref**: [CA_LQQ_PPT_Binder, p.48](attachment/CA_LQQ_PPT_Binder.pdf#page=48) 

- 1B=8bits
- **1KB**=1024B=$2^{10}$B
- **1MB**=1024KB=$2^{20}$B
- **1GB**=1024MB=$2^{30}$B
- ...TB,PB,EB

> **也见**: more on [[#数据通路宽度的影响:|数据通路宽度的影响]]

---

## 第二章 数据的表示

*概念*：

- 进制(数制, 进位计数制) @[[#数制系统:]]
	- **基数**
	- (位)**权**
	- $xxx\text{B},\,xxx\text{H}$ (记号)
- 逻辑移位 @[[#何移位:]]
- **算数移位** @[[#何移位:]]
- 无符号数
- 带符号数
- $[\mathrm{X}]_{真},\,(\mathrm{X})_{原},\,\mathrm{X}_{补}$ (记号) @[[#机器数编码的记号:]]
- <u>数值编码方式</u>: @[[#机器数编码 - 带符号数的表示]]
	- **原码** @[[#原码:]]
	- **反码** @[[#反码:]]
	- **补码** @[[#补码:]]
	- **移码** @[[#移码（增码）(NOTSEEN):]]
- **符号位** $\text{S}$
- **有效位**(**尾数**) $\text{M}$
- **模** @[CA_LQQ_PPT_Binder, p.86](attachment/CA_LQQ_PPT_Binder.pdf#page=86)
- **偏置值**：[[#移码（增码）(NOTSEEN):|移码（增码）]]
- **定点数** @[[#定点数:]]
	- 定点整数 @[CA_LQQ_PPT_Binder, p.99](attachment/CA_LQQ_PPT_Binder.pdf#page=99)
	- 定点小数 @[CA_LQQ_PPT_Binder, p.101](attachment/CA_LQQ_PPT_Binder.pdf#page=101)
- 浮点数 @[[#浮点数 - 浮点数的机器格式:]]
- 阶码 $E$ @[[#浮点数 - 浮点数的机器格式:]]
- IEEE754 浮点数格式 @[[#IEEE754 标准浮点格式:]]
- **IEEE754 尾数规格化** @[[#IEEE754 尾数规格化:]]

*考点*：

- <u>数值转换</u>：
	- **十进制** $\dashrightarrow$ **二进制** OR **十六进制** @[[#十进制转换:]]
	- **二进制** $\dashrightarrow$ **八进制** OR **十六进制**  @[[#二进制转换:]]
- 各种编码方式（**原码** $\leftrightarrow$ **反码** $\leftrightarrow$ **补码**）间的转换 @[[#编码间转换:]]
- **浮点数基数为二的尾数规格化**：分为**尾数为原码**和尾数为**补码**两种 @[[#浮点数 - R=2 的尾数规格化:]]
- <u>IEEE754</u>：
	- 包含 **IEEE754 尾数规格化** @[[#IEEE754 尾数规格化:]]
	- **十进制数转成 IEEE754** 的步骤 @[[#十进制真值到 IEEE754 浮点数格式:]]

### 数制转换

###### 数制系统:

*数制系统*：

> **To**: 概念 @[CA_LQQ_PPT_Binder, p.67](attachment/CA_LQQ_PPT_Binder.pdf#page=67)

数制系统**基本要素**：

- **基数**: 每个数位中所允许使用的数码个数
- **权**: 数符“1”在该数位所代表的值

*记号*：

$xxx\text{B},\,xxx\text{H}$ 记号：在一串数字后贴上它的**数制标识符**，也即编程语言中的 `0b..., 0x...`

*常见数制*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.68](attachment/CA_LQQ_PPT_Binder.pdf#page=68)

<img src="attachment/18120ca18c3a97d36de09e3c6b6e63d6.png" width="643" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 何移位:

*概念区分*：

- **逻辑移位**把数看作一串普通的二进制位
- **算术移位**把数看作带符号的数值，移位时要考虑符号的保留

- ! 算数左移/算数右移**考虑符号位**

*何意味*：

| 数的类型 | 算术左移                  | 算术右移                       |
| ---- | --------------------- | -------------------------- |
| 无符号数 | 左移，低位补 0 (逻辑左移)       | 右移，高位补 0 (逻辑右移)            |
| 原码   | **符号位不变**，数值位左移，低位补 0 | **符号位不变**，数值位右移，高位补 0      |
| 反码   | **符号位不变**，数值位左移，低位补 0 | **符号位不变**，数值位右移，**高位补符号位** |
| 补码   | **整体**左移，低位补 0        | **整体**右移，**符号位补位**         |
| 双符号位 | **整体**左移，低位补 0        | **整体**右移，**符号位补位**         |

其中双符号位补码的算数移位可能会造成溢出（两个符号位的数不同）

*数学公式(没啥用)*：

如果一个数 $c$ 的基数是 $r$, 只允许用 $W$ 个数字表示一个数（位宽为 $W$），那么我们可以用幂乘来定义这个进制下的“**算数移位**”：

- **左移** $c \ll n$：丢弃高位，低位补零。设原值为 $x$：
   $$ c \ll n = (x \cdot r^n) \bmod r^W $$
- **右移** $c \gg n$：丢弃小数，高位补符号位（或零）：
   $$ c \gg n = \lfloor x \cdot r^{-n} \rfloor $$

<u>示例</u>: 真值为 $r$，则 $2^{n}r$ 相当于**移 $n$ 位**(左移或右移)

<u>示例</u>（4位宽）：

- 十进制 $1234 \ll 1 = \mathbf{2340}$，$1234 \gg 1 = \mathbf{0123}$；
- 二进制 $0011_2 \ll 1 = \mathbf{0110_2}$，$0011_2 \gg 1 = \mathbf{0001_2}$。

> **也见**:Use cases
> 
> - [[#浮点数 - R=2 的尾数规格化:|浮点数 - $\text{R}=2$ 的尾数规格化]]：$(1.1)_{补}$ 的特例需要算术左移
> - [[#原码一位乘法:]]：算数右移
> - [[#原码不恢复余数除法:]]：算数左移

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 十进制转换:

*十进制 $\dashrightarrow$ $R$-进制*：

原理：

> **摘录**(图像): @[ysyx-f3](https://ysyx.oscc.cc/docs/2607/f/3.html#%E4%BA%8C%E8%BF%9B%E5%88%B6%E8%AE%A1%E6%95%B0%E6%B3%95)

<img src="attachment/751fc77dc6886749368551767f238e2d.png" width="633" alt="">

- **整数部分**：除 $R$，记下余数，拿商继续除到零；**从下往上**拼
- **小数部分**：乘 $R$，记下整数，拿小数乘到零；**从上往下**拼

*补充*：

- 小数部分可能会**乘不尽**，按题意保留即可
- 手算转 ${2}$ 进制可以以 ${16}$ **进制为中转**，这样比直接转二进制会快一点
- 整数部分从 $2^{0}$ 计起，小数部分从 $2^{-1}$ 计起
- 一定要注意**拼接的顺序**（**整数从下到上**，小数从上到下）

*$R$-进制 $\dashrightarrow$ 十进制*：算出多项式形式，注意每一位的权

$$ \dots[2^{3}][2^{2}][2^{1}][2^{0}].[2^{-1}][2^{-2}][2^{-3}] $$

> __*Back to*__... <!-- omn@backlinks:v2:16cc1e5c7633b570 -->
>
> - **See also**(UD):
>     - @[[#十进制真值到 IEEE754 浮点数格式:]]
>     - @[[ca-asgn#1-1-1. 进制转换]]

###### 二进制转换:

> **摘录**: [CA_LQQ_PPT_Binder, p.73](attachment/CA_LQQ_PPT_Binder.pdf#page=73)

八进制、十六进制每一位上的数和二进制数有对应关系

*十六进制数与二进制对照表*：需要熟记

| Bin   | Hex(DEC) |
| ----- | -------- |
| 0000B | 0        |
| 0001B | 1        |
| 0010B | 2        |
| 0011B | 3        |
| 0100B | 4        |
| 0101B | 5        |
| 0110B | 6        |
| 0111B | 7        |
| 1000B | 8        |
| 1001B | 9        |
| 1010B | A(10D)   |
| 1011B | B(11D)   |
| 1100B | C(12D)   |
| 1101B | D(13D)   |
| 1110B | E(14D)   |
| 1111B | F(15D)   |

*二进制 $\dashrightarrow$ 八进制*：**小数点**起分别向外**三位**一组，不足补零

> **Ao**(图像): @[CA_LQQ_PPT_Binder, p.73](attachment/CA_LQQ_PPT_Binder.pdf#page=73)

<img src="attachment/bf17a61bb080f6bebf0097ee9d6b9116.png" width="357" alt="">

*二进制 $\dashrightarrow$ 十六进制*：**小数点**起分别向外**四位**一组，不足补零

> **Ao**(图像): @[CA_LQQ_PPT_Binder, p.74](attachment/CA_LQQ_PPT_Binder.pdf#page=74)

<img src="attachment/e4c7087c854af737cc6ee4e92de0718c.png" width="355" alt="">

*HEX/OCT $\dashrightarrow$ BIN*：把**每一位数展开**成二进制

> **Ao**(图像): @[CA_LQQ_PPT_Binder, p.73](attachment/CA_LQQ_PPT_Binder.pdf#page=73) @[CA_LQQ_PPT_Binder, p.74](attachment/CA_LQQ_PPT_Binder.pdf#page=74)

<img src="attachment/02451592170bb6233fe689a72d22a047.png" width="364" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:156dccab023a523f -->
>
> - **Further reading**: @[[#全地址译码设计:]]
> - **See also**(UD): @[[ca-asgn#1-1-1. 进制转换]]

### 机器数编码 - 带符号数的表示

###### 机器数编码的记号:

*记号*：

- $[\mathrm{X}]_{真},\,(\mathrm{X})_{真},\,\mathrm{X}_{真}$：$\mathrm{X}$ 是一个数的真值，常用二进制表示这个数
- $[\mathrm{X}]_{？},(\mathrm{X})_{？},\,\mathrm{X}_{？}$：同理，$\mathrm{X}$ 是一个数的反码/补码等

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 原码:

- 最高位符号位：$+0\;-1$
- 有效位（尾数）：真值**绝对值**

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.78](attachment/CA_LQQ_PPT_Binder.pdf#page=78)

<img src="attachment/fd863af0eb77cd404e7e76c94e0e78f8.png" width="219" alt="">

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.80](attachment/CA_LQQ_PPT_Binder.pdf#page=80)

<img src="attachment/79ef112917b3564197efcbb20d6ca17d.png" width="395" alt="">

*表示范围*:

- 整数的表示范围: $\pm(2^{n-1}-1)$
- 小数的表示范围：$\pm(1-2^{-(n-1)})$

*补充 - 原码的数学形式*:

> **To**: 原码的数学形式 [CA_LQQ_PPT_Binder, p.79](attachment/CA_LQQ_PPT_Binder.pdf#page=79) 

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 反码:

- 最高位符号位：$+0\;-1$
- 有效位（尾数）：真值绝对值**按位取反**

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.82](attachment/CA_LQQ_PPT_Binder.pdf#page=82)

<img src="attachment/45deec6d0b8ad506e1fe05af7b4795bb.png" width="237" alt="">

表示范围同原码

*补充 - 反码的数学形式*:

> **To**: 反码的数学形式 [CA_LQQ_PPT_Binder, p.84](attachment/CA_LQQ_PPT_Binder.pdf#page=84) 

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 补码:

> **摘录**: [CA_LQQ_PPT_Binder, p.86](attachment/CA_LQQ_PPT_Binder.pdf#page=86)

- 最高位符号位：$+0\;-1$
- 理论上补码符号位是通过计算得到的，是数值的一部分，可与有效位一起直接参与运算（实际上就是正零负一就完了）

补码的形式化定义（没啥用）

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.86](attachment/CA_LQQ_PPT_Binder.pdf#page=86)

<img src="attachment/3a7ce03a71af4cf47ad6ea3ff15260c1.png" width="344" alt="">

*转换 - 原转补*：

- **正数**的补码**与原码相同**
- **负数**的补码**有效位**可根据“**反码加一**”的方式计算，符号位按定义确定

<u>示例</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.87](attachment/CA_LQQ_PPT_Binder.pdf#page=87)

<img src="attachment/b6aadf69a694f25c51521af2f966db2e.png" width="357" alt="">

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.91](attachment/CA_LQQ_PPT_Binder.pdf#page=91)

<img src="attachment/7cb9d2f92f6a5eb19da505d4e8523af3.png" width="399" alt="">

*转换 - 补转原*：$[X_{补}]_{补}=X_{原}$

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.92](attachment/CA_LQQ_PPT_Binder.pdf#page=92)

<img src="attachment/3e05629c924a38614b2f0832d1d2b8e1.png" width="216" alt="">

*表示范围*：

- 整数补码表示范围: $[-2^{n-1},\;+(2^{n-1}-1)]$
- 小数补码表示范围: $[-1,\;+(1-2^{-(n-1)})]$
- 补码中, **最小数**是一个特殊的数，它不能通过对某个正数进行"取反加1"来得到
  > e.g., 补码 `10000B=-16`
- 补码的符号位可以以 $-2^{n-1}$ 为权来展开, 从而求得其真值

*补充 - 补码的数学形式*：

> **To**: 补码的数学形式 [CA_LQQ_PPT_Binder, p.87](attachment/CA_LQQ_PPT_Binder.pdf#page=87) 

> **也见**: [[#补码加减法运算的溢出判断:]]:双符号位（变形补码）

> __*Back to*__... <!-- omn@backlinks:v2:7206e67868fbbc6b -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#1-1-2. 5 位定点小数的补码还原]]
>     - @[[ca-asgn#1-1-3. 8 位定点整数补码]]
>     - @[[ca-asgn#1-1-4. 8 位定点小数补码]]
>     - @[[ca-asgn#1-1-5. 全 1 机器数的三种解释]]
>     - @[[ca-asgn#1-1-6. 8 位补码的表示范围]]

###### 编码间转换:

真值及各种编码方式间的互化

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.94](attachment/CA_LQQ_PPT_Binder.pdf#page=94)

<img src="attachment/7f21392a2c92b9ea40c16248d136610a.png" width="615" alt="">

除了有如 `100B`(原) $\leftrightarrow$ `000B`(补) 之类的"负零"的对应关系，且如 `100B`(补) 最小数无对应原码，其他转换满足：

- 负数原码有效位变反加一得补码
- 负数补码变反加一得原码

*注意事项*：

> [!WARNING]
> - 别几把给**正数**也变反加一了
> - 注意要求的**位数**
> - 注意位数扩展**对反码及补码**的影响(不是全部高位填零)

###### 移码（增码）(NOTSEEN):

常用于表示定点整数，比如浮点数的阶码

真值 $X$ 的含一位符号位的 $(m+1)$ 位移码:

$$ X_{移}=2^{m}+X $$

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.96](attachment/CA_LQQ_PPT_Binder.pdf#page=96)

<img src="attachment/fcc6d1dfe152e4968520c372b028889a.png" width="365" alt="">

- 最高位符号位：$+1\;-0$ （与其他编码相反）
- 尾数与补码相同
- 随真值增大而增大，便于直观比较

> **也见**: 会在考 IEEE754 时使用 @[[#IEEE754]]

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

### 机器数编码 - 定点数与浮点数的表示

#### 定点数与浮点数的概念

###### 定点数:

> **AoOPT**: [CA_LQQ_PPT_Binder, p.99](attachment/CA_LQQ_PPT_Binder.pdf#page=99)

定点数采用了**人为规定**的方式定义：

- 定点数：小数点位置固定不变的数
- **定点整数**：小数点隐含在最低位后面
- **定点小数**：（带符号时）小数点隐含在符号位后面

也就是对同一段二进制数的解读方式不同

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.102](attachment/CA_LQQ_PPT_Binder.pdf#page=102)

<img src="attachment/e978cb0da6f47ed24ca67b4c984dd8a7.png" width="475" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4c993243ab9a8caf -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#1-1-2. 5 位定点小数的补码还原]]
>     - @[[ca-asgn#1-1-5. 全 1 机器数的三种解释]]
>     - @[[ca-asgn#1-1-7. 定点数的小数点位置]]

###### 浮点数 - 浮点数的机器格式:

> **RefOPT**: [CA_LQQ_PPT_Binder, p.103](attachment/CA_LQQ_PPT_Binder.pdf#page=103)

*浮点数公式*：

概念与符号定义为：

- $N$: 真值
- $E$: **阶码**：带符号补码或移码定点整数，指明小数点位置；决定浮点数的**表示范围**
- $\mathrm{R}$: 阶码的底
- $\mathrm{R}^{E}$: 比例因子
- $\mathrm{M}$: **尾数**：带符号补码或移码定点小数，给出有效值位数；决定浮点数的**精度**
- 阶符：阶码的符号
- 数符：整个数的符号位

这个公式

$$ N=\pm \,\mathrm{R}^{E}\times \mathrm{M} $$

实际上指：“为了完成尾数规格化，现将小数点移动到符合规格化所规定的位置（得到 $\mathrm{M}$），再通过乘上一个东西保持值不变(移动 $E$ 位小数点相当于乘上 $E$ 次幂的基数 $\mathrm{R}$，也即 $\mathrm{R}^{E}\times$)”

这是通用的浮点数格式，而对于某种特定浮点格式(如[[#IEEE754 标准浮点格式:|IEEE754]])，$\mathrm{R}$ 固定不变且隐含约定，一般选择与尾数 $\mathrm{M}$ 的基数相同

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.104](attachment/CA_LQQ_PPT_Binder.pdf#page=104)

<img src="attachment/5ba7d022202d00653a50ce524f6a3a9e.png" width="431" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:57376142fa28b37a -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#1-1-8. 阶码位数与表示范围]]
>     - @[[ca-asgn#1-1-9. 尾数位数与精度]]

###### 浮点数 - R=2 的尾数规格化:

> **Ref**: [CA_LQQ_PPT_Binder, p.105](attachment/CA_LQQ_PPT_Binder.pdf#page=105)  

*规格化的特点*：

- **原码**尾数**最高位为 ${1}$** (形式化的要求：$1/2≤\vert M \vert＜1$)
- **补码**尾数最高位与**符号位相反** (形式化的要求：$1/2≤M＜1$, $-1≤M＜-1/2$)
- **特例**:  
  $-1 / 2=(1.1)_{补}$，对于补码来说，不满足最高位与符号位相反的要求，**不是一个规格化的尾数**，需要**算术左移**并把阶码减一

*补充*：

- 移动小数点直到满足上述要求，移动小数点**左加右减**
- 注意二进制串的**顺序** `E S M`，与 [[#IEEE754 标准浮点格式:]] 不同
- 需要注意**位数要求**

<u>例题</u>:

> **Ao**(图像): @[CA_LQQ_PPT_Binder, p.106](attachment/CA_LQQ_PPT_Binder.pdf#page=106)

<img src="attachment/3cfe0272fba3577bfb6457ccd40c727c.png" width="642" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:3c80a72e712dac7e -->
>
> - **See also**: @[[#何移位:]]
> - **Further reading**: @[[#IEEE754 尾数规格化:]]
> - **See also**(UD): @[[#十进制真值到 IEEE754 浮点数格式:]]

#### IEEE754

###### IEEE754 标准浮点格式:

- **短浮点数**(单精度浮点数, 短实数)：${32}$ 位
- **长浮点数**(双精度浮点数, 长实数)：${64}$ 位
- 临时浮点数(扩展精度浮点数, 临时实数)：${80}$ 位

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.108](attachment/CA_LQQ_PPT_Binder.pdf#page=108)

<img src="attachment/834f219886d88e510bace1dd16d94e25.png" width="574" alt="">

（图中 "+1" 表示还有一个隐含位，见课件 @[CA_LQQ_PPT_Binder, p.110](attachment/CA_LQQ_PPT_Binder.pdf#page=110)）

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.107](attachment/CA_LQQ_PPT_Binder.pdf#page=107)

<img src="attachment/d0b7b5e097a198df62fefca1bb0456a0.png" width="554" alt="">

<u>例</u>：${32}$ 位浮点数

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.109](attachment/CA_LQQ_PPT_Binder.pdf#page=109)

<img src="attachment/97fcf83877a71d980a6e939825afe24c.png" width="552" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:6a198a1bfa9c03f2 -->
>
> - **See also**(UD):
>     - @[[#浮点数 - 浮点数的机器格式:]]
>     - @[[#浮点数 - R=2 的尾数规格化:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
> - **Further reading**:
>     - @[[#十进制真值到 IEEE754 浮点数格式:]]
>     - @[[#IEEE754 浮点数格式到十进制真值:]]

###### IEEE754 尾数规格化:

> **前置**: [[#浮点数 - R=2 的尾数规格化:]]

前置知识点中给出了原码和补码的尾数规格化方法，IEEE754 尾数规格化按照**原码**的尾数规格化进行（小数点放在最高位 1 的后面, $0\leqslant \left\vert { 小数部分 } \right\vert<1$），此时最高位隐藏，在机器中不占位（肯定是${1}$）

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.110](attachment/CA_LQQ_PPT_Binder.pdf#page=110)

<img src="attachment/7b33bf0125525739b86a0b035bbeb3cf.png" width="452" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:18c280fe1527c75b -->
>
> - **See also**(UD):
>     - @[[#十进制真值到 IEEE754 浮点数格式:]]
>     - @[[#知识点索引:]]

###### 十进制真值到 IEEE754 浮点数格式:

> **前置**: [[#IEEE754 标准浮点格式:|IEEE754 标准浮点格式]]: 需要知道阶码到底是几位

*流程*：

1. 转**二进制**
   $$ X_{10}=X_{2} $$
2. **[[#IEEE754 尾数规格化:|IEEE754 尾数规格化]]**： 移动 $E$ 位使小数点落在最高位 ${1}$ 的后面
   $$ X_{2}=\pm \,1.\mathrm{M}\times2^{E} $$
3. **转阶码**：
   $$E_{移}=(偏置值+E_{真值})_{10}$$
	- 短浮点数：$E=127\mathrm{D}=+0111\;1111\mathrm{B}$(${8}$ 位)
	- 长浮点数：$E=1023\mathrm{D}=+111\;1111\;1111\mathrm{B}$(${11}$ 位)

   实际上，手算时是把值拆开：
   $$E_{移}=(偏置值+E_{真值})_{10}=(128+\delta )_{2}$$
   这样就能直接写成 $1000\;0000\mathrm{B}+(\delta)_{2}$ 好算
4. 判断**符号位**、尾数**补零**、**写出浮点数代码**
   $$ 符号位\;E_{移}\;\mathrm{M} $$
5. 拼成最终结果并**转换成十六进制**
   $$ xxxxxxxx \text{B}=yy\text{H}$$

*注意事项*：

> [!WARNING] IEEE754 浮点数转换注意事项
> - 小数点移动方向与阶码正负：**左正右负**
> - **`S E M`**: 注意排列顺序与 [[#浮点数 - R=2 的尾数规格化:]] 不同，不要把阶码和尾数位置搞反了
> - 如果题目要求转换，不要忘记**转成十六进制**
> - 转十六进制时不要忘记**把符号位算进去**，从最高位开始四个数一组转
> - 注意[[#十进制转换:]]的易错点（**拼接顺序**）
> - 注意二进制数第一位的权为 $2^{0}=1$

<u>例题</u>:

> **SHL**: [CA_LQQ_PPT_Binder, p.111](attachment/CA_LQQ_PPT_Binder.pdf#page=111)

> __*Back to*__... <!-- omn@backlinks:v2:dfd03c3ec50c7d18 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#1-1-10. 负数的 IEEE 754 单精度表示]]

###### IEEE754 浮点数格式到十进制真值:

> **前置**: [[#IEEE754 标准浮点格式:|IEEE754 标准浮点格式]]：几位阶码

*单精度浮点数*：

- **第一位**为符号位 $S$
- 往下数**八位**阶码 $E$
- 后面都是尾数 $M$

   $$ (-1)^{\mathrm{S}}\times1.\mathrm{M}\times 2^{E-127} $$

*双精度浮点数*：

- **第一位**为符号位 $S$
- 往下数**十一位**阶码 $E$
- 后面都是尾数 $M$

   $$ (-1)^{\mathrm{S}}\times1.\mathrm{M}\times 2^{E-1023} $$

<u>例题</u>:

> **另见**: [CA_LQQ_PPT_Binder, p.116](attachment/CA_LQQ_PPT_Binder.pdf#page=116) 

###### 字符型编码 - ACSII 码(NOTSEEN):

> **To**:  @[CA_LQQ_PPT_Binder, p.118](attachment/CA_LQQ_PPT_Binder.pdf#page=118) 

大概率不会考

---

## 第三章 CPU

*概念*：

- **[[#指令系统]]**
- **[[#总体设计]]**
- **[[#控制逻辑]]**
- **[[#算术逻辑]]**
- [[#MIPS32 架构(NOUSE)]]
- [[#流水线(NOUSE)]]

### 指令系统

*概念*：

- **[[#指令格式]]**
- **[[#寻址方式]]**
- **[[#指令类型]]**

#### 指令格式

*概念*：

- 指令 @[CA_LQQ_PPT_Binder, p.130](attachment/CA_LQQ_PPT_Binder.pdf#page=130)
- 指令字长: 存储一条指令占用的二进制位数
- 操作码 @[CA_LQQ_PPT_Binder, p.133](attachment/CA_LQQ_PPT_Binder.pdf#page=133)
- 扩展操作码 @[[#扩展操作码:]] 
- 地址码 @[CA_LQQ_PPT_Binder, p.136](attachment/CA_LQQ_PPT_Binder.pdf#page=136)
- 操作数
- **隐地址**：事先约定，指令中不必给出的地址
- <u>地址结构</u>: @[[#地址结构]]
	- 四地址指令 @[CA_LQQ_PPT_Binder, p.137](attachment/CA_LQQ_PPT_Binder.pdf#page=137)
	- 三地址指令 @[CA_LQQ_PPT_Binder, p.138](attachment/CA_LQQ_PPT_Binder.pdf#page=138)
	- 二地址指令 @[CA_LQQ_PPT_Binder, p.139](attachment/CA_LQQ_PPT_Binder.pdf#page=139)
	- 一地址指令 @[CA_LQQ_PPT_Binder, p.140-141](attachment/CA_LQQ_PPT_Binder.pdf#page=140)
	- 零地址指令 @[CA_LQQ_PPT_Binder, p.142](attachment/CA_LQQ_PPT_Binder.pdf#page=142)

###### 扩展操作码:

在指令高位的操作码字段中预留若干种编码作为**前缀**。译码时，若识别出这样的前缀，就把紧随其后的若干位也作为操作码的一部分。

*基本思想*：利用指令中**空余的地址码字段**来扩展操作码

*“最多”指令公式*：

$$ \begin{aligned}\,\text{“最多”指令条数}=&(16-上一级指令条数)\times2^{(指令字长-之前的指令所占位数-本级指令地址码所占位数)}\\&-\text{为下一级保留的最少指令条数}\\ \,\end{aligned}$$

其中 $16$ 为常考的操作码为 ${4}$ 位的指令形式的一个地址槽能产生的最多指令，具体规定的指令地址可从题目中推测

<u>Example</u>:

> **摘录**: (MISSING:`计算机组成原理 - 纪禄平 罗克露（第五版）.pdf`)

> **摘录**(图像): @(MISSING:`计算机组成原理 - 纪禄平 罗克露（第五版）.pdf`)

<img src="attachment/9a3f5587ced48923b92637cf73752d35.png" width="652" alt="">

<u>Practice</u>: ans is ${63}$

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.143](attachment/CA_LQQ_PPT_Binder.pdf#page=143)

<img src="attachment/3dbe08142b606f8be7c92555952c598a.png" width="457" alt=""> 

$$ \begin{aligned}\,\text{单操作数指令最多条数}=&(2^{\text{双操作数操作码位数}}-\text{双操作数指令条数})\times2^{(\text{指令字长}-\text{双操作数操作码位数}-\text{单操作数地址码位数})}\\&-\text{为零操作数指令预留的最少前缀数}\\=&(2^4-15)\times2^{(16-4-6)}-1\\=&(16-15)\times64-1=63\text{ 条}\end{aligned}$$

本题还要求有**零操作数指令**，故须从 $64$ 种中留出 $1$ 种作为继续扩展的前缀。

> __*Back to*__... <!-- omn@backlinks:v2:dd91db043d61bbcd -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#2-1-10. 扩展操作码]]
>     - @[[ca-asgn#2-3-2. 扩展操作码的指令条数]]

###### 地址结构:

> **摘录**: [CA_LQQ_PPT_Binder, p.137](attachment/CA_LQQ_PPT_Binder.pdf#page=137)

不同的地址结构对指令的地址码的解读

*四地址*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.137](attachment/CA_LQQ_PPT_Binder.pdf#page=137)

<img src="attachment/ea42ba6a4611ca1335bd7534dc990185.png" width="453" alt=""> 

*三地址*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.138](attachment/CA_LQQ_PPT_Binder.pdf#page=138)

<img src="attachment/235a109f23d6906e9643082fa44ac753.png" width="453" alt="">

*二地址*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.139](attachment/CA_LQQ_PPT_Binder.pdf#page=139)

<img src="attachment/867ef1b31db2ae248bc27a3dd6417710.png" width="462" alt="">

*一地址*：

隐含约定目的地:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.140](attachment/CA_LQQ_PPT_Binder.pdf#page=140)

<img src="attachment/8afcec6acd99564e0980b3fc2e8c45f3.png" width="441" alt="">

只有目的操作数:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.141](attachment/CA_LQQ_PPT_Binder.pdf#page=141)

<img src="attachment/a05698c30d735d4be6e97dc105d5e9d6.png" width="440" alt="">

*零地址*：一般为特殊控制指令

零地址的指令一般可采取**堆栈寻址**的寻址方式

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.142](attachment/CA_LQQ_PPT_Binder.pdf#page=142)

<img src="attachment/09c781829c9340e0a048fb393bc78d2b.png" width="439" alt="">

> **也见**: [[#模型机的指令系统]] : 真正要背的 

- sp/ 直接寻址的**无条件转移指令**的功能是将指令中的地址送入 **PC** 中

*地址与操作数*：

- ! 地址的数量并不限定操作数的数量，如使用**隐地址**则一个一地址指令可以操作双操作数

> __*Back to*__... <!-- omn@backlinks:v2:17330692c67146f7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#2-1-1. 指令的地址结构]]
>     - @[[ca-asgn#2-1-2. 隐地址]]
>     - @[[ca-asgn#2-1-9. 零地址指令的隐含操作数]]
>     - @[[ca-asgn#2-2-1. 一地址指令的操作数个数]]

#### 寻址方式

本章的重点在于弄清**操作数的位置**，不同的寻址方式会通过操作一堆指针及指针的指针来间接给出操作数

*概念*：

- <u>寻址相关记号</u>：
	- `; ` 记号：汇编的注释 "`MOV R1, R2 ; hello world`"
	- `(X)` 记号：表示取地址 `X` 所存的值
	- `[X]` 记号：表示 `X` 是一个寄存器 "`MOV R1, [R2]`"
	- `@(R)` 记号：后续的[[#模型机的指令系统]]使用的“双间址”记号，表示从寄存器 `R` 中取出存放在主存的地址的单元本身的地址
- 立即寻址 @[CA_LQQ_PPT_Binder, p.148](attachment/CA_LQQ_PPT_Binder.pdf#page=148)
- **直接寻址**
	- 主存直接寻址 `M` @[CA_LQQ_PPT_Binder, p.149](attachment/CA_LQQ_PPT_Binder.pdf#page=149)
	- 寄存器直接寻址 `R` @[CA_LQQ_PPT_Binder, p.152](attachment/CA_LQQ_PPT_Binder.pdf#page=152)
- **间接寻址** @[CA_LQQ_PPT_Binder, p.157](attachment/CA_LQQ_PPT_Binder.pdf#page=157)
	- 主存间接寻址 `(M)` @[CA_LQQ_PPT_Binder, p.158](attachment/CA_LQQ_PPT_Binder.pdf#page=158)
	- 寄存器间接寻址 `(R)` @[CA_LQQ_PPT_Binder, p.160](attachment/CA_LQQ_PPT_Binder.pdf#page=160)
	- 自增型寄存器间址 `(Ri)+` @[CA_LQQ_PPT_Binder, p.162](attachment/CA_LQQ_PPT_Binder.pdf#page=162)
	- 自减型寄存器间址 `-(Ri)` @[CA_LQQ_PPT_Binder, p.164](attachment/CA_LQQ_PPT_Binder.pdf#page=164)
	- **堆栈寻址** `(SP)+`, `-(SP)` @[[#堆栈寻址:]] @[CA_LQQ_PPT_Binder, p.167](attachment/CA_LQQ_PPT_Binder.pdf#page=167)
- 变址方式 `X(R)`
	- **变址寻址** @[[#变址与基址:]] @[CA_LQQ_PPT_Binder, p.173](attachment/CA_LQQ_PPT_Binder.pdf#page=173)
	- **基址寻址** @[[#变址与基址:]] @[CA_LQQ_PPT_Binder, p.177](attachment/CA_LQQ_PPT_Binder.pdf#page=177)
	- 基址加变址方式 @[CA_LQQ_PPT_Binder, p.181](attachment/CA_LQQ_PPT_Binder.pdf#page=181)
	- **相对寻址**(**浮动编址**) @[[#浮动编址:]] @[CA_LQQ_PPT_Binder, p.183](attachment/CA_LQQ_PPT_Binder.pdf#page=183)
	- 页面寻址 $\text{S}=\{\text{PC}_{\text{H}},\,\text{D}\}$ @[CA_LQQ_PPT_Binder, p.188](attachment/CA_LQQ_PPT_Binder.pdf#page=188)
- 形式地址 $\text{D}$ @[CA_LQQ_PPT_Binder, p.174](attachment/CA_LQQ_PPT_Binder.pdf#page=174)
- **访存**：从地址取主存中的内容
- “**向上生成**”：从高地址向低地址方向存放数据 @[CA_LQQ_PPT_Binder, p.166](attachment/CA_LQQ_PPT_Binder.pdf#page=166)
- 非寄存器直接寻址和立即寻址的指令所需操作数都存放在主存，其他地方都是指针（地址） @[CA_LQQ_PPT_Binder, p.191](attachment/CA_LQQ_PPT_Binder.pdf#page=191)

###### 堆栈寻址:

> **摘录**: [CA_LQQ_PPT_Binder, p.167](attachment/CA_LQQ_PPT_Binder.pdf#page=167)

这里面的栈顶指针是**指着最后一个存进去的操作数**的那种类型，不是指向下一个可用空间

- `SP` 栈顶指针的内容是是**栈顶地址**
- **自增型后增，自减型先减**：与栈的处理相关
- 栈为**向上生长**，因此和寻址方式中的“自增”，“自减”的字面义相反
  
  > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.166](attachment/CA_LQQ_PPT_Binder.pdf#page=166)

  <img src="attachment/b42fbb1240a7e8c70736cb7c04251dfb.png" width="371" alt="">
  
- **压栈操作**是 SP 作间址寄存器的**自减型**寄存器间址
  
  > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.169](attachment/CA_LQQ_PPT_Binder.pdf#page=169)

  <img src="attachment/6bf03d6c8e45c2ad6ac71a9fc96af0ac.png" width="379" alt="">
  
- **出栈操作**是 SP 作间址寄存器的**自增型**寄存器间址

  > **摘录**(图像): @[CA_LQQ_PPT_Binder, p.170](attachment/CA_LQQ_PPT_Binder.pdf#page=170)

  <img src="attachment/e4fd2601c74fa6c2a917870208b7a5cf.png" width="313" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:9417799ff9c8b3d8 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#2-1-3. 堆栈指针 SP]]
>     - @[[ca-asgn#2-1-9. 零地址指令的隐含操作数]]
>     - @[[ca-asgn#2-2-3. 堆栈的存取次序]]
>     - @[[ca-asgn#2-5-1. POP R0 出栈]]
>     - @[[ca-asgn#2-5-2. PUSH R0 压栈]]
>     - @[[ca-asgn#3-1-10. 按字编址的压栈操作]]

###### 变址与基址:

> **摘录**: [CA_LQQ_PPT_Binder, p.173](attachment/CA_LQQ_PPT_Binder.pdf#page=173)

*变址寻址的思想*：

位移量作为基准地址，而变址寄存器提供修改量进行存储空间寻址；通过计算得到有效地址，使地址表示灵活可变

*通用寻址公式*：

$$ \text{S}=((\text{R}_{\text{x}})+\text{D}) $$

*变址与基址的比较*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.180](attachment/CA_LQQ_PPT_Binder.pdf#page=180)

<img src="attachment/c3758854b3c5f4400d49e90177f75bdf.png" width="475" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:1c68a3e3a4e549fd -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#2-1-11. 变址寻址的基准量和修改量]]
>     - @[[ca-asgn#2-2-8. 变址和基址的应用]]
>     - @[[ca-asgn#2-4-3. 变址寄存器 R2]]

###### 浮动编址:

> **前置**: [[#数据通路宽度的影响:|数据通路宽度的影响]]：“**按字/字节编址**”的含义

**PC作为基址寄存器**的基址寻址的特例

*寻址公式*：

$$ \text{S}=((\text{PC})_{\text{next}}+\text{D}) $$

- ! $\text{PC}_{\text{next}}$ 的值需要根据题意确定：如按**字节**编址时，$\text{PC}_{\text{next}}=\text{PC}+\dfrac{\text{指令字长}}{8}$，而要是题目说了按**字**编址则是**除 ${16}$** 

> **后续**: 为何是 $\text{PC}_{\text{next}}$ 见[[#指令流程与操作时间表]]中的指令流程：`FT0`: $\mathrm{PC}+1\rightarrow \mathrm{PC}$ （这里的 “+1” 代表的是“跳到下一条指令”）

<u>示例</u>:

- [CA_LQQ_PPT_Binder, p.185](attachment/CA_LQQ_PPT_Binder.pdf#page=185): 正偏移
- [CA_LQQ_PPT_Binder, p.186](attachment/CA_LQQ_PPT_Binder.pdf#page=186): 负偏移、溢出

> __*Back to*__... <!-- omn@backlinks:v2:019b04569fcf4e94 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#2-4-4. 相对寻址与负位移]]
>     - @[[ca-asgn#5-1-20. 中断返回后的 PC]]

###### 寻址方式总结:

> **REC**: [CA_LQQ_PPT_Binder, p.192](attachment/CA_LQQ_PPT_Binder.pdf#page=192)

> **也见**: [[#模型机的指令系统]]: 模型机中的寻址方式

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 减少指令“地址”:

<u>考点</u>：以下两种方式均减少了指令长度，需要一一对应

- **减少指令中地址数目**：采用**隐地址**
- **减少地址码的位数**：采用**寄存器型**寻址

> __*Back to*__... <!-- omn@backlinks:v2:e48dfcbcdb461469 -->
>
> - **See also**(UD):
>     - @[[ca-asgn#2-1-7. 减少显式地址数]]
>     - @[[ca-asgn#2-1-8. 缩短地址字段]]
>     - @[[ca-asgn#2-2-2. 直接寻址与地址码长度]]
>     - @[[ca-asgn#2-2-6. 地址个数和地址位数]]

#### 指令类型

*概念*：

- <u>指令分类</u> @[CA_LQQ_PPT_Binder, p.196](attachment/CA_LQQ_PPT_Binder.pdf#page=196)
	- <u>按操作数个数</u>:
		- 双操作数指令
		- 单操作数指令
		- ... 
	- <u>按操作数位置</u>：
		- RR型（寄存器—寄存器型）
		- RS型（寄存器—存储器型）
		- RX型（寄存器—变址型）
		- SI型（存储器—立即数型）
		- ...
	- <u>按指令功能</u>：
		- 传送指令
		- 输入/输出（I/O）
		- 指令运算指令(算术运算\逻辑运算指令)
		- 程序控制类指令
		- 处理机控制类指令等
- 传送类指令
	- 一般传送类指令
	- 堆栈指令
	- 数据交换指令
- I/O指令
	- 外围设备编址
	- 指令设置

###### I/O指令:

> **Ao**: 建议读一下PPT原文，有些考的比较细 @[CA_LQQ_PPT_Binder, p.200](attachment/CA_LQQ_PPT_Binder.pdf#page=200)

- I/O 指令是**广义的传送类指令**，传送的一方为 I/O 设备，其中一个操作数来自外设
- **单独编址**：
	- 存储器与I/O端口**地址分离**
	- 必须有**专门I/O指令**，CPU 以此区分访问的地址是存储器还是 I/O 接口
- **统一编址**：
	- **通用的数据传送指令**（**隐式**I/O指令）
	- 接口中的有关**寄存器**各占一个地址码
	- 统一编址时则 CPU 根据**地址码**区分一条传送指令访问的是存储器还是 I/O 接口

> __*Back to*__... <!-- omn@backlinks:v2:fa7ba915111dec20 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#2-1-4. 隐式 I/O 指令]]
>     - @[[ca-asgn#2-1-5. I/O 操作的地址表示]]
>     - @[[ca-asgn#2-1-6. 统一编址的分配单位]]
>     - @[[ca-asgn#2-2-5. 独立编址下区分主存与外设]]
>     - @[[ca-asgn#2-2-9. I/O 指令与传送指令]]
>     - @[[ca-asgn#2-2-10. 专用 I/O 指令与外设编址]]
>     - @[[ca-asgn#2-3-1. 外设编址方式]]

### 总体设计

#### 模型机的指令系统

*概念*：

- <u>指令格式</u>：@[CA_LQQ_PPT_Binder, p.214](attachment/CA_LQQ_PPT_Binder.pdf#page=214)
	- 双操作数指令
	- 单操作数指令
	- 转移指令 `MOV`
- **按字编址**、**按字节编制** @[[#容量单位与编址方式:]]
- 寻址规定 @[CA_LQQ_PPT_Binder, p.216](attachment/CA_LQQ_PPT_Binder.pdf#page=216)
- 寻址方式记号 @[CA_LQQ_PPT_Binder, p.219](attachment/CA_LQQ_PPT_Binder.pdf#page=219) @[[#寻址方式]]
- <u>操作指令记号</u> @[CA_LQQ_PPT_Binder, p.221](attachment/CA_LQQ_PPT_Binder.pdf#page=221)
	- 传送类指令 ${1}$ 种：$\text{MOV}$
	- 双操作数指令 ${5}$ 种：$\text{ADD},\;\text{SUB},\dots$
	- 单操作数指令 ${6}$ 种：$\text{COM},\dots$
	- 程序控制类指令 ${3}$ 种：$\text{JMP, RST, JSR}$

#### 模型机的CPU组成

模型机的CPU由五个模块组成

- 寄存器
- 运算器
- 控制逻辑
- 总线
- 时序系统

*概念*：

- **寄存器**:
	- <u>数据类</u>:
		- **通用寄存器** GPR `R0`,`R1`,`R2`,`R3`
		- **暂存器** `C`,`D`
	- <u>程序控制类</u>:
		- **`SP`**: 栈顶指针，**在汇编语言中可见**的寄存器
		- **`IR`**
		- **`PC`**: 程序计数器，**在汇编语言中可见**的寄存器
		- **`PSW`**: [CA_LQQ_PPT_Binder, p.226](attachment/CA_LQQ_PPT_Binder.pdf#page=226): 
			- 包括自动生成的**特征位**（根据运行结果置位）和可编程设置的**控制位**（由程序置位）
			- 程序判断运算结果是否发生了溢出是通过判断 PSW 中的**溢出标志**进行的
	- <u>主存接口类</u>: [CA_LQQ_PPT_Binder, p.227](attachment/CA_LQQ_PPT_Binder.pdf#page=227)
		- **`MAR`**
		- **`MDR`**：异步读，同步写
- **运算器**：
	- **输入选择器** `A`, `B`
	- **ALU**: 带暂存器的 ALU ，模型机采用双向内部总线及**独立寄存器结构**，则 ALU 输入选择必须采用**暂存器** @[CA_LQQ_PPT_Binder, p.282](attachment/CA_LQQ_PPT_Binder.pdf#page=282)
	- **移位器**
- **控制逻辑**(@Fre:[[#控制逻辑]])
	- 组合逻辑控制器
	- 微程序控制器
- **总线**
	- CPU内总线
		- 单向、分离寄存器结构 @[CA_LQQ_PPT_Binder, p.232](attachment/CA_LQQ_PPT_Binder.pdf#page=232)
		- 双向内部总线及独立寄存器结构 @[CA_LQQ_PPT_Binder, p.282](attachment/CA_LQQ_PPT_Binder.pdf#page=282):
	- 系统总线
		- **地址总线** `AB`
		- **数据总线** `DB`
		- **控制总线** `CB`
- **时序系统** @[[#模型机的时序控制方式]]

其中运算器的结构为

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.229](attachment/CA_LQQ_PPT_Binder.pdf#page=229)

<img src="attachment/e00ce67033b2ac7fdd3d0e45781a2fcd.png" width="181" alt="">

控制逻辑的结构为

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.231](attachment/CA_LQQ_PPT_Binder.pdf#page=231)

<img src="attachment/699a46d55651572a6b6b3be3481798a8.png" width="201" alt="">

*模块连接*：见[[#模型机数据通路框图:|模型机数据通路框图]]

#### 模型机CPU的数据通路结构

###### 模型机数据通路框图:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.236](attachment/CA_LQQ_PPT_Binder.pdf#page=236)

<img src="attachment/ed0b0b0b80863fe83182bc37ea61fe55.png" width="652" alt="">

<u>考点</u>: **默写这张图**

注意一下与各个系统总线都是连的哪些东西和**箭头的方向**

> __*Back to*__... <!-- omn@backlinks:v2:37afb84f260ece28 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-19. 主存读数送通用寄存器]]
>     - @[[ca-asgn#3-1-20. 取指时使用的总线]]
>     - @[[ca-asgn#3-3-2. 寄存器传送经过 ALU]]
>     - @[[ca-asgn#3-3-12. 独立寄存器与 ALU 选数]]
>     - @[[ca-asgn#3-5-1. 模型机寄存器级数据通路]]
>     - @[[ca-asgn#4-1-12. 主存与系统总线]]
>     - @[[ca-asgn#5-2-1. 系统总线的组成]]

###### 各类信息传递路径:

> **To**: 各种模型机中用到的寻址方式对应的数据传递路径 @[CA_LQQ_PPT_Binder, p.237](attachment/CA_LQQ_PPT_Binder.pdf#page=237)

> **也见**: RTL 指令流程和微命令序列 @[[#指令流程与操作时间表]] 

> __*Back to*__... <!-- omn@backlinks:v2:0766e229111d5e58 -->
>
> - **See also**(UD):
>     - @[[#各指令符号:]]
>     - @[[#提纲对应:]]

###### 数据通路宽度的影响:

> **前置**:
> 
> - [[#容量单位与编址方式:|存储器常用容量单位]]: 1MB=$2^{？}$B
> - [[#寻址方式]]: 间接寻址与直接寻址？
> - [[#模型机的指令系统]]：模型及的寻址方式？
> - [[#模型机的CPU组成]]：CPU 的数据通路框图？

*与数据传送相关的概念*：

- **按X编址**：若无明确说明，“**字节**”为 ${8}$ 位，两个字节称一“**字**”，一字长 ${16}$ 位，“按**字**编址”指将存储器拆分成一个个“字”，每个“字”有自己的地址，则一个地址 ${16}$ 位；而“按**字节**编址”则是将存储器拆分成一个个“字节”，每个“字节”有自己的地址，则一个地址 ${8}$ 位
- **数据通路宽度**：指数据通路中**一次能够并行传送的数据位数**
- **系统总线位数**：这条数据通路的宽度，常见是用于传送数据的**数据总线(DB)的宽度为XX位**

*数据通路宽度对访存的影响*：

若主存按字编址，**数据总线**宽度小于一“字”的宽度，则对于间接寻址和主存直接寻址，一次无法将整个“字”的数据取回，需要分次取回会**增加访存次数**；同样对于地址总线，如果间址方式的地址无法一次直接打入地址总线，需要分次打入会增加一条指令中某些工作周期的时钟周期数

#Pending 具体如何延长？

<u>例题</u>:

```txt
某存储器容量 16MB，按字编址，要访问存储器全地址空间，不考虑地址复用的情况，最少需地址线多少根？
```

1. **总容量按字节计数**：16MB=$2^{20+4}$B
2. 按字编址的字数即为**地址数**，一字为 2B，所以是 $\dfrac{2^{24}}{2}=2^{23}$ 个不同地址
3. $n$ 个地址线可以产生 $2^{n}$ 个不同地址，所以需要地址线 ${23}$ 根

也就是说一个按字编址的 ${16}$ 位机离存储 16MB 的数据还差了 ${7}$ 根地址线（${7}$ 个以 ${2}$ 为基的量级）

> __*Back to*__... <!-- omn@backlinks:v2:506117bf2d77df1b -->
>
> - **Further reading**: @[[#浮动编址:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#2-3-3. 两种间址的访存次数]]
>     - @[[ca-asgn#2-3-4. 按字编址的地址线数]]
>     - @[[ca-asgn#3-2-15. 数据通路宽度的定义]]

#### 模型机的时序控制方式

###### 同步控制:

> **RefOPT**:
> [CA_LQQ_PPT_Binder, p.255](attachment/CA_LQQ_PPT_Binder.pdf#page=255)

*时间分配特征*:

- 时钟周期**长度固定**
- 每个时钟周期完成一步操作
- 采用同步控制的目的是为了**简化时序**

*特点*：时序关系比较**简单**，时间安排上可能不经济

*使用场景*：在**CPU内部**或设备内部一般使用同步控制，一般由CPU提供统一时序信号控制部件间信息传送

> __*Back to*__... <!-- omn@backlinks:v2:1c3e52b13d9b67b6 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-1. 同步控制的时钟周期]]
>     - @[[ca-asgn#3-1-17. 采用同步控制的目的]]
>     - @[[ca-asgn#3-3-8. 同步控制与指令耗时]]
>     - @[[ca-asgn#3-3-15. CPU 内部的控制方式]]

###### 异步控制:

> **AoOPT**: [CA_LQQ_PPT_Binder, p.258](attachment/CA_LQQ_PPT_Binder.pdf#page=258)

*时间分配特征*：

- 各项操作根据需要划分时间，**没有统一节拍划分和同步定时**
- 存在一些**应答**关系：异步传送方式中，部件间的信息传送就采用**应答的方式**

*特点*：

- 能提高时间利用率
- 相对同步控制更为**复杂**

*使用场景*：

- 对连接CPU、主存、外设的**系统总线**多采用异步控制
- 同步扩展方式：以同步思想为基础，引入异步应答关系

> __*Back to*__... <!-- omn@backlinks:v2:f50291e7c98c429b -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-5. 采用异步控制的目的]]
>     - @[[ca-asgn#3-1-11. 异步控制的硬件代价]]
>     - @[[ca-asgn#3-1-16. 异步控制的典型应用]]
>     - @[[ca-asgn#3-2-2. 异步传送的联络方式]]

### 控制逻辑

#### 三级时序系统

*时序图*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.316](attachment/CA_LQQ_PPT_Binder.pdf#page=316)

<img src="attachment/932a74c834143e914c8423c8ba0f41c2.png" width="591" alt="">

*三级时序结构*：[CA_LQQ_PPT_Binder, p.317](attachment/CA_LQQ_PPT_Binder.pdf#page=317)

- **工作周期**（机器周期）
- **时钟周期**（节拍）
- **工作脉冲**（定时脉冲）

所有工作周期加一起，即一条指令的执行时间叫做**指令周期**

> **也见**: "总线周期" @[[#总线]]

*三级时序波形图*：[CA_LQQ_PPT_Binder, p.328](attachment/CA_LQQ_PPT_Binder.pdf#page=328)

###### 工作周期:

> **另见**:
> [CA_LQQ_PPT_Binder, p.318](attachment/CA_LQQ_PPT_Binder.pdf#page=318)

- <u>正常执行工作周期</u>:
	- **取值周期** `FT` @[[#取指周期 FT0:]]
	- **源周期** `ST` @[[#源周期 ST:]]
	- **目的周期** `DT` @[[#目的周期 DT:]]
	- **执行周期** `ET` @[[#执行周期 ET:]]
- <u>I/O 传送控制工作周期</u>:
	- **中断周期** `IT` @[[#中断周期 IT:]]
	- **DMA周期** `DMAT` @[CA_LQQ_PPT_Binder, p.664](attachment/CA_LQQ_PPT_Binder.pdf#page=664)

*工作周期转换示意图*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.321](attachment/CA_LQQ_PPT_Binder.pdf#page=321)

<img src="attachment/b5a011600299b1091e94202619e2a8c8.png" width="599" alt="">

- ! **执行周期结束后，不一定会进入取指周期**，需要看是否有 DMAT 和 IT

*工作周期切换*: 模型机中为了标明当前指令位于哪一个工作周期，需要在CPU内部设置相应的**工作周期触发器**

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.322](attachment/CA_LQQ_PPT_Binder.pdf#page=322)

<img src="attachment/59b098470ea65dc1a61ff24c962790f3.png" width="464" alt="">

CPU 依据时序系统中的**时间标志**来判断从数据总线上获取的信息是指令还是数据

> __*Back to*__... <!-- omn@backlinks:v2:aad5093ab73fd459 -->
>
> - **See also**(UD):
>     - @[[#执行周期 ET:]]
>     - @[[#微命令序列:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-15. 取指周期的进入条件]]
>     - @[[ca-asgn#3-1-18. 工作周期的标志]]
>     - @[[ca-asgn#3-1-25. 区分指令和数据的依据]]
>     - @[[ca-asgn#3-2-9. 正常指令的工作周期]]

###### 时钟周期:

- 模型机以一次**访存时间**作为时钟周期长度
- 时钟周期计数器 $T$: 在一个工作周期内为节拍计数 [CA_LQQ_PPT_Binder, p.325](attachment/CA_LQQ_PPT_Binder.pdf#page=325)

*可选操作*：仅执行其中**一个**

- 读主存： $\mathrm{M}\rightarrow \mathrm{R}_{i}$
- 内部数据通路传送 $\mathrm{R}_{i}\rightarrow \mathrm{R}_{j}$
- 写主存： $\mathrm{MDR}\xlongrightarrow{\mathrm{DB}}\mathrm{M}$

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 工作脉冲:

> **另见**: [CA_LQQ_PPT_Binder, p.326](attachment/CA_LQQ_PPT_Binder.pdf#page=326)

每个时钟周期末尾设置一个工作脉冲 $P$ 作为各种**同步脉冲**的来源，而同步定时脉冲控制如打入寄存器、时序切换等定时操作

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.326](attachment/CA_LQQ_PPT_Binder.pdf#page=326)

<img src="attachment/f7c7fcfaaf16fb01269d67556b656cb9.png" width="524" alt="">

工作脉冲才是真正意义上的CLK脉冲，其他都可以看做这个脉冲被计数器分频后的上层结构

> __*Back to*__... <!-- omn@backlinks:v2:f2347e4263b728ee -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-3-5. 脉冲型微命令的用途]]

###### 时序系统相关问题:

> **前置**: [[#指令流程与操作时间表]]

*指令类型与寻址方式对工作周期的影响*：

- **同一指令类型不同寻址方式**对应不同的时序：
	- 是否是间址决定是否需要先取回操作数来决定是否经过 ST 或 DT，进而决定**机器周期的数量**
	- 不同的寻址方式决定取回操作数需要的访存次数，进而决定**一个机器周期所需的时钟周期数**
- **同一寻址方式使用在不同类型的指令**中会影响取操作数的指令流程（e.g., 传送类指令的目的操作数不需要取回，相比双操作指令少一个 DT 的工作周期），进而决定**一个指令周期所需的工作周期数**

*所需时钟周期数*：

> [!WARNING]
> 只有一个箭头（寄存器传送）的操作都是能在一个时钟周期内完成的，题目会考有两个箭头的操作，其中 **$\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{C}/\mathrm{D}$** 是可以在一个时钟周期内完成的， $\mathrm{XXX}\rightarrow \mathrm{MDR}\rightarrow \mathrm{M}$ 则需要拆成两步完成（原因： $\mathrm{M}\rightarrow \mathrm{MDR}$ 根据[模型机的设计](attachment/CA_LQQ_PPT_Binder.pdf#page=228)采用了**异步置入**的方式，不需要同步定时，实际上只有 $\mathrm{MDR}\rightarrow \mathrm{C}/\mathrm{D}$ 在节拍内，而后者设计为同步控制）

> __*Back to*__... <!-- omn@backlinks:v2:681841342df87192 -->
>
> - **See also**(UD):
>     - @[[#执行周期 ET:]]
>     - @[[ca-asgn#3-1-12. 一个节拍内的读写限制]]
>     - @[[ca-asgn#3-1-14. 寻址方式与源周期长度]]
>     - @[[ca-asgn#3-3-8. 同步控制与指令耗时]]
>     - @[[ca-asgn#3-5-2. ADD 的源周期与目的周期]]

#### 指令流程与操作时间表

##### 指令流程与微命令基础

###### 基础与定义:

- **指令流程**：在 RTL 上拟定各类指令的执行流程 [CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)
- **操作时间表**：指令流程中各操作所需的**微操作命令**序列，以及各种微命令的**逻辑条件**与**时间条件** [CA_LQQ_PPT_Binder, p.330](attachment/CA_LQQ_PPT_Binder.pdf#page=330)

*微命令按电信号分类*：微命令分为**电平型**和**脉冲型**

- $\text{CP}X$ 那些是**脉冲型**，用于把电平**置入**寄存器
- 其他都是**电平型**，用于提供那个被置入的**电平的值**

> __*Back to*__... <!-- omn@backlinks:v2:fe65808938b99d08 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-2-7. 微命令的信号形式]]

###### 各指令符号:

> **Ref**: [CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)

*指令流程*：

见上文[[#各类信息传递路径:|各类信息传递路径]]，但只保留寄存器符号，其余的如总线类省略:

- 可用的记号有:
	- $\mathrm{X}\pm \mathrm{Y}\rightarrow \mathrm{Z}$ : 经运算后转移
	- $\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{C}/\mathrm{D}$ : 读取主存并存到暂存器
	- $\mathrm{X}\rightarrow \mathrm{Y}$ ：直接转移
	- $\mathrm{R}_{x}-1\rightarrow \mathrm{MAR},\,\mathrm{R}_{x}$ ：`-(Rx)` 特例
- 一般操作有：
  > **X2**(img): 课件截图（原页待核，参见 @[CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)）

  <img src="attachment/7c9e9910d62765d6a2118d30d48f727e.png" width="400" alt="">

*操作时间表*：

需要记住以下三个类别的微命令记号

- **内部数据通路**：
	- ALU 输入选择：
		- AI: $\mathrm{R}_{i}\rightarrow \mathrm{A}$ , 其中 $\text{R}_{i}$ 可以是 R0、R1、R2、R3，C, D, **PC, SP**
		- BI: $\mathrm{R}_{j}\rightarrow \mathrm{A}$ , 其中 $\text{R}_{i}$ 可以是 R0、R1、R2、R3, C, D, **MDR, PSW**
	- ALU功能选择: S0，S1, S2, S3，C0(初始进位)，M(算术/逻辑运算)，可以用“传A/B”、“A+1”、“A-1” 等**记号代替**
	- 移位器功能选择：DM, SL, SR
	- 脉冲型结果分配：$\text{CP}X$, 其中 $X$ 可以是各种寄存器和暂存器 — 表示写入 $X$
- **访存**：
	- 读主存：EMAR, R, SMDR/SIR
	- 写主存：EMAR, W, EMDR(同 W)
- **时序切换**：
	- 工作周期切换： $1\rightarrow \mathrm{XT}$ , $\text{CP}XT$, 其中 $XT$ 可以是各种工作周期
	- 时钟周期切换：$\text{CPT}$

*拟定指令流程与操作时间表的流程*:

1. 先拟定 FT 的指令流程与操作时间表（固定流程）
2. 再按指令类型，对各类指令的ST、DT、ET拟定指令流程与操作时间表
3. ST、DT、ET的指令流程取决于操作数的寻址方式

> __*Back to*__... <!-- omn@backlinks:v2:31d6453627cbf2a8 -->
>
> - **See also**(UD):
>     - @[[#微命令序列:]]
>     - @[[#提纲对应:]]

##### 不同寻址方式的工作周期基础——传送类指令

###### 取指周期 FT0:

> **另见**: [CA_LQQ_PPT_Binder, p.336](attachment/CA_LQQ_PPT_Binder.pdf#page=336)

> 死记硬背

指令流程： $\mathrm{M}\rightarrow \mathrm{IR}$ , $\mathrm{PC}+1\rightarrow \mathrm{PC}$

(两边并行执行，属于同一节拍)

操作时间表：EMAR, R, SIR; $\mathrm{PC}\rightarrow \mathrm{A}$ , $\text{A}+1$, DM, CPPC

---

> **前置**: 后面的几点按照[[#模型机的指令系统]]来设计

> __*Back to*__... <!-- omn@backlinks:v2:fd3f7fb5377205cc -->
>
> - **See also**(UD):
>     - @[[#工作周期:]]
>     - @[[#微命令序列:]]
>     - @[[#提纲对应:]]

###### 源周期 ST:

> **另见**:
> [CA_LQQ_PPT_Binder, p.338](attachment/CA_LQQ_PPT_Binder.pdf#page=338)

*ST*: 根据源操作数地址 Ri 从主存取操作数并存到暂存器 C，除此之外还要完成各种寻址方式要求的其他计算操作；需要进入 ST 时标记 $\overline{\text{SR}}$

必须包含以下两个操作：

- $\mathrm{X}\rightarrow \mathrm{MAR}$ : 给出地址
- $\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{C}$ : 得到操作数

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.346](attachment/CA_LQQ_PPT_Binder.pdf#page=346)

<img src="attachment/6f0191cbc09ab263a3528bf401a32119.png" width="640" alt="">

*有关 ST1 和 ST2 的顺序*：

变址寻址 `X(R)` 、自增型双间址 `@(R)+` 和自增型间址 `I/(R)+` 中寄存器自增 $\mathrm{X}+1\rightarrow \mathrm{X}$ 和从主存取回内容 $\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{X}$ 的两个流程由于数据上没有先后依赖关系，实际可以调换顺序，但出于设计硬件电路的考量，最好要**把同类型操作放在同一时钟周期**，如果要换就要一起换，而题目考的一般都是让你说不能换，理由同上。

> __*Back to*__... <!-- omn@backlinks:v2:b0adac4c205a46c6 -->
>
> - **See also**(UD):
>     - @[[#工作周期:]]
>     - @[[#默写全周期指令流程及微命令:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-14. 寻址方式与源周期长度]]
>     - @[[ca-asgn#3-3-7. 自增型双间址的 ST1]]
>     - @[[ca-asgn#3-5-2. ADD 的源周期与目的周期]]

###### 目的周期 DT:

*DT*: 与 ST 类似，但只需要把目标操作数地址 Rj 送入 MAR，送完就截止，因为 `MOV` 需要修改主存中的操作数，后续的 ET 以此处的地址为目标地址；需要进入 DT 时标记 $\overline{\text{DR}}$

根据上面背的流程来即可，除了需要注意：

- ! @(R)+ 中绕过了暂存器直接送到 MAR ($\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{MAR}$)
- ! 使用暂存器 D
- ! 其中 $\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{MAR}$ 并不代表执行时直接是 `EMAR, R, SMDR, CPMAR`，还是要进过 ALU 那边的一条流程才能打入 MAR

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.347](attachment/CA_LQQ_PPT_Binder.pdf#page=347)

<img src="attachment/63de7127f26fd5e3eeb91ed6728671c2.png" width="644" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:576228255aa0ff6a -->
>
> - **See also**(UD):
>     - @[[#工作周期:]]
>     - @[[#提纲对应:]]

###### 执行周期 ET:

*ET*: 参照[[#工作周期:|工作周期转换示意图]]中的 SR/DR 标注组合来决定进入 ET 时走哪条指令流程(没得顶上的一横（低有效）表示没经过那个工作周期)

- $\text{SR}\cdot \text{DR}$: `MOV R1, R2` 双寄存器直接寻址，直接覆写 ( $\mathrm{R}_{2}\rightarrow \mathrm{R}_{1}$ )
- $\text{SR}\cdot \overline{\text{DR}}$: `MOV ..., R2` 目的操作数间址，已在 DT 中给出覆写地址（ $\mathrm{R}_{j}\rightarrow \mathrm{MAR}$ ），现在把直接寻址的 R2 直接当作覆写的数据 $\mathrm{R}_{2}\rightarrow \mathrm{MDR}$ , $\mathrm{MDR}\rightarrow \mathrm{M}$
- $\overline{\text{SR}}\cdot \text{DR}$: `MOV R1, ...` 源操作数间址，把取回的操作数覆写到直接寻址的 R1 上（ $\mathrm{C}\rightarrow \mathrm{R}_{1}$ ）
- $\overline{\text{SR}}\cdot \overline{\text{DR}}$: `MOV ..., ...` 双寄存器间址，已在 DT 中给出覆写地址（ $\mathrm{R}_{j}\rightarrow \mathrm{MAR}$ ），现在把间接寻址取回的源操作数当作覆写的数据 $\mathrm{C}\rightarrow \mathrm{MDR}$ , $\mathrm{MDR}\rightarrow \mathrm{M}$
- 最后需要准备下一指令的地址（ $\mathrm{PC}\rightarrow \mathrm{MAR}$ ）

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.348](attachment/CA_LQQ_PPT_Binder.pdf#page=348)

<img src="attachment/bf1f8b49aa8510cbe1e06b231f12f2cc.png" width="646" alt="">

> **SaOPT**: [[#时序系统相关问题:]]  
> 从寄存器输入覆写数据 $\mathrm{X}\rightarrow \mathrm{MDR}$ 和将数据写入主存的指定单元 $\mathrm{MDR}\rightarrow \mathrm{M}$ 需要分成两步进行

> __*Back to*__... <!-- omn@backlinks:v2:5ba7e5e6e8a2fa4d -->
>
> - **See also**(UD):
>     - @[[#工作周期:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-3-9. 传送类指令的执行周期]]

###### 微命令序列:

将一个指令流程分解成微命令序列，微命令包含**电平型**和**脉冲型**两种，而分解出的序列可看作由**控制部分**和**时序部分**构成，时序部分可以是

- T+1, CPT: 当此工作周期未结束，还有后续节拍
- $1\rightarrow \mathrm{XT}$ , CPXT, CPT; 当此工作周期结束，需要切换到下一个工作周期（参照[[#工作周期:|工作周期转换示意图]] 转换）

控制部分根据指令的类型不同可以套下面的公式：

- [[#取指周期 FT0:|FT 周期]] 流程固定
- *控制数据通路和运算操作的总结*：  
  流程为 $\mathrm{X}\rightarrow \mathrm{Z}$ (Z 为 `A` 或 `B` 或 `A/B`), 传Z / $\text{Z}\pm1$ / 功能符号逻辑表达式，$\mathrm{DM}$  
  (一般都是直传(`DM`)，除了两个特殊的指令 SL, SR 会用到移位器的左右移位 `SL`, `SR`，应该不会考)
- $\mathrm{X}\rightarrow \mathrm{Y}$ 型： $\mathrm{X}\rightarrow \mathrm{A}\mid \mathrm{B}\mid \mathrm{A}/\mathrm{B}$ （取决于[[#各指令符号:]] 中对ALU选择器的规定）, 传Z，DM，CPY, ...（时序部分）
- $\mathrm{X}+\mathrm{Y}\rightarrow \mathrm{W}$ 型： $\mathrm{X}\rightarrow \mathrm{A}/\mathrm{B}$ , $\mathrm{Y}\rightarrow \mathrm{A}/\mathrm{B}$ , A+B, DM, CPW, ...（时序部分）
- $\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{C}/\mathrm{D}$ ：EMAR, R, SMDR, $\mathrm{MDR}\rightarrow \mathrm{B}$ , 传B，DM，CPC/CPD, ...（时序部分）

*神秘控制信号(没用)*:

- 选择器A/B的控制信号 AI/BI
- ALU功能控制SM
- ALU进位控制CI
- 结果分配CP

<u>例题</u>:

> **另见**: `ADD @(R1)+, X(R3)` @[CA_LQQ_PPT_Binder, p.354](attachment/CA_LQQ_PPT_Binder.pdf#page=354) 

> __*Back to*__... <!-- omn@backlinks:v2:5c8220622825ad01 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-2-6. 由微命令还原寄存器传送]]
>     - @[[ca-asgn#3-5-3. ET0 的微命令序列]]

###### 默写全周期指令流程及微命令:

*个人易错整理-注意事项*：

> [!G] 指令流程默写易错 
> 
> - 按照[[#源周期 ST:|上述设计]]^[其中的 “*有关 ST1 和 ST2 的顺序*” 小点]，我们需要**先读主存再自增寄存器** $\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{X}$ , $\mathrm{X}+1\rightarrow \mathrm{X}$
> - 变址寻址 `X(R)` 传完 $\mathrm{PC}\rightarrow \mathrm{MAR}$ 记得**自增** $\mathrm{PC}+1\rightarrow \mathrm{PC}$
> - 执行周期中 $\mathrm{MDR}\rightarrow \mathrm{M}$ 也需要**使能地址**，除去时序部分的微命令为 `EMAR, W(EMDR)`
> - 执行周期最后需要从程序计数器**给出下一指令地址** $\mathrm{PC}\rightarrow \mathrm{MAR}$
> - 时序部分的微命令：在切换下一周期时需要给出**一个电平和一个脉冲** $1\rightarrow \mathrm{XT}$ , `CPXT(脉冲)`，**同时也要 `CPT`**
> - 还需要注意教材中每个工作周期内的节拍如 `ST0`, `DT0` 是**从 “0” 开始计数**的，考的时候可能阴你一手把 `XT0` 的指令流程或任务内容说成是 `XT1` 的
> - `ET` 别忘了最后的 $\mathrm{PC}\to \mathrm{MAR}$

*其他考法*：

- 也可能给你部分微命令序列让你写出对应的**指令流程**
- 或者给你全部微命令序列让你写出对应**汇编指令**

> __*Back to*__... <!-- omn@backlinks:v2:f1b168587205858a -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-2-5. PC 送 MAR]]
>     - @[[ca-asgn#3-2-8. 变址寻址后的 PC]]
>     - @[[ca-asgn#3-3-4. 地址使能信号 EMAR]]

###### 访存次数:

- ! 注意若将**取值周期 FT** 算在内的话要加一次取值的访存 $\mathrm{M}\rightarrow \mathrm{IR}$
- ! 当指令为**传送类指令**且**目的操作数非寄存器直接寻址**时，最后执行指令时会**额外访存一次**
- ! 当指令为**传送类指令**，除了 `@(R)+` 和 `X(R)` 型寻址，目的周期**并没有访存操作**

<u>例题</u>:

指令 `MOV (R1), @(R2)+` 访存 **4** 次：

- 取指一次 **$\mathrm{M}\rightarrow \mathrm{IR}$**
- 取源操作数**两次**读主存 **$\mathrm{M}\rightarrow \mathrm{MDR}\rightarrow \mathrm{C}$**
- 取目的操作数获取主存地址**并没有访存操作** $\mathrm{R}_{1}\rightarrow \mathrm{MAR}$
- **执行周期写主存**一次  **$\mathrm{MDR}\rightarrow \mathrm{M}$**

> __*Back to*__... <!-- omn@backlinks:v2:42e0ddabac1bf640 -->
>
> - **See also**(UD): @[[ca-asgn#3-2-4. MOV 的访存次数]]

##### 其他类型指令的全工作周期

###### 双操作数指令全周期:

- DT 此时与 ST 指令流程模式相同，但最后需要取回操作数
- ET 增加一层计算操作，同样是按照实际操作数的位置判断使用哪些寄存器/暂存器

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.353](attachment/CA_LQQ_PPT_Binder.pdf#page=353)

<img src="attachment/5e174c1bd12c26e472f19e603015f64a.png" width="664" alt="">

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.354](attachment/CA_LQQ_PPT_Binder.pdf#page=354)

> __*Back to*__... <!-- omn@backlinks:v2:81feb59a1125506b -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-2-10. 由指令流程反推 ADD]]
>     - @[[ca-asgn#3-5-2. ADD 的源周期与目的周期]]

###### 单操作数指令全周期:

- 直接跳过 ST（$\text{SR}$）
- DT 与双操作数的一致
- ET 按照下图进行

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.360](attachment/CA_LQQ_PPT_Binder.pdf#page=360)

<img src="attachment/09c32f6f71a5a6d3a2765002652c4f31.png" width="553" alt="">

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.361](attachment/CA_LQQ_PPT_Binder.pdf#page=361)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### JMP/RST指令全周期(NOTSEEN):

[CA_LQQ_PPT_Binder, p.362](attachment/CA_LQQ_PPT_Binder.pdf#page=362)

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.363](attachment/CA_LQQ_PPT_Binder.pdf#page=363)

<img src="attachment/38feabbfd94270d4a2db1be906795ebd.png" width="651" alt="">

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.364](attachment/CA_LQQ_PPT_Binder.pdf#page=364)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### JSR指令全周期(NOTSEEN):

[CA_LQQ_PPT_Binder, p.365](attachment/CA_LQQ_PPT_Binder.pdf#page=365)

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.366](attachment/CA_LQQ_PPT_Binder.pdf#page=366)

![](attachment/da4436ed686183dc5d93c945916a13de.png)

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.367](attachment/CA_LQQ_PPT_Binder.pdf#page=367)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

#### 组合逻辑控制器:

###### 组合逻辑控制器的硬件组成结构(NOTSEEN):

*总框图*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.315](attachment/CA_LQQ_PPT_Binder.pdf#page=315)

<img src="attachment/2e6f429fae187c521632f225bffd5296.png" width="491" alt="">

*微命令发生器*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.373](attachment/CA_LQQ_PPT_Binder.pdf#page=373)

<img src="attachment/86a92d0cdd76884a2ab7016604a1d6ad.png" width="388" alt="">

其中的二级译码器的接口为

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.378](attachment/CA_LQQ_PPT_Binder.pdf#page=378)

<img src="attachment/1b6851bca7e79ac3ed4dc6b18d08d015.png" width="440" alt="">

*时序系统*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.374](attachment/CA_LQQ_PPT_Binder.pdf#page=374)

<img src="attachment/1f44eb272fbca1dff482f2617b13a32d.png" width="437" alt="">

*微命令发生器*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.375](attachment/CA_LQQ_PPT_Binder.pdf#page=375)

<img src="attachment/a9e252dfd363caff780eba5ab34bf24e.png" width="435" alt="">

###### 组合逻辑控制的设计思想与缺陷(RARELY):

*逻辑设计*：

对微命令只有 1 位的直接型控制信号，遍历各指令执行所需微命令并综合归纳，得到逻辑式: [CA_LQQ_PPT_Binder, p.376](attachment/CA_LQQ_PPT_Binder.pdf#page=376)

*设计思想与缺陷*：

[CA_LQQ_PPT_Binder, p.380](attachment/CA_LQQ_PPT_Binder.pdf#page=380)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

#### 微程序控制器

> **摘录**: [CA_LQQ_PPT_Binder, p.384](attachment/CA_LQQ_PPT_Binder.pdf#page=384)

- **微命令**（序列）
- **微指令**
- **微程序**
- **微程序控制的思想**：[CA_LQQ_PPT_Binder, p.386](attachment/CA_LQQ_PPT_Binder.pdf#page=386)
- 控制储存器 CM
- 两级时序：[CA_LQQ_PPT_Binder, p.387](attachment/CA_LQQ_PPT_Binder.pdf#page=387)
	- 微周期 $\mu \text{I}$
	- 工作脉冲
- 微指令寄存器 $\mu \text{IR}$
- 微地址 $\mu \text{AR}$

###### 机器指令与微XX的对应关系图:

> **摘录**: [CA_LQQ_PPT_Binder, p.384](attachment/CA_LQQ_PPT_Binder.pdf#page=384)

- 执行一步操作所需的微命令序列，按一定编码方式构成微指令
- 一系列相关微指令的有序集合称为微程序
- 每**一条机器指令**由**一段微程序**来解释执行

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.384](attachment/CA_LQQ_PPT_Binder.pdf#page=384)

<img src="attachment/e3aaa4f1e536ffb0a83936e55ca52ee7.png" width="460" alt=""><br>

> __*Back to*__... <!-- omn@backlinks:v2:6adf45e15ec83615 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-7. 机器指令与微程序]]
>     - @[[ca-asgn#3-3-10. 微指令与微命令]]
###### 微命令的产生方式:

微命令是组合逻辑控制器和微程序控制器共同使用的用于操作硬件的具体信号，他们在了两个控制器中的产生方式不同：

- **组合逻辑控制器**：用**门电路**产生微命令（序列）
- **微程序控制器**：用中我们从CM中取出**微程序**，其中的每条**微指令译码**得到对应的微命令序列

> __*Back to*__... <!-- omn@backlinks:v2:65aafce8376c5f8b -->
>
> - **See also**(UD):
>     - @[[ca-asgn#3-1-3. 组合逻辑控制的实现]]
>     - @[[ca-asgn#3-2-14. 按微命令产生方式分类]]

###### 微程序控制器:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.390](attachment/CA_LQQ_PPT_Binder.pdf#page=390)（**X2OPT**）

<img src="attachment/fea62ae64dc14d7bae9dc07594f5170a.png" width="580" alt="">

<u>考点</u>：**控制储存器(CM)**

> **X2OPT**: [CA_LQQ_PPT_Binder, p.391](attachment/CA_LQQ_PPT_Binder.pdf#page=391)

- 位置：**CPU 内部**
- 作用：**存放微程序**，每一单元存放一个微程序其中的一条微指令。ps: 组合逻辑控制器的程序存放在**主存**中（ $\mathrm{M}\rightarrow \mathrm{IR}$ ）

> **CoOPT**: 控存的内容结构：[CA_LQQ_PPT_Binder, p.393](attachment/CA_LQQ_PPT_Binder.pdf#page=393)

> __*Back to*__... <!-- omn@backlinks:v2:e1b05b56d4d61903 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-4. 微程序的存放位置]]
>     - @[[ca-asgn#3-1-21. 控制存储器 CM]]
>     - @[[ca-asgn#3-2-13. 工作程序与微程序的存放位置]]

###### 微程序控制器工作过程(NOTSEEN):

> **另见**: [CA_LQQ_PPT_Binder, p.393](attachment/CA_LQQ_PPT_Binder.pdf#page=393)

- **增量方式**：以顺序执行为主，辅以各种常规转移方式
- **断定方式**：由直接给定部分和条件断定相结合形成微地址

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 微程序控制器设计思想与优缺点:

> **AoOPT**: [CA_LQQ_PPT_Binder, p.399](attachment/CA_LQQ_PPT_Binder.pdf#page=399) 


采用微程序控制器相对于组合逻辑控制器的特点在于：

- 速度较**慢**，执行效率不高
- **简化**控制器的设计与结构，设计效率高、易于修改扩展
- 适用于速度要求不高、功能较复杂的情况

> __*Back to*__... <!-- omn@backlinks:v2:b1767f1afac4dc84 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-1-9. 微程序控制的目的]]

### 算术逻辑

#### 运算部件

> **也见**: YSYX
> [[#前置: 数电基础|数电基础]]

- **加法器**
	- 半加器
	- 全加器
	- 串行加法器
	- 并行加法器
		- n位全加器
		- 进位链
	- 进位链
		- 进位信号逻辑 $C_{i}=A_{i}B_{i}+(A_{i}\oplus B_{i})C_{i-1}=G_{i}+P_{i}C_{i-1}$
		- 进位产生函数 $G_{i}=A_{i}B_{i}$
		- 进位传递函数 $P_{i}=A_{i}\oplus B_{i}$
	- 进位链加法器
		- 串行进位链
		- 并行进位链
		- 分组进位
- **ALU**
	- 一位ALU [CA_LQQ_PPT_Binder, p.277](attachment/CA_LQQ_PPT_Binder.pdf#page=277)
	- 四位ALU芯片 [CA_LQQ_PPT_Binder, p.278](attachment/CA_LQQ_PPT_Binder.pdf#page=278)
- **运算器组织**：[CA_LQQ_PPT_Binder, p.280](attachment/CA_LQQ_PPT_Binder.pdf#page=280)
	- 运算器基本逻辑组成：ALU、寄存器组、判别逻辑
	- 带多路选择器的运算器
	- 带暂存器的运算器

###### 加法器的速度:

> **X2OPT**: [CA_LQQ_PPT_Binder, p.268](attachment/CA_LQQ_PPT_Binder.pdf#page=268)

<u>考点</u>：加法器的运算速度不仅与**全加器的运算速度**有关，更主要的因素是取决于**进位传递速度**

> __*Back to*__... <!-- omn@backlinks:v2:b4775baf3770e7b9 -->
>
> - **See also**(UD): @[[ca-asgn#3-2-1. 加法器的速度]]

###### 加法器进位链:

> **X2REC**: [CA_LQQ_PPT_Binder, p.269](attachment/CA_LQQ_PPT_Binder.pdf#page=269) 

*串行进位链*：

$$ C_{n}=G_{n} +P_{n} C_{n-1} $$

结构简单，运算速度较慢

*并行进位链*:

记忆下面的第 $n$ 位本位进位逻辑表达式：仍然是 $C_{n}=G_{n}+P_{n}(C_{n-1})$，但是递归展开 $C_{n-1}$

$$ \begin{aligned}\,C_{1}&=G_{1}+P_{1}C_{0}\\C_{2}&=G_{2}+P_{2}G_{1}+P_{2}P_{1}C_{0}\\&\dots
\\C_{n} &=G_{n} +P_{n} G_{n-1}+P_{n} P_{n-1}G_{n-2}+\dots+P_{n} P_{n-1}\dots P_{2}G_{1} +P_{n} P_{n-1}\dots P_{2} P_{1}C_{0}\\ \,\end{aligned}$$

运算速度快，但进位结构复杂。

*分组进位链*：

> **OPT**: [CA_LQQ_PPT_Binder, p.272](attachment/CA_LQQ_PPT_Binder.pdf#page=272): NOTSEEN

> __*Back to*__... <!-- omn@backlinks:v2:069b4d324d525aca -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-2-3. 并行进位链的第三级进位]]
>     - @[[ca-asgn#3-3-6. 并行加法器与串行进位]]

#### 运算方法

- **定点加减法**
	- 补码运算 [CA_LQQ_PPT_Binder, p.286](attachment/CA_LQQ_PPT_Binder.pdf#page=286)
	- 溢出判断 
		- 和判断
		- 进位判断
		- 双符号位判断：$S_{\text{f1}}\oplus S_{\text{f2}}$
- **定点乘法**
	- 手算二进制乘法 [CA_LQQ_PPT_Binder, p.298](attachment/CA_LQQ_PPT_Binder.pdf#page=298)
	- 机器实现的问题 [CA_LQQ_PPT_Binder, p.298](attachment/CA_LQQ_PPT_Binder.pdf#page=298)
	- [[#原码一位乘法:]]
- **定点除法**
	- 手算二进制除法 [CA_LQQ_PPT_Binder, p.305](attachment/CA_LQQ_PPT_Binder.pdf#page=305)
	- 机器实现的问题 [CA_LQQ_PPT_Binder, p.306](attachment/CA_LQQ_PPT_Binder.pdf#page=306)
	- [[#原码不恢复余数除法:]]

###### 不同数制下的加减法:

> **Ref**: [CA_LQQ_PPT_Binder, p.292](attachment/CA_LQQ_PPT_Binder.pdf#page=292)

> **摘录**(图像): 手写演算（十进制与二进制减法）

<img src="attachment/ea6f0ae35796de60fb7f037db3d9d3cd.png" width="365" alt=""> 

十六进制的加减法仿照十进制的分位来减，遇到在A-E范围内计算的就数手指

> __*Back to*__... <!-- omn@backlinks:v2:dbaf20cb1572f1fd -->
>
> - **Further reading**: @[[#不同容量芯片组合的逻辑设计(例题):]]

###### 补码加减法运算的溢出判断:

*双符号位*：前面两位均为符号位的补码，也叫变形补码

- `00` 表示正数
- `11` 表示负数
- `01` 表示正溢出
- `10` 表示负溢出

*三种溢出判断逻辑*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.295](attachment/CA_LQQ_PPT_Binder.pdf#page=295)

<img src="attachment/e6ef0c7b7e7c98baff12998f1936e819.png" width="433" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:b669b7725236fea4 -->
>
> - **See also**: @[[#补码:]]
> - **See also**(UD): @[[#知识点索引:]]

###### 原码一位乘法:

先弄懂手写二进制乘法

> **另见**:
> 
> - **运算规则**：[CA_LQQ_PPT_Binder, p.300](attachment/CA_LQQ_PPT_Binder.pdf#page=300)
> - **示例**：[CA_LQQ_PPT_Binder, p.303](attachment/CA_LQQ_PPT_Binder.pdf#page=303)

<u>例题</u>:

> **摘录**(图像): @[作业3, p.4](attachment/作业3.pdf#page=4)（第四题，手写解答）

<img src="attachment/74b4fe8b434bef4d7c1d9ff34749ca2c.png" width="263" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4952f6ad17e8e45d -->
>
> - **See also**: @[[#何移位:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-3-14. 原码乘法判断位为零]]
>     - @[[ca-asgn#3-4-1. 原码一位乘法]]

###### 原码不恢复余数除法:

先弄懂手写二进制除法

> **另见**:
> 
> - **运算规则**：[CA_LQQ_PPT_Binder, p.307](attachment/CA_LQQ_PPT_Binder.pdf#page=307)
> - **示例**：[CA_LQQ_PPT_Binder, p.309](attachment/CA_LQQ_PPT_Binder.pdf#page=309)

*关键循环步骤*：

- **负则商零移后加**：$S_{r_{i}}=11$, $Q_{i}=0$，$r_{i+1}\leftarrow2r_{i}+B$
- **正则商一移后减**：$S_{r_{i}}=00$, $Q_{i}=1$，$r_{i+1}\leftarrow2r_{i}-B$
- 注意这里 $-B$ 实际上转为**补码加法**
- 商的符号 $S_{Q}=S_{X}\oplus S_{Y}$
- $C$ 是**商**的有效位，最后算出来的 $r_{n}$ 的有效位为**余数**有效位
- **余数符号和被除数相同** $S_{R}=S_{X}$

*注意事项*：

- 余数符号和被除数相同 $S_{R}=S_{X}$，注意**不要默认为 `0` 正**
- **余数需要乘上 $2^{-左移次数}$**


<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.309](attachment/CA_LQQ_PPT_Binder.pdf#page=309) @[CA_LQQ_PPT_Binder, p.310](attachment/CA_LQQ_PPT_Binder.pdf#page=310)（手写解答）

<img src="attachment/0b8450cac257b1108e8a38d626d31296.png" width="324" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:e8473314ec88e1db -->
>
> - **See also**: @[[#何移位:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#3-2-11. 不恢复余数除法的负余数]]

### MIPS32 架构(NOUSE)

> **Ref**: [CA_LQQ_PPT_Binder, p.403](attachment/CA_LQQ_PPT_Binder.pdf#page=403)

...

### 流水线(NOUSE)

> **Ref**: [CA_LQQ_PPT_Binder, p.453](attachment/CA_LQQ_PPT_Binder.pdf#page=453)

- 指令流水线
- 流水深度
- 超标量：超标量的度指一次能同时发射的指令条数
- 超流水：超流水的度指一个时钟周期内能发射指令的次数
- 超标量超流水处理技术：[CA_LQQ_PPT_Binder, p.461](attachment/CA_LQQ_PPT_Binder.pdf#page=461) 
- 流水线冒险

## 第四章 存储子系统

*概念*：

1. **[[#存储子系统概述]]**
2. **[[#半导体存储原理和主存的组织]]**
3. **[[#磁表面存储器 Pending]]**
4. **[[#计算机三级存储体系]]**
- 本章小结 @[CA_LQQ_PPT_Binder, p.581](attachment/CA_LQQ_PPT_Binder.pdf#page=581)

### 存储子系统概述

*概念*：

- 瓶颈问题 @[CA_LQQ_PPT_Binder, p.470](attachment/CA_LQQ_PPT_Binder.pdf#page=470)
- **三级存储结构** @[[#三级存储器对比:]] 
	- 外储存器(**外存**) @[CA_LQQ_PPT_Binder, p.472](attachment/CA_LQQ_PPT_Binder.pdf#page=472)
	- 主存储器(**主存**, **内存**) @[CA_LQQ_PPT_Binder, p.473](attachment/CA_LQQ_PPT_Binder.pdf#page=473)
	- 高速缓存(**Cache**) @[CA_LQQ_PPT_Binder, p.474](attachment/CA_LQQ_PPT_Binder.pdf#page=474)
- <u>存储器分类</u>:
	- <u>按存储介质</u>:
		- 半导体存储器 @[CA_LQQ_PPT_Binder, p.475](attachment/CA_LQQ_PPT_Binder.pdf#page=475) @[[#半导体存储原理和主存的组织]]
		- 磁表面存储器 @[CA_LQQ_PPT_Binder, p.476](attachment/CA_LQQ_PPT_Binder.pdf#page=476)
		- 光盘存储器 @[CA_LQQ_PPT_Binder, p.477](attachment/CA_LQQ_PPT_Binder.pdf#page=477)
	- <u>按访问方式</u>:
		- **RAM** @[CA_LQQ_PPT_Binder, p.478](attachment/CA_LQQ_PPT_Binder.pdf#page=478)
			- <u>RAM 读写特性分类</u>: @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
				- **RWM**
					- SDR
					- DDR
				- **ROM**
					- **固存**
					- PROM
					- EPROM
					- EEPROM
					- **闪存**
		- **SAM** @[CA_LQQ_PPT_Binder, p.480](attachment/CA_LQQ_PPT_Binder.pdf#page=480)
		- **DAM** @[CA_LQQ_PPT_Binder, p.481](attachment/CA_LQQ_PPT_Binder.pdf#page=481)
- <u>存储器技术指标</u> @[CA_LQQ_PPT_Binder, p.482](attachment/CA_LQQ_PPT_Binder.pdf#page=482)
	- 存取时间(访问时间) $\mathrm{T_{A}}$
	- 存取周期 $\mathrm{T_{M}}$
	- 数据传输率 DTR
	- SAM 指标 @[CA_LQQ_PPT_Binder, p.483](attachment/CA_LQQ_PPT_Binder.pdf#page=483)
	- DAM 指标 @[CA_LQQ_PPT_Binder, p.483](attachment/CA_LQQ_PPT_Binder.pdf#page=483)

*知识点*：

- <u>各级存储器存储的内容</u>:
	- **主存**: 能由 CPU **直接编程访问**，存放当前CPU需要**执行的程序与需要处理的数据** @[CA_LQQ_PPT_Binder, p.473](attachment/CA_LQQ_PPT_Binder.pdf#page=473)
	- **Cache**: 存放**即将要使用的程序与数据**，作为主存中当前**活跃指令和数据的副本** @[CA_LQQ_PPT_Binder, p.474](attachment/CA_LQQ_PPT_Binder.pdf#page=474)
	- **外存**: 存放需要**长期保存**、但**暂不使用**的大量程序与数据 @[CA_LQQ_PPT_Binder, p.472](attachment/CA_LQQ_PPT_Binder.pdf#page=472)
- 程序与数据只有进入**主存**才能真正运行，外存储器用作后援 @[CA_LQQ_PPT_Binder, p.472](attachment/CA_LQQ_PPT_Binder.pdf#page=472)
- <u>存储介质和应用范围</u>：
	- **半导体**存储器主要作**主存**和**高速缓存** @[CA_LQQ_PPT_Binder, p.475](attachment/CA_LQQ_PPT_Binder.pdf#page=475)
	- **磁表面**存储器和**光盘**存储器主要作**外存** @[CA_LQQ_PPT_Binder, p.476-477](attachment/CA_LQQ_PPT_Binder.pdf#page=476)
- <u>访问方式/存储器类型</u>:
	- @[[#存储器类型/按存储介质分类:]]
	- @[[#存储器类型/按访问方式分类:]]
	- @[[#存储器类型/按掉电信息保持性分类:]]
- <u>存储器相关名词区分</u>：
	- **SRAM** 和 **DRAM**都是 RAM，按读写特性均属于 RWM @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479) @[CA_LQQ_PPT_Binder, p.485](attachment/CA_LQQ_PPT_Binder.pdf#page=485)
	- **ROM** 是 RAM 的一种类型，与 RWM 相对 @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
	- **固存**和**闪存**都属于 ROM @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
	- **ROM** 并非完全不可写，“**只读**”表示正常使用时以读取为主，写入需专门的编程操作 @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
	- **光盘**、**机械硬盘**、**磁盘**、**磁带**所属的存储器类型：[[#存储器类型/按存储介质分类]]

###### 三级存储器对比:

*三级存储结构*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.471](attachment/CA_LQQ_PPT_Binder.pdf#page=471)

<img src="attachment/59a977ee6cc7cb12da83f9a24877f243.png" width="245" alt="">

> **也见**: @[[#计算机三级存储体系]]

*特性对比*：

> **Ref**: @[CA_LQQ_PPT_Binder, p.471](attachment/CA_LQQ_PPT_Binder.pdf#page=471)

| 存储器             | 存取速度 | 容量  | 单位容量成本 |
| --------------- | :--: | :-: | :----: |
| 外存储器（**外存**）    |  较慢  | 很大  |   低    |
| 主存储器（**主存**）    |  较快  | 有限  |   —    |
| 高速缓存（**Cache**） |  最快  | 很小  |   高    |

> __*Back to*__... <!-- omn@backlinks:v2:5c49da64222d6adb -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-1-7. 存储器访问速度]]
>     - @[[ca-asgn#4-3-10. 分层存储的目的]]

###### 存储器类型/按存储介质分类:

> **Ref**: @[CA_LQQ_PPT_Binder, p.475](attachment/CA_LQQ_PPT_Binder.pdf#page=475)

| 类型         | 典型例子                            | 存储原理                |
| ---------- | ------------------------------- | ------------------- |
| **半导体存储器** | SRAM（可用于高速缓存）、DRAM（可用于主存）       | 用半导体电路的不同状态表示信息     |
| **磁表面存储器** | 磁带、磁卡、软盘、机械硬盘                   | 用磁性材料的不同磁化方向表示信息    |
| **光盘存储器**  | 只读光盘（CD-ROM）、一次写入光盘（WORM）、可重写光盘 | 通过激光检测盘面反射光的变化来读取信息 |

<u>例题</u>: @[[ca-asgn#4-2-7. 按存储介质分类]]

> __*Back to*__... <!-- omn@backlinks:v2:dfac19931c525327 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-2-7. 按存储介质分类]]

###### 存储器类型/按访问方式分类:

> **Ref**: @[CA_LQQ_PPT_Binder, p.478](attachment/CA_LQQ_PPT_Binder.pdf#page=478)

| 类型                   | 典型例子                  | 访问特点           |
| -------------------- | --------------------- | -------------- |
| **RAM**（**随机**访问存储器） | 半导体存储器：主存、高速缓存（Cache） | 访问时间与地址无关      |
| **SAM**（**顺序**访问存储器） | 磁带                    | 顺序查找 → 读写      |
| **DAM**（**直接**访问存储器） | 磁盘（机械硬盘）、光盘           | 寻道 → 旋转等待 → 读写 |

- **主存**和**高速缓存**都是 **RAM** @[CA_LQQ_PPT_Binder, p.478](attachment/CA_LQQ_PPT_Binder.pdf#page=478)
- **磁带**等为 **SAM** @[CA_LQQ_PPT_Binder, p.480](attachment/CA_LQQ_PPT_Binder.pdf#page=480)
- **磁盘**（机械硬盘）和**光盘**为 **DAM** @[CA_LQQ_PPT_Binder, p.477](attachment/CA_LQQ_PPT_Binder.pdf#page=477) @[CA_LQQ_PPT_Binder, p.481](attachment/CA_LQQ_PPT_Binder.pdf#page=481)
- **SAM** 和 **DAM** 的**访存时间都和信息存放的位置有关**，RAM 则无关

<u>例题</u>: @[[ca-asgn#4-2-8. 按访问方式分类]]

> __*Back to*__... <!-- omn@backlinks:v2:0e283c5cee53313d -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-1-5. 存取时间与位置]]
>     - @[[ca-asgn#4-1-8. 随机访问的定义]]
>     - @[[ca-asgn#4-1-11. 允许随机访问的存储器]]
>     - @[[ca-asgn#4-2-8. 按访问方式分类]]
>     - @[[ca-asgn#4-3-6. 容量与访存时间]]

###### 存储器类型/按掉电信息保持性分类:

> **Ref**: (提了一嘴) @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)

按断电后信息能否保持，存储器分为**易失性存储器**和**非易失性存储器**。

| 类型          | 断电后  | 典型例子                                                                     |
| ----------- | ---- | ------------------------------------------------------------------------ |
| **易失性存储器**  | 信息丢失 | **SRAM**、**DRAM**、**Cache**、普通内存条                                        |
| **非易失性存储器** | 信息保持 | **ROM**(PROM、EPROM、EEPROM、**Flash** 等)、**非半导体存储器**(机械硬盘、固态硬盘、U 盘、磁带、光盘等) |

<u>例题</u>:

- @[[ca-asgn#4-1-6. 易失性存储器]]
- @[[ca-asgn#4-3-7. SRAM 的信息保持]]

> __*Back to*__... <!-- omn@backlinks:v2:c1492db81584aa7f -->
>
> - **See also**(UD):
>     - @[[ca-asgn#4-1-6. 易失性存储器]]
>     - @[[ca-asgn#4-3-7. SRAM 的信息保持]]

### 半导体存储原理和主存的组织

*概念*：

- <u>存储层次</u>: @[[#存储层次:]]
	1. 存储元
	2. 存储单元
	3. 存储芯片
	4. 存储器
- <u>按信息存储原理分类</u>: @[CA_LQQ_PPT_Binder, p.485](attachment/CA_LQQ_PPT_Binder.pdf#page=485)
	- 静态存储器 **SRAM** （静态MOS型）
	- 动态存储器 **DRAM** （动态MOS型）
- 存储芯片 $n\mathrm{K}\times m \mathrm{b}$ (记号) @[[#存储芯片规格:]]
- <u>SRAM</u>:
	- 六管单元电路存储元 @[CA_LQQ_PPT_Binder, p.486](attachment/CA_LQQ_PPT_Binder.pdf#page=486)
	- <u>存储芯片</u>: @[[#SRAM 常用芯片:]]
		- **SRAM 2114** 
		- SRAM 6264
- <u>DRAM</u>: @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
	- DRAM 存储原理 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
	- 刷新 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
	- 四管单元电路存储元 @[CA_LQQ_PPT_Binder, p.490](attachment/CA_LQQ_PPT_Binder.pdf#page=490) #Pending 
		- 写 @[CA_LQQ_PPT_Binder, p.491](attachment/CA_LQQ_PPT_Binder.pdf#page=491)
		- 读 @[CA_LQQ_PPT_Binder, p.493](attachment/CA_LQQ_PPT_Binder.pdf#page=493)
		- 保持 @[CA_LQQ_PPT_Binder, p.495](attachment/CA_LQQ_PPT_Binder.pdf#page=495)
	- 单管单元 @[CA_LQQ_PPT_Binder, p.496](attachment/CA_LQQ_PPT_Binder.pdf#page=496) #Pending 
		- 单管单元的工作 @[CA_LQQ_PPT_Binder, p.497](attachment/CA_LQQ_PPT_Binder.pdf#page=497)
	- DRAM 2164 @[CA_LQQ_PPT_Binder, p.498](attachment/CA_LQQ_PPT_Binder.pdf#page=498) #Pending 
	- <u>DRAM 的刷新</u>:
		- **刷新** @[CA_LQQ_PPT_Binder, p.538](attachment/CA_LQQ_PPT_Binder.pdf#page=538)
		- **重写** @[CA_LQQ_PPT_Binder, p.538](attachment/CA_LQQ_PPT_Binder.pdf#page=538)
		- **最大刷新间隔** $2\mathrm{ms}$ @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
		- 刷新周期 @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
		- <u>DRAM 刷新方式</u>:
			- 集中刷新 @[CA_LQQ_PPT_Binder, p.540](attachment/CA_LQQ_PPT_Binder.pdf#page=540)
			- 分散刷新 @[CA_LQQ_PPT_Binder, p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541)
			- **异步刷新** @[CA_LQQ_PPT_Binder, p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541)
- 逻辑设计 @[CA_LQQ_PPT_Binder, p.503](attachment/CA_LQQ_PPT_Binder.pdf#page=503)
	- 片选地址译码 @[CA_LQQ_PPT_Binder, p.511](attachment/CA_LQQ_PPT_Binder.pdf#page=511)
	- <u>片选译码电路</u>
		- 基本逻辑门 @[CA_LQQ_PPT_Binder, p.517](attachment/CA_LQQ_PPT_Binder.pdf#page=517)
		- **74LS138 译码器** (3-8 译码器) @[[#74LS138:]]
		- 74LS139 译码器 (2-4 译码器) @[CA_LQQ_PPT_Binder, p.513](attachment/CA_LQQ_PPT_Binder.pdf#page=513)
	- <u>片选译码方式</u> @[[#地址译码方式区别:]] @[CA_LQQ_PPT_Binder, p.514](attachment/CA_LQQ_PPT_Binder.pdf#page=514)
		- **全地址译码** @[[#全地址译码设计:]]
		- **部分地址译码** @[[#部分地址译码设计:]]
		- 线译码 @[CA_LQQ_PPT_Binder, p.515](attachment/CA_LQQ_PPT_Binder.pdf#page=515)
- <u>主存储器的校验</u> @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
	- 冗余校验
	- 校验码
	- **奇校验** @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
	- **偶校验** @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
	- 偶校验逻辑电路 @[CA_LQQ_PPT_Binder, p.545](attachment/CA_LQQ_PPT_Binder.pdf#page=545)

*知识点*：

- 全译码与部分译码的**优缺点比较** @[CA_LQQ_PPT_Binder, p.534](attachment/CA_LQQ_PPT_Binder.pdf#page=534)
- <u>半导体存储信息的原理</u>：
	- **静态** MOS (SRAM) 通过**双稳态触发器内部交叉反馈的机制**存储信息 @[CA_LQQ_PPT_Binder, p.486](attachment/CA_LQQ_PPT_Binder.pdf#page=486)
	- **动态** MOS (DRAM) 通过**电容存储电荷**存储信息 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
- 存储器的片选逻辑采用**部分地址译码**方式会**破坏地址空间的连续性** @[[#地址译码方式区别:]]

#### DRAM 的刷新

*知识点*：

- DRAM 刷新周期和刷新间隔**只和行数有关，与列数无关** @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
- <u>DRAM 的不同存储元与读出重写</u>：
	- **四管单元**为**非破坏性读出**，且读出过程为**刷新**过程 @[CA_LQQ_PPT_Binder, p.494](attachment/CA_LQQ_PPT_Binder.pdf#page=494)
	- **单管单元**的**是破坏性读出**，读出后需**重写** @[CA_LQQ_PPT_Binder, p.497](attachment/CA_LQQ_PPT_Binder.pdf#page=497)

###### 异步刷新时间间隔计算:

> **Ref**: @[CA_LQQ_PPT_Binder, p.542](attachment/CA_LQQ_PPT_Binder.pdf#page=542)  

**异步刷新**在题目无说明时按模型机的 $2\mathrm{ms}$ 刷新间隔**计算刷新请求间隔** 

$$ 刷新请求间隔\;t=\frac{2\mathrm{ms}}{行数 \;n} $$

<u>例题</u>: @[[ca-asgn#4-2-9. 异步刷新请求间隔]]

> __*Back to*__... <!-- omn@backlinks:v2:8492ef16550cd14a -->
>
> - **See also**(UD): @[[ca-asgn#4-2-9. 异步刷新请求间隔]]

###### DRAM 刷新方式特点:

| 方式       | 安排                                        | 特点                            | 使用场景          | 参考课件                                                                  |
| -------- | ----------------------------------------- | ----------------------------- | ------------- | --------------------------------------------------------------------- |
| **集中刷新** | $2\mathrm{ms}$ 内**集中安排**所有刷新周期            | 控制简单，平时能连续访存，但刷新时有较长的访存**死区** | **实时要求不高**的场合 | @[p.540](attachment/CA_LQQ_PPT_Binder.pdf#page=540) |
| **分散刷新** | **每个存取周期**都紧随安排一次刷新                       | 没有长死区，但**拉长存取周期**，可能过度刷新      | **低速**系统中     | @[p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541) |
| **异步刷新** | 各刷新周期**分散**安排在 $2\mathrm{ms}$内，每隔一段时间刷新一行 | 可连续多次访存，又能按时刷完，**控制较复杂**      | **大多数**计算机中   | @[p.542](attachment/CA_LQQ_PPT_Binder.pdf#page=542) |

<u>例题</u>: @[[ca-asgn#4-4-1. DRAM 的三种刷新方式]]

> __*Back to*__... <!-- omn@backlinks:v2:8b0557b2f8b26150 -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-4-1. DRAM 的三种刷新方式]]

#### 存储器基础

###### 容量单位与编址方式:

*数据单位*：

- **比特**((二进制) 位) $\mathrm{b}$: 只可以为 `0` 和 `1` 的东西
- **字节**(半字) $\mathrm{B}$: 八个比特为一字节 $(8\mathrm{b=1\mathrm{B}})$
- **字**: 一般两个字节为一字 $(2\mathrm{B}=1\,字)$

所以编址方式中：

- **按字编址**: 将存储器拆分成一个个“**字**”(16b, 2B)，每个“字”有自己的地址，则一个地址 ${16}$ 位
- **按字节编址**: 将存储器拆分成一个个“**字节**”(8b, 1B)，每个“字节”有自己的地址，则一个地址 ${8}$ 位

*容量单位*：记住常用的容量单位分别的 $2^{n}$B **字节数**（**最重要的是 $1\mathrm{KB}=2^{10}\mathrm{B}$**）

> **Ref**: [CA_LQQ_PPT_Binder, p.48](attachment/CA_LQQ_PPT_Binder.pdf#page=48) 

- 1B=8b
- **1KB**=1024B=$2^{10}$B
- **1MB**=1024KB=$2^{20}$B
- **1GB**=1024MB=$2^{30}$B
- ...TB,PB,EB

*常用容量转换*：

| 字节数（十六进制） |               容量 |   字节数（用 2 的幂表示） | 地址线（按字节编址）                    |
| :-------: | ---------------: | --------------: | ----------------------------- |
|  `0400H`  |   $1\mathrm{KB}$ |        $2^{10}$ | `A9~A0`                       |
|  `0800H`  |   $2\mathrm{KB}$ |        $2^{11}$ | `A10~A0`                      |
|  `0C00H`  |   $3\mathrm{KB}$ | $2^{11}+2^{10}$ | `A11~A0`                      |
|  `1000H`  |   $4\mathrm{KB}$ |        $2^{12}$ | `A11~A0`                      |
|  `2000H`  |   $8\mathrm{KB}$ |        $2^{13}$ | `A12~A0`                      |
|  `4000H`  |  $16\mathrm{KB}$ |        $2^{14}$ | `A13~A0`                      |
|    ...    | $2^a\mathrm{KB}$ |      $2^{a+10}$ | $A_{a+9}\sim A_0$（共 $a+10$ 根） |

> __*Back to*__... <!-- omn@backlinks:v2:46eb391acfa21573 -->
>
> - **Further reading**:
>     - @[[#数据通路宽度的影响:]]
>     - @[[#确定芯片排列:]]
>     - @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **Related knowledge**: @[[#数据线和地址线:]]
> - **See also**(UD):
>     - @[[#存储芯片规格:]]
>     - @[[#地址范围的计算:]]
>     - @[[ca-asgn#2-3-4. 按字编址的地址线数]]
>     - @[[ca-asgn#4-1-3. 8 KB 芯片的地址范围]]
>     - @[[ca-asgn#4-2-4. 两片 8 KB 芯片的片选逻辑]]
>     - @[[ca-asgn#4-2-11. 按字编址的容量]]

###### 存储层次:

> **Ref**:
> 
> - 存储元、存储单元 @[CA_LQQ_PPT_Binder, p.485](attachment/CA_LQQ_PPT_Binder.pdf#page=485)
> - SRAM 2114 @[CA_LQQ_PPT_Binder, p.487](attachment/CA_LQQ_PPT_Binder.pdf#page=487)

从小到大排列存储实体：

| 层次   | 含义                | 以 SRAM 2114 ($1\mathrm{K}\times 4\mathrm{b}$)为例 |
| ---- | ----------------- | ----------------------------------------------- |
| 存储元  | 存储 1 位二进制信息的基本电路  | 一个六管单元电路                                        |
| 存储单元 | 具有独立地址的一组存储元      | 一个地址对应 4 个存储元 (4b)                              |
| 存储芯片 | 存储单元阵列及译码、读写控制等电路 | 1024 个存储单元 (1K)                                 |
| 存储器  | 由一片或多片存储芯片及相关电路构成 | 多片 2114 扩展组成主存                                  |

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 数据线和地址线:

*线*：

- **地址线** `Ax`：向芯片输入地址，指定要读写的**存储单元**
  > e.g., 地址总线为 `A114~A0`，则地址有 115 位，可以选中 $2^{115}$ 个不同的存储单元
- **数据线** `Dx`：在芯片与外部之间传送**数据**
  > e.g., 数据总线为 `D67~D13`，则一次可以传送 55 位的数据

其中：

- CPU 提供**地址总线**和**数据总线**用于操作存储器的数据
- 存储器提供**地址端口**和**数据端口**用于接入这些总线被操

*操作*：

规定以下记号：

- 地址线上的地址为 $A$
- 该地址对应的存储单元中的内容记为 $M[A]$
- 数据线上的数据记为 $D$

芯片被选中后，由读写控制信号决定数据的传送方向。

- **读**： $\mathrm{M}[\mathrm{A}]\rightarrow \mathrm{D}$ ，把地址为 $A$ 的存储单元中的数据送到数据线上。
- **写**： $\mathrm{D}\rightarrow \mathrm{M}[\mathrm{A}]$ ，把数据线上的数据写入地址为 $A$ 的存储单元，覆盖原来的内容。

<u>示例</u>: 以 SRAM 2114（$1\mathrm K\times4\mathrm b$）为例，现选中芯片，`A9~A0 = 0000000001` 选中片内地址 `001H`，假设其中原来存的 4b 数据是 `1010`。

- **读**：芯片在 `D3~D0` 上输出 `1010`，单元内容不变。
- **写**：若外部在 `D3~D0` 上送入 `0110`，则写完后再读 `001H`，得到的就是 `0110`。

<u>例题</u>:

- 由容量计算地址总线和数据总线位数 @[[ca-asgn#4-2-5. DRAM 的地址与数据引脚]]
- (Pre: "按字编址" @[[#容量单位与编址方式:]]) @[[ca-asgn#4-2-11. 按字编址的容量]]

> __*Back to*__... <!-- omn@backlinks:v2:1184795f7786bcc4 -->
>
> - **Further reading**:
>     - @[[#存储芯片规格:]]
>     - @[[#SRAM 常用芯片:]]
> - **See also**(UD):
>     - @[[ca-asgn#3-1-22. 定长指令的直接寻址范围]]
>     - @[[ca-asgn#4-2-5. DRAM 的地址与数据引脚]]
>     - @[[ca-asgn#4-2-11. 按字编址的容量]]

###### 存储芯片规格:

*规格记号的意味*：

$n\mathrm{K}\times m \mathrm{b}$ 或 $n\mathrm{K}\times m$ 表示存储芯片的**总容量**（**字数 × 字长（位数）**）

- $n\mathrm K$：存储单元的数量，即可寻址的单元数。
- $m \mathrm{b}$：每个存储单元存储的二进制位数，即一次读写的数据位数。

注意总容量按 KB (前字节)计算时公式为 $\dfrac{n\times m}{8}$（规格里是 Kb @[[#容量单位与编址方式:]]）

<u>示例</u>:

| 存储芯片      | 规格                              | 存储单元数 | 数据线数 |   总容量 |
| --------- | ------------------------------- | ----: | ---: | ----: |
| SRAM 2114 | $1\mathrm K\times4 \mathrm{b}$  |  1024 |    4 | 512 B |
| SRAM 6264 | $8\mathrm K\times8 \mathrm{b}$  |  8192 |    8 |  8 KB |
| DRAM 2164 | $64\mathrm K\times1 \mathrm{b}$ | 65536 |   1  |  8 KB |

*与数据线和地址线的关系*：

> **前置**: @[[#数据线和地址线:]]

- **地址位数**：$\log_2(n\times1024)$  
  **字数**对应的是**地址线**。字数越多，也就是存储单元越多，需要用来区分存储单元的地址位数越多。
- **数据位宽**：$m$  
  **字长**对应的是**数据线**。字长越长，也就是每个存储单元存的数据越长，需要操作这些数据的总线位数越多

<u>示例</u>: $1\mathrm{K}\times 4 \mathrm{b}$

10 根地址线 (`A9~A0`) 选中 001H 这一行，4 根数据线 D3~D0 同时输出 1010。

```txt
                             D3  D2  D1  D0    每个单元 4 位 (4b)
                           ┌───┬───┬───┬───┐
                     000H  │ 0 │ 1 │ 1 │ 0 │  ┐
                           ├───┼───┼───┼───┤  │
A9~A0 = 0000000001 → 001H  │ 1 │ 0 │ 1 │ 0 │  │ 1024 个单元 (1K)
                           ├───┼───┼───┼───┤  │
                      ...  │ ⋮ │ ⋮  │ ⋮ │ ⋮  │  │
                           ├───┼───┼───┼───┤  │
                     3FFH  │ 1 │ 1 │ 0 │ 0 │  ┘
                           └───┴───┴───┴───┘
```

以 `0` 为基开始编址也是后面题目给出的地址都是啥啥 `FFH` 的原因

> __*Back to*__... <!-- omn@backlinks:v2:f863bc322d78cb83 -->
>
> - **Further reading**:
>     - @[[#SRAM 常用芯片:]]
>     - @[[#确定芯片排列:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#4-2-5. DRAM 的地址与数据引脚]]

###### SRAM 常用芯片:

> **前置**:
> 
> - @[[#数据线和地址线:]]
> - @[[#存储芯片规格:]]

*SRAM 2114*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.487](attachment/CA_LQQ_PPT_Binder.pdf#page=487)

<img src="attachment/3595e312a67268f162ba4f7d63011d2b.png" width="305" alt="">

- 地址端 `A9~A0`
- 数据端 `D3~D0`
- 控制端: 都是低电平有效（比如在上图 `10` 号端口输入 `0` 则写使能；可以理解为输入 $\mathrm{WE}=0$ 则有 $\overline{\mathrm{WE}}=1$ $\dashrightarrow$ `1` 激活这个端口的功能）
	- 片选 $\mathrm{\overline{CS}}$: 有效时**选中芯片**
	- 写使能 $\mathrm{\overline{WE}}$: 有效时**允许写入芯片**
- 电源相关 VCC GND

*SRAM 6264*:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.488](attachment/CA_LQQ_PPT_Binder.pdf#page=488)

<img src="attachment/520002406a4b3f51db73a96d05615482.png" width="273" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:12c0c6db1644a27f -->
>
> - **Further reading**: @[[#确定芯片排列:]]
> - **See also**(UD): @[[#知识点索引:]]



###### 74LS138:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.512](attachment/CA_LQQ_PPT_Binder.pdf#page=512)

<img src="attachment/2f01aad90f8fbeb7762b4507655e1c40.png" width="687" alt="">

- **使能端**：译码器**仅在 `G1 /G2A /G2B = 100` 时正常工作**
- **输入端**：输入越大，`0` 处在的位置从 $\overline{Y_{0}}$ 到 $\overline{Y_{7}}$ 移动 ($\overline{Y_{输入值}}=0$)

> __*Back to*__... <!-- omn@backlinks:v2:415345da3c04eff4 -->
>
> - **See also**(UD):
>     - @[[#确定全地址译码电路逻辑:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
> - **Further reading**:
>     - @[[#全地址译码设计:]]
>     - @[[#部分地址译码设计:]]

#### 全地址译码的主存逻辑设计

*设计流程*：

1. 计算**芯片数量**(如何排列) @[[#确定芯片排列:]]
2. 确定**片内地址**和**片选地址分配** @[[#确定地址总线分配:]]
3. 根据**译码电路**要求不同**确定片选逻辑** @[[#确定全地址译码电路逻辑:]]
4. CPU **连线**

> **也见**: 理解什么是全地址译码，虽然看也可以把全地址的题解出来 @[[#地址译码方式区别:]]

<u>例题</u>:

> **To**: @[[ca-asgn#4-5-2. 用 2K × 4 b 芯片组成 8 KB 存储器]]

###### 确定芯片排列:

> **前置**:
> 
> - @[[#容量单位与编址方式:]]
> - @[[#存储芯片规格:]]
> - @[[#SRAM 常用芯片:]]

*计算芯片数*：

> **Ref**: @[CA_LQQ_PPT_Binder, p.505](attachment/CA_LQQ_PPT_Binder.pdf#page=505)  

给定固定规格 $n_{0}\mathrm{K}\times m_{0} \mathrm{b}$ 的芯片，要求组成更大规格 $n_{1}\mathrm{K}\times m_{1} \mathrm{b}$ 的存储器。根据 $n, m$ 的大小分别进行扩展：

- **位扩展**: 扩展位数(字长)，各芯片的**数据端口相拼接**，满足位数要求
   $$ \text{(所需片数) }m=\frac{m_{1}}{m_{0}} $$
   > e.g., 比如通过将 $m=2$ 片**字长**（位数）为 $m_{0}=4$ 的 2114 ($1\mathrm{K}\times4 \mathrm{b}$) SRAM 芯片的数据线 (四位 `D3~D0`) 拼起来，可以得到八位数据线 `D7~D0`
- **字扩展**：扩展存储单元数(字数)，若干芯片组成**连续地址空间的存储器**，满足字数要求
   $$ \text{(所需组数) }n=\frac{n_{1}}{n_{0}} $$
   > e.g., 每组用 2 片 2114（$1\mathrm{K}\times 4 \mathrm{b}$）做位扩展，得到 $1\mathrm{K}\times 8 \mathrm{b}$。取 $n=4$ 组，**共用**数据线 `D7~D0` 和片内地址线 `A9~A0`，用 `A11`、`A10` 译码，每次只选通一组。这样**字数**从 $1\mathrm{K}$ 扩展到 $4\mathrm{K}$，**字长**仍为 8 位，共需 $4\times 2=8$ 片。

这两种拓展可以按**任意先后顺序进行**：  

- 先扩展位数，再扩展单元数
- 先扩展单元数，再扩展位数

怎么来都差球不多，最后排列的**结果都是一样的**

<u>示例</u>: $2\mathrm{K}\times 4\mathrm{b}$ 扩展至 $8\mathrm{KB}$ 存储器

```txt
             高4位         低4位
            D7~D4         D3~D0

第 0 组     [ 2K×4 ]      [ 2K×4 ]    2KB
第 1 组     [ 2K×4 ]      [ 2K×4 ]    2KB
第 2 组     [ 2K×4 ]      [ 2K×4 ]    2KB
第 3 组     [ 2K×4 ]      [ 2K×4 ]    2KB

合计 8KB
```

<u>例题</u>:

- 同种芯片组合 @[CA_LQQ_PPT_Binder, p.505](attachment/CA_LQQ_PPT_Binder.pdf#page=505)

> __*Back to*__... <!-- omn@backlinks:v2:388cfe721e066d22 -->
>
> - **Further reading**:
>     - @[[#确定地址总线分配:]]
>     - @[[#地址译码方式区别:]]
>     - @[[#不同容量芯片组合的逻辑设计(例题):]]
>     - @[[#全地址译码设计:]]
> - **Related knowledge**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-5-2. 用 2K × 4 b 芯片组成 8 KB 存储器]]

###### 确定地址总线分配:

> **前置**: @[[#确定芯片排列:]]

给定 CPU 提供的**地址总线** `Ax~Ay`，要求将总线的每一位正确分配到选用的存储芯片的地址端口上。根据以下步骤确定：

1. 根据**最大的**芯片的规格 $n_{0}\mathrm{K}\times m_{0} \mathrm{b}$，计算出每片芯片的**片内单元选择需要的位数**为
   $$ (\text{片内地址})a=\log_{2}(1024\cdot n_{0}) $$
   然后**每个芯片**的地址端都连选出来这些地址线
   > e.g., 每片 2114 的规格为 $1\mathrm{K}\times 4 \mathrm{b}$，即 $n_0=1$，片内有 $1\times 1024=2^{10}$ 个存储单元，故 $a=\log_2(1024n_0)=10$。将 CPU 的低 10 位地址线 `A9~A0` 分别接到**全部 8 片** 2114 的同名地址端。
2. 根据题意判断：
	- 如果题目明说了是**全地址译码**且给出了**地址范围**，那就直接下一步 @[[#确定全地址译码电路逻辑:]]
	- 如果题目**没有明说译码方式**：自行设计合理的片选译码电路
		1. 根据排列的组数 $n=\dfrac{n_{1}}{n_{0}}$，计算出需要**分给片选的地址线位数*至少*为**
		   $$ (\text{片选})c=\log_{2}n $$
		   （$n$ 需要按 $2^{k}$ 向上取整）  
		2. 从低位开始，在剩余的地址总线中选出 $c$ 位按**真值表组合**直接确定每一组片选信号 $\mathrm{\overline{CS}}$ 的连接  
		
		另：**芯片规格不同情况**的 *特殊情况* 处理 @[[#不同容量芯片组合的逻辑设计(例题):]] 

<u>例题</u>:

- 没有明说译码方式 @[CA_LQQ_PPT_Binder, p.506](attachment/CA_LQQ_PPT_Binder.pdf#page=506)

> __*Back to*__... <!-- omn@backlinks:v2:fd361087e4a573ae -->
>
> - **Further reading**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **Related knowledge**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-1-9. 片选地址线]]
>     - @[[ca-asgn#4-1-10. 片内地址线]]

###### 确定全地址译码电路逻辑:

这一步的任务是：确定译码方式后，根据题目要求的译码电路确定具体的**片选端口 $\mathrm{\overline{CS}}$ 连接**。一般需要确定以下题目提供的信号线的接线：

- **读写信号** $\mathrm{\overline{MEMR}}$、$\mathrm{\overline{MEMW}}$
- **剩余的地址总线**

*地址范围转换*：

**全地址译码**需要先将给出的十六进制**地址范围转成二进制**

<u>示例</u>:

```txt
3E000H~3FFFFH

3E000H = 0011 1110 0000 0000 0000
3FFFFH = 0011 1111 1111 1111 1111
```

*使用译码器*：

反正一般都是考 [[#74LS138:|74KS138]] 这个 3-8 译码器，需要知道它里面端口的含义。下面据此确定片选地址分配

- **输入端**：`CBA`  
  从**低位刨三位**选完片内地址线后剩下的地址总线分别接入 `CBA`
- **输出端**：`/Y7~/Y0`  
  有**多少组**芯片就**从低位分多少个输出端口**接到各组的 $\mathrm{\overline{CS}}$ 上
- **使能端**：`G1 /G2A /G2B`：  
  根据上述的地址范围转换，现在地址总线上剩下的**每一位都是确定的**(如 `A11=0`, `A12=0`)，根据 [[#片选组合电路设计:]] 的方法连接这些**使能端**

*使用门电路*：

根据 [[#片选组合电路设计:]] 的方法直接连接**片选**

> __*Back to*__... <!-- omn@backlinks:v2:04ea1fd845e30c81 -->
>
> - **See also**(UD):
>     - @[[#地址范围的计算:]]
>     - @[[ca-asgn#4-5-2. 用 2K × 4 b 芯片组成 8 KB 存储器]]

###### 片选组合电路设计:

> **Ao**: @[CA_LQQ_PPT_Binder, p.517-518](attachment/CA_LQQ_PPT_Binder.pdf#page=517)

不管你是从哪跳到这里的，你现在都有：

- **输入**：一串数值确定的二进制位和读写信号线
  > e.g., `A13 A12 A11 = 101` 和 `/MEMW`, `/MEMR`
- **输出**：以下两种中一个
	- 片选 $\mathrm{\overline{CS}}$
	- 使能端 $\mathrm{G_{1}}$, $\mathrm{\overline{G_{2A}}}$, $\mathrm{\overline{G_{2B}}}$

*连接方法*：

现在对输入进行如下连接接到输出：

- 输出为**片选** $\mathrm{\overline{CS}}$: 目的是得到一个输出 "`0`"
	1. 对于输入中值为 `0` 的位，全部通过**或非门**连接后接入一个**与非门**
	2. 对于输入中值为 `1` 的位，全部直接接入同一个**与非门**
	3. 处理读写信号线按 [[#"访存有效信号" 的确定:]] 的方法确定 $E$ 并直接接入同一个**与非门**
	4. 将**与非门的输出**接到 $\mathrm{\overline{CS}}$ 上
- 输出为**使能端** $\mathrm{G_{1}}$, $\mathrm{\overline{G_{2A}}}$, $\mathrm{\overline{G_{2B}}}$: 目的是得到输出 "`100`"
	1. 对于输入中值为 `0` 的位，全部通过**或门**连接后接入 $\mathrm{\overline{G_{2A}}}$
	2. 对于输入中值为 `1` 的位，全部通过**与非门**连接后接入 $\mathrm{\overline{G_{2B}}}$
	3. 处理读写信号线按 [[#"访存有效信号" 的确定:]] 的方法确定 $E$ 并直接接入 $\mathrm{G_{1}}$
 
这只是公式的方法，反正最终目的是让译码输出低电平，可以自行探索不同方案

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.517](attachment/CA_LQQ_PPT_Binder.pdf#page=517)

<img src="attachment/6ba24a304a699122c91f84e2a5cc196e.png" width="316" alt="">

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.518](attachment/CA_LQQ_PPT_Binder.pdf#page=518)

<img src="attachment/27f5faee890ab2d93d4abf8e8d4cd69f.png" width="320" alt="">

<u>例题</u>: 根据**电路连接反过来推出地址范围**

> **摘录**(图像): @[[ca-asgn#4-5-1. 反推地址范围与补接片选电路|“作业 4 - 五、1.”]]

<img src="attachment/6f4c674360ef660806d8024284a5afe1.png" width="524" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:a6981aca8dc0bb31 -->
>
> - **See also**(UD):
>     - @[[#确定全地址译码电路逻辑:]]
>     - @[[#地址范围的计算:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-5-1. 反推地址范围与补接片选电路]]

###### "访存有效信号" 的确定:

定义一个 “访存有效信号” $E$，按如下步骤确定实际电路：

1. 将所有读写信号**统一转换为高有效**:
2. 接**或门**
3. 然后**化简电路**

<u>示例</u>:

读写信号为 $\mathrm{\overline{R}}/\mathrm{\overline{W}}$ (低有效读，低有效写)

1. 将所有读写信号**统一转换为高有效**:
	1. 先记原本的输入分别为 $r$ 和 $w$
	2. 转为高有效 $r'=\overline{r}$, $w'=\overline{w}$
2. 接**或门**: $E=r' +w'$
3. 然后**化简电路**: $E=r' +w'=\overline{r}+\overline{w}=\overline{r\cdot w}$

结果就是用一个**与非门**表示 $E$

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.518](attachment/CA_LQQ_PPT_Binder.pdf#page=518)

<img src="attachment/ad2d7e5015e328e13bed70c2b0f00853.png" width="235" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:ffe905c6d7946adb -->
>
> - **See also**(UD): @[[#片选组合电路设计:]]

#### 其他类型的主存逻辑设计

###### 地址译码方式区别:

> **Ref**: @[CA_LQQ_PPT_Binder, p.514](attachment/CA_LQQ_PPT_Binder.pdf#page=514)

*引入*：

CPU 想要能够操作计算机主存的**每一个存储单元**，而其实主存是由一个个更小的存储器（存储芯片）拼起来的，这些存储单元**分散在一堆存储芯片**中。CPU 给出**一个地址**，主存要从中确定两件事以找到 CPU 想要的存储单元：

- **片选**：选中**哪一组**芯片？
- **片内地址**：访问这一组的**哪个单元**？

CPU 只需要给出一长串信号线（地址总线），主存的逻辑设计要考虑的事可就多了。具体如何使用传过来的地址信号读取特定的存储单元取决于各个存储器的译码方式设计。主要有如下译码方式：

- **全地址译码**：**有多少用多少**  
  地址位**全部**参与片选，设计一个存储器时，用掉 CPU 提供的地址总线**所有位**
- **部分地址译码**：**按需使用**  
  设计一个存储器时，只看当前所用芯片数量决定使用多少位数作为片选。
- **线译码**：直接用地址线或其反相信号作片选信号。下例只用一根高位地址线选组，属于部分地址译码的特例。

<u>示例</u>:

> **前置**: @[[#确定芯片排列:]]

CPU 提供 `A15~A0` 共 16 根地址线，按字节编址，可寻址 $2^{16}\mathrm{B}=64\mathrm{KB}$。现用 4 片 $1\mathrm{K}\times 4\mathrm{b}$ 的 RAM 组成 **2 KB** 存储器：

- **位扩展**：每 2 片并成一组，分别接 `D7~D4` 和 `D3~D0`，每组为 $1\mathrm{K}\times 8\mathrm{b}$。
- **字扩展**：用 2 组扩展为 $2\mathrm{K}\times 8\mathrm{b}$，访问这块存储器时，每次选中一组。

设计*片内地址*：

每组 $1\mathrm{K}\times 8 \mathrm{b}$ 芯片（位扩展而成）芯片都长下面这样：

   ```txt
                      片内地址  高4位   低4位
                                D7~D4   D3~D0    每个存储单元共 8 位 (8b)
                              ┌───────┬───────┐
                        000H  │   5   │   6   │  ┐
                              ├───────┼───────┤  │
                        001H  │   3   │   A   │  │ 1024 个单元 (1K)
                              ├───────┼───────┤  │
                         ...  │  ...  │  ...  │  │ 
                              ├───────┼───────┤  │
   A9~A0 = 1111111111 → 3FFH  │   B   │   C   │  ┘
                              └───────┴───────┘
   ```

我们有 **1024 个 (1K) 存储单元**需要区分，显然可以直接用 `A9~A0` 这十根地址线组成 $2^{10}=1024$ 种不同的数字区分他们，于是将 `A9~A0` 划给**片内地址

设计*片选*：

还剩 `A15~A10` 这 6 位。课件给出了三种接法，表中两组的选中条件均按 `A15~A10` 的顺序写，`X` 表示该位不参与译码。

| 译码方式   | 参与片选的地址线  | 第 1 组选中条件 | 第 2 组选中条件 | 每个单元的地址数 |
| ------ | --------- | :-------: | :-------: | -------: |
| 全地址译码  | `A15~A10` | `000100`  | `000101`  |      $1$ |
| 部分地址译码 | `A11~A10` | `XXXX00`  | `XXXX01`  | $2^4=16$ |
| 线译码    | `A10`     | `XXXXX0`  | `XXXXX1`  | $2^5=32$ |

在这三种接法中，其实只需 1 位（也就是 `A10`）就能区分两组（`0` 选第 1 组，`1` 选第 2 组）区别在于还要检查哪些高位，才能确定**这块存储器是否响应**。

- **全地址译码**要求 `A15~A11 = 00010`。第 1 组占 `1000H~13FFH`，第 2 组占 `1400H~17FFH`。超出这个范围，两组都不选。
- **部分地址译码**只要求 `A11 = 0`，`A15~A12` 可任取。
- **线译码**不检查 `A15~A11`。图中片选端低有效，故 `A10` 直接接第 1 组的 $\overline{\mathrm{CS}_1}$，经反相器接第 2 组的 $\overline{\mathrm{CS}_2}$

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.515](attachment/CA_LQQ_PPT_Binder.pdf#page=515)

<img src="attachment/3535eb5f34015fa7a5b2f83a8dc6a57d.png" width="524" alt="">

*地址重叠*：

**多个 CPU 地址指向同一个存储单元**，就叫地址重叠。若有 $k$ 根地址线既不用作片内地址，也不参与片选，固定其余位后，这 $k$ 位有 $2^k$ 种取值，所以同一个单元有 $2^k$ 个地址。地址重叠会**破坏地址空间的连续性**

> e.g., 只改变高 5 位 `A15~A11`，下面三个地址还会选中同一个存储单元吗？
>
> $$ \begin{aligned} \mathrm{02AAH} &= \underbrace{0000\;0}_{A_{15}\sim A_{11}}\;\underbrace{010\;1010\;1010}_{A_{10}\sim A_0}\\ \mathrm{12AAH} &= \underbrace{0001\;0}_{A_{15}\sim A_{11}}\;\underbrace{010\;1010\;1010}_{A_{10}\sim A_0}\\ \mathrm{FAAAH} &= \underbrace{1111\;1}_{A_{15}\sim A_{11}}\;\underbrace{010\;1010\;1010}_{A_{10}\sim A_0} \end{aligned} $$
>
> - **线译码**：不看 `A15~A11`。三个地址的 `A10` 都是 `0`，`A9~A0` 都是 `1010101010`，所以都选中**第 1 组的 `2AAH` 单元**。
> - **部分地址译码**：还要看 `A11`。`02AAH` 和 `12AAH` 的 `A11 = 0`，仍选中同一单元。`FAAAH` 的 `A11 = 1`，两组都不选。
> - **全地址译码**：按上图的接法，只有 `12AAH` 满足 `A15~A11 = 00010`，选中该单元。`02AAH` 和 `FAAAH` **可分配给其他存储器**。

虽然地址总线 `A15~A0` 理论上可以选出 $2^{16}=64\mathrm{K}$ 个不同地址，这三种接法对于这一个存储器的**实际容量都是 2 KB**。部分译码电路较简单，但同一块存储器会占用多段地址空间。全译码电路较复杂，本例只占用 `1000H~17FFH`，其余地址可分配给**其他存储器**

> **也见**: 全地址和部分地址译码的优缺点对比 @[CA_LQQ_PPT_Binder, p.534](attachment/CA_LQQ_PPT_Binder.pdf#page=534)

> __*Back to*__... <!-- omn@backlinks:v2:14c94476f8683213 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#4-1-9. 片选地址线]]
>     - @[[ca-asgn#4-3-4. 部分译码下的地址唯一性]]
>     - @[[ca-asgn#4-3-9. 部分译码与地址连续性]]
> - **Further reading**: @[[#全地址译码设计:]]

###### 存储器设计相关题干信息:

*提供信息*：

根据提供的信息不同，对应题型也不同

- *原材料*：
	- **芯片规格** $n \mathrm{K} \times m \mathrm{b}$
	- 芯片个数/种类
	
> e.g., “用若干 $1\mathrm{K}\times4\mathrm{b}$ 的 SRAM 2114 和 $2\mathrm{K}\times 8\mathrm{b}$ 的 ROM 设计...”
	
- *目标存储器规格*：
	- **明说**： 1K x 4b
	- **仅字数**： 1K
	- **容量**： `8KB`
- 地址总线：`A19~A0`，“地址线 20 位”
- 数据总线：`D7~D0`，“数据线 8 位”
- 控制端口：读 $\overline{\mathrm{MEMR}}$
- 片选要求：要求用 74LS138
- 地址范围：`20000H~21FFFH`
- 译码方式要求：“使用全译码”, 给出地址范围

*条件翻译*：

目标规格可以不明说，而是根据题目其他信息互推：

- 地址范围
- 地址总线位数
- 容量

*典型题型*：

- **全都给了**，要求设计整个存储器 $\dashrightarrow$ 全地址译码存储器设计大题 @[[#全地址译码的主存逻辑设计]]
- + 地址总线 + 地址范围 $\dashrightarrow$ 地址分配 @[[ca-asgn#4-1-9. 片选地址线]] @[[ca-asgn#4-1-10. 片内地址线]]

###### 地址范围的计算:

> **To**: 

基本上就是用 [[#确定全地址译码电路逻辑:]] 中计算地址的方法再结合 [[#容量单位与编址方式:]] 进行十六进制加减法，可能需要用到 [[#片选组合电路设计:]] 处理组合逻辑设计的方法，求出他想要的东西。

<u>例题</u>:

- 给出地址算片选 @[[ca-asgn#4-2-4. 两片 8 KB 芯片的片选逻辑]]
- 给出部分译码的片选计算重叠地址 @[[ca-asgn#4-2-3. 部分译码与地址重叠]]
- 给容量计算地址范围 @[[ca-asgn#4-1-3. 8 KB 芯片的地址范围]]
- 给地址范围算容量 @[CA_LQQ_PPT_Binder, p.508](attachment/CA_LQQ_PPT_Binder.pdf#page=508) @[[ca-asgn#4-2-6. ROM 与 RAM 总容量]]

*注意位数对齐*:

数清楚位数，注意给出的地址范围是不是前面偷偷加零了

<u>例题</u>: `8000H~0BFFFH`, 第二个地址 `BFFFH` 前面偷偷加个零 @[[ca-asgn#4-2-4. 两片 8 KB 芯片的片选逻辑]]

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 不同容量芯片组合的逻辑设计(例题):

> **前置**:
> 
> - $2^{n}\mathrm{B}$ @[[#计算机主要性能指标:]]
> - 按字节编址 @[[#容量单位与编址方式:]]
> - @[[#确定芯片排列:]]
> - @[[#确定地址总线分配:]]
> - 十六进制加法 @[[#不同数制下的加减法:]]

<u>例题</u>:

> **Ao**: 课件忘记说明字长为 8 了 @[CA_LQQ_PPT_Binder, p.508-510](attachment/CA_LQQ_PPT_Binder.pdf#page=508)

1. 目标规格由**地址范围**给出，需要据此计算得到**目标容量**  
   根据十六进制的首末地址，这里**按字节编址**，则
   $$ N=(\text{末地址}+1)-\text{首地址},\qquad (\text{容量,KB})\;b=\frac{N\cdot u}{1024} $$
   其中 $u=1$（表示一个地址对应一字节）
   > e.g., 按字节编址，分别算 ROM、RAM 两区：
   > - ROM 区 `0000H~07FFH`，共 `(07FFH + 1) - 0000H = 0800H` 个地址，即 **2 KB**。
   > - RAM 区 `0800H~13FFH`，共 `(13FFH + 1) - 0800H = 0C00H` 个地址，即 **3 KB**。
2. **分配芯片和地址空间**：按照 [[#确定芯片排列:]] 的方法，给每个存储区间分配存储芯片，遵循**从低到高，先大后小**的原则。地址使用以下公式计算（十六进制加减法）:
   $$ \text{本组末地址}=\text{本组首地址}+芯片容量-1,\qquad \text{下一组首地址}=\text{本组末地址}+1 $$
   > e.g., RAM 区需要 3KB，给出了 2KB, 1KB 的芯片，那就从 RAM 区的地址低端 `0800H` 开始，先用 2KB 的大芯片填（占用 `0800H~0FFFH`, 2KB），再用 1KB 的芯片填充剩下的 1KB 空间（`1000H~13FFFH`, 1KB）
3. **确定片内地址和片选逻辑**：
	- *片内地址*：根据 [[#确定地址总线分配:]] 的方法分配
	   > e.g., 两片 2K 的各接 `A10~A0`（11 位），1K 的只接 `A9~A0`（10 位）
	
	- *片选逻辑*：由于**各组大小不同**，光看组数算不出每组的片选位数（[[#确定地址总线分配:|原链接]]中的 *特殊情况*）现在需要将**容量小的芯片没用到的地址位加入片选位**（原因见下文）
	   > e.g., 两片 2K 的 RAM、ROM 各接 `A10~A0`（11 位），1K RAM 的只接 `A9~A0`（10 位）
	   > - 2 KB ROM，`0000H~07FFH` 对应 `00X`，$CS_0=\overline{A_{12}}\,\overline{A_{11}}$。
	   > - 2 KB RAM，`0800H~0FFFH` 对应 `01X`，$CS_1=\overline{A_{12}}A_{11}$。
	   > - 1 KB RAM，`1000H~13FFH` 对应 `100`，$CS_2=A_{12}\overline{A_{11}}\,\boxed{\overline{A_{10}}}$ (没用到的 $A_{10}$ 加入片选中)
	   > 
1. **主存与 CPU 的连接**

*需要将未用地址位加入片选位的原因*：

在上面的片选逻辑确定种，最后一片若只看 `A12 A11 = 10`，则 `1400H~17FFH` 也会选中它。加上 `A10 = 0` 就只取这个 2K 块的前 1K。

> e.g., 若把 `0800H~0FFFH` 的 2 KB RAM 换成两片 1 KB RAM，两片都有 `A12 A11 = 01`，还得靠 `A10` 区分:
> 
> - 前一片 `0800H~0BFFH` 的片选条件为 $A_{12}\overline{A_{11}}\,\overline{A_{10}}$
> - 后一片 `0C00H~0FFFH` 的片选条件为 $A_{12}\overline{A_{11}}\,A_{10}$

> __*Back to*__... <!-- omn@backlinks:v2:ba1139223d4e4d66 -->
>
> - **See also**(UD):
>     - @[[#确定地址总线分配:]]
>     - @[[ca-asgn#4-1-3. 8 KB 芯片的地址范围]]
>     - @[[ca-asgn#4-2-6. ROM 与 RAM 总容量]]
>     - @[[ca-asgn#4-5-1. 反推地址范围与补接片选电路]]
> - **Further reading**: @[[#全地址译码设计:]]



### 磁表面存储器 #Pending

作业里只出现了磁盘的速度指标的题，其他都没考到。

- 存储原理 @[CA_LQQ_PPT_Binder, p.549](attachment/CA_LQQ_PPT_Binder.pdf#page=549)
	- 磁层
	- 磁头
	- 写入 @[CA_LQQ_PPT_Binder, p.550](attachment/CA_LQQ_PPT_Binder.pdf#page=550)
	- 读出 @[CA_LQQ_PPT_Binder, p.551](attachment/CA_LQQ_PPT_Binder.pdf#page=551)
- 磁记录编码方式 @[CA_LQQ_PPT_Binder, p.552](attachment/CA_LQQ_PPT_Binder.pdf#page=552)
	- 归零制（RZ）
	- 不归零制（NRZ）
		- 不归零-1 制（NRZ1） @[CA_LQQ_PPT_Binder, p.553](attachment/CA_LQQ_PPT_Binder.pdf#page=553)
			- 波形 @[CA_LQQ_PPT_Binder, p.554](attachment/CA_LQQ_PPT_Binder.pdf#page=554)
			- 外同步 @[CA_LQQ_PPT_Binder, p.555](attachment/CA_LQQ_PPT_Binder.pdf#page=555)
		- 调相制（PM） @[CA_LQQ_PPT_Binder, p.556](attachment/CA_LQQ_PPT_Binder.pdf#page=556)
			- 波形与自同步 @[CA_LQQ_PPT_Binder, p.557](attachment/CA_LQQ_PPT_Binder.pdf#page=557)
		- 调频制（FM） @[CA_LQQ_PPT_Binder, p.558](attachment/CA_LQQ_PPT_Binder.pdf#page=558)
			- 波形与自同步 @[CA_LQQ_PPT_Binder, p.559](attachment/CA_LQQ_PPT_Binder.pdf#page=559)
		- 改进型调频制（$\mathrm{M^2F}$） @[CA_LQQ_PPT_Binder, p.560](attachment/CA_LQQ_PPT_Binder.pdf#page=560)
			- 波形与自同步 @[CA_LQQ_PPT_Binder, p.561](attachment/CA_LQQ_PPT_Binder.pdf#page=561)
- 磁盘存储器
	- 组成 @[CA_LQQ_PPT_Binder, p.562](attachment/CA_LQQ_PPT_Binder.pdf#page=562)
		- 磁盘控制器
		- 磁盘驱动器
			- 盘片、磁头、定位系统、传动系统
	- 信息分布
		- 盘组、记录面、磁道 @[CA_LQQ_PPT_Binder, p.563](attachment/CA_LQQ_PPT_Binder.pdf#page=563)
		- 扇区 @[CA_LQQ_PPT_Binder, p.564](attachment/CA_LQQ_PPT_Binder.pdf#page=564)
		- 圆柱面 @[CA_LQQ_PPT_Binder, p.565](attachment/CA_LQQ_PPT_Binder.pdf#page=565)
		- 磁道格式 @[CA_LQQ_PPT_Binder, p.566](attachment/CA_LQQ_PPT_Binder.pdf#page=566)
			- 索引脉冲、间隔
			- 扇区
				- 标志区
				- 数据区
	- 磁盘寻址信息 @[CA_LQQ_PPT_Binder, p.567](attachment/CA_LQQ_PPT_Binder.pdf#page=567)
		- 驱动器号、圆柱面号、磁头号、扇区号、交换量
	- <u>技术指标</u>
		- <u>记录密度</u> @[CA_LQQ_PPT_Binder, p.568](attachment/CA_LQQ_PPT_Binder.pdf#page=568)
			- 道密度
			- 位密度
		- <u>存储容量</u> @[CA_LQQ_PPT_Binder, p.569](attachment/CA_LQQ_PPT_Binder.pdf#page=569)
			- 非格式化容量
			- 格式化容量
		- <u>速度指标</u> @[CA_LQQ_PPT_Binder, p.569](attachment/CA_LQQ_PPT_Binder.pdf#page=569)
			- 平均定位时间
				- **平均寻道时间**
				- **平均旋转等待时间**
			- **数据传输率**
- 循环校验码（CRC）@[[#CRC 校验:]] 

###### CRC 校验:

> **To**: @[CA_LQQ_PPT_Binder, p.570](attachment/CA_LQQ_PPT_Binder.pdf#page=570)

- 有效信息、生成多项式与余数
- 编码 @[CA_LQQ_PPT_Binder, p.571](attachment/CA_LQQ_PPT_Binder.pdf#page=571)
- 译码与纠错 @[CA_LQQ_PPT_Binder, p.572](attachment/CA_LQQ_PPT_Binder.pdf#page=572)
	- 单比特纠错

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

### 计算机三级存储体系

- 三级存储结构 @[CA_LQQ_PPT_Binder, p.574](attachment/CA_LQQ_PPT_Binder.pdf#page=574)
	- Cache @[CA_LQQ_PPT_Binder, p.575](attachment/CA_LQQ_PPT_Binder.pdf#page=575)
	- 主存
	- 外存
- Cache 与主存的映射 @[CA_LQQ_PPT_Binder, p.576](attachment/CA_LQQ_PPT_Binder.pdf#page=576)
	- 等长分块
	- 映射方式
		- 直接映射
		- 全相联映射
		- 组相联映射
	- 替换算法 @[CA_LQQ_PPT_Binder, p.577](attachment/CA_LQQ_PPT_Binder.pdf#page=577)
		- 最不经常使用（LFU）
		- 近期最久未使用（LRU）
		- 随机替换
	- Cache 读写
		- Cache 写 @[CA_LQQ_PPT_Binder, p.578](attachment/CA_LQQ_PPT_Binder.pdf#page=578)
			- 通写
			- 回写
		- Cache 读 @[CA_LQQ_PPT_Binder, p.579](attachment/CA_LQQ_PPT_Binder.pdf#page=579)
			- 旁路式读
			- 通过式读
- 主存与外存的映射 @[CA_LQQ_PPT_Binder, p.580](attachment/CA_LQQ_PPT_Binder.pdf#page=580)
	- 虚拟存储器
	- 虚实地址映射

## 第五章 输入输出系统

输入输出系统（I/O）负责主机与外设之间的信息交换。

涉及以下两种硬件：

- **总线**提供共享的传输通路
- **接口**负责缓冲数据、转换格式

基于主机与外设进行信息交换的不同考量，有以下三种 I/O 控制方式：

- **直接程序传送**由 CPU 主动读写外设
- **中断**方式下，外设就绪后通知 CPU，由 CPU 执行中断服务程序传送数据
- **DMA** 方式下，DMA 控制器直接在主存与外设之间传送数据。

*概念*：

1. **[[#总线]]**
2. **[[#接口]]**
3. **[[#直接程序传送]]**
4. **[[#中断]]**
5. **[[#DMA]]**

- 本章小结 @[CA_LQQ_PPT_Binder, p.673](attachment/CA_LQQ_PPT_Binder.pdf#page=673)

### 总线

**总线**是一组供多个部件**分时共享**的信息传送线路，同一时刻由一个主设备控制。

*概念*：

- **总线**(概念) @[CA_LQQ_PPT_Binder, p.586](attachment/CA_LQQ_PPT_Binder.pdf#page=586)
- <u>总线分类</u>:
	- <u>按功能（层次）</u>: @[CA_LQQ_PPT_Binder, p.587](attachment/CA_LQQ_PPT_Binder.pdf#page=587)
		- **片内总线**（**内总线**）
		- **局部总线**（片级总线）
		- **系统总线**（板级总线）
		- **外总线**（通信总线）
	- <u>按时序控制方式</u>:
		- **同步总线** @[CA_LQQ_PPT_Binder, p.589](attachment/CA_LQQ_PPT_Binder.pdf#page=589)
		- **异步总线** @[CA_LQQ_PPT_Binder, p.590](attachment/CA_LQQ_PPT_Binder.pdf#page=590)
			- 主设备、从设备 @[CA_LQQ_PPT_Binder, p.591](attachment/CA_LQQ_PPT_Binder.pdf#page=591)
			- <u>异步应答方式</u>:
				- 不互锁 @[CA_LQQ_PPT_Binder, p.591](attachment/CA_LQQ_PPT_Binder.pdf#page=591)
				  <img src="attachment/a6ec6c80e2d5a753f704557fcfa98293.png" width="415" alt="">
				- 半互锁 @[CA_LQQ_PPT_Binder, p.592](attachment/CA_LQQ_PPT_Binder.pdf#page=592)
				  <img src="attachment/fde6dc53c00382ce1c8be81e8d77c0db.png" width="440" alt="">
				- 全互锁 @[CA_LQQ_PPT_Binder, p.592](attachment/CA_LQQ_PPT_Binder.pdf#page=592)
				  <img src="attachment/3090e09b8b1ea7422987ba15151b6428.png" width="441" alt="">
		- **扩展同步总线** @[CA_LQQ_PPT_Binder, p.593](attachment/CA_LQQ_PPT_Binder.pdf#page=593)
			- 等待周期 $T_w$
	- <u>按数据传送格式</u>: @[CA_LQQ_PPT_Binder, p.595](attachment/CA_LQQ_PPT_Binder.pdf#page=595)
		- 并行总线
		- 串行总线
- **总线仲裁** @[CA_LQQ_PPT_Binder, p.596](attachment/CA_LQQ_PPT_Binder.pdf#page=596)
	- 集中式仲裁 @[CA_LQQ_PPT_Binder, p.596](attachment/CA_LQQ_PPT_Binder.pdf#page=596)
		- 链式查询 @[CA_LQQ_PPT_Binder, p.597](attachment/CA_LQQ_PPT_Binder.pdf#page=597)
		- 计数器定时查询 @[CA_LQQ_PPT_Binder, p.598](attachment/CA_LQQ_PPT_Binder.pdf#page=598)
		- 独立请求 @[CA_LQQ_PPT_Binder, p.599](attachment/CA_LQQ_PPT_Binder.pdf#page=599)
	- 分布式仲裁 @[CA_LQQ_PPT_Binder, p.600](attachment/CA_LQQ_PPT_Binder.pdf#page=600)
- 总线标准 @[CA_LQQ_PPT_Binder, p.601](attachment/CA_LQQ_PPT_Binder.pdf#page=601)

*知识点*：

- 总线：@[CA_LQQ_PPT_Binder, p.586](attachment/CA_LQQ_PPT_Binder.pdf#page=586)
	- **概念**：一组能为多个部件分时共享的信息传送线路
	- **特点**：分时和**共享**
	- **功能**：在各部件之间传送**地址信息**、**数据**和**控制信号**（如读、写、应答）
- **总线层次**框图：
  > **X2**(img): @[CA_LQQ_PPT_Binder, p.588](attachment/CA_LQQ_PPT_Binder.pdf#page=588)
  > 
  > <img src="attachment/72be96c2a5e800e76c8161da651b3b6a.png" width="584" alt="">
- *系统总线传送的内容*：@[CA_LQQ_PPT_Binder, p.236](attachment/CA_LQQ_PPT_Binder.pdf#page=236)
	- **数据总线** AB
	- **地址总线** DB
	- **控制总线** CB
	
	<u>例题</u>: [[ca-asgn#5-2-1. 系统总线的组成]]
- 区分三个周期 @[CA_LQQ_PPT_Binder, p.594](attachment/CA_LQQ_PPT_Binder.pdf#page=594) @Pre:[[#三级时序系统]]
	- **时钟周期**：也叫**节拍** (就是那些 FT0, ST0, ST1, ...)
	- **总线周期**：经过总线的一次数据传送(*访存*)时间，通常**包含若干时钟周期**（但模型机的一个总线周期只包含一个时钟周期）（就是那些 $\mathrm{M}\rightarrow \mathrm{MDR}$ 的操作对应的时钟周期，需要拆开来就是一个总线周期对应多个时钟周期）
	- **工作周期**：**指令周期**中的一个操作阶段（就是那些FT, DT, ST, ET），一个工作周期可**包含多个总线周期**
- <u>各部件的总线类型</u>: @[CA_LQQ_PPT_Binder, p.595](attachment/CA_LQQ_PPT_Binder.pdf#page=595)
	- **CPU 内总线**：同步、并行
	- **系统总线**：同步、异步、扩展同步、并行
	- **外总线**：异步、并行、串行

### 接口

**I/O 接口**位于系统总线与外设之间，负责协调主机与外设在速度、数据格式和控制方式上的差异。

*概念*：

- (I/O) 接口 @[CA_LQQ_PPT_Binder, p.603](attachment/CA_LQQ_PPT_Binder.pdf#page=603)
- <u>接口分类</u>:
	- <u>按<strong>数据传送格式</strong></u>: @[CA_LQQ_PPT_Binder, p.605](attachment/CA_LQQ_PPT_Binder.pdf#page=605)
		- 并行接口
		- 串行接口
	- <u>按时序控制方式</u>: @[CA_LQQ_PPT_Binder, p.606](attachment/CA_LQQ_PPT_Binder.pdf#page=606)
		- 同步接口
		- 异步接口
	- <u>按 I/O 传送控制方式</u>: @[CA_LQQ_PPT_Binder, p.606](attachment/CA_LQQ_PPT_Binder.pdf#page=606)
		- 直接程序传送接口
		- 中断接口
		- DMA 接口
- **硬件隐指令**: 由硬件自动执行的一系列操作，无须程序员显式编写对应的机器指令，也无须从主存取出这条指令 @[CA_LQQ_PPT_Binder, p.607](attachment/CA_LQQ_PPT_Binder.pdf#page=607)
- <u>不同的 I/O 控制方式</u>: @[CA_LQQ_PPT_Binder, p.607](attachment/CA_LQQ_PPT_Binder.pdf#page=607)
	- 直接程序传送方式 @[[#直接程序传送]]
	- 中断方式 @[[#中断]]
	- DMA 方式 @[[#DMA]]

*知识点*：

- 接口的四种**功能**:
	- **寻址**: 根据 CPU 发来的地址码选中接口中的寄存器 @[CA_LQQ_PPT_Binder, p.603](attachment/CA_LQQ_PPT_Binder.pdf#page=603)
	- **数据缓冲**: 缓存待传送的数据，协调主机与外设的速度差异 @[CA_LQQ_PPT_Binder, p.603](attachment/CA_LQQ_PPT_Binder.pdf#page=603)
	- **预处理**: 完成以下转换 @[CA_LQQ_PPT_Binder, p.604](attachment/CA_LQQ_PPT_Binder.pdf#page=604)
		- 串并转换
		- 数据通路宽度转换
		- 电平转换
	- **控制逻辑**: 将 CPU 的命令解释为外设的操作信号，并将外设状态反馈给 CPU @[CA_LQQ_PPT_Binder, p.604](attachment/CA_LQQ_PPT_Binder.pdf#page=604)

### 直接程序传送

**直接程序传送**就是由 CPU 执行程序中的 I/O 指令，亲自完成与外设之间的数据传送。

根据是否需要查询外设状态，分为两种：

- **无条件传送**假定外设已就绪，直接读写
- **程序查询传送**中，CPU 反复读取接口状态字（**忙等**），直到外设就绪才读写数据

*概念*：

- 无条件传送(无条件直接程序传送方式)
	- 输入接口 @[CA_LQQ_PPT_Binder, p.611](attachment/CA_LQQ_PPT_Binder.pdf#page=611)
	- 输出接口 @[CA_LQQ_PPT_Binder, p.612](attachment/CA_LQQ_PPT_Binder.pdf#page=612)
- **程序查询传送方式**（条件传送） @[CA_LQQ_PPT_Binder, p.614](attachment/CA_LQQ_PPT_Binder.pdf#page=614)
	- 外设状态与状态字
		- 空闲
		- 工作
		- 结束
	- 输入流程 @[CA_LQQ_PPT_Binder, p.615](attachment/CA_LQQ_PPT_Binder.pdf#page=615)
	- 输出流程 @[CA_LQQ_PPT_Binder, p.617](attachment/CA_LQQ_PPT_Binder.pdf#page=617)

*知识点*：

- 无条件传送和条件传送的**优缺点**:
	- *无条件传送*：@[CA_LQQ_PPT_Binder, p.613](attachment/CA_LQQ_PPT_Binder.pdf#page=613)
	- *条件传送*：@[CA_LQQ_PPT_Binder, p.619](attachment/CA_LQQ_PPT_Binder.pdf#page=619)
		- 优点: 控制简单，硬件开销小
		- 缺点: 
			- 外设准备期间，CPU**查询等待**，**并行程度低**
			- CPU不能响应来自外部的**随机请求**，**实时性差**
- 程序查询传送的状态转移图:
  > **X2**(img): @[CA_LQQ_PPT_Binder, p.614](attachment/CA_LQQ_PPT_Binder.pdf#page=614)
  > 
  > <img src="attachment/3e7494196dfc668da70e3edad386e954.png" width="355" alt="">
- 在各种 I/O 传送控制方式中，**直接程序传送**是外部设备工作期间，**CPU 不能与外部设备并行工作**的方式（若外设尚未就绪） @[[ca-asgn#5-1-7. CPU 与外设的并行工作]]

### 中断

**中断**是指 CPU 暂停当前程序，转去执行中断服务程序，处理完毕后再返回原程序继续执行。其实质是**程序切换**

以外设输入数据为例：

*概念*：

- **[[#中断基本概念]]**
- **[[#外中断全过程]]**
- **[[#中断控制器和接口 Pending]]**
- 8086/8088 中断系统 @[CA_LQQ_PPT_Binder, p.655](attachment/CA_LQQ_PPT_Binder.pdf#page=655) #Pending 
- 本节小结 @[CA_LQQ_PPT_Binder, p.660](attachment/CA_LQQ_PPT_Binder.pdf#page=660)

#### 中断基本概念

*概念*：

- **中断**(概念) @[CA_LQQ_PPT_Binder, p.622](attachment/CA_LQQ_PPT_Binder.pdf#page=622)
- <u>中断的分类</u>:
	- **硬件中断**、**软中断** @[CA_LQQ_PPT_Binder, p.625](attachment/CA_LQQ_PPT_Binder.pdf#page=625)
	- **内中断**(内部中断)、**外中断**(外部中断) @[CA_LQQ_PPT_Binder, p.625](attachment/CA_LQQ_PPT_Binder.pdf#page=625)
	- **可屏蔽**中断、**非屏蔽**中断 NMI @[CA_LQQ_PPT_Binder, p.626](attachment/CA_LQQ_PPT_Binder.pdf#page=626)
	- **向量**中断、**非向量**中断 @[CA_LQQ_PPT_Binder, p.626](attachment/CA_LQQ_PPT_Binder.pdf#page=626)
- <u>中断系统的软硬件组织</u>: @[CA_LQQ_PPT_Binder, p.628](attachment/CA_LQQ_PPT_Binder.pdf#page=628)
	- <u>硬件</u>:
		- I/O 接口
		- CPU 响应逻辑
	- <u>软件</u>:
		- **中断请求源** @[CA_LQQ_PPT_Binder, p.628](attachment/CA_LQQ_PPT_Binder.pdf#page=628)
			- 外部硬件中断源
			- 内部硬件中断源
			- 软中断指令 `INT n`
		- **中断服务程序** @[CA_LQQ_PPT_Binder, p.629](attachment/CA_LQQ_PPT_Binder.pdf#page=629)
		- **中断向量表** @[CA_LQQ_PPT_Binder, p.629](attachment/CA_LQQ_PPT_Binder.pdf#page=629)
			- **中断向量**
			- **中断类型号**(中断号, 中断类型码, 中断向量号)：为区分不同中断类型而分配的编号，在向量中断方式下用作中断向量表的下标
			- 向量地址

*知识点*：

- 中断:
	- *实质*：**程序切换** @[CA_LQQ_PPT_Binder, p.623](attachment/CA_LQQ_PPT_Binder.pdf#page=623)
	- *特点*：随机性(可处理**随机事件**), 程序切换需花费一定时间, 适合中**低速 I/O 操作**与**随机事件** @[CA_LQQ_PPT_Binder, p.624](attachment/CA_LQQ_PPT_Binder.pdf#page=624)
- 中断的切换：@[CA_LQQ_PPT_Binder, p.623](attachment/CA_LQQ_PPT_Binder.pdf#page=623)
	- 切换的**方法**：
		- **保存断点** (进入中断程序前)
		- **保护现场** (中断服务处理前)
		- **恢复现场**，**返回断点** (中断服务处理后)
- 中断方式中，外设工作期间，CPU **可并行**工作
- 切换的**时机**：一条**指令结束时**切换
- 中断与转子程序的区别: @[CA_LQQ_PPT_Binder, p.624](attachment/CA_LQQ_PPT_Binder.pdf#page=624)
	- **转子程序**：程序**主动调用**，调用位置由程序安排
		- 执行转子指令 `JSR` 且转子条件满足时，将返回地址压栈，按指令的寻址方式取得子程序入口地址并送入 PC @[CA_LQQ_PPT_Binder, p.365](attachment/CA_LQQ_PPT_Binder.pdf#page=365)
		- 子程序结束后，返回到 **`JSR` 的下一条指令** @[CA_LQQ_PPT_Binder, p.171](attachment/CA_LQQ_PPT_Binder.pdf#page=171)
	- **外中断**：外设**随机提出请求**，被中断程序无需事先安排调用指令
		- 满足响应条件时，CPU 在**当前指令结束时**响应中断 @[CA_LQQ_PPT_Binder, p.644](attachment/CA_LQQ_PPT_Binder.pdf#page=644)
		- 根据中断源确定服务程序入口地址（向量中断查**中断向量表**，非向量中断由**软件查询**） @[CA_LQQ_PPT_Binder, p.647](attachment/CA_LQQ_PPT_Binder.pdf#page=647)
		- 中断服务程序需保护、恢复现场，处理结束后返回**断点**（原程序下一条应执行的指令地址） @[CA_LQQ_PPT_Binder, p.623](attachment/CA_LQQ_PPT_Binder.pdf#page=623) @[CA_LQQ_PPT_Binder, p.648](attachment/CA_LQQ_PPT_Binder.pdf#page=648)
	
	*注意*：**软中断**由程序执行 `INT n` 指令主动触发 (并不是所有中断都看成随机发生的外中断) @[CA_LQQ_PPT_Binder, p.625](attachment/CA_LQQ_PPT_Binder.pdf#page=625)
- 计算软中断向量地址 @[CA_LQQ_PPT_Binder, p.630](attachment/CA_LQQ_PPT_Binder.pdf#page=630)
- *中断的优缺点*：@[CA_LQQ_PPT_Binder, p.624](attachment/CA_LQQ_PPT_Binder.pdf#page=624)
	- 优点：可以响应**随机事件**
	- 缺点: **中断切换有一定开销**，只适合**低速** I/O 操作 

#### 外中断全过程

下面是外部中断从发生到处理完成的全过程。可以理解成分为两部分：

1. 外部中断信号**产生**并**传送**至某些电路中**判优**
2. CPU **响应**中断并进行**处理**

*概念*：@[CA_LQQ_PPT_Binder, p.632](attachment/CA_LQQ_PPT_Binder.pdf#page=632)

1. **中断请求信号的产生**
	- <u>接口结构</u>: @[CA_LQQ_PPT_Binder, p.633](attachment/CA_LQQ_PPT_Binder.pdf#page=633)
		- 完成标志
		- **屏蔽字**
		- 请求触发器
2. **中断请求信号的传送**
	- 单独请求线 @[CA_LQQ_PPT_Binder, p.634](attachment/CA_LQQ_PPT_Binder.pdf#page=634)
	- 公共请求线 @[CA_LQQ_PPT_Binder, p.634](attachment/CA_LQQ_PPT_Binder.pdf#page=634)
	- 二维结构 @[CA_LQQ_PPT_Binder, p.635](attachment/CA_LQQ_PPT_Binder.pdf#page=635)
	- 混合结构 @[CA_LQQ_PPT_Binder, p.636](attachment/CA_LQQ_PPT_Binder.pdf#page=636)
3. **中断判优**
	- **中断允许标志**(允许中断位) `IF` @[CA_LQQ_PPT_Binder, p.637](attachment/CA_LQQ_PPT_Binder.pdf#page=637)
	- 软件判优 @[CA_LQQ_PPT_Binder, p.638](attachment/CA_LQQ_PPT_Binder.pdf#page=638)
	- 硬件判优 
		- 独立请求线并行判优 @[CA_LQQ_PPT_Binder, p.639](attachment/CA_LQQ_PPT_Binder.pdf#page=639)
		- 链式优先排队 @[CA_LQQ_PPT_Binder, p.640](attachment/CA_LQQ_PPT_Binder.pdf#page=640)
		- 专用芯片判优 (**8259 中断控制器**) @[[#8259 中断控制器/内部结构]] @[[#8259 中断控制器/工作原理]]
4. **中断响应**
	- 中断请求 $\mathrm{INTR}$ @[CA_LQQ_PPT_Binder, p.645](attachment/CA_LQQ_PPT_Binder.pdf#page=645)
	- 中断响应 $\mathrm{\overline{INTA}}$ @[CA_LQQ_PPT_Binder, p.645](attachment/CA_LQQ_PPT_Binder.pdf#page=645)
	- **中断周期 IT** @[CA_LQQ_PPT_Binder, p.646](attachment/CA_LQQ_PPT_Binder.pdf#page=646) @[[#中断响应与处理过程]] @[[#中断周期 IT:]]
5. **中断服务处理及返回**
	- **单级中断** @[[#中断响应与处理过程]] @[CA_LQQ_PPT_Binder, p.648](attachment/CA_LQQ_PPT_Binder.pdf#page=648)
	- **多重中断** @[[#中断响应与处理过程]] @[CA_LQQ_PPT_Binder, p.649](attachment/CA_LQQ_PPT_Binder.pdf#page=649)
	- 中断嵌套 @[CA_LQQ_PPT_Binder, p.650](attachment/CA_LQQ_PPT_Binder.pdf#page=650)

*知识点*：

- *中断请求信号的发生的两种设计*：@[CA_LQQ_PPT_Binder, p.633](attachment/CA_LQQ_PPT_Binder.pdf#page=633)
	- 先屏蔽后请求 
	- 先请求后屏蔽 
	
	<img src="attachment/265d8b90a9635507be066a15945817af.png" width="495" alt="">
- *区分 8259 和上面那张图*：
	- [[#8259 中断控制器/内部结构|8259 中断控制器]] 是一种**集中屏蔽**的电路设计
	- 上面那张图的结构是**分散屏蔽**，每个外设接口自行设置屏蔽触发器
	
	他们是**不同的中断屏蔽方案**，不是连在一起的东西
- *区分两个过程*：**中断周期**(@[CA_LQQ_PPT_Binder, p.646](attachment/CA_LQQ_PPT_Binder.pdf#page=646))是**外中断全过程**中的一个重要环节，它俩不是一个东西
- *区分两个保存环节*：
	- **保存断点地址**是**中断周期**的一个环节 @[CA_LQQ_PPT_Binder, p.646](attachment/CA_LQQ_PPT_Binder.pdf#page=646)
	- **保存现场**是**中断服务程序**的一个环节 @[CA_LQQ_PPT_Binder, p.648](attachment/CA_LQQ_PPT_Binder.pdf#page=648)
- *中断判优中的事件优先顺序*：@[CA_LQQ_PPT_Binder, p.637](attachment/CA_LQQ_PPT_Binder.pdf#page=637)
	1. **故障**中断
	2. **DMA**
	3. **外部中断**(先输入后输出）
	
	<u>例题</u>: @[[ca-asgn#5-1-19. 中断判优顺序]]
- *响应外部中断的条件*：@[CA_LQQ_PPT_Binder, p.644](attachment/CA_LQQ_PPT_Binder.pdf#page=644)
	- 有**中断请求信号**，且**未被屏蔽**
	- CPU处于**开中断**状态 (`IF=1`)
	- 没有优先权更高的**事件**要处理
	- 上一条指令**不是停机指令**
	- 在一条指令**结束时**（ET 结束之后的 IT）
- _中断服务程序**入口地址的获取方式**_: @[CA_LQQ_PPT_Binder, p.647](attachment/CA_LQQ_PPT_Binder.pdf#page=647)
	- **向量中断**: 由**硬件**根据**中断类型号**产生向量地址，查询中断向量表，获取中断服务程序的入口地址。
	- **非向量中断**: 响应时首先转向中断查询程序，通过**软件查询方式确定**中断源，获取相应的中断服务程序入口地址。
- CPU 在**中断服务程序**的具体服务阶段与外设交换数据

###### “屏蔽”辨析:

byd 一个概念三个同义词，课件、作业、教材每一个都梦到哪种说法写哪种

| 概念                                 | 含义                                                    | 示例（以用 8259 屏蔽 IRQ2 为例）                                                                           |
| ---------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **屏蔽字**<br>(中断屏蔽字, 屏蔽字代码, 中断屏蔽字代码) | 控制各路中断的**一整组**设置。分散屏蔽时由各外设接口分别保存对应位，集中屏蔽时由公用中断控制器统一保存 | CPU 向 IMR 写入 `00000100B`，8 路中只屏蔽 IRQ2。<br>写入的整个 8 位数 `00000100B` 就是**屏蔽字**。                      |
| **屏蔽位**<br>(屏蔽标志)                  | 屏蔽字中控制**某一路**中断的那一位                                   | 在 `00000100B` 中，从右往左按 0～7 编号<br>**右起第 3 位** `IMR[2]` 就是 IRQ2 的**屏蔽位**                            |
| **屏蔽信号**                           | 屏蔽位在**电路连线上**对应的高、低电平                                 | 以与门为例，`IMR[2]` 存的是 `1`<br>其输出线上的**高电平**就是 IRQ2 的**屏蔽信号**                                         |
| **中断屏蔽**<br>(中断屏蔽技术, 屏蔽技术)         | CPU 向**中断接口**写入屏蔽字，由接口硬件控制**哪些中断源的请求能传给 CPU**         | IRQ2 和 IRQ4 同时请求，IRR 记下两路请求。8259 按 CPU 的设置**挡住 IRQ2，只让 IRQ4 参与判优**<br>这个过程/配置就是对 IRQ2 的**中断屏蔽**。 |

###### 屏蔽相关概念辨析:

*“控制字”和“屏蔽字”*：

二者是包含关系

- **控制字**: CPU 写入接口、用于控制硬件工作方式或行为的一组二进制代码的统称
- **屏蔽字**: 专门用于控制各路中断是否被屏蔽的控制字

一句话总结：**中断屏蔽字是由 CPU 向接口写入的控制字**

<u>例题</u>:

- @[[ca-asgn#5-3-8. 中断屏蔽字的写入]]
- @[[ca-asgn#5-1-18. 中断屏蔽与中断允许]]

*`IF` 和屏蔽*：

- **屏蔽字**: 保存在**外设接口或中断控制器**中，按位控制**哪些中断源的请求能传给 CPU**。  
  以 8259 为例，屏蔽位为 `1` 时屏蔽该路，为 `0` 时开放该路
- **中断允许标志**(允许中断位) `IF`: 是 **CPU 内部** 的一个状态位，统一控制 **CPU 是否允许响应可屏蔽中断**。  
  `IF=1` 开中断，`IF=0` 关中断。关中断时，外设仍可提出请求

<u>示例</u>:

8259 中断控制器中 `IMR=00000100B`，IRQ2 和 IRQ4 同时请求，假设其他响应条件均满足：

- `IF=0` 时，8259 屏蔽 IRQ2 (IMR 的作用)，向 CPU 发出 IRQ4 的中断请求，但 **CPU 暂不响应**
- 只把 `IF` 改为 `1`，CPU 就可以响应 IRQ4，**IRQ2 仍被屏蔽** (IMR 的作用)

<u>例题</u>: @[[ca-asgn#5-2-4. 屏蔽字和 IF]]

###### 中断响应与处理过程:

下面是课件里教的**向量中断**的模型机的中断响应与处理全流程，前两步由硬件完成，第三步由 CPU 执行中断服务程序

1. **响应中断(ET 最后一个节拍)**：若满足中断响应条件，CPU 响应 $\mathrm{INTR}$ 请求，向中断控制器发出 $\overline{\mathrm{INTA}}$。当前指令结束后进入 **IT**。@[CA_LQQ_PPT_Binder, p.645](attachment/CA_LQQ_PPT_Binder.pdf#page=645)
2. **进入中断周期 IT**，由硬件执行中断的**硬件隐指令** @[CA_LQQ_PPT_Binder, p.646](attachment/CA_LQQ_PPT_Binder.pdf#page=646)
	1. **关中断**（`IF=0`），防止响应过程被新的可屏蔽中断打断
	2. **保存断点**，将当前 `PC` 的内容（被中断程序下一条要执行的指令地址）压栈
	3. **获取中断服务程序入口地址**，根据中断控制器送来的**中断类型号**生成**向量地址**，查中断向量表，将读出的**入口地址**送入 `PC` 和 `MAR`。
	4. **转中断服务程序**，进入 `FT`，取中断服务程序的第一条指令
	
	> **Sa**: RTL 操作流程 @[[#中断周期 IT:]]
3. **执行中断服务程序并返回**
	- <u>单级中断</u>（服务期间不允许嵌套） @[CA_LQQ_PPT_Binder, p.648](attachment/CA_LQQ_PPT_Binder.pdf#page=648)
		1. **保护现场**，将服务程序会用到的寄存器内容压栈
		2. **具体服务处理**，如在 CPU 与外设之间传送数据
		3. **恢复现场**，恢复先前保存的寄存器内容
		4. **开中断、返回**，将断点地址恢复到 `PC`，继续执行被中断的程序
	- <u>多重中断</u>（允许更高级别的中断嵌套） @[CA_LQQ_PPT_Binder, p.649](attachment/CA_LQQ_PPT_Binder.pdf#page=649)
		1. **保护现场**，并保存原屏蔽字
		2. **送新屏蔽字、开中断**，先屏蔽同级和更低级别的请求，再置 `IF=1`，允许更高级别的请求抢占
		3. **具体服务处理**，若发生嵌套，先处理更高级别的中断，返回后继续本级服务
		4. **关中断**，防止恢复现场的过程被打断
		5. **恢复现场及原屏蔽字**
		6. **开中断、返回**，从断点继续执行被中断的程序

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 中断周期 IT:

反正就是和第三章里的其他周期一样背下面的图

> **X2**(img): @[CA_LQQ_PPT_Binder, p.646](attachment/CA_LQQ_PPT_Binder.pdf#page=646)

<img src="attachment/c6fcf6c3dd5bd1b83323c4bac8c3f489.png" width="354" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:e4b70293fb3b61ab -->
>
> - **See also**(UD):
>     - @[[#工作周期:]]
>     - @[[#中断响应与处理过程:]]
>     - @[[#知识点索引:]]

#### 中断控制器和接口 #Pending

中断接口不知道考不考，**8259** 反正可能考小设计题，需要掌握

*概念*：

- <u>中断接口寄存器级组成</u>:
	- 端口地址译码 @[CA_LQQ_PPT_Binder, p.651](attachment/CA_LQQ_PPT_Binder.pdf#page=651)
	- 命令字寄存器 @[CA_LQQ_PPT_Binder, p.651](attachment/CA_LQQ_PPT_Binder.pdf#page=651)
	- 状态字寄存器 @[CA_LQQ_PPT_Binder, p.652](attachment/CA_LQQ_PPT_Binder.pdf#page=652)
	- 数据缓冲器 @[CA_LQQ_PPT_Binder, p.652](attachment/CA_LQQ_PPT_Binder.pdf#page=652)
	- 控制逻辑 @[CA_LQQ_PPT_Binder, p.653](attachment/CA_LQQ_PPT_Binder.pdf#page=653)
	- 公用中断控制器 @[CA_LQQ_PPT_Binder, p.653](attachment/CA_LQQ_PPT_Binder.pdf#page=653)
- 工作过程 @[CA_LQQ_PPT_Binder, p.654](attachment/CA_LQQ_PPT_Binder.pdf#page=654)

*知识点*：

> **X2**(img): @[CA_LQQ_PPT_Binder, p.651](attachment/CA_LQQ_PPT_Binder.pdf#page=651)

<img src="attachment/f11b9a5f3050ca952481bdc2ceec49b9.png" width="337" alt="">

###### 8259 中断控制器/内部结构:

CPU 只有一根公共的可屏蔽中断**请求线 `INT`**，但外面可能有键盘、鼠标、打印机等多个设备同时请求中断，使用 8259 中断控制器来裁决谁有资格申请到这个中断是中断判优的一种方式

> **X2**(img): @[CA_LQQ_PPT_Binder, p.642](attachment/CA_LQQ_PPT_Binder.pdf#page=642)

<img src="attachment/a1a58af04c71ac99b3bdc08b81cff0ae.png" width="558" alt="">


*端口解释*：

- `D7~D0`：**双向数据总线**，用于 CPU 与 8259 之间传送各种信息(屏蔽字等)
- `INT`：**中断请求信号**，由 **8259 发给 CPU**，表示有符合条件的中断请求 (Interrupt)
- `/INTA`：**中断响应信号**，由 **CPU 发给 8259**，低电平有效，表示 CPU 接受中断请求 (Interrupt ACK)
- `IRQ7~IRQ0`：接入外设的 8 根**中断请求线**，外设提出中断请求时，8259 将 IRR 的对应位置 `1`

信号方向：

```txt
外设 ──── IRQ ────→ 8259 ──── INT ────→ CPU
                         ←── /INTA ────
                         ←── D7~D0 ───→
```

*寄存器位排列及优先级*：

本课程默认采用**固定优先级**，编号越小优先级越高，且 `IR0` 对应最低位。

```txt
位号     7   6   5   4   3   2   1   0
设备    IR7 IR6 IR5 IR4 IR3 IR2 IR1 IR0
优先级  低 ────────────────────────→ 高
```

*中断寄存器*：

| 寄存器     | 全称      | 某位为 1 的含义   |
| ------- | ------- | ----------- |
| **IRR** | 中断请求寄存器 | 该设备有中断请求    |
| **IMR** | 中断屏蔽寄存器 | 该设备的请求被屏蔽   |
| **ISR** | 中断服务寄存器 | 该设备的中断正在服务中 |

寄存器设计方式：

- **IRR** 由 8259 根据外设的请求自动设置
- **IMR** 由 CPU 写入的**屏蔽字**设置，`1` 表示屏蔽，`0` 表示开放
- **ISR** 由 8259 在 CPU 响应中断时设置相应位
- **允许中断嵌套**时，ISR 中可以同时有多个 `1`，其中优先级最高的那个对应当前正在执行的中断服务程序
- ! 屏蔽某个请求不会直接清除 IRR 中对应的请求位

> __*Back to*__... <!-- omn@backlinks:v2:8eb1f44d983d4c53 -->
>
> - **Further reading**: @[[#8259 中断控制器/工作原理:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 8259 中断控制器/工作原理:

> **Pre**: @[[#8259 中断控制器/内部结构:]]

*工作原理*：

1. **接收请求**：外设通过 IRQ 线提出请求，IRR 对应位置 `1`
2. **屏蔽检查**：根据 IMR 将被屏蔽的请求排除，得到参与判优的有效请求

   $$ \boxed{\text{有效请求}=\mathrm{IRR}\land\overline{\mathrm{IMR}}} $$

3. **优先级裁决**：从有效请求中选出优先级最高的一个，与 ISR 中优先级最高的中断进行比较
	- 没有有效请求：不发 `INT`
	- 有有效请求且 ISR 全为 `0`：发 `INT`
	- 有效请求的**最高优先级 > 正在服务的最高优先级**：发 `INT`
	- 有效请求的**最高优先级 ≤ 正在服务的最高优先级**：不发 `INT`
4. **CPU 响应中断**：CPU 满足中断响应条件后发出 `/INTA`，8259 对选中的中断源进行如下操作
	- IRR 对应位清 `0`
	- ISR 对应位置 `1`
	- 通过数据总线向 CPU 提供中断类型号
5. **中断服务结束**：在普通手动结束方式下，CPU 向 8259 发送中断结束命令 `EOI`，8259 将 ISR 中相应的位清 `0`

<u>示例</u>: 根据 IRR、IMR、ISR 判断是否发出 INT

> **X2**(img): @[CA_LQQ_PPT_Binder, p.642](attachment/CA_LQQ_PPT_Binder.pdf#page=642)

<img src="attachment/c110a21325611e46c90d532b763bd760.png" width="281" alt="">

课件中**左边的例子**：

1. **IRR 收集中断请求**：IRQ2 和 IRQ4 同时请求中断

   ```txt
   IRQ     7 6 5 4 3 2 1 0
   IRR     0 0 0 1 0 1 0 0
   ```

   所以 `IRR = 00010100B`

2. **IMR 屏蔽不允许通过的请求**：CPU 设置了屏蔽字 `IMR = 00000100B`，即禁止 IRQ2

   ```txt
   IRQ          7 6 5 4 3 2 1 0

   IRR          0 0 0 1 0 1 0 0
   IMR          0 0 0 0 0 1 0 0
   IMR 取反     1 1 1 1 1 0 1 1
   ─────────────────────────────
   有效请求     0 0 0 1 0 0 0 0
   ```

   根据 $\text{有效请求}=\mathrm{IRR}\land\overline{\mathrm{IMR}}$，现在只剩下 IRQ4

3. **优先级裁决器结合 ISR 判优**：`ISR = 00001000B`，说明当前正在处理 IRQ3

   ```txt
   IR0 > IR1 > IR2 > IR3 > IR4 > IR5 > IR6 > IR7
                      ↑     ↑
                   正在处理  有效请求
   ```

   IRQ4 的优先级低于 IRQ3，不能打断正在进行的中断服务

因此 **8259 不向 CPU 发出 INT**。

看到**右边的例子**：

仅将屏蔽字改为 `IMR = 00000000B`，即不屏蔽任何请求。

```txt
IRQ          7 6 5 4 3 2 1 0

IRR          0 0 0 1 0 1 0 0
IMR          0 0 0 0 0 0 0 0
IMR 取反     1 1 1 1 1 1 1 1
─────────────────────────────
有效请求     0 0 0 1 0 1 0 0
ISR          0 0 0 0 1 0 0 0
```

1. IRQ2 和 IRQ4 都通过了屏蔽检查
2. IRQ2 的优先级高于 IRQ4，选出 IRQ2
3. IRQ2 的优先级又高于当前正在服务的 IRQ3

因此 **8259 向 CPU 发出 INT**，申请处理 IRQ2。

若 CPU 响应了此次请求，则各寄存器的变化如下（假设期间没有其他新的请求，也没有修改 IMR）：

| 寄存器 | 响应 IRQ2 前  | 响应 IRQ2 后  | IRQ2 服务结束，发送 EOI 后 |
| --- | ---------- | ---------- | ------------------ |
| IRR | `00010100` | `00010000` | `00010000`         |
| IMR | `00000000` | `00000000` | `00000000`         |
| ISR | `00001000` | `00001100` | `00001000`         |

注意 IRQ2 抢占 IRQ3 后，IRQ3 的服务还没有结束，所以 ISR 的第 3 位仍然为 `1`。IRQ4 的请求也一直保留在 IRR 中，等待后续处理。

<u>例题</u>: @[[ca-asgn#5-5-1. 8259 的请求、屏蔽与判优]]

*IMR 设置原则*：

> **Ref**: @[CA_LQQ_PPT_Binder, p.649](attachment/CA_LQQ_PPT_Binder.pdf#page=649)

多重中断的服务程序在保护现场后需要**送新屏蔽字、开中断**，禁止同级或更低级别的请求， 开放更高级别的请求：

- **高于**当前中断优先级的请求：允许抢占，IMR 对应位填 `0`
- **等于或低于**当前中断优先级的请求：禁止抢占，IMR 对应位填 `1`

这只是**手动设置**时需要遵循的设置原则，题目要是给了一个不是这么设置的 IMR 是没有错的

<u>例题</u>: IMR 的设置 @[[ca-asgn#5-1-4. IR3 的中断屏蔽字]]

> __*Back to*__... <!-- omn@backlinks:v2:6593e522dabd1d1d -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[ca-asgn#5-1-4. IR3 的中断屏蔽字]]

### DMA

**DMA**（直接存储器访问）的实质是**总线控制权的切换**。DMA 控制器接管总线后，直接在主存与外设之间传送数据，CPU 无须逐次执行传送指令。经过一系列处理，整批数据传送完毕后，磁盘接口发出中断请求，CPU 响应中断并进行善后处理。

*概念*：

- 直接存储器访问 **DMA** @[CA_LQQ_PPT_Binder, p.663](attachment/CA_LQQ_PPT_Binder.pdf#page=663)
- <u>DMA 硬件组成</u>: @[CA_LQQ_PPT_Binder, p.665](attachment/CA_LQQ_PPT_Binder.pdf#page=665)
	- CPU 响应逻辑
	- DMA 控制器
		- 控制与状态逻辑
		- 地址计数器
		- 交换量计数器
	- 外设接口
		- DMA 请求与中断请求
		- 数据缓冲器
		- 外设寻址逻辑
- <u>DMA 控制器类型</u>:
	- 单路型 @[CA_LQQ_PPT_Binder, p.666](attachment/CA_LQQ_PPT_Binder.pdf#page=666)
	- 选择型 @[CA_LQQ_PPT_Binder, p.667](attachment/CA_LQQ_PPT_Binder.pdf#page=667)
	- 多路型 @[CA_LQQ_PPT_Binder, p.668](attachment/CA_LQQ_PPT_Binder.pdf#page=668)
- <u>DMA 传送的三个阶段</u>: @[CA_LQQ_PPT_Binder, p.669](attachment/CA_LQQ_PPT_Binder.pdf#page=669)
	1. 初始化
	2. 传送前
	3. 传送间
- 磁盘的 DMA 传输过程 @[CA_LQQ_PPT_Binder, p.671-672](attachment/CA_LQQ_PPT_Binder.pdf#page=671)

*知识点*：

- DMA 控制
	- **实质**: **总线权切换** @[CA_LQQ_PPT_Binder, p.663](attachment/CA_LQQ_PPT_Binder.pdf#page=663)
- **DMA 响应流程** (`DMAT`) @[CA_LQQ_PPT_Binder, p.664](attachment/CA_LQQ_PPT_Binder.pdf#page=664)
  <img src="attachment/bfdb845714a0a46d1de2e1d6b48570a1.png" width="511" alt="">
- **DMA 控制器功能** @[CA_LQQ_PPT_Binder, p.669](attachment/CA_LQQ_PPT_Binder.pdf#page=669)
- **外设接口功能** @[CA_LQQ_PPT_Binder, p.670](attachment/CA_LQQ_PPT_Binder.pdf#page=670)

---

## 专题汇总

###### 知识点索引:

1. **[[#第一章 概论|概论]]**
	- <u>计算机中的信息</u>: @[CA_LQQ_PPT_Binder, p.4](attachment/CA_LQQ_PPT_Binder.pdf#page=4)
		- 数据信息
			- 数值型数据
			- 非数值型数据
		- 控制信息
			- 指令序列
			- 控制命令(微命令序列)
	- <u>电信号</u>: @[CA_LQQ_PPT_Binder, p.9](attachment/CA_LQQ_PPT_Binder.pdf#page=9)
		- 模拟信号
		- 数字信号
			- **电平信号**（电位信号） @[CA_LQQ_PPT_Binder, p.10](attachment/CA_LQQ_PPT_Binder.pdf#page=10)
			- **脉冲信号** @[CA_LQQ_PPT_Binder, p.11](attachment/CA_LQQ_PPT_Binder.pdf#page=11)
	- 存储程序的工作方式 @[[#存储程序的工作方式:]]
	- **冯·诺伊曼架构** @[[#冯·诺伊曼架构:]]
	- <u>计算机硬件系统 (冯·诺伊曼架构)</u>: @[[#计算机硬件结构:]]
		- <u>信息流</u>: @[CA_LQQ_PPT_Binder, p.24](attachment/CA_LQQ_PPT_Binder.pdf#page=24)
			- 控制流
			- 数据流
			- 状态流
		- 主机
		- 外设
		- CPU @[[#CPU 结构:]]
			- 控制器 CU
			- 运算器 ALU
		- 存储器 @[[#存储器结构:]]
			- **主存**(**内存**)
			- **辅存**(**外存**)
		- 总线 @[CA_LQQ_PPT_Binder, p.34](attachment/CA_LQQ_PPT_Binder.pdf#page=34)
		- (I/O) 接口
	- **基本字长**: @[CA_LQQ_PPT_Binder, p.45](attachment/CA_LQQ_PPT_Binder.pdf#page=45)
	- <u>几个频率</u>：@[CA_LQQ_PPT_Binder, p.46](attachment/CA_LQQ_PPT_Binder.pdf#page=46)
		- **外频**(**基频**, 系统时钟频率)
		- **主频**
	- IPS
	- FLOPS
	- CPI
	- **数据通路宽度** @[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)
	- **数据传输率**(带宽) @[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)
2. **[[#第二章 数据的表示|数据的表示]]**
	- 进制(数制, 进位计数制) @[[#数制系统:|数制系统]]
		- **基数**
		- (位)**权**
		- $xxx\text{B},\,xxx\text{H}$ (记号)
	- 逻辑移位 @[[#何移位:]]
	- **算术移位** @[[#何移位:]]
	- 无符号数
	- 带符号数
	- $[\mathrm{X}]_{真},\,(\mathrm{X})_{原},\,\mathrm{X}_{补}$ (记号) @[[#机器数编码的记号:]]
	- <u>数值编码方式</u>: @[[#机器数编码 - 带符号数的表示]]
		- **原码** @[[#原码:]]
		- **反码** @[[#反码:]]
		- **补码** @[[#补码:]]
		- **移码** @[[#移码（增码）(NOTSEEN):]]
	- **符号位** $\text{S}$
	- **有效位**(**尾数**) $\text{M}$
	- **模**
	- **偏置值** @[[#移码（增码）(NOTSEEN):|移码（增码）]]
	- **定点数** @[[#定点数:]]
		- 定点整数 @[CA_LQQ_PPT_Binder, p.99](attachment/CA_LQQ_PPT_Binder.pdf#page=99)
		- 定点小数 @[CA_LQQ_PPT_Binder, p.101](attachment/CA_LQQ_PPT_Binder.pdf#page=101)
	- 浮点数 @[[#浮点数 - 浮点数的机器格式:|浮点数 - 浮点数的机器格式]]
	- 阶码 $E$
	- IEEE754 浮点数格式 @[[#IEEE754 标准浮点格式:]]
	- **IEEE754 尾数规格化** @[[#IEEE754 尾数规格化:]]
3. **[[#第三章 CPU|CPU]]**
	- **[[#指令系统]]**
		- **[[#指令格式]]**
			- 指令
			- 操作码
			- 扩展操作码 @[[#扩展操作码:]]
			- 地址码
			- 操作数
			- **隐地址**
			- <u>地址结构</u>: @[[#地址结构]]
				- 四地址指令 @[CA_LQQ_PPT_Binder, p.137](attachment/CA_LQQ_PPT_Binder.pdf#page=137)
				- 三地址指令 @[CA_LQQ_PPT_Binder, p.138](attachment/CA_LQQ_PPT_Binder.pdf#page=138)
				- 二地址指令 @[CA_LQQ_PPT_Binder, p.139](attachment/CA_LQQ_PPT_Binder.pdf#page=139)
				- 一地址指令 @[CA_LQQ_PPT_Binder, p.140-141](attachment/CA_LQQ_PPT_Binder.pdf#page=140)
				- 零地址指令 @[CA_LQQ_PPT_Binder, p.142](attachment/CA_LQQ_PPT_Binder.pdf#page=142)
		- **[[#寻址方式]]**
			- <u>寻址相关记号</u>：
				- `;` 记号（汇编注释）
				- `(X)` 记号
				- `[X]` 记号
				- `@(R)` 记号（双间址） @[[#模型机的指令系统]]
			- 立即寻址
			- 直接寻址
				- 主存直接寻址 `M`
				- 寄存器直接寻址 `R`
			- 间接寻址
				- 主存间接寻址 `(M)`
				- 寄存器间接寻址 `(R)`
				- 自增型寄存器间址 `(Ri)+`
				- 自减型寄存器间址 `-(Ri)`
				- 堆栈寻址 `(SP)+`, `-(SP)` @[[#堆栈寻址:|堆栈寻址]]
			- 变址方式 `X(R)` @[[#变址与基址:|变址与基址]]
				- 变址寻址
				- 基址寻址
				- 基址加变址方式
				- 相对寻址
					- [[#浮动编址:|浮动编址]]
				- 页面寻址
			- 形式地址 $\text{D}$
			- 访存
			- “向上生成”
		- **[[#指令类型]]**
			- 指令分类 @[CA_LQQ_PPT_Binder, p.196](attachment/CA_LQQ_PPT_Binder.pdf#page=196)
				- 双操作数指令、单操作数指令、……
				- RR型（寄存器—寄存器型）、RS型（寄存器—存储器型）、RX型（寄存器—变址型）、SI型（存储器—立即数型）、……
				- 指令功能分类：
					- 传送指令
					- 输入/输出（I/O）
					- 运算指令（算术运算、逻辑运算指令）
					- 程序控制类指令
					- 处理机控制类指令等
			- 传送类指令
				- 一般传送类指令
				- 堆栈指令
				- 数据交换指令
			- I/O指令 @[[#I/O指令:|I/O指令]]
				- 外围设备编址
				- 指令设置
	- **[[#总体设计]]**
		- **[[#模型机的指令系统]]**
			- 指令格式：[CA_LQQ_PPT_Binder, p.214](attachment/CA_LQQ_PPT_Binder.pdf#page=214)
				- 双操作数指令
				- 单操作数指令
				- 转移指令
			- 寻址规定：[CA_LQQ_PPT_Binder, p.216](attachment/CA_LQQ_PPT_Binder.pdf#page=216)
			- 寻址方式记号：[CA_LQQ_PPT_Binder, p.219](attachment/CA_LQQ_PPT_Binder.pdf#page=219)：[[#寻址方式]]
			- 操作记号：[CA_LQQ_PPT_Binder, p.221](attachment/CA_LQQ_PPT_Binder.pdf#page=221)
				- 传送类指令 ${1}$ 种：$\text{MOV}$
				- 双操作数指令 ${5}$ 种：$\text{ADD},\;\text{SUB},\dots$
				- 单操作数指令 ${6}$ 种：$\text{COM},\dots$
				- 程序控制类指令 ${3}$ 种：$\text{JMP, RST, JSR}$
			- 按字编址、按字节编址 @[[#数据通路宽度的影响:]]
		- **[[#模型机的CPU组成]]**
			- **寄存器**：
				- 数据类
					- GPR：`R0`,`R1`,`R2`,`R3`
					- 暂存器：`C`,`D`
				- 程序控制类
					- `SP`（栈顶指针）
					- `IR`
					- `PC`（程序计数器）
					- `PSW` @[CA_LQQ_PPT_Binder, p.226](attachment/CA_LQQ_PPT_Binder.pdf#page=226)
						- 特征位、控制位
						- 溢出标志
				- 主存接口类：[CA_LQQ_PPT_Binder, p.227](attachment/CA_LQQ_PPT_Binder.pdf#page=227)
					- `MAR`
					- `MDR`
			- **运算器**：
				- 输入选择器 `A`, `B`
				- ALU @[CA_LQQ_PPT_Binder, p.282](attachment/CA_LQQ_PPT_Binder.pdf#page=282)
				- 移位器
			- **控制逻辑** @[[#控制逻辑]]
				- 组合逻辑控制器
				- 微程序控制器
			- **总线**
				- CPU 内总线 @[CA_LQQ_PPT_Binder, p.232](attachment/CA_LQQ_PPT_Binder.pdf#page=232)
				- **系统总线**：
					- 地址总线 `AB`
					- 数据总线 `DB`
					- 控制总线 `CB`
			- **时序系统**
		- **[[#模型机CPU的数据通路结构]]**
			- 与数据传送相关的概念 @[[#数据通路宽度的影响:|数据通路宽度的影响]]
				- **数据通路宽度**
				- **系统总线位数**
		- **[[#模型机的时序控制方式]]**
			- [[#同步控制:|同步控制]]
			- [[#异步控制:|异步控制]]
			- 同步扩展方式
	- **[[#控制逻辑]]**
		- **[[#三级时序系统]]**
			- 三级时序结构 @[CA_LQQ_PPT_Binder, p.317](attachment/CA_LQQ_PPT_Binder.pdf#page=317)
				- **工作周期**（机器周期） @[[#工作周期:|工作周期]]
					- 正常执行工作周期 @[CA_LQQ_PPT_Binder, p.318](attachment/CA_LQQ_PPT_Binder.pdf#page=318)
						- 取指周期 `FT`
						- 源周期 `ST`
						- 目的周期 `DT`
						- 执行周期 `ET`
					- I/O 传送控制工作周期
						- 中断周期 `IT`
						- DMA周期 `DMAT`
				- **时钟周期**（节拍） @[[#时钟周期:|时钟周期]]
				- **工作脉冲**（定时脉冲） @[[#工作脉冲:|工作脉冲]]
			- **指令周期**
		- **[[#指令流程与操作时间表]]**
			- 指令流程（RTL） @[CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)
			- 操作时间表 @[CA_LQQ_PPT_Binder, p.330](attachment/CA_LQQ_PPT_Binder.pdf#page=330)
			- 微命令
				- 电平型、脉冲型
		- **[[#组合逻辑控制器:|组合逻辑控制器]]**
		- **[[#微程序控制器]]**
			- **微命令**（序列）
			- **微指令**
			- **微程序**
			- 控制储存器 CM
			- 两级时序：[CA_LQQ_PPT_Binder, p.387](attachment/CA_LQQ_PPT_Binder.pdf#page=387)
				- 微周期 $\mu \text{I}$
				- 工作脉冲
			- 微指令寄存器 $\mu \text{IR}$
			- 微地址 $\mu \text{AR}$
	- **[[#算术逻辑]]**
		- **[[#运算部件]]**
			- **加法器**
				- 半加器
				- 全加器
				- 串行加法器
				- 并行加法器
					- n位全加器
					- 进位链
				- 进位链 @[[#加法器进位链:|加法器进位链]]
					- 进位信号逻辑
					- 进位产生函数
					- 进位传递函数
				- 进位链加法器
					- 串行进位链
					- 并行进位链
					- 分组进位
			- **ALU**
				- 一位ALU [CA_LQQ_PPT_Binder, p.277](attachment/CA_LQQ_PPT_Binder.pdf#page=277)
				- 四位ALU芯片 [CA_LQQ_PPT_Binder, p.278](attachment/CA_LQQ_PPT_Binder.pdf#page=278)
			- **运算器组织**：[CA_LQQ_PPT_Binder, p.280](attachment/CA_LQQ_PPT_Binder.pdf#page=280)
				- 运算器基本逻辑组成：ALU、寄存器组、判别逻辑
				- 带多路选择器的运算器
				- 带暂存器的运算器
		- **[[#运算方法]]**
			- **定点加减法**
				- 补码运算 [CA_LQQ_PPT_Binder, p.286](attachment/CA_LQQ_PPT_Binder.pdf#page=286)
				- 溢出判断 @[[#补码加减法运算的溢出判断:|补码加减法运算的溢出判断]]
					- 和判断
					- 进位判断
					- 双符号位判断
			- **定点乘法**
				- [[#原码一位乘法:|原码一位乘法]]
			- **定点除法**
				- [[#原码不恢复余数除法:|原码不恢复余数除法]]
	- **[[#MIPS32 架构(NOUSE)|MIPS32 架构]]**
	- **[[#流水线(NOUSE)|流水线]]**
		- 指令流水线
		- 流水深度
		- 超标量
		- 超流水
		- 超标量超流水处理技术：[CA_LQQ_PPT_Binder, p.461](attachment/CA_LQQ_PPT_Binder.pdf#page=461)
		- 流水线冒险
4. **[[#第四章 存储子系统|存储子系统]]**
	- **[[#存储子系统概述]]**
		- 瓶颈问题 @[CA_LQQ_PPT_Binder, p.470](attachment/CA_LQQ_PPT_Binder.pdf#page=470)
		- **三级存储结构** @[[#三级存储器对比:]] @[CA_LQQ_PPT_Binder, p.471](attachment/CA_LQQ_PPT_Binder.pdf#page=471)
			- 外储存器(**外存**) @[CA_LQQ_PPT_Binder, p.472](attachment/CA_LQQ_PPT_Binder.pdf#page=472)
			- 主存储器(**主存**, **内存**) @[CA_LQQ_PPT_Binder, p.473](attachment/CA_LQQ_PPT_Binder.pdf#page=473)
			- 高速缓存(**Cache**) @[CA_LQQ_PPT_Binder, p.474](attachment/CA_LQQ_PPT_Binder.pdf#page=474)
		- <u>存储器分类</u>:
			- <u>按存储介质</u>:
				- 半导体存储器 @[CA_LQQ_PPT_Binder, p.475](attachment/CA_LQQ_PPT_Binder.pdf#page=475) @[[#半导体存储原理和主存的组织]]
				- 磁表面存储器 @[CA_LQQ_PPT_Binder, p.476](attachment/CA_LQQ_PPT_Binder.pdf#page=476)
				- 光盘存储器 @[CA_LQQ_PPT_Binder, p.477](attachment/CA_LQQ_PPT_Binder.pdf#page=477)
			- <u>按访问方式</u>:
				- **RAM** @[CA_LQQ_PPT_Binder, p.478](attachment/CA_LQQ_PPT_Binder.pdf#page=478)
					- <u>RAM 读写特性分类</u>: @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
						- **RWM**
							- SDR
							- DDR
						- **ROM**
							- **固存**
							- PROM
							- EPROM
							- EEPROM
							- **闪存**
				- **SAM** @[CA_LQQ_PPT_Binder, p.480](attachment/CA_LQQ_PPT_Binder.pdf#page=480)
				- **DAM** @[CA_LQQ_PPT_Binder, p.481](attachment/CA_LQQ_PPT_Binder.pdf#page=481)
		- <u>存储器技术指标</u> @[CA_LQQ_PPT_Binder, p.482](attachment/CA_LQQ_PPT_Binder.pdf#page=482)
			- 存取时间(访问时间) $\mathrm{T_{A}}$
			- 存取周期 $\mathrm{T_{M}}$
			- 数据传输率 DTR
			- SAM 指标 @[CA_LQQ_PPT_Binder, p.483](attachment/CA_LQQ_PPT_Binder.pdf#page=483)
			- DAM 指标 @[CA_LQQ_PPT_Binder, p.483](attachment/CA_LQQ_PPT_Binder.pdf#page=483)
	- **[[#半导体存储原理和主存的组织]]**
		- <u>存储层次</u>: @[[#存储层次:]]
			1. 存储元
			2. 存储单元
			3. 存储芯片
			4. 存储器
		- <u>按信息存储原理分类</u>: @[CA_LQQ_PPT_Binder, p.485](attachment/CA_LQQ_PPT_Binder.pdf#page=485)
			- 静态存储器 **SRAM** （静态MOS型）
			- 动态存储器 **DRAM** （动态MOS型）
		- 存储芯片 $n\mathrm{K}\times m \mathrm{b}$ (记号) @[[#存储芯片规格:|存储芯片规格]]
		- <u>SRAM</u>:
			- 六管单元电路存储元 @[CA_LQQ_PPT_Binder, p.486](attachment/CA_LQQ_PPT_Binder.pdf#page=486)
			- <u>存储芯片</u>: @[[#SRAM 常用芯片:|SRAM 常用芯片]]
				- **SRAM 2114** @[CA_LQQ_PPT_Binder, p.487](attachment/CA_LQQ_PPT_Binder.pdf#page=487)
				- SRAM 6264 @[CA_LQQ_PPT_Binder, p.488](attachment/CA_LQQ_PPT_Binder.pdf#page=488)
		- <u>DRAM</u>: @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
			- DRAM 存储原理 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
			- 刷新 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
			- 四管单元电路存储元 @[CA_LQQ_PPT_Binder, p.490](attachment/CA_LQQ_PPT_Binder.pdf#page=490) #Pending
				- 写 @[CA_LQQ_PPT_Binder, p.491](attachment/CA_LQQ_PPT_Binder.pdf#page=491)
				- 读 @[CA_LQQ_PPT_Binder, p.493](attachment/CA_LQQ_PPT_Binder.pdf#page=493)
				- 保持 @[CA_LQQ_PPT_Binder, p.495](attachment/CA_LQQ_PPT_Binder.pdf#page=495)
			- 单管单元 @[CA_LQQ_PPT_Binder, p.496](attachment/CA_LQQ_PPT_Binder.pdf#page=496) #Pending
				- 单管单元的工作 @[CA_LQQ_PPT_Binder, p.497](attachment/CA_LQQ_PPT_Binder.pdf#page=497)
			- DRAM 2164 @[CA_LQQ_PPT_Binder, p.498](attachment/CA_LQQ_PPT_Binder.pdf#page=498) #Pending
			- <u>DRAM 的刷新</u>:
				- **刷新** @[CA_LQQ_PPT_Binder, p.538](attachment/CA_LQQ_PPT_Binder.pdf#page=538)
				- **重写** @[CA_LQQ_PPT_Binder, p.538](attachment/CA_LQQ_PPT_Binder.pdf#page=538)
				- **最大刷新间隔** $2\mathrm{ms}$ @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
				- 刷新周期 @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
				- <u>DRAM 刷新方式</u>:
					- 集中刷新 @[CA_LQQ_PPT_Binder, p.540](attachment/CA_LQQ_PPT_Binder.pdf#page=540)
					- 分散刷新 @[CA_LQQ_PPT_Binder, p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541)
					- **异步刷新** @[CA_LQQ_PPT_Binder, p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541)
		- 逻辑设计 @[CA_LQQ_PPT_Binder, p.503](attachment/CA_LQQ_PPT_Binder.pdf#page=503)
			- 片选地址译码 @[CA_LQQ_PPT_Binder, p.511](attachment/CA_LQQ_PPT_Binder.pdf#page=511)
			- <u>片选译码电路</u>
				- 基本逻辑门 @[CA_LQQ_PPT_Binder, p.517](attachment/CA_LQQ_PPT_Binder.pdf#page=517)
				- **74LS138 译码器** (3-8 译码器) @[[#74LS138:]]
				- 74LS139 译码器 (2-4 译码器) @[CA_LQQ_PPT_Binder, p.513](attachment/CA_LQQ_PPT_Binder.pdf#page=513)
			- <u>片选译码方式</u> @[[#地址译码方式区别:]] @[CA_LQQ_PPT_Binder, p.514](attachment/CA_LQQ_PPT_Binder.pdf#page=514)
				- **全地址译码** @[[#全地址译码设计:]]
				- **部分地址译码** @[[#部分地址译码设计:]]
				- 线译码 @[CA_LQQ_PPT_Binder, p.515](attachment/CA_LQQ_PPT_Binder.pdf#page=515)
		- <u>主存储器的校验</u> @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
			- 冗余校验
			- 校验码
			- **奇校验** @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
			- **偶校验** @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
			- 偶校验逻辑电路 @[CA_LQQ_PPT_Binder, p.545](attachment/CA_LQQ_PPT_Binder.pdf#page=545)
	- **[[#磁表面存储器 Pending|磁表面存储器]]** #Pending
		- 存储原理 @[CA_LQQ_PPT_Binder, p.549](attachment/CA_LQQ_PPT_Binder.pdf#page=549)
			- 磁层
			- 磁头
			- 写入 @[CA_LQQ_PPT_Binder, p.550](attachment/CA_LQQ_PPT_Binder.pdf#page=550)
			- 读出 @[CA_LQQ_PPT_Binder, p.551](attachment/CA_LQQ_PPT_Binder.pdf#page=551)
		- 磁记录编码方式 @[CA_LQQ_PPT_Binder, p.552](attachment/CA_LQQ_PPT_Binder.pdf#page=552)
			- 归零制（RZ）
			- 不归零制（NRZ）
				- 不归零-1 制（NRZ1） @[CA_LQQ_PPT_Binder, p.553](attachment/CA_LQQ_PPT_Binder.pdf#page=553)
					- 波形 @[CA_LQQ_PPT_Binder, p.554](attachment/CA_LQQ_PPT_Binder.pdf#page=554)
					- 外同步 @[CA_LQQ_PPT_Binder, p.555](attachment/CA_LQQ_PPT_Binder.pdf#page=555)
				- 调相制（PM） @[CA_LQQ_PPT_Binder, p.556](attachment/CA_LQQ_PPT_Binder.pdf#page=556)
					- 波形与自同步 @[CA_LQQ_PPT_Binder, p.557](attachment/CA_LQQ_PPT_Binder.pdf#page=557)
				- 调频制（FM） @[CA_LQQ_PPT_Binder, p.558](attachment/CA_LQQ_PPT_Binder.pdf#page=558)
					- 波形与自同步 @[CA_LQQ_PPT_Binder, p.559](attachment/CA_LQQ_PPT_Binder.pdf#page=559)
				- 改进型调频制（$\mathrm{M^2F}$） @[CA_LQQ_PPT_Binder, p.560](attachment/CA_LQQ_PPT_Binder.pdf#page=560)
					- 波形与自同步 @[CA_LQQ_PPT_Binder, p.561](attachment/CA_LQQ_PPT_Binder.pdf#page=561)
		- 磁盘存储器
			- 组成 @[CA_LQQ_PPT_Binder, p.562](attachment/CA_LQQ_PPT_Binder.pdf#page=562)
				- 磁盘控制器
				- 磁盘驱动器
					- 盘片、磁头、定位系统、传动系统
			- 信息分布
				- 盘组、记录面、磁道 @[CA_LQQ_PPT_Binder, p.563](attachment/CA_LQQ_PPT_Binder.pdf#page=563)
				- 扇区 @[CA_LQQ_PPT_Binder, p.564](attachment/CA_LQQ_PPT_Binder.pdf#page=564)
				- 圆柱面 @[CA_LQQ_PPT_Binder, p.565](attachment/CA_LQQ_PPT_Binder.pdf#page=565)
				- 磁道格式 @[CA_LQQ_PPT_Binder, p.566](attachment/CA_LQQ_PPT_Binder.pdf#page=566)
					- 索引脉冲、间隔
					- 扇区
						- 标志区
						- 数据区
			- 磁盘寻址信息 @[CA_LQQ_PPT_Binder, p.567](attachment/CA_LQQ_PPT_Binder.pdf#page=567)
				- 驱动器号、圆柱面号、磁头号、扇区号、交换量
			- <u>技术指标</u>
				- <u>记录密度</u> @[CA_LQQ_PPT_Binder, p.568](attachment/CA_LQQ_PPT_Binder.pdf#page=568)
					- 道密度
					- 位密度
				- <u>存储容量</u> @[CA_LQQ_PPT_Binder, p.569](attachment/CA_LQQ_PPT_Binder.pdf#page=569)
					- 非格式化容量
					- 格式化容量
				- <u>速度指标</u> @[CA_LQQ_PPT_Binder, p.569](attachment/CA_LQQ_PPT_Binder.pdf#page=569)
					- 平均定位时间
						- **平均寻道时间**
						- **平均旋转等待时间**
					- **数据传输率**
		- 循环校验码（CRC）@[[#CRC 校验:]] @[CA_LQQ_PPT_Binder, p.570](attachment/CA_LQQ_PPT_Binder.pdf#page=570)
	- **[[#计算机三级存储体系]]**
		- 三级存储结构 @[CA_LQQ_PPT_Binder, p.574](attachment/CA_LQQ_PPT_Binder.pdf#page=574)
			- Cache @[CA_LQQ_PPT_Binder, p.575](attachment/CA_LQQ_PPT_Binder.pdf#page=575)
			- 主存
			- 外存
		- Cache 与主存的映射 @[CA_LQQ_PPT_Binder, p.576](attachment/CA_LQQ_PPT_Binder.pdf#page=576)
			- 等长分块
			- 映射方式
				- 直接映射
				- 全相联映射
				- 组相联映射
			- 替换算法 @[CA_LQQ_PPT_Binder, p.577](attachment/CA_LQQ_PPT_Binder.pdf#page=577)
				- 最不经常使用（LFU）
				- 近期最久未使用（LRU）
				- 随机替换
			- Cache 读写
				- Cache 写 @[CA_LQQ_PPT_Binder, p.578](attachment/CA_LQQ_PPT_Binder.pdf#page=578)
					- 通写
					- 回写
				- Cache 读 @[CA_LQQ_PPT_Binder, p.579](attachment/CA_LQQ_PPT_Binder.pdf#page=579)
					- 旁路式读
					- 通过式读
		- 主存与外存的映射 @[CA_LQQ_PPT_Binder, p.580](attachment/CA_LQQ_PPT_Binder.pdf#page=580)
			- 虚拟存储器
			- 虚实地址映射
	- 本章小结 @[CA_LQQ_PPT_Binder, p.581](attachment/CA_LQQ_PPT_Binder.pdf#page=581)
5. **[[#第五章 输入输出系统|输入输出系统]]**
	- **[[#总线]]**
		- **总线**(概念) @[CA_LQQ_PPT_Binder, p.586](attachment/CA_LQQ_PPT_Binder.pdf#page=586)
		- <u>总线分类</u>:
			- <u>按功能（层次）</u>: @[CA_LQQ_PPT_Binder, p.587](attachment/CA_LQQ_PPT_Binder.pdf#page=587)
				- **片内总线**（**内总线**）
				- **局部总线**（片级总线）
				- **系统总线**（板级总线）
				- **外总线**（通信总线）
			- <u>按时序控制方式</u>:
				- **同步总线** @[CA_LQQ_PPT_Binder, p.589](attachment/CA_LQQ_PPT_Binder.pdf#page=589)
				- **异步总线** @[CA_LQQ_PPT_Binder, p.590](attachment/CA_LQQ_PPT_Binder.pdf#page=590)
					- 主设备、从设备 @[CA_LQQ_PPT_Binder, p.591](attachment/CA_LQQ_PPT_Binder.pdf#page=591)
					- <u>异步应答方式</u>:
						- 不互锁 @[CA_LQQ_PPT_Binder, p.591](attachment/CA_LQQ_PPT_Binder.pdf#page=591)
						- 半互锁 @[CA_LQQ_PPT_Binder, p.592](attachment/CA_LQQ_PPT_Binder.pdf#page=592)
						- 全互锁 @[CA_LQQ_PPT_Binder, p.592](attachment/CA_LQQ_PPT_Binder.pdf#page=592)
				- **扩展同步总线** @[CA_LQQ_PPT_Binder, p.593](attachment/CA_LQQ_PPT_Binder.pdf#page=593)
					- 等待周期 $T_w$
			- <u>按数据传送格式</u>: @[CA_LQQ_PPT_Binder, p.595](attachment/CA_LQQ_PPT_Binder.pdf#page=595)
				- 并行总线
				- 串行总线
		- **总线仲裁** @[CA_LQQ_PPT_Binder, p.596](attachment/CA_LQQ_PPT_Binder.pdf#page=596)
			- 集中式仲裁 @[CA_LQQ_PPT_Binder, p.596](attachment/CA_LQQ_PPT_Binder.pdf#page=596)
				- 链式查询 @[CA_LQQ_PPT_Binder, p.597](attachment/CA_LQQ_PPT_Binder.pdf#page=597)
				- 计数器定时查询 @[CA_LQQ_PPT_Binder, p.598](attachment/CA_LQQ_PPT_Binder.pdf#page=598)
				- 独立请求 @[CA_LQQ_PPT_Binder, p.599](attachment/CA_LQQ_PPT_Binder.pdf#page=599)
			- 分布式仲裁 @[CA_LQQ_PPT_Binder, p.600](attachment/CA_LQQ_PPT_Binder.pdf#page=600)
		- 总线标准 @[CA_LQQ_PPT_Binder, p.601](attachment/CA_LQQ_PPT_Binder.pdf#page=601)
	- **[[#接口]]**
		- (I/O) 接口 @[CA_LQQ_PPT_Binder, p.603](attachment/CA_LQQ_PPT_Binder.pdf#page=603)
		- <u>接口分类</u>:
			- <u>按<strong>数据传送格式</strong></u>: @[CA_LQQ_PPT_Binder, p.605](attachment/CA_LQQ_PPT_Binder.pdf#page=605)
				- 并行接口
				- 串行接口
			- <u>按时序控制方式</u>: @[CA_LQQ_PPT_Binder, p.606](attachment/CA_LQQ_PPT_Binder.pdf#page=606)
				- 同步接口
				- 异步接口
			- <u>按 I/O 传送控制方式</u>: @[CA_LQQ_PPT_Binder, p.606](attachment/CA_LQQ_PPT_Binder.pdf#page=606)
				- 直接程序传送接口
				- 中断接口
				- DMA 接口
		- **硬件隐指令** @[CA_LQQ_PPT_Binder, p.607](attachment/CA_LQQ_PPT_Binder.pdf#page=607)
		- <u>不同的 I/O 控制方式</u>: @[CA_LQQ_PPT_Binder, p.607](attachment/CA_LQQ_PPT_Binder.pdf#page=607)
			- 直接程序传送方式 @[[#直接程序传送]]
			- 中断方式 @[[#中断]]
			- DMA 方式 @[[#DMA]]
	- **[[#直接程序传送]]**
		- 无条件传送(无条件直接程序传送方式)
			- 输入接口 @[CA_LQQ_PPT_Binder, p.611](attachment/CA_LQQ_PPT_Binder.pdf#page=611)
			- 输出接口 @[CA_LQQ_PPT_Binder, p.612](attachment/CA_LQQ_PPT_Binder.pdf#page=612)
		- **程序查询传送方式**（条件传送） @[CA_LQQ_PPT_Binder, p.614](attachment/CA_LQQ_PPT_Binder.pdf#page=614)
			- 外设状态与状态字
				- 空闲
				- 工作
				- 结束
			- 输入流程 @[CA_LQQ_PPT_Binder, p.615](attachment/CA_LQQ_PPT_Binder.pdf#page=615)
			- 输出流程 @[CA_LQQ_PPT_Binder, p.617](attachment/CA_LQQ_PPT_Binder.pdf#page=617)
	- **[[#中断]]**
		- **[[#中断基本概念]]**
			- **中断**(概念) @[CA_LQQ_PPT_Binder, p.622](attachment/CA_LQQ_PPT_Binder.pdf#page=622)
			- <u>中断的分类</u>:
				- **硬件中断**、**软中断** @[CA_LQQ_PPT_Binder, p.625](attachment/CA_LQQ_PPT_Binder.pdf#page=625)
				- **内中断**(内部中断)、**外中断**(外部中断) @[CA_LQQ_PPT_Binder, p.625](attachment/CA_LQQ_PPT_Binder.pdf#page=625)
				- **可屏蔽**中断、**非屏蔽**中断 NMI @[CA_LQQ_PPT_Binder, p.626](attachment/CA_LQQ_PPT_Binder.pdf#page=626)
				- **向量**中断、**非向量**中断 @[CA_LQQ_PPT_Binder, p.626](attachment/CA_LQQ_PPT_Binder.pdf#page=626)
			- <u>中断系统的软硬件组织</u>: @[CA_LQQ_PPT_Binder, p.628](attachment/CA_LQQ_PPT_Binder.pdf#page=628)
				- <u>硬件</u>:
					- I/O 接口
					- CPU 响应逻辑
				- <u>软件</u>:
					- **中断请求源** @[CA_LQQ_PPT_Binder, p.628](attachment/CA_LQQ_PPT_Binder.pdf#page=628)
						- 外部硬件中断源
						- 内部硬件中断源
						- 软中断指令 `INT n`
					- **中断服务程序** @[CA_LQQ_PPT_Binder, p.629](attachment/CA_LQQ_PPT_Binder.pdf#page=629)
					- **中断向量表** @[CA_LQQ_PPT_Binder, p.629](attachment/CA_LQQ_PPT_Binder.pdf#page=629)
						- **中断向量**
						- **中断类型号**(中断号, 中断类型码, 中断向量号)
						- 向量地址
		- **[[#外中断全过程]]** @[CA_LQQ_PPT_Binder, p.632](attachment/CA_LQQ_PPT_Binder.pdf#page=632)
			1. **中断请求信号的产生**
				- <u>接口结构</u>: @[CA_LQQ_PPT_Binder, p.633](attachment/CA_LQQ_PPT_Binder.pdf#page=633)
					- 完成标志
					- **屏蔽字**
					- 请求触发器
			2. **中断请求信号的传送**
				- 单独请求线 @[CA_LQQ_PPT_Binder, p.634](attachment/CA_LQQ_PPT_Binder.pdf#page=634)
				- 公共请求线 @[CA_LQQ_PPT_Binder, p.634](attachment/CA_LQQ_PPT_Binder.pdf#page=634)
				- 二维结构 @[CA_LQQ_PPT_Binder, p.635](attachment/CA_LQQ_PPT_Binder.pdf#page=635)
				- 混合结构 @[CA_LQQ_PPT_Binder, p.636](attachment/CA_LQQ_PPT_Binder.pdf#page=636)
			3. **中断判优**
				- **中断允许标志**(允许中断位) `IF` @[CA_LQQ_PPT_Binder, p.637](attachment/CA_LQQ_PPT_Binder.pdf#page=637)
				- 软件判优 @[CA_LQQ_PPT_Binder, p.638](attachment/CA_LQQ_PPT_Binder.pdf#page=638)
				- 硬件判优
					- 独立请求线并行判优 @[CA_LQQ_PPT_Binder, p.639](attachment/CA_LQQ_PPT_Binder.pdf#page=639)
					- 链式优先排队 @[CA_LQQ_PPT_Binder, p.640](attachment/CA_LQQ_PPT_Binder.pdf#page=640)
					- 专用芯片判优 (**8259 中断控制器**) @[[#8259 中断控制器/内部结构:|8259 中断控制器/内部结构]] @[[#8259 中断控制器/工作原理:|8259 中断控制器/工作原理]]
			4. **中断响应**
				- 中断请求 $\mathrm{INTR}$ @[CA_LQQ_PPT_Binder, p.645](attachment/CA_LQQ_PPT_Binder.pdf#page=645)
				- 中断响应 $\mathrm{\overline{INTA}}$ @[CA_LQQ_PPT_Binder, p.645](attachment/CA_LQQ_PPT_Binder.pdf#page=645)
				- **中断周期 IT** @[CA_LQQ_PPT_Binder, p.646](attachment/CA_LQQ_PPT_Binder.pdf#page=646) @[[#中断响应与处理过程:|中断响应与处理过程]] @[[#中断周期 IT:]]
			5. **中断服务处理及返回**
				- **单级中断** @[[#中断响应与处理过程:|中断响应与处理过程]] @[CA_LQQ_PPT_Binder, p.648](attachment/CA_LQQ_PPT_Binder.pdf#page=648)
				- **多重中断** @[[#中断响应与处理过程:|中断响应与处理过程]] @[CA_LQQ_PPT_Binder, p.649](attachment/CA_LQQ_PPT_Binder.pdf#page=649)
				- 中断嵌套 @[CA_LQQ_PPT_Binder, p.650](attachment/CA_LQQ_PPT_Binder.pdf#page=650)
		- **[[#中断控制器和接口 Pending|中断控制器和接口]]** #Pending 
			- <u>中断接口寄存器级组成</u>:
				- 端口地址译码 @[CA_LQQ_PPT_Binder, p.651](attachment/CA_LQQ_PPT_Binder.pdf#page=651)
				- 命令字寄存器 @[CA_LQQ_PPT_Binder, p.651](attachment/CA_LQQ_PPT_Binder.pdf#page=651)
				- 状态字寄存器 @[CA_LQQ_PPT_Binder, p.652](attachment/CA_LQQ_PPT_Binder.pdf#page=652)
				- 数据缓冲器 @[CA_LQQ_PPT_Binder, p.652](attachment/CA_LQQ_PPT_Binder.pdf#page=652)
				- 控制逻辑 @[CA_LQQ_PPT_Binder, p.653](attachment/CA_LQQ_PPT_Binder.pdf#page=653)
				- 公用中断控制器 @[CA_LQQ_PPT_Binder, p.653](attachment/CA_LQQ_PPT_Binder.pdf#page=653)
			- 工作过程 @[CA_LQQ_PPT_Binder, p.654](attachment/CA_LQQ_PPT_Binder.pdf#page=654)
		- 8086/8088 中断系统 @[CA_LQQ_PPT_Binder, p.655](attachment/CA_LQQ_PPT_Binder.pdf#page=655) #Pending
		- 本节小结 @[CA_LQQ_PPT_Binder, p.660](attachment/CA_LQQ_PPT_Binder.pdf#page=660)
	- **[[#DMA]]**
		- 直接存储器访问 **DMA** @[CA_LQQ_PPT_Binder, p.663](attachment/CA_LQQ_PPT_Binder.pdf#page=663)
		- <u>DMA 硬件组成</u>: @[CA_LQQ_PPT_Binder, p.665](attachment/CA_LQQ_PPT_Binder.pdf#page=665)
			- CPU 响应逻辑
			- DMA 控制器
				- 控制与状态逻辑
				- 地址计数器
				- 交换量计数器
			- 外设接口
				- DMA 请求与中断请求
				- 数据缓冲器
				- 外设寻址逻辑
		- <u>DMA 控制器类型</u>:
			- 单路型 @[CA_LQQ_PPT_Binder, p.666](attachment/CA_LQQ_PPT_Binder.pdf#page=666)
			- 选择型 @[CA_LQQ_PPT_Binder, p.667](attachment/CA_LQQ_PPT_Binder.pdf#page=667)
			- 多路型 @[CA_LQQ_PPT_Binder, p.668](attachment/CA_LQQ_PPT_Binder.pdf#page=668)
		- <u>DMA 传送的三个阶段</u>: @[CA_LQQ_PPT_Binder, p.669](attachment/CA_LQQ_PPT_Binder.pdf#page=669)
			1. 初始化
			2. 传送前
			3. 传送间
		- 磁盘的 DMA 传输过程 @[CA_LQQ_PPT_Binder, p.671-672](attachment/CA_LQQ_PPT_Binder.pdf#page=671)
	- 本章小结 @[CA_LQQ_PPT_Binder, p.673](attachment/CA_LQQ_PPT_Binder.pdf#page=673)

###### 提纲对应:

> **Bo**: from lqq @[2026年秋季《计算机系统结构》重点知识总结.docx](attachment/2026年秋季《计算机系统结构》重点知识总结.docx)

*第一部分　计算机基础知识*:

- **逻辑代数**: 运用公理、定理和规则证明逻辑恒等式、化简逻辑函数
- **组合逻辑电路**: 输出只取决于当前输入。全加器求和与进位，译码器按输入编码选中对应输出 @[[#全加器:]] @[[#译码器:]]
- **时序逻辑电路**: 输出还与原有状态有关，触发器可保存一位信息 @[[#基本RS触发器(SYMLINK):]]

*第二部分　计算机组成原理*:

1. **概论**
	- **冯·诺依曼体制**: 运算器、控制器、存储器、输入设备和输出设备构成计算机，指令与数据以二进制形式存放在同一存储器中 @[[#冯·诺伊曼架构:]]
	- **存储程序方式**: 预先存入程序和数据，计算机自动执行指令 @[[#存储程序的工作方式:]]
		1. 根据问题**事先编制程序**
		2. 事先将程序和数据**存入计算机**，计算机工作时按一定顺序从存储器取出指令
		3. 启动程序后，计算机**自动连续运行**程序
	- **控制流与数据流**: 控制流传递控制器发出的命令，数据流传递程序、数据和运算结果 @[CA_LQQ_PPT_Binder, p.24](attachment/CA_LQQ_PPT_Binder.pdf#page=24)
	- **电信号**: 模拟信号连续变化，数字信号用离散状态表示信息 @[CA_LQQ_PPT_Binder, p.9](attachment/CA_LQQ_PPT_Binder.pdf#page=9)
		- **电平信号（电位信号）**: 用电平高低表示代码 @[CA_LQQ_PPT_Binder, p.10](attachment/CA_LQQ_PPT_Binder.pdf#page=10)
		- **脉冲信号**: 用脉冲有无表示代码，边沿可用于定时 @[CA_LQQ_PPT_Binder, p.11](attachment/CA_LQQ_PPT_Binder.pdf#page=11)
	- **总线**: 多个部件分时共享的信息传送线路及相应控制逻辑，系统总线分地址、数据、控制三组 @[CA_LQQ_PPT_Binder, p.34](attachment/CA_LQQ_PPT_Binder.pdf#page=34)
	- **I/O 接口**: 连接系统总线与外设，负责寻址、缓冲和传送控制 @[CA_LQQ_PPT_Binder, p.603](attachment/CA_LQQ_PPT_Binder.pdf#page=603)
	- **性能指标**
		- **基本字长**: CPU 一次能处理的数据位数 @[CA_LQQ_PPT_Binder, p.45](attachment/CA_LQQ_PPT_Binder.pdf#page=45)
		- **CPU 主频与系统时钟频率**: 主频是 CPU 内核工作频率，系统时钟频率是基准时钟频率 @[CA_LQQ_PPT_Binder, p.46](attachment/CA_LQQ_PPT_Binder.pdf#page=46)
		- **数据通路宽度与数据传输率**: 前者看一次并行传送多少位，后者看每秒传送多少数据 @[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)
2. **计算机中的信息表示**
	- **数值型数据完整表示的三个方面**
		- **进位计数制**: 基数 $R$ 是可用数码的个数，第 $i$ 位的权为 $R^i$  @[[#数制系统:]]
		- **符号与数值编码**: 真值是数的实际值，机器数是机内的二进制表示。数分无符号数和带符号数，带符号数的编码有原码、反码、补码、移码 @[CA_LQQ_PPT_Binder, p.77](attachment/CA_LQQ_PPT_Binder.pdf#page=77)
		- **小数点位置**: 定点数约定小数点位置，浮点数用阶码和尾数表示大小 @[[#定点数:]] @[[#浮点数 - 浮点数的机器格式:]]
	- **指令与指令系统**: 指令是 CPU 能识别和执行的二进制代码，指令系统是该机能执行的全部指令的集合 @[CA_LQQ_PPT_Binder, p.126](attachment/CA_LQQ_PPT_Binder.pdf#page=126)
		- **操作码与地址码**: 操作码指定做什么，地址码给出操作数或定位操作数所需的信息 @[CA_LQQ_PPT_Binder, p.130](attachment/CA_LQQ_PPT_Binder.pdf#page=130)
		- **地址结构**: 区分显地址和隐地址，按显式地址码数量分为零至四地址指令 @[[#地址结构:]]
	- **寻址方式**: 规定如何解释地址码以取得操作数，其他方式可由以下四类变型或组合 @[CA_LQQ_PPT_Binder, p.147](attachment/CA_LQQ_PPT_Binder.pdf#page=147)
		- **立即寻址**: 指令中直接包含操作数 @[CA_LQQ_PPT_Binder, p.148](attachment/CA_LQQ_PPT_Binder.pdf#page=148)
		- **直接寻址类**: 指令给出主存单元地址或寄存器编号，直接读取其中的操作数 @[CA_LQQ_PPT_Binder, p.155](attachment/CA_LQQ_PPT_Binder.pdf#page=155)
		- **间接寻址类**: 先取地址，再取操作数 @[CA_LQQ_PPT_Binder, p.157](attachment/CA_LQQ_PPT_Binder.pdf#page=157)
			1. 从指定寄存器或主存单元读出操作数地址
			2. 按该地址访问主存，取出操作数
		- **变址类**: 包括变址、基址、基址加变址、相对和页面寻址 @[CA_LQQ_PPT_Binder, p.190](attachment/CA_LQQ_PPT_Binder.pdf#page=190)
			1. 将形式地址与相关寄存器内容相加、相减或按高低位拼接，得到有效地址
			2. 用有效地址访问主存，取出操作数
	- **外设编址与 I/O 指令** @[[#I/O指令:]]
		- **单独编址**: 外设地址空间独立，可编到设备级或接口寄存器级，使用专用 I/O 指令
		- **统一编址与隐式 I/O 指令**: 接口寄存器占用主存地址空间，用通用传送指令访问，由地址区分主存和外设 @[CA_LQQ_PPT_Binder, p.205](attachment/CA_LQQ_PPT_Binder.pdf#page=205)
3. **中央处理器**
	- **CPU 组成与数据通路**: 寄存器组、运算器、控制器、总线和时序系统协同工作 @[[#模型机数据通路框图:]]
		- **通用寄存器与暂存器**: R0～R3 存放数据或地址，C 暂存源操作数或源地址，D 暂存目的操作数、目的地址或中间结果 @[CA_LQQ_PPT_Binder, p.225](attachment/CA_LQQ_PPT_Binder.pdf#page=225)
		- **程序控制寄存器**: IR 保存当前指令，PC 给出下一条指令地址，SP 指向栈顶，PSW 保存特征位和控制位 @[CA_LQQ_PPT_Binder, p.226](attachment/CA_LQQ_PPT_Binder.pdf#page=226) @[[#堆栈寻址:]]
		- **主存接口寄存器**: MAR 保存访存地址，MDR 缓冲主存与 CPU 之间传送的数据 @[CA_LQQ_PPT_Binder, p.227](attachment/CA_LQQ_PPT_Binder.pdf#page=227) @[CA_LQQ_PPT_Binder, p.228](attachment/CA_LQQ_PPT_Binder.pdf#page=228)
		- **数据通路结构**: 选择器 A、B 为 ALU 提供输入，移位器输出经内总线送往目标寄存器 @[[#各类信息传递路径:]]
		- **总线分类**: 片内总线连接芯片内部单元，局部总线连接 CPU 与外围控制芯片，系统总线连接各功能部件，外总线连接不同系统 @[CA_LQQ_PPT_Binder, p.587](attachment/CA_LQQ_PPT_Binder.pdf#page=587)
	- **时序控制方式**
		- **同步控制**: 按统一节拍安排操作，控制简单，常用于 CPU 或设备内部 @[[#同步控制:]]
		- **异步控制**: 靠请求与应答协调，时间灵活，控制较复杂，适合速度不同的部件通信 @[[#异步控制:]]
		- **主设备与从设备**: 主设备取得总线权并发起传送，从设备应答。例如 CPU 读主存时，CPU 为主设备，主存为从设备 @[CA_LQQ_PPT_Binder, p.591](attachment/CA_LQQ_PPT_Binder.pdf#page=591)
		- **同步控制引入异步应答（扩展同步）**: 以 CPU 访问慢速外设为例 @[CA_LQQ_PPT_Binder, p.593](attachment/CA_LQQ_PPT_Binder.pdf#page=593)
			1. 主设备按时钟发出地址和读请求
			2. 从设备未就绪时，主设备插入等待周期 $T_w$ 
			3. 收到就绪应答后，在规定节拍完成传送
	- **控制器与时序系统**
		- **时序信号与时序系统**: 时序信号规定操作发生的阶段和时刻，时序系统产生并组织这些信号 @[CA_LQQ_PPT_Binder, p.317](attachment/CA_LQQ_PPT_Binder.pdf#page=317)
		- **组合逻辑控制器**: 硬件逻辑直接产生微命令，速度快，修改较难。三级时序包括工作周期、时钟周期（节拍）、工作脉冲 @[[#组合逻辑控制的设计思想与缺陷(RARELY):]] @[[#工作周期:]]
		- **微程序控制器**: 以微程序产生控制信号，便于设计和修改，有读控存开销 @[[#微程序控制器设计思想与优缺点:]]
			- **微命令与微操作**: 微命令是控制信号，微操作是它控制的基本动作 @[[#基础与定义:]]
			- **微指令与微程序**: 一步操作所需的微命令经编码构成微指令，实现一条机器指令的有序微指令集合构成微程序 @[[#机器指令与微XX的对应关系图:]]
			- **微程序控制的基本过程** @[[#微程序控制器工作过程(NOTSEEN):]]
				1. 将每步所需的微命令编成微指令，按机器指令组织成微程序
				2. 将各微程序预存入控制存储器 CM
				3. 执行时由操作码确定入口，逐条取出并执行微指令
			- **两级时序**: 微指令周期（微周期）是取出并执行一条微指令的时间，工作脉冲负责同步定时 @[CA_LQQ_PPT_Binder, p.387](attachment/CA_LQQ_PPT_Binder.pdf#page=387)
	- **加法器与进位链**
		- **一位全加器**: 可由两个半加器和一个或门构成，输入为 $A_i$ 、 $B_i$ 和低位进位 $C_{i-1}$  @[[#全加器:]] @[CA_LQQ_PPT_Binder, p.266](attachment/CA_LQQ_PPT_Binder.pdf#page=266)
			- 和位 $S_i=A_i\oplus B_i\oplus C_{i-1}$
			- 进位 $C_i=A_iB_i+(A_i\oplus B_i)C_{i-1}$
		- **串行加法器**: 复用一个全加器逐位相加，用触发器保存进位，没有多个全加器级联的进位链 @[CA_LQQ_PPT_Binder, p.267](attachment/CA_LQQ_PPT_Binder.pdf#page=267)
		- **并行加法器**: 各位设独立全加器，可用串行进位链、并行进位链或分组进位。因此“并行加法器只能并行进位”的判断错误 @[[#加法器进位链:]]
4. **存储子系统**
	- **存储层次**: 主存存放正在运行的程序和数据，外存（辅存）长期保存大量信息 @[[#三级存储器对比:]]
		- **高速缓存 Cache**: 保存主存中活跃程序和数据的副本，缓解 CPU 与主存的速度差异 @[CA_LQQ_PPT_Binder, p.474](attachment/CA_LQQ_PPT_Binder.pdf#page=474)
	- **存储介质**: 用于保存信息的物理材料或器件，如半导体、磁性材料、光存储介质 @[[#存储器类型/按存储介质分类:]]
	- **存取方式** @[[#存储器类型/按访问方式分类:]]
		- **随机存取**: 按地址访问任一单元，时间基本与位置无关，如半导体 RAM
		- **顺序存取**: 按存放顺序查找，如磁带
		- **直接存取**: 先定位到目标区域，再在区域内查找，如磁盘
	- **半导体存储器的存储原理**
		- **SRAM（静态）**: 双稳态电路靠交叉反馈保持信息，通电期间无需刷新 @[CA_LQQ_PPT_Binder, p.486](attachment/CA_LQQ_PPT_Binder.pdf#page=486)
		- **DRAM（动态）**: 用电容电荷表示信息，漏电使其需要定期刷新 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)
		- **刷新与重写**: 刷新为防止电荷泄漏造成信息丢失，重写为恢复破坏性读出前的信息 @[CA_LQQ_PPT_Binder, p.538](attachment/CA_LQQ_PPT_Binder.pdf#page=538)
	- **DRAM 动态刷新方式** @[[#DRAM 刷新方式特点:]]
		- **集中刷新**: 集中刷新所有行，存在较长的访存死区
		- **分散刷新**: 每个存取周期都安排刷新，无长死区，但拉长存取周期
		- **异步刷新**: 定时逐行刷新，兼顾连续访存和刷新期限
	- **片选译码** @[[#地址译码方式区别:]]
		- **全地址译码**: 全部片外地址位参与片选，每个单元的地址唯一
		- **部分地址译码**: 只用部分片外地址位，电路简单，多个地址可指向同一单元
5. **I/O 系统**
	- **系统总线的三组信息**: 地址总线 AB 指定访问对象，数据总线 DB 传送数据，控制总线 CB 传送控制和状态信息 @[CA_LQQ_PPT_Binder, p.236](attachment/CA_LQQ_PPT_Binder.pdf#page=236)
	- **三种 I/O 传送方式**
		- **程序直传方式**: CPU 主动执行指令搬运数据。无条件传送默认外设就绪，程序查询方式反复检查就绪状态 @[CA_LQQ_PPT_Binder, p.611](attachment/CA_LQQ_PPT_Binder.pdf#page=611) @[CA_LQQ_PPT_Binder, p.615](attachment/CA_LQQ_PPT_Binder.pdf#page=615)
		- **中断方式**: CPU 暂停当前程序，执行中断服务程序后返回，实质是程序切换。可处理随机事件，适合中低速 I/O，由 CPU 搬运数据，有切换开销 @[CA_LQQ_PPT_Binder, p.623](attachment/CA_LQQ_PPT_Binder.pdf#page=623) @[CA_LQQ_PPT_Binder, p.624](attachment/CA_LQQ_PPT_Binder.pdf#page=624)
		- **DMA 方式（直接存储器访问）**: 实质是总线权切换。DMA 控制器在主存与外设间直接搬运数据，CPU 无需逐字干预，适合随机发起的高速成批传送，可与 CPU 工作并行 @[CA_LQQ_PPT_Binder, p.663](attachment/CA_LQQ_PPT_Binder.pdf#page=663)
	- **中断向量与向量地址** @[CA_LQQ_PPT_Binder, p.629](attachment/CA_LQQ_PPT_Binder.pdf#page=629)
		- **中断向量**: 中断服务程序的入口地址，也可包含状态字
		- **中断向量表**: 按中断类型码顺序连续存放各中断向量的表
		- **向量地址**: 对应表项的首地址，用它查出中断向量
	- **服务程序入口的获取方式** @[CA_LQQ_PPT_Binder, p.647](attachment/CA_LQQ_PPT_Binder.pdf#page=647)
		- **向量中断**: 硬件按中断类型号定位表项，响应快，需要硬件和向量表支持
		- **非向量中断**: 先进入公共查询程序，软件判源，硬件简单，查询耗时
	- **中断嵌套**: 单级中断须等本次服务结束，多重中断允许更高优先级的中断打断当前服务 @[CA_LQQ_PPT_Binder, p.648](attachment/CA_LQQ_PPT_Binder.pdf#page=648) @[CA_LQQ_PPT_Binder, p.649](attachment/CA_LQQ_PPT_Binder.pdf#page=649)
	- **转子与中断调用**: 两者都要保存返回地址，并在处理结束后返回。转子由程序显式调用子程序，外中断由外部请求触发，软中断由指令触发。中断服务还要保护和恢复现场 @[[#JSR指令全周期(NOTSEEN):]] @[[#中断响应与处理过程:]]
	- **8259A 中断控制器**: IRR 记录请求，IMR 指定屏蔽位，ISR 记录正在服务的中断，优先级裁决器决定是否向 CPU 发出 INT @[[#8259 中断控制器/内部结构:]]

*计算题、设计题与综合题*:

- **数电基础 · 逻辑函数与电路**
	- **证明与化简**: 用逻辑代数的公理、定理和规则进行等价变换 @[CS-CA-数字逻辑基础-LQQ, p.30](attachment/CS-CA-数字逻辑基础-LQQ.pdf#page=30)
	- **由函数设计电路** @[CS-CA-数字逻辑基础-LQQ, p.64](attachment/CS-CA-数字逻辑基础-LQQ.pdf#page=64)
		1. 确定输入、输出及其逻辑关系，必要时列真值表
		2. 化简函数，并按所用门电路变换表达式
		3. 画出逻辑电路图
	- **由电路求函数** @[CS-CA-数字逻辑基础-LQQ, p.59](attachment/CS-CA-数字逻辑基础-LQQ.pdf#page=59)
		1. 从输入端逐级写出各门的输出表达式
		2. 代入并化简，得到总输出函数，必要时列真值表验证
- **计算题（4 题，每题 6 分，共 24 分）**
	- **第二章 · 扩展操作码求指令条数** @[[#扩展操作码:]]
		1. 从地址码最多的指令算起，求操作码位数及剩余编码数
		2. 每扩展 $k$ 位，可用编码数变为上一级剩余编码数的 $2^k$ 倍
		3. 扣除后续指令所需的最少前缀数，求本级最多指令条数
	- **第二章 · 按寻址方式求操作数**: 区分立即数、寄存器内容和主存内容，注意自增型先取后增、自减型先减后取 @[[#寻址方式总结:]] @[[#变址与基址:]]
	- **第二章 · IEEE 754 短浮点数（32 位）** @[[#IEEE754 标准浮点格式:]] @[[#十进制真值到 IEEE754 浮点数格式:]]
		1. 确定符号位，将非零数的绝对值转为二进制
		2. 对正规数写成 $1.F\times 2^e$ ，计算偏置阶码 $E=e+127$ 
		3. 依次填写 1 位符号、8 位阶码、23 位小数字段，省去隐藏的最高位 1
	- **第三章 · 并行加法器的进位链**: 先求进位产生函数 $G_i=A_iB_i$ 和传递函数 $P_i=A_i\oplus B_i$  @[[#加法器进位链:]]
		- **串行进位链**: 逐级递推 $C_n=G_n+P_nC_{n-1}$ 
		- **并行进位链**: 展开为 $C_n=G_n+P_nG_{n-1}+\cdots+P_n\cdots P_2G_1+P_n\cdots P_1C_0$ 
	- **第三章 · 原码一位乘法** @[[#原码一位乘法:]]
		1. 两数符号异或得积符，数值部分取绝对值，部分积清零
		2. 按乘数最低位决定加被乘数或加零，再将部分积与乘数一起右移一位
		3. 重复至乘数各位处理完毕，写出带符号的积
	- **第三章 · 原码不恢复余数除法** @[[#原码不恢复余数除法:]]
		1. 确定商符，数值部分先试减除数
		2. 余数非负则商 1，下次左移后减除数。余数为负则商 0，下次左移后加除数
		3. 商位取足后，若末次余数为负则加回除数，写出商和余数
	- **第五章 · 8259A 是否向 CPU 发出 INT** @[[#8259 中断控制器/工作原理:]] @[CA_LQQ_PPT_Binder, p.642](attachment/CA_LQQ_PPT_Binder.pdf#page=642)
		1. 按位计算 $\mathrm{IRR}\land\overline{\mathrm{IMR}}$ ，无有效请求则不发 INT
		2. 依题设优先级选出最高有效请求，找出 ISR 中最高的在服务优先级
		3. 按课件的全嵌套方式，若 ISR 全零或该请求优先级更高，则发 INT，否则不发
	- **第五章 · 由中断类型码或软中断号求向量地址** @[CA_LQQ_PPT_Binder, p.630](attachment/CA_LQQ_PPT_Binder.pdf#page=630)
		1. 确定表首地址 $B$ 、类型码 $n$ 和每项占用的编址单元数 $L$ 
		2. 计算 $B+nL$ 。课件模型机按字编址时为 $2+n$ ，IBM PC 按字节编址时为 $4n$ 
- **设计题 · 第四章半导体存储器逻辑设计（12 分）**
	1. **确定芯片排列**: 按目标容量、字长和芯片规格确定字扩展、位扩展及片数 @[[#确定芯片排列:]]
	2. **分配地址**: 划分片内与片外地址位，列各组芯片的起止地址 @[[#确定地址总线分配:]] @[[#地址范围的计算:]]
	3. **用译码器设计片选逻辑**: 确定译码输入、使能条件、输出极性和片选连接 @[[#74LS138:]] @[[#片选组合电路设计:]]
		- **全地址译码**: 让全部片外地址位参与片选 @[[#全地址译码设计:]] @[CA_LQQ_PPT_Binder, p.520](attachment/CA_LQQ_PPT_Binder.pdf#page=520)
		- **部分地址译码**: 标出未译码位并检查重复地址 @[[#部分地址译码设计:]] @[CA_LQQ_PPT_Binder, p.525](attachment/CA_LQQ_PPT_Binder.pdf#page=525)
	4. **画逻辑框图**: 连接地址线、数据线、片选线和读写控制线，核对各组地址范围
- **综合题 · 第三章 CPU 逻辑组成及工作机制（14 分）**
	1. **画模型机框图**: 标明各寄存器功能、运算器、控制器、时序系统、CPU 内总线和系统总线，区分组合逻辑控制器与微程序控制器 @[[#模型机数据通路框图:]]
	2. **识别指令类型与寻址方式**
		- **MOV 传送指令**: 区分寄存器传送和主存读写 @[[#不同寻址方式的工作周期基础——传送类指令]]
		- **双操作数算术逻辑指令**: 取源数和目的数，运算后写回目的位置 @[[#双操作数指令全周期:]]
		- **单操作数算术逻辑指令**: 取目的数、运算并写回 @[[#单操作数指令全周期:]]
		- **转移／返回指令**: 确定转移目标或取回返回地址 @[[#JMP/RST指令全周期(NOTSEEN):]]
		- **转子指令**: 保存返回地址并进入子程序 @[[#JSR指令全周期(NOTSEEN):]]
		- **寻址方式**: 立即寻址 `(PC)+` 、寄存器直接 `R` 、寄存器间接 `(R)` 、自减 `-(R)` 、自增 `(R)+` 、自增型双间址 `@(R)+` 、变址 `X(R)`  @[CA_LQQ_PPT_Binder, p.219](attachment/CA_LQQ_PPT_Binder.pdf#page=219)
	3. **按节拍写 RTL 指令流程**: 按指令和寻址方式跳过不需要的工作周期 @[[#默写全周期指令流程及微命令:]]
		1. **FT**: 取指令并更新 PC @[[#取指周期 FT0:]]
		2. **ST**: 取源操作数，必要时暂存到 C @[[#源周期 ST:]]
		3. **DT**: 确定目的地址，需要读目的数时将其暂存到 D @[[#目的周期 DT:]]
		4. **ET**: 执行运算或传送，按需写回并准备下一指令地址 @[[#执行周期 ET:]]
		5. <u>I/O 控制周期</u>：
			- **IT（中断周期）**: ET 结束时若 CPU 响应中断，硬件关中断、保存断点，取得中断服务程序入口地址后转入 FT @[[#中断周期 IT:]]
			- **DMAT（DMA 周期）**: ET 结束时若 CPU 响应 DMA 请求，则让出总线，由 DMA 控制器在主存与外设间直接传送数据，传送结束后交还总线权 @[CA_LQQ_PPT_Binder, p.664](attachment/CA_LQQ_PPT_Binder.pdf#page=664)
	4. **排操作时间表**: 逐拍列电平型和脉冲型微命令，明确逻辑条件和时间条件 @[[#微命令序列:]]
		- **CPU 内部数据通路的四段**（按数据流向，同一节拍内可完成） @[[#各指令符号:]]
			1. 选择 ALU 输入端 A、B 的来源
			2. 选择 ALU 功能，如传 A、加一、相加
			3. 选择移位器功能，直传 DM、左移 SL 或右移 SR
			4. 用分配脉冲将结果打入目标寄存器
		- **访存微命令**: 取指用 `EMAR, R, SIR` ，读数据用 `EMAR, R, SMDR` ，写主存用 `EMAR, W` （EMDR 同 W） @[CA_LQQ_PPT_Binder, p.332](attachment/CA_LQQ_PPT_Binder.pdf#page=332)
		- **时序切换微命令**: 每拍均发 CPT。周期内用 `T+1` ，周期末用 $1\rightarrow \mathrm{XT}$ 和 CPXT 切换工作周期 @[CA_LQQ_PPT_Binder, p.352](attachment/CA_LQQ_PPT_Binder.pdf#page=352)

*考试题型*:

1. **选择题**: 10 题，每题 2 分，共 20 分
2. **填空题**: 5 空，每空 2 分，共 10 分
3. **简答题**: 4 题，每题 5 分，共 20 分
4. **计算题**: 4 题，每题 6 分，共 24 分
5. **设计题**: 存储器逻辑设计，用译码器实现片选（全地址译码或部分地址译码），共 12 分
6. **综合题**: CPU 模型机设计、指令流程及微命令设置，共 14 分

---

## 练习题

依旧没得期末真题，下面是 LQQ 的全部作业题汇总：

> **To**: @[[ca-asgn|作业答案全解]]


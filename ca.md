# 计算机组成原理

#Pending Import:

- [x] chap1
- [x] chap2
- [ ] chap3(pending review)
- [ ] chap4(pending full content)
- [ ] chap5
- [ ] sum
- [x] questions (!nearly, not reviewed)
- [x] backlink cross-update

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
		- **电平信号** @[CA_LQQ_PPT_Binder, p.10](attachment/CA_LQQ_PPT_Binder.pdf#page=10)  
		  电位信号
		- **脉冲信号** @[CA_LQQ_PPT_Binder, p.11](attachment/CA_LQQ_PPT_Binder.pdf#page=11)
- 存储程序的工作方式 @[[#存储程序的工作方式:]]
- **冯∙诺依曼架构** @[[#冯·诺伊曼架构:]]
- <u>计算机硬件系统 (冯∙诺依曼架构)</u>: @[[#计算机硬件结构:]]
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
		- 主存(内存)
		- 辅存(外存)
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

###### 存储程序的工作方式:

> **摘录**: @[CA_LQQ_PPT_Binder, p.15](attachment/CA_LQQ_PPT_Binder.pdf#page=15)

1. 根据问题**事先编制程序**
2. 事先将程序和数据**存入计算机**，计算机工作时按一定顺序从存储器取出指令
3. 启动程序后，计算机**自动连续运行**程序

> __*Back to*__... <!-- omn@backlinks:v2:1c48c50cc16a3d30 -->
>
> - **See also**(UD):
>     - @[[#冯·诺伊曼架构:]]
>     - @[[#知识点索引:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 计算机的分类(NOTSEEN):

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.22](attachment/CA_LQQ_PPT_Binder.pdf#page=22)

<img src="attachment/8e551fb201c1b8135a62446b2f14b9ef.png" width="476" alt="">

###### 计算机硬件结构:

*硬件结构框图*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.25](attachment/CA_LQQ_PPT_Binder.pdf#page=25)

<img src="attachment/1edf6a66f3d4b8a1fe09b96599da31d2.png" width="572" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### CPU 结构:

CPU 由这两部分组成：

- **运算器** ALU: @[CA_LQQ_PPT_Binder, p.28](attachment/CA_LQQ_PPT_Binder.pdf#page=28)
- **控制器** CU: @[CA_LQQ_PPT_Binder, p.29](attachment/CA_LQQ_PPT_Binder.pdf#page=29)

> **后续**: @[[#第三章 CPU]]

> __*Back to*__... <!-- omn@backlinks:v2:f50e6765bf6bc6be -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-3-1. CPU 与主存的界限]]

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

###### 软硬件层次(NOTSEEN)：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.42](attachment/CA_LQQ_PPT_Binder.pdf#page=42)

<img src="attachment/b56276b69664e42b3d039827735e7ea0.png" width="382" alt="">

###### 计算机主要性能指标:

*CPU 综合性能评价指标（运算速度）*：

> **Ref**: @[CA_LQQ_PPT_Binder, p.46](attachment/CA_LQQ_PPT_Binder.pdf#page=46)

- CPU 主频
- MIPS
- FLOPS
- CPI

提高速度的主要方法:

- **提高主频**
- **改进体系结构**

*总线性能*：

> **Ref**: @[CA_LQQ_PPT_Binder, p.47](attachment/CA_LQQ_PPT_Binder.pdf#page=47)

- **数据通路宽度**: 数据总线一次能**并行传送的数据位数**
- 带宽 $(\mathrm{bps})$  
  **数据传输率**:
   $$ 总线带宽=\frac{数据通路带宽\times时钟频率}{8}\quad \text{(Bps)} $$

*存储器常用容量单位*：记住常用的容量单位分别的 $2^{n}$B **比特数**

> **Ref**: [CA_LQQ_PPT_Binder, p.48](attachment/CA_LQQ_PPT_Binder.pdf#page=48) 

- 1B=8bits
- **1KB**=1024B=$2^{10}$B
- **1MB**=1024KB=$2^{20}$B
- **1GB**=1024MB=$2^{30}$B
- ...TB,PB,EB

> **也见**: more on [[#数据通路宽度的影响:|数据通路宽度的影响]]

> __*Back to*__... <!-- omn@backlinks:v2:dbaf20cb1572f1fd -->
>
> - **Further reading**: @[[#不同容量芯片组合的逻辑设计(例题):]]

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
- **模**: 指定位数的计数器计满溢出（进位）的量为**计数器的模**，也即：$n$ 位二进制数的模 $\mathrm{M}=2^{n}$
- **偏置值**：[[#移码（增码）(NOTSEEN):|移码（增码）]] 中 $2^{m}+X$ 中的 $2^{m}$
- **定点数** @[[#定点数:]]
	- 定点整数 @[CA_LQQ_PPT_Binder, p.99](attachment/CA_LQQ_PPT_Binder.pdf#page=99)
	- 定点小数 @[CA_LQQ_PPT_Binder, p.101](attachment/CA_LQQ_PPT_Binder.pdf#page=101)
- 浮点数 @[[#浮点数 - 浮点数的机器格式:]]
- 阶码 $E$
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
	- 也可能反过来**给出 IEEE754 求十进制真值** @[[#IEEE754 浮点数格式到十进制真值:]] 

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

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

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

<u>示范</u>:

> **To**: [[260902 - Dec to Hex and Bin Conversion Examples|D 转 H/B]]

*补充*：

- 小数部分可能会**乘不尽**，按题意保留即可
- 手算转 ${2}$ 进制可以以 ${16}$ **进制为中转**，这样比直接转二进制会快一点
- 整数部分从 $2^{0}$ 计起，小数部分从 $2^{-1}$ 计起

*$R$-进制 $\dashrightarrow$ 十进制*：算出多项式形式，注意每一位的权

$$ \dots[2^{3}][2^{2}][2^{1}][2^{0}].[2^{-1}][2^{-2}][2^{-3}] $$

> __*Back to*__... <!-- omn@backlinks:v2:71e343fa50b69f00 -->
>
> - **See also**(UD): @[[ca-asgn#1-1-1. 进制转换]]

###### 二进制转换:

> **摘录**: [CA_LQQ_PPT_Binder, p.73](attachment/CA_LQQ_PPT_Binder.pdf#page=73)

八进制、十六进制每一位上的数和二进制数有对应关系

*十六进制数与二进制对照表*：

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
- 补码中, 最小数是一个特殊的数，它不能通过对某个正数进行"取反加1"来得到.
- 补码的符号位可以以 $-2^{n-1}$ 为权来展开, 从而求得其真值

*补充 - 补码的数学形式*：

> **To**: 补码的数学形式 [CA_LQQ_PPT_Binder, p.87](attachment/CA_LQQ_PPT_Binder.pdf#page=87) 

> **也见**: [[#补码加减法运算的溢出判断:]]:双符号位（变形补码）

> __*Back to*__... <!-- omn@backlinks:v2:cd598685d4ef5fe4 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#1-1-3. 8 位定点整数补码]]
>     - @[[ca-asgn#1-1-4. 8 位定点小数补码]]
>     - @[[ca-asgn#1-1-6. 8 位补码的表示范围]]

###### 编码间转换:

真值及各种编码方式间的互化

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.94](attachment/CA_LQQ_PPT_Binder.pdf#page=94)

<img src="attachment/7f21392a2c92b9ea40c16248d136610a.png" width="615" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:6245e6530be9dad5 -->
>
> - **See also**(UD): @[[ca-asgn#1-1-2. 5 位定点小数的补码还原]]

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

> __*Back to*__... <!-- omn@backlinks:v2:689312ec3a55cae7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#1-1-5. 全 1 机器数的三种解释]]
>     - @[[ca-asgn#1-1-7. 定点数的小数点位置]]

###### 浮点数 - 浮点数的机器格式:

> **RefOPT**: [CA_LQQ_PPT_Binder, p.103](attachment/CA_LQQ_PPT_Binder.pdf#page=103)

*浮点数公式*：

概念与符号定义为：

- $N$: 真值
- $E$: **阶码**：带符号补码或移码定点整数，指明小数点位置，决定浮点数的**表示范围**
- $\mathrm{R}$: 阶码的底
- $\mathrm{R}^{E}$: 比例因子
- $\mathrm{M}$: **尾数**：带符号补码或移码定点小数，给出有效值位数，决定浮点数的**精度**
- 阶符：阶码的符号
- 数符：整个数的符号位

这个公式

$$ N=\pm \,\mathrm{R}^{E}\times \mathrm{M} $$

实际上指：“为了完成尾数规格化，现将小数点移动到符合规格化所规定的位置（得到 $\mathrm{M}$），再通过乘上一个东西保持值不变(移动 $E$ 位小数点相当于乘上 $E$ 次幂的基数 $\mathrm{R}$，也即 $\mathrm{R}^{E}\times$)”

这是通用的浮点数格式，而对于某种特定浮点格式(如[[#IEEE754 标准浮点格式:|IEEE754]])，$\mathrm{R}$ 固定不变且隐含约定，一般选择与尾数 $\mathrm{M}$ 的基数相同

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.104](attachment/CA_LQQ_PPT_Binder.pdf#page=104)

<img src="attachment/5ba7d022202d00653a50ce524f6a3a9e.png" width="431" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:9d1c698e313f9df1 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#1-1-8. 阶码位数与表示范围]]
>     - @[[ca-asgn#1-1-9. 尾数位数与精度]]

###### 浮点数 - R=2 的尾数规格化:

> **Ref**: [CA_LQQ_PPT_Binder, p.105](attachment/CA_LQQ_PPT_Binder.pdf#page=105)  

*规格化的特点*：

- **原码**尾数**最高位为 ${1}$** (形式化的要求：$1/2≤\vert M \vert＜1$)
- **补码**尾数最高位与**符号位相反** (形式化的要求：$1/2≤M＜1$, $-1≤M＜-1/2$)
- **特例**:  
  $-1 / 2=(1.1)_{补}$，对于补码来说，不满足最高位与符号位相反的要求，**不是一个规格化的尾数**，需要**算术左移**并把阶码减一

<u>例题</u>:

> **Ao**(图像): @[CA_LQQ_PPT_Binder, p.106](attachment/CA_LQQ_PPT_Binder.pdf#page=106)

<img src="attachment/3cfe0272fba3577bfb6457ccd40c727c.png" width="642" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:31775d37955a5e0d -->
>
> - **See also**: @[[#何移位:]]
> - **Further reading**: @[[#IEEE754 尾数规格化:]]

#### IEEE754

###### IEEE754 标准浮点格式:

- **短浮点数**(单精度浮点数, 短实数)：${32}$ 位
- **长浮点数**(双精度浮点数, 长实数)：${64}$ 位
- 临时浮点数(扩展精度浮点数, 临时实数)：${80}$ 位

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.108](attachment/CA_LQQ_PPT_Binder.pdf#page=108)

<img src="attachment/834f219886d88e510bace1dd16d94e25.png" width="574" alt="">

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.107](attachment/CA_LQQ_PPT_Binder.pdf#page=107)

<img src="attachment/d0b7b5e097a198df62fefca1bb0456a0.png" width="554" alt="">

<u>例</u>：${32}$ 位浮点数

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.109](attachment/CA_LQQ_PPT_Binder.pdf#page=109)

<img src="attachment/97fcf83877a71d980a6e939825afe24c.png" width="552" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:dcb6788e0c575185 -->
>
> - **See also**(UD):
>     - @[[#浮点数 - 浮点数的机器格式:]]
>     - @[[#知识点索引:]]
> - **Further reading**:
>     - @[[#十进制真值到 IEEE754 浮点数格式:]]
>     - @[[#IEEE754 浮点数格式到十进制真值:]]

###### IEEE754 尾数规格化:

> **前置**: [[#浮点数 - R=2 的尾数规格化:]]

前置知识点中给出了原码和补码的尾数规格化方法，IEEE754 尾数规格化按照**原码**的尾数规格化进行（小数点放在最高位 1 的后面, $0\leqslant \left\vert { \mathrm{M} } \right\vert<1$），此时最高位隐藏，在机器中不占位（肯定是${1}$）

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

1. 转**二进制** $$ X_{10}=X_{2} $$<br>
2. **[[#IEEE754 尾数规格化:|IEEE754 尾数规格化]]**： 移动 $E$ 位使小数点落在最高位 ${1}$ 的后面 $$ X_{2}=\pm \,1.\mathrm{M}\times2^{E} $$<br>
3. **转阶码**：
   $$E_{移}=(偏置值+E_{真值})_{10}=(\dots)_{2}$$<br>
	- 短浮点数：$E=127$(${8}$ 位)
	- 长浮点数：$E=1023$(${11}$ 位)
4. 判断**符号位**、尾数**补零**、**写出浮点数代码** $$ 符号位\;E_{移}\;\mathrm{M} $$<br>
5. 拼成最终结果并**转换成十六进制**
   $$ xxxxxxxx \text{B}=yy\text{H}$$<br>

*注意事项*：

> [!WARNING] IEEE754 浮点数转换注意事项
> - 小数点移动方向与阶码正负：**左移正**、**右移负**
> - **SEM**: 注意排列顺序，不要把阶码和尾数位置搞反了
> - 如果题目要求转换，不要忘记**转成十六进制**
> - 转十六进制时不要忘记**把符号位算进去**，从最高位开始四个数一组转

<u>例题</u>:

> **SHL**: [CA_LQQ_PPT_Binder, p.111](attachment/CA_LQQ_PPT_Binder.pdf#page=111)

> __*Back to*__... <!-- omn@backlinks:v2:b3bb20a912c66e13 -->
>
> - **See also**(UD): @[[ca-asgn#1-1-10. 负数的 IEEE 754 单精度表示]]

###### IEEE754 浮点数格式到十进制真值:

> **前置**: [[#IEEE754 标准浮点格式:|IEEE754 标准浮点格式]]：几位阶码

*单精度浮点数*：

- **第一位**为符号位 $S$
- 往下数**八位**阶码 $E$
- 后面都是尾数 $M$

$$ (-1)^{\mathrm{S}}\times1.\mathrm{M}\times 2^{E-127} $$<br>
*双精度浮点数*：

- **第一位**为符号位 $S$
- 往下数**十一位**阶码 $E$
- 后面都是尾数 $M$

$$ (-1)^{\mathrm{S}}\times1.\mathrm{M}\times 2^{E-1023} $$<br>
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
- **[[#MIPS32 架构(NOUSE)|MIPS32 架构]]**
- **[[#流水线(NOUSE)|流水线]]**

### 指令系统

*概念*：

- **[[#指令格式]]**
- **[[#寻址方式]]**
- **[[#指令类型]]**

#### 指令格式

*概念*：

- 指令：指令的**操作码**部分指定指令功能，**地址码**部分指定操作数相关信息。
- 操作码
- 扩展操作码 @[[#扩展操作码:]] 
- 地址码
- 操作数
- **隐地址**：事先约定，指令中不必给出的地址
- <u>地址结构</u>: @[[#地址结构:]]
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

其中 $16$ 为常考的 ${4}$ 字节指令地址形式的一个地址槽能产生的最多指令，具体规定的指令地址可从题目中推测

<u>Example</u>:

> **摘录**: (MISSING:`计算机组成原理 - 纪禄平 罗克露（第五版）.pdf`)

> **摘录**(图像): @(MISSING:`计算机组成原理 - 纪禄平 罗克露（第五版）.pdf`)

<img src="attachment/9a3f5587ced48923b92637cf73752d35.png" width="652" alt="">

<u>Practice</u>: ans is ${63}$

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.143](attachment/CA_LQQ_PPT_Binder.pdf#page=143)

<img src="attachment/3dbe08142b606f8be7c92555952c598a.png" width="457" alt=""> 

> __*Back to*__... <!-- omn@backlinks:v2:8834ef7d9abaab8d -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

> __*Back to*__... <!-- omn@backlinks:v2:874c397816ae8746 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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
- 立即寻址
- 直接寻址
	- 主存直接寻址 `M`
	- 寄存器直接寻址 `R`
- 间接寻址
	- 主存间接寻址 `(M)`
	- 寄存器间接寻址 `(R)`
	- 自增型寄存器间址 `(Ri)+`
	- 自减型寄存器间址 `-(Ri)`
	- 堆栈寻址 `(SP)+`, `-(SP)`
- 变址方式 `X(R)`：通过计算使地址量可变
	- 变址寻址
	- 基址寻址
	- 基址加变址方式
	- 相对寻址
	  浮动编址
	- 页面寻址：$\text{S}=\{\text{PC}_{\text{H}},\,\text{D}\}$
- 形式地址 $\text{D}$
- 访存：从地址取主存中的内容
- “向上生成”：从高地址向低地址方向存放数据
- 非寄存器直接寻址和立即寻址的指令所需操作数存放在主存，其他地方都是指针（地址）

###### 堆栈寻址:

> **摘录**: [CA_LQQ_PPT_Binder, p.167](attachment/CA_LQQ_PPT_Binder.pdf#page=167)

这里面的栈顶指针是指着最后一个存进去的操作数的那种类型，不是指向下一个可用空间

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

> __*Back to*__... <!-- omn@backlinks:v2:4072f718de85ab01 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

> __*Back to*__... <!-- omn@backlinks:v2:3f9f66d6bd2eb8d1 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#2-1-11. 变址寻址的基准量和修改量]]
>     - @[[ca-asgn#2-2-8. 变址和基址的应用]]
>     - @[[ca-asgn#2-4-3. 变址寄存器 R2]]

###### 浮动编址:

> **前置**: [[#数据通路宽度的影响:|数据通路宽度的影响]]：“**按字/字节编址**”的含义

**PC作为基址寄存器**的基址寻址的特例

*寻址公式*：

$$ \text{S}=((\text{PC})_{\text{next}}+\text{D}) $$

- ! $\text{PC}_{\text{next}}$ 的值需要根据题意确定：如按**字节**编址时，$\text{PC}_{\text{next}}=\text{PC}+\dfrac{\text{指令字长}}{8}$，而要是题目说了按**字**编址则是**除 ${16}$** 

> **后续**: 为何是 $\text{PC}_{\text{next}}$ 见[[#指令流程与操作时间表]]中的指令流程：`FT0: PC+1–>PC`（这里的 “+1” 代表的是“跳到下一条指令”）

<u>示例</u>:

- [CA_LQQ_PPT_Binder, p.185](attachment/CA_LQQ_PPT_Binder.pdf#page=185): 正偏移
- [CA_LQQ_PPT_Binder, p.186](attachment/CA_LQQ_PPT_Binder.pdf#page=186): 负偏移、溢出

> __*Back to*__... <!-- omn@backlinks:v2:2c64879946c5eeb1 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#2-4-4. 相对寻址与负位移]]

###### 寻址方式总结:

> **REC**: [CA_LQQ_PPT_Binder, p.192](attachment/CA_LQQ_PPT_Binder.pdf#page=192)

> **也见**: [[#模型机的指令系统]]: 模型机中的寻址方式

> __*Back to*__... <!-- omn@backlinks:v2:cdc341beb0ba393d -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#2-2-4. 直接寻址是否访存]]
>     - @[[ca-asgn#2-2-7. 寄存器型寻址的操作数位置]]
>     - @[[ca-asgn#2-3-3. 两种间址的访存次数]]
>     - @[[ca-asgn#2-4-1. 寄存器直接寻址与间址]]
>     - @[[ca-asgn#2-4-2. 主存直接寻址与间址]]

###### 减少指令“地址”:

<u>考点</u>：以下两种方式均减少了指令长度，需要一一对应

- **减少指令中地址数目**：采用**隐地址**
- **减少地址码的位数**：采用**寄存器型**寻址

> __*Back to*__... <!-- omn@backlinks:v2:0de121e3e77148f5 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#2-1-7. 减少显式地址数]]
>     - @[[ca-asgn#2-1-8. 缩短地址字段]]
>     - @[[ca-asgn#2-2-2. 直接寻址与地址码长度]]
>     - @[[ca-asgn#2-2-6. 地址个数和地址位数]]

#### 指令类型

*概念*：

- 指令分类 @[CA_LQQ_PPT_Binder, p.196](attachment/CA_LQQ_PPT_Binder.pdf#page=196)
	- 双操作数指令、单操作数指令、…… 
	- RR型（寄存器—寄存器型）、RS型（寄存器—存储器型）、RX型（寄存器—变址型）、SI型（存储器—立即数型）、……
	- 指令功能分类：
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

> **AoREC**:  [CA_LQQ_PPT_Binder, p.200](attachment/CA_LQQ_PPT_Binder.pdf#page=200)
> 建议读一下PPT原文，有些考的比较细

- I/O 指令是**广义的传送类指令**，传送的一方为I/O 设备，其中一个操作数来自外设
- **单独编址**：
	- 存储器与I/O端口**地址分离**
	- 必须有**专门I/O指令**，CPU 以此区分访问的地址是存储器还是 I/O 接口
- **统一编址**：
	- **通用的数据传送指令**（**隐式**I/O指令）
	- 接口中的有关**寄存器**各占一个地址码
	- 统一编址时则 CPU 根据**地址码**区分一条传送指令访问的是存储器还是 I/O 接口

> __*Back to*__... <!-- omn@backlinks:v2:5d02837193877a2f -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

#### 模型机的CPU组成

模型机的CPU由五个模块组成

- 寄存器
- 运算器
- 控制逻辑
- 总线
- 时序系统

*模块构成*：

- **寄存器**：
	- 数据类
		- GPR：`R0`,`R1`,`R2`,`R3`
		- 暂存器：`C`,`D`
	- 程序控制类
		- `SP`：栈顶指针，**在汇编语言中可见**的寄存器
		- `IR`
		- `PC`：程序计数器，**在汇编语言中可见**的寄存器
		- `PSW`: [CA_LQQ_PPT_Binder, p.226](attachment/CA_LQQ_PPT_Binder.pdf#page=226): 
			- 包括自动生成的**特征位**（根据运行结果置位）和可编程设置的**控制位**（由程序置位）
			- 程序判断运算结果是否发生了溢出是通过判断 PSW 中的**溢出标志**进行的
	- 主存接口类：[CA_LQQ_PPT_Binder, p.227](attachment/CA_LQQ_PPT_Binder.pdf#page=227)
		- `MAR`
		- `MDR`：读写的同异步规定
- **运算器**：
	- 输入选择器 `A`, `B`
	- ALU: 带暂存器的 ALU：[CA_LQQ_PPT_Binder, p.282](attachment/CA_LQQ_PPT_Binder.pdf#page=282)，模型机采用双向内部总线及**独立寄存器结构**，则 ALU 输入选择必须采用暂存器
	- 移位器
- **控制逻辑**(**Fre**: [[#控制逻辑]])
	- 组合逻辑控制器
	- 微程序控制器
- **总线**
	- CPU内总线：单向、分离寄存器结构 (**X2OPT**: [CA_LQQ_PPT_Binder, p.232](attachment/CA_LQQ_PPT_Binder.pdf#page=232)，**CoOPT**: [CA_LQQ_PPT_Binder, p.282](attachment/CA_LQQ_PPT_Binder.pdf#page=282): 双向内部总线及独立寄存器结构)
	- **系统总线**：
		- 地址总线 `AB`
		- 数据总线 `DB`
		- 控制总线 `CB`
- **时序系统**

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

注意一下与各个系统总线都是连的哪些东西和箭头的方向

> __*Back to*__... <!-- omn@backlinks:v2:17c163bfc11f9b4e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-3-12. 独立寄存器与 ALU 选数]]
>     - @[[ca-asgn#3-5-1. 模型机寄存器级数据通路]]
>     - @[[ca-asgn#4-1-12. 主存与系统总线]]
>     - @[[ca-asgn#5-2-1. 系统总线的组成]]

###### 各类信息传递路径:

> **另见**: 各种模型机中用到的寻址方式对应的数据传递路径
> [CA_LQQ_PPT_Binder, p.237](attachment/CA_LQQ_PPT_Binder.pdf#page=237)

> **也见**: [[#指令流程与操作时间表]] ：RTL 指令流程和微命令序列

> __*Back to*__... <!-- omn@backlinks:v2:c6c2de82c7025b80 -->
>
> - **See also**(UD):
>     - @[[#各指令符号:]]
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-19. 主存读数送通用寄存器]]
>     - @[[ca-asgn#3-2-5. PC 送 MAR]]
>     - @[[ca-asgn#3-3-2. 寄存器传送经过 ALU]]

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

<u>例题</u>:

```txt
某存储器容量 16MB，按字编址，要访问存储器全地址空间，不考虑地址复用的情况，最少需地址线多少根？
```

1. **总容量按字节计数**：16MB=$2^{20+4}$B
2. 按字编址的字数即为**地址数**，一字为 2B，所以是 $\dfrac{2^{24}}{2}=2^{23}$ 个不同地址
3. $n$ 个地址线可以产生 $2^{n}$ 个不同地址，所以需要地址线 ${23}$ 根

也就是说一个按字编址的 ${16}$ 位机离存储 16MB 的数据还差了 ${7}$ 根地址线（${7}$ 个以 ${2}$ 为基的量级）

> __*Back to*__... <!-- omn@backlinks:v2:73c269554beae3e8 -->
>
> - **Further reading**: @[[#浮动编址:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

> __*Back to*__... <!-- omn@backlinks:v2:537e3788316fd40c -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

> __*Back to*__... <!-- omn@backlinks:v2:a0e6f4daef0f577c -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

*三级时序波形图*：[CA_LQQ_PPT_Binder, p.328](attachment/CA_LQQ_PPT_Binder.pdf#page=328)

###### 工作周期:

> **另见**:
> [CA_LQQ_PPT_Binder, p.318](attachment/CA_LQQ_PPT_Binder.pdf#page=318)

- 正常执行工作周期
	- 取值周期 `FT`: $\text{M}\rightarrow \text{IR},\quad \text{PC++}$
	- 源周期 `ST`
	- 目的周期 `DT`
	- 执行周期 `ET`: $\text{ops...}\,,\quad\text{PC}\rightarrow \text{MAR}$
- I/O 传送控制工作周期
	- 中断周期 `IT`
	- DMA周期 `DMAT`

*工作周期转换示意图(IMPORTANT)*：

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.321](attachment/CA_LQQ_PPT_Binder.pdf#page=321)

<img src="attachment/b5a011600299b1091e94202619e2a8c8.png" width="599" alt="">

- ! 执行周期结束后，不一定会进入取指周期，需要看是否有 DMAT 和 IT

*工作周期切换*: 模型机中为了标明当前指令位于哪一个工作周期，需要在CPU内部设置相应的**工作周期触发器**

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.322](attachment/CA_LQQ_PPT_Binder.pdf#page=322)

<img src="attachment/59b098470ea65dc1a61ff24c962790f3.png" width="464" alt="">

CPU 依据时序系统中的**时间标志**来判断从数据总线上获取的信息是指令还是数据

> __*Back to*__... <!-- omn@backlinks:v2:10b05954baeaab71 -->
>
> - **See also**(UD):
>     - @[[#执行周期 ET:]]
>     - @[[#微命令序列:]]
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-8. 三级时序信号]]
>     - @[[ca-asgn#3-1-18. 工作周期的标志]]
>     - @[[ca-asgn#3-1-25. 区分指令和数据的依据]]
>     - @[[ca-asgn#3-2-9. 正常指令的工作周期]]

###### 时钟周期:

- 模型机以一次**访存时间**作为时钟周期长度
- 时钟周期计数器 $T$: 在一个工作周期内为节拍计数 [CA_LQQ_PPT_Binder, p.325](attachment/CA_LQQ_PPT_Binder.pdf#page=325)

*可选操作*：仅执行其中**一个**

- 读主存：$\text{M}\rightarrow R_{i}$
- 内部数据通路传送 $R_{i}\rightarrow R_{j}$
- 写主存：$\text{MDR}\xlongrightarrow{\text{DB}}\text{M}$

> __*Back to*__... <!-- omn@backlinks:v2:7136b5e0c0742e13 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-8. 三级时序信号]]

###### 工作脉冲:

> **另见**: [CA_LQQ_PPT_Binder, p.326](attachment/CA_LQQ_PPT_Binder.pdf#page=326)

每个时钟周期末尾设置一个工作脉冲 $P$ 作为各种**同步脉冲**的来源，而同步定时脉冲控制如打入寄存器、时序切换等定时操作

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.326](attachment/CA_LQQ_PPT_Binder.pdf#page=326)

<img src="attachment/f7c7fcfaaf16fb01269d67556b656cb9.png" width="524" alt="">

工作脉冲才是真正意义上的CLK脉冲，其他都可以看做这个脉冲被计数器分频后的上层结构

> __*Back to*__... <!-- omn@backlinks:v2:d75929e079bab8a5 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-8. 三级时序信号]]
>     - @[[ca-asgn#3-3-5. 脉冲型微命令的用途]]

###### 时序系统相关问题:

> **前置**: [[#指令流程与操作时间表]]

*指令类型与寻址方式对工作周期的影响*：

- **同一指令类型不同寻址方式**对应不同的时序：
	- 是否是间址决定是否需要先取回操作数来决定是否经过 ST 或 DT，进而决定**机器周期的数量**
	- 不同的寻址方式决定取回操作数需要的访存次数，进而决定**一个机器周期所需的时钟周期数**
- **同一寻址方式使用在不同类型的指令**中会影响取操作数的指令流程（e.g., 传送类指令的目的操作数不需要取回，相比双操作指令少一个 DT 的时钟周期），进而决定**一个机器周期所需的时钟周期数**

*一个指令所需的时钟周期数*：

- ! 只有一个箭头（寄存器传送）的操作都是能在一个时钟周期内完成的，题目会考有两个箭头的操作，其中 **M–>MDR–>C/D** 是可以在一个时钟周期内完成的， XXX–>MDR–>M 则需要拆成两步完成（原因： M–>MDR 根据[模型机的设计](attachment/CA_LQQ_PPT_Binder.pdf#page=228)采用了**异步置入**的方式，不需要同步定时，实际上只有 MDR–>C/D 在节拍内，而后者设计为同步控制）

> __*Back to*__... <!-- omn@backlinks:v2:5d2a9ebbd0312de4 -->
>
> - **See also**(UD):
>     - @[[#执行周期 ET:]]
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-12. 一个节拍内的读写限制]]
>     - @[[ca-asgn#3-1-14. 寻址方式与源周期长度]]

#### 指令流程与操作时间表

##### 指令流程与微命令基础

###### 基础与定义:

- **指令流程**：在 RTL 上拟定各类指令的执行流程 [CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)
- **操作时间表**：指令流程中各操作所需的**微操作命令**序列，以及各种微命令的**逻辑条件**与**时间条件** [CA_LQQ_PPT_Binder, p.330](attachment/CA_LQQ_PPT_Binder.pdf#page=330)

*微命令按电信号分类*：微命令分为**电平型**和**脉冲型**

- $\text{CP}X$ 那些是脉冲型，用于把电平置入寄存器
- 其他都是电平型，用于提供那个被置入的电平的值

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 各指令符号:

> **Ref**: [CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)

- **指令流程 / RTL**：见上文[[#各类信息传递路径:|各类信息传递路径]]，但只保留寄存器符号，其余的如总线类省略。
	- 可用的记号一般有
		- X$\pm$Y–>Z: 经运算后转移
		- M–>MDR–>C/D: 读取主存并存到暂存器
		- X–>Y：直接转移
		- Rx-1–>MAR,Rx：特例 -(Rx)
	- 一般操作有：
	  > **X2**(img): 课件截图（原页待核，参见 @[CA_LQQ_PPT_Binder, p.329](attachment/CA_LQQ_PPT_Binder.pdf#page=329)）

	  <img src="attachment/7c9e9910d62765d6a2118d30d48f727e.png" width="400" alt="">
- **操作时间表**：需要记住以下三个类别的微命令记号
	- **内部数据通路**：
		- ALU 输入选择：
			- AI: $\text{R}_{i}\rightarrow \text{A}$, 其中 $\text{R}_{i}$ 可以是 R0、R1、R2、R3，C, D, PC, SP
			- BI: $\text{R}_{j}\rightarrow \text{A}$, 其中 $\text{R}_{i}$ 可以是 R0、R1、R2、R3, C, D, MDR, PSW
		- ALU功能选择: S0，S1, S2, S3，C0(初始进位)，M(算术/逻辑运算)，可以用“传A/B”、“A+1”、“A-1” 等记号代替
		- 移位器功能选择：DM, SL, SR
		- 脉冲型结果分配：$\text{CP}X$, 其中 $X$ 可以是各种寄存器和暂存器 — 表示写入 $X$
	- **访存**：
		- 读主存：EMAR, R, SMDR(同 R), SIR
		- 写主存：EMAR, W, EMDR(同 W)
	- **时序切换**：
		- 工作周期切换：$1\rightarrow XT$, $\text{CP}XT$, 其中 $XT$ 可以是各种工作周期
		- 时钟周期切换：$\text{CPT}$

*拟定指令流程与操作时间表的流程*:

1. 先拟定 FT 的指令流程与操作时间表（固定流程）
2. 再按指令类型，对各类指令的ST、DT、ET拟定指令流程与操作时间表
3. ST、DT、ET的指令流程取决于操作数的寻址方式

> __*Back to*__... <!-- omn@backlinks:v2:1af24b47a353c0c6 -->
>
> - **See also**(UD):
>     - @[[#微命令序列:]]
>     - @[[#知识点索引:]]

##### 不同寻址方式的工作周期基础——传送类指令

###### 取指周期 FT0:

> **另见**: [CA_LQQ_PPT_Binder, p.336](attachment/CA_LQQ_PPT_Binder.pdf#page=336)

> 死记硬背

指令流程： $\text{M}\rightarrow \text{IR}$, $\text{PC}+1\rightarrow \text{PC}$

- udst/ 两边并行执行，属于同一节拍

操作时间表：EMAR, R, SIR; $\text{PC}\rightarrow \text{A}$, $\text{A}+1$, DM, CPPC

---

> **前置**: 后面的几点按照[[#模型机的指令系统]]来设计

> __*Back to*__... <!-- omn@backlinks:v2:9615bc47a6dfb388 -->
>
> - **See also**(UD):
>     - @[[#微命令序列:]]
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-15. 取指周期的进入条件]]
>     - @[[ca-asgn#3-1-20. 取指时使用的总线]]
>     - @[[ca-asgn#3-3-3. PC 与 IR 的内容]]

###### 源周期 ST:

> **另见**:
> [CA_LQQ_PPT_Binder, p.338](attachment/CA_LQQ_PPT_Binder.pdf#page=338)

*ST*: 根据源操作数地址 Ri 从主存取操作数并存到暂存器 C，除此之外还要完成各种寻址方式要求的其他计算操作；需要进入 ST 时标记 $\overline{\text{SR}}$

必须包含以下两个操作：

- X–>MAR: 给出地址
- M–>MDR–>C: 得到操作数

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.346](attachment/CA_LQQ_PPT_Binder.pdf#page=346)

<img src="attachment/6f0191cbc09ab263a3528bf401a32119.png" width="640" alt="">

*有关 ST1 和 ST2 的顺序*：

变址寻址 `X(R)` 、自增型双间址 `@(R)+` 和自增型间址 `I/(R)+` 中寄存器自增 `X+1–>X` 和从主存取回内容 `M–>MDR–>X` 的两个流程由于数据上没有先后依赖关系，实际可以调换顺序，但出于设计硬件电路的考量，最好要**把同类型操作放在同一时钟周期**，如果要换就要一起换，而题目考的一般都是让你说不能换，理由同上。

> __*Back to*__... <!-- omn@backlinks:v2:d4a18329abbedc17 -->
>
> - **See also**(UD):
>     - @[[#默写全周期指令流程及微命令:]]
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-2-8. 变址寻址后的 PC]]
>     - @[[ca-asgn#3-3-7. 自增型双间址的 ST1]]
>     - @[[ca-asgn#3-5-2. ADD 的源周期与目的周期]]

###### 目的周期 DT:

*DT*: 与 ST 类似，但只需要把目标操作数地址 Rj 送入 MAR，送完就截止，因为 MOV 需要修改主存中的操作数，后续的 ET 以此处的地址为目标地址；需要进入 DT 时标记 $\overline{\text{DR}}$

根据上面背的流程来即可，除了需要注意：

- ! @(R)+ 中绕过了暂存器直接送到MAR（M–>MDR–>MAR）
- ! 使用暂存器 D


> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.347](attachment/CA_LQQ_PPT_Binder.pdf#page=347)

<img src="attachment/63de7127f26fd5e3eeb91ed6728671c2.png" width="644" alt="">

- udst/ 其中 M–>MDR–>MAR 并不代表执行时直接是 `EMAR, R, SMDR, CPMAR`，还是要进过 ALU 那边的一条流程才能打入 MAR

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 执行周期 ET:

*ET*: 参照[[#工作周期:|工作周期转换示意图]]中的 SR/DR 标注组合来决定进入 ET 时走哪条指令流程

- $\text{SR}\cdot \text{DR}$: `MOV R1, R2` 双寄存器直接寻址，直接覆写 (R2–>R1)
- $\text{SR}\cdot \overline{\text{DR}}$: `MOV ..., R2` 目的操作数间址，已在 DT 中给出覆写地址（Rj–>MAR），现在把直接寻址的 R2 直接当作覆写的数据 R2–>MDR, MDR–>M
- $\overline{\text{SR}}\cdot \text{DR}$: `MOV R1, ...` 源操作数间址，把取回的操作数覆写到直接寻址的 R1 上（C–>R1）
- $\overline{\text{SR}}\cdot \overline{\text{DR}}$: `MOV ..., ...` 双寄存器间址，已在 DT 中给出覆写地址（Rj–>MAR），现在把间接寻址取回的源操作数当作覆写的数据 C–>MDR, MDR–>M
- 最后需要准备下一指令的地址（PC–>MAR）

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.348](attachment/CA_LQQ_PPT_Binder.pdf#page=348)

<img src="attachment/bf1f8b49aa8510cbe1e06b231f12f2cc.png" width="646" alt="">

> **SaOPT**: [[#时序系统相关问题:]]  
> 从寄存器输入覆写数据 `X–>MDR` 和将数据写入主存的指定单元 `MDR–>M` 需要分成两步进行

> __*Back to*__... <!-- omn@backlinks:v2:da29e07b638c43a5 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-3-9. 传送类指令的执行周期]]

###### 微命令序列:

将一个指令流程分解成微命令序列，微命令包含**电平型**和**脉冲型**两种，而分解出的序列可看作由**控制部分**和**时序部分**构成，时序部分可以是

- T+1, CPT: 当此工作周期未结束，还有后续节拍
- 1–>XT, CPXT, CPT; 当此工作周期结束，需要切换到下一个工作周期（参照[[#工作周期:|工作周期转换示意图]] 转换）

控制部分根据指令的类型不同可以套下面的公式：

- [[#取指周期 FT0:|FT 周期]] 流程固定
- 控制数据通路和运算操作的总结：流程为 X–>Z (Z::=A|B|A/B), 传Z|$\text{Z}\pm1$|功能符号逻辑表达式，DM
	- 选择器A/B的控制信号 AI/BI
	- ALU功能控制SM
	- ALU进位控制CI
	- 结果分配CP
- X–>Y 型：X–>A|B|A/B（取决于[[#各指令符号:]] 中对ALU选择器的规定）, 传Z，DM，CPY, ...（时序部分）
- X+Y–>W 型：X–>A/B, Y–>A/B, A+B, DM, CPW, ...（时序部分）
- M–>MDR–>C/D：EMAR, R, SMDR, MDR–>B, 传B，DM，CPC/CPD, ...（时序部分）

<u>例题</u>:

> **另见**: `ADD @(R1)+, X(R3)`
>  [CA_LQQ_PPT_Binder, p.354](attachment/CA_LQQ_PPT_Binder.pdf#page=354) 

> __*Back to*__... <!-- omn@backlinks:v2:51384c7d939923a3 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-2-6. 由微命令还原寄存器传送]]
>     - @[[ca-asgn#3-2-7. 微命令的信号形式]]
>     - @[[ca-asgn#3-5-3. ET0 的微命令序列]]

###### 默写全周期指令流程及微命令:

*个人易错整理-注意事项*：

> [!G] 指令流程默写易错 
> 
> - 按照[[#源周期 ST:|上述设计]]^[其中的 “*有关 ST1 和 ST2 的顺序*” 小点]，我们需要**先读主存再自增寄存器** `M–>MDR–>X, X+1–>X`
> - 变址寻址 `X(R)` 传完 `PC–>MAR` 记得**自增** `PC+1–>PC`
> - 执行周期中 `MDR–>M` 也需要**使能地址**，除去时序部分的微命令为 `EMAR, W(EMDR)`
> - 执行周期最后需要从程序计数器**给出下一指令地址** `PC–>MAR`
> - 时序部分的微命令：在切换下一周期时需要给出**一个电平和一个脉冲** `1–>XT, CPXT(脉冲)`
> - 还需要注意教材中每个工作周期内的节拍如 `ST0`, `DT0` 是**从 “0” 开始计数**的，考的时候可能阴你一手把 `XT0` 的指令流程或任务内容说成是 `XT1` 的。

*其他考法*：

- 也可能给你部分微命令序列让你写出对应的**指令流程**
- 或者给你全部微命令序列让你写出对应**汇编指令**

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 访存次数:

- ! 注意若将**取值周期 FT** 算在内的话要加一次取值的访存 M–>IR
- ! 当指令为**传送类指令**且**目的操作数非寄存器直接寻址**时，最后执行指令时会**额外访存一次**
- ! 当指令为**传送类指令**，除了 `@(R)+` 和 `X(R)` 型寻址，目的周期**并没有访存操作**

<u>例题</u>:

指令 `MOV (R1), @(R2)+` 访存 **4** 次：

- 取指一次 **M–>IR**
- 取源操作数**两次**读主存 **M–>MDR–>C**
- 取目的操作数获取主存地址**并没有访存操作** R1–>MAR
- **执行周期写主存**一次  **MDR–>M**

> __*Back to*__... <!-- omn@backlinks:v2:9c1b5770eac412bb -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-2-4. MOV 的访存次数]]

##### 其他类型指令的全工作周期

###### 双操作数指令全周期:

- DT 此时与 ST 指令流程模式相同，但最后需要取回操作数
- ET 增加一层计算操作，同样是按照实际操作数的位置判断使用哪些寄存器/暂存器

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.353](attachment/CA_LQQ_PPT_Binder.pdf#page=353)

<img src="attachment/5e174c1bd12c26e472f19e603015f64a.png" width="664" alt="">

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.354](attachment/CA_LQQ_PPT_Binder.pdf#page=354)

> __*Back to*__... <!-- omn@backlinks:v2:3bcff8da59a32409 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### JMP/RST指令全周期(NOTSEEN):

[CA_LQQ_PPT_Binder, p.362](attachment/CA_LQQ_PPT_Binder.pdf#page=362)

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.363](attachment/CA_LQQ_PPT_Binder.pdf#page=363)

<img src="attachment/38feabbfd94270d4a2db1be906795ebd.png" width="651" alt="">

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.364](attachment/CA_LQQ_PPT_Binder.pdf#page=364)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### JSR指令全周期(NOTSEEN):

[CA_LQQ_PPT_Binder, p.365](attachment/CA_LQQ_PPT_Binder.pdf#page=365)

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.366](attachment/CA_LQQ_PPT_Binder.pdf#page=366)

![](attachment/da4436ed686183dc5d93c945916a13de.png)

<u>例题</u>:

[CA_LQQ_PPT_Binder, p.367](attachment/CA_LQQ_PPT_Binder.pdf#page=367)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 组合逻辑控制的设计思想与缺陷(RARELY):

*逻辑设计*：

对微命令只有 1 位的直接型控制信号，遍历各指令执行所需微命令并综合归纳，得到逻辑式: [CA_LQQ_PPT_Binder, p.376](attachment/CA_LQQ_PPT_Binder.pdf#page=376)

*设计思想与缺陷*：

[CA_LQQ_PPT_Binder, p.380](attachment/CA_LQQ_PPT_Binder.pdf#page=380)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:17155ef27a405040 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-7. 机器指令与微程序]]
>     - @[[ca-asgn#3-3-10. 微指令与微命令]]
###### 微命令的产生方式:

微命令是组合逻辑控制器和微程序控制器共同使用的用于操作硬件的具体信号，他们在了两个控制器中的产生方式不同：

- **组合逻辑控制器**：用**门电路**产生微命令（序列）
- **微程序控制器**：用中我们从CM中取出**微程序**，其中的每条**微指令译码**得到对应的微命令序列

> __*Back to*__... <!-- omn@backlinks:v2:1af082f1e7458009 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-3. 组合逻辑控制的实现]]
>     - @[[ca-asgn#3-2-14. 按微命令产生方式分类]]

###### 微程序控制器:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.390](attachment/CA_LQQ_PPT_Binder.pdf#page=390)（**X2OPT**）

<img src="attachment/fea62ae64dc14d7bae9dc07594f5170a.png" width="580" alt="">

<u>考点</u>：**控制储存器(CM)**

> **X2OPT**: [CA_LQQ_PPT_Binder, p.391](attachment/CA_LQQ_PPT_Binder.pdf#page=391)

- 位置：**CPU 内部**
- 作用：**存放微程序**，每一单元存放一个微程序其中的一条微指令。ps: 组合逻辑控制器的程序存放在**主存**中（M–>IR）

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

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 微程序控制器设计思想与优缺点:

> **AoOPT**: [CA_LQQ_PPT_Binder, p.399](attachment/CA_LQQ_PPT_Binder.pdf#page=399) 


采用微程序控制器相对于组合逻辑控制器的特点在于：

- 速度较**慢**，执行效率不高
- **简化**控制器的设计与结构，设计效率高、易于修改扩展
- 适用于速度要求不高、功能较复杂的情况

> __*Back to*__... <!-- omn@backlinks:v2:7c9802bf9a2f4fef -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-1-9. 微程序控制的目的]]

### 算术逻辑

#### 运算部件

> **也见**: YSYX
> [[数电基础]]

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

<u>考点</u>：加法器的运算速度不仅与**全加器的运算速度**有关，更主要的因素是取决于**进位传递速度**。

> __*Back to*__... <!-- omn@backlinks:v2:b4887d7eb4792a77 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-2-1. 加法器的速度]]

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

> __*Back to*__... <!-- omn@backlinks:v2:46b0786ea7a0d8f7 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[ca-asgn#3-2-3. 并行进位链的第三级进位]]
>     - @[[ca-asgn#3-3-6. 并行加法器与串行进位]]
>     - @[[ca-asgn#3-3-11. 分组进位的组间连接]]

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

> __*Back to*__... <!-- omn@backlinks:v2:bcb48a2100f8bc75 -->
>
> - **Further reading**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **See also**(UD): @[[#知识点索引:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:e18d3199f539a981 -->
>
> - **See also**: @[[#何移位:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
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
- $S_{Q}=S_{X}\oplus S_{Y}$
- $S_{R}=S_{X}$

<u>例题</u>:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.309](attachment/CA_LQQ_PPT_Binder.pdf#page=309) @[CA_LQQ_PPT_Binder, p.310](attachment/CA_LQQ_PPT_Binder.pdf#page=310)（手写解答）

<img src="attachment/0b8450cac257b1108e8a38d626d31296.png" width="324" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8711a2860d53ebe6 -->
>
> - **See also**: @[[#何移位:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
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

- 程序与数据只有进入**主存**才能真正运行，外存储器用作后援 @[CA_LQQ_PPT_Binder, p.472](attachment/CA_LQQ_PPT_Binder.pdf#page=472)
- <u>存储介质和应用范围</u>：
	- **半导体**存储器主要作**主存**和**高速缓存** @[CA_LQQ_PPT_Binder, p.475](attachment/CA_LQQ_PPT_Binder.pdf#page=475)
	- **磁表面**存储器和**光盘**存储器主要作**外存** @[CA_LQQ_PPT_Binder, p.476-477](attachment/CA_LQQ_PPT_Binder.pdf#page=476)
- <u>访问方式/存储器类型</u>: @[[#存储器类型对比:]]
- <u>存储器相关名词区分</u>：
	- **SRAM** 和 **DRAM**都是 RAM，按读写特性均属于 RWM @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479) @[CA_LQQ_PPT_Binder, p.485](attachment/CA_LQQ_PPT_Binder.pdf#page=485)
	- **ROM** 是 RAM 的一种类型，与 RWM 相对 @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
	- **固存**和**闪存**都属于 ROM @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
	- **ROM** 并非完全不可写，“**只读**”表示正常使用时以读取为主，写入需专门的编程操作 @[CA_LQQ_PPT_Binder, p.479](attachment/CA_LQQ_PPT_Binder.pdf#page=479)
	- **光盘**、**机械硬盘**、**磁盘**、**磁带**所属的存储器类型：[[#存储器类型对比:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:5fa4a65faddd53bd -->
>
> - **See also**(UD):
>     - @[[ca-asgn#4-1-1. 主存的用途]]
>     - @[[ca-asgn#4-1-7. 存储器访问速度]]
>     - @[[ca-asgn#4-3-1. CPU 可直接访问的存储器]]
>     - @[[ca-asgn#4-3-3. 磁盘与辅存]]
>     - @[[ca-asgn#4-3-10. 分层存储的目的]]

###### 存储器类型对比:

*总结表*：

| 类型               | 典型例子                  | 访问特点           |
| ---------------- | --------------------- | -------------- |
| **RAM**（随机访问存储器） | 半导体存储器：主存、高速缓存（Cache） | 访问时间与地址无关      |
| **SAM**（顺序访问存储器） | 磁带                    | 顺序查找 → 读写      |
| **DAM**（直接访问存储器） | 磁盘（机械硬盘）、光盘           | 寻道 → 旋转等待 → 读写 |

*知识点*：

- **主存**和**高速缓存**都是 **RAM** @[CA_LQQ_PPT_Binder, p.478](attachment/CA_LQQ_PPT_Binder.pdf#page=478)
- **磁带**等为 **SAM** @[CA_LQQ_PPT_Binder, p.480](attachment/CA_LQQ_PPT_Binder.pdf#page=480)
- **磁盘**（机械硬盘）和**光盘**为 **DAM** @[CA_LQQ_PPT_Binder, p.477](attachment/CA_LQQ_PPT_Binder.pdf#page=477) @[CA_LQQ_PPT_Binder, p.481](attachment/CA_LQQ_PPT_Binder.pdf#page=481)
- **SAM** 和 **DAM** 的**访存时间都和信息存放的位置有关**，RAM 则无关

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
- <u>动态存储器的刷新</u> @[CA_LQQ_PPT_Binder, p.538](attachment/CA_LQQ_PPT_Binder.pdf#page=538)
	- **刷新**
	- **重写**
	- **最大刷新间隔** $2\mathrm{ms}$ @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
	- 刷新周期 @[CA_LQQ_PPT_Binder, p.539](attachment/CA_LQQ_PPT_Binder.pdf#page=539)
	- <u>刷新周期安排</u>
		- 集中刷新 @[CA_LQQ_PPT_Binder, p.540](attachment/CA_LQQ_PPT_Binder.pdf#page=540)
		- 分散刷新 @[CA_LQQ_PPT_Binder, p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541)
		- 异步刷新 @[CA_LQQ_PPT_Binder, p.541](attachment/CA_LQQ_PPT_Binder.pdf#page=541)
			- 异步刷新间隔计算 @[CA_LQQ_PPT_Binder, p.542](attachment/CA_LQQ_PPT_Binder.pdf#page=542)
- 主存储器的校验 @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
	- 冗余校验
	- 校验码
	- **奇校验** @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
	- **偶校验** @[CA_LQQ_PPT_Binder, p.543](attachment/CA_LQQ_PPT_Binder.pdf#page=543)
	- 偶校验逻辑电路 @[CA_LQQ_PPT_Binder, p.545](attachment/CA_LQQ_PPT_Binder.pdf#page=545)

*知识点*：

- 全译码与部分译码的**优缺点比较** @[CA_LQQ_PPT_Binder, p.534](attachment/CA_LQQ_PPT_Binder.pdf#page=534)
- <u>半导体存储信息的原理</u>：
	- 静态 MOS (SRAM) 通过**双稳态触发器内部交叉反馈的机制**存储信息 @[CA_LQQ_PPT_Binder, p.486](attachment/CA_LQQ_PPT_Binder.pdf#page=486)
	- 动态 MOS (DRAM) 通过**电容存储电荷**存储信息 @[CA_LQQ_PPT_Binder, p.489](attachment/CA_LQQ_PPT_Binder.pdf#page=489)

#### 存储器基础

###### 容量单位与编址方式:

*数据单位*：

- **比特**((二进制) 位) $\mathrm{b}$: 只可以为 `0` 和 `1` 的东西
- **字节**(半字) $\mathrm{B}$: 八个比特为一字节 $(8\mathrm{b=1\mathrm{B}})$
- **字**: 一般两个字节为一字 $(2\mathrm{B}=1\,字)$

所以编址方式中：

- **按字编址**: 将存储器拆分成一个个“**字**”(16b, 2B)，每个“字”有自己的地址，则一个地址 ${16}$ 位
- **按字节编址**: 将存储器拆分成一个个“**字节**”(8b, 1B)，每个“字节”有自己的地址，则一个地址 ${8}$ 位

*容量单位*：记住常用的容量单位分别的 $2^{n}$B **字节数**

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

> __*Back to*__... <!-- omn@backlinks:v2:7b2f26b30e7ebe2b -->
>
> - **Further reading**:
>     - @[[#数据通路宽度的影响:]]
>     - @[[#确定芯片排列:]]
>     - @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **See also**(UD):
>     - @[[#存储芯片规格:]]
>     - @[[ca-asgn#2-3-4. 按字编址的地址线数]]
>     - @[[ca-asgn#4-1-3. 8 KB 芯片的地址范围]]
>     - @[[ca-asgn#4-1-9. 片选地址线]]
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

- **读**：$M[A]\rightarrow D$，把地址为 $A$ 的存储单元中的数据送到数据线上。
- **写**：$D\rightarrow M[A]$，把数据线上的数据写入地址为 $A$ 的存储单元，覆盖原来的内容。

<u>示例</u>: 以 SRAM 2114（$1\mathrm K\times4\mathrm b$）为例，现选中芯片，`A9~A0 = 0000000001` 选中片内地址 `001H`，假设其中原来存的 4b 数据是 `1010`。

- **读**：芯片在 `D3~D0` 上输出 `1010`，单元内容不变。
- **写**：若外部在 `D3~D0` 上送入 `0110`，则写完后再读 `001H`，得到的就是 `0110`。

> __*Back to*__... <!-- omn@backlinks:v2:8ec65f2701cbdd52 -->
>
> - **Further reading**:
>     - @[[#存储芯片规格:]]
>     - @[[#SRAM 常用芯片:]]
> - **See also**(UD): @[[ca-asgn#4-2-5. DRAM 的地址与数据引脚]]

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

> __*Back to*__... <!-- omn@backlinks:v2:7762334d2dbdeed3 -->
>
> - **Further reading**:
>     - @[[#SRAM 常用芯片:]]
>     - @[[#确定芯片排列:]]
> - **See also**(UD): @[[#知识点索引:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:2d6cbd9b890df165 -->
>
> - **Further reading**: @[[#确定芯片排列:]]



###### 74LS138:

> **摘录**(图像): @[CA_LQQ_PPT_Binder, p.512](attachment/CA_LQQ_PPT_Binder.pdf#page=512)

<img src="attachment/2f01aad90f8fbeb7762b4507655e1c40.png" width="687" alt="">

- **使能端**：译码器**仅在 `G1 /G2A /G2B = 100` 时正常工作**
- **输入端**：输入越大，`0` 处在的位置从 $\overline{Y_{0}}$ 到 $\overline{Y_{7}}$ 移动 ($\overline{Y_{输入值}}=0$)

> __*Back to*__... <!-- omn@backlinks:v2:989aa3b37ed7f3f8 -->
>
> - **See also**(UD):
>     - @[[#确定全地址译码电路逻辑:]]
>     - @[[ca-asgn#4-5-1. 反推地址范围与补接片选电路]]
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

> __*Back to*__... <!-- omn@backlinks:v2:656846a40dae42a2 -->
>
> - **Further reading**:
>     - @[[#确定地址总线分配:]]
>     - @[[#地址译码方式区别:]]
>     - @[[#不同容量芯片组合的逻辑设计(例题):]]
>     - @[[#全地址译码设计:]]
> - **Related knowledge**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **See also**(UD): @[[#知识点索引:]]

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

> __*Back to*__... <!-- omn@backlinks:v2:8cdb78cb5dde9c4d -->
>
> - **Further reading**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **Related knowledge**: @[[#不同容量芯片组合的逻辑设计(例题):]]
> - **See also**(UD):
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

> __*Back to*__... <!-- omn@backlinks:v2:6ce6abaabb252e1f -->
>
> - **See also**(UD): @[[ca-asgn#4-5-2. 用 2K × 4 b 芯片组成 8 KB 存储器]]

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

> __*Back to*__... <!-- omn@backlinks:v2:1f15537bd4ece8cd -->
>
> - **See also**(UD):
>     - @[[#确定全地址译码电路逻辑:]]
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

**多个 CPU 地址指向同一个存储单元**，就叫地址重叠。若有 $k$ 根地址线既不用作片内地址，也不参与片选，固定其余位后，这 $k$ 位有 $2^k$ 种取值，所以同一个单元有 $2^k$ 个地址。

> e.g., 只改变高 5 位 `A15~A11`，下面三个地址还会选中同一个存储单元吗？
>
> $$ \begin{aligned} \mathrm{02AAH} &= \underbrace{0000\;0}_{A_{15}\sim A_{11}}\;\underbrace{010\;1010\;1010}_{A_{10}\sim A_0}\\ \mathrm{12AAH} &= \underbrace{0001\;0}_{A_{15}\sim A_{11}}\;\underbrace{010\;1010\;1010}_{A_{10}\sim A_0}\\ \mathrm{FAAAH} &= \underbrace{1111\;1}_{A_{15}\sim A_{11}}\;\underbrace{010\;1010\;1010}_{A_{10}\sim A_0} \end{aligned} $$
>
> - **线译码**：不看 `A15~A11`。三个地址的 `A10` 都是 `0`，`A9~A0` 都是 `1010101010`，所以都选中**第 1 组的 `2AAH` 单元**。
> - **部分地址译码**：还要看 `A11`。`02AAH` 和 `12AAH` 的 `A11 = 0`，仍选中同一单元。`FAAAH` 的 `A11 = 1`，两组都不选。
> - **全地址译码**：按上图的接法，只有 `12AAH` 满足 `A15~A11 = 00010`，选中该单元。`02AAH` 和 `FAAAH` **可分配给其他存储器**。

虽然地址总线 `A15~A0` 理论上可以选出 $2^{16}=64\mathrm{K}$ 个不同地址，这三种接法对于这一个存储器的**实际容量都是 2 KB**。部分译码电路较简单，但同一块存储器会占用多段地址空间。全译码电路较复杂，本例只占用 `1000H~17FFH`，其余地址可分配给**其他存储器**

> **也见**: 全地址和部分地址译码的优缺点对比 @[CA_LQQ_PPT_Binder, p.534](attachment/CA_LQQ_PPT_Binder.pdf#page=534)

> __*Back to*__... <!-- omn@backlinks:v2:e57711f30104e4a6 -->
>
> - **Further reading**: @[[#全地址译码设计:]]
> - **See also**(UD): @[[ca-asgn#4-3-9. 部分译码与地址连续性]]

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
- 地址总线：`A19~A0`，““地址线 20 位”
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

<u>例题</u>:

- 给出地址算片选 @[[ca-asgn#4-2-4. 两片 8 KB 芯片的片选逻辑]]
- 给出部分译码的片选计算重叠地址 @[[ca-asgn#4-2-3. 部分译码与地址重叠]]
- 给容量计算地址范围 @[[ca-asgn#4-1-3. 8 KB 芯片的地址范围]]
- 给地址范围算容量 @[CA_LQQ_PPT_Binder, p.508](attachment/CA_LQQ_PPT_Binder.pdf#page=508) @[[ca-asgn#4-2-6. ROM 与 RAM 总容量]]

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

> __*Back to*__... <!-- omn@backlinks:v2:f8f28b58d4151f75 -->
>
> - **See also**(UD):
>     - @[[#确定地址总线分配:]]
>     - @[[ca-asgn#4-2-4. 两片 8 KB 芯片的片选逻辑]]
>     - @[[ca-asgn#4-2-6. ROM 与 RAM 总容量]]
>     - @[[ca-asgn#4-5-1. 反推地址范围与补接片选电路]]
> - **Further reading**: @[[#全地址译码设计:]]



### 磁表面存储器 #Pending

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
	- 技术指标
		- 记录密度 @[CA_LQQ_PPT_Binder, p.568](attachment/CA_LQQ_PPT_Binder.pdf#page=568)
			- 道密度
			- 位密度
		- 存储容量 @[CA_LQQ_PPT_Binder, p.569](attachment/CA_LQQ_PPT_Binder.pdf#page=569)
			- 非格式化容量
			- 格式化容量
		- 速度指标 @[CA_LQQ_PPT_Binder, p.569](attachment/CA_LQQ_PPT_Binder.pdf#page=569)
			- 平均定位时间
				- 平均寻道时间
				- 平均旋转等待时间
			- 数据传输率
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

## 练习题

依旧没得期末真题，下面是 LQQ 的全部作业题汇总：

> **To**: @[[ca-asgn|作业答案全解]]

# 软件工程

## 第一章 软件工程概述

*概念*：

- **软件**
	- 构成 @[[#软件的构成:]]
	- 本质 @[[#软件的本质和特点]]
	- 特点 @[[#软件的本质和特点]]
	- 质量 @[[#软件质量的要素:]]
- **程序质量** @[[#程序的内部质量与外部质量:]]
- **软件危机**
- 软件工程
	- 复杂性 @[[#软件工程的复杂性:|复杂性]]
	- 要素 @[[#软件工程的三要素:|三要素]]
	- **原则** @[[#软件工程的原则:|原则]]
	- 认知 @[[#软件工程的认识:|认识]]
	- 目标 @[XY-QWZ-PPT, p.167](attachment/XY-QWZ-PPT.pdf#page=167)
- 软件开发 @[XY-QWZ-PPT, p.166](attachment/XY-QWZ-PPT.pdf#page=166) @[XY-QWZ-PPT, p.264](attachment/XY-QWZ-PPT.pdf#page=264) @[XY-QWZ-PPT, p.838](attachment/XY-QWZ-PPT.pdf#page=838)
	- 软件创作
	- 软件生产

### 软件

###### 软件的构成:

- **程序**是单一代码文件
- **软件**是包含**程序**、**文档**、**数据**等的完整系统。
- 程序是软件的组成部分，软件是程序的**工程化封装**。

> **摘录**(图像): @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

<img src="attachment/8227578b895906c690a4bc8bda39add8.png" width="459" alt="">

<u>例题</u>: **程序与软件的区别与关系**（抄上去） @[[#T1-13:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 程序的内部质量与外部质量:

> **To**: @[XY-QWZ-PPT, p.15](attachment/XY-QWZ-PPT.pdf#page=15)

- 外部质量：程序的特性
	- **正确性**
	- **友好性**
	- **高效性**
	- **易用性**
	- **可靠性**
- 内部质量：代码的特性
	- **可理解**性
	- **可维护**性
	- **可复用**性
	- **可扩展**性

<u>例题</u>:

- **两种质量的区别**(多说点) @[[#T1-3:]]
- 质量缺陷的后果(多想点); 高质量程序的特征(抄上去) @[[#T1-4:]] 

> __*Back to*__... <!-- omn@backlinks:v2:baad15906704260b -->
>
> - **See also**(UD):
>     - @[[#程序质量保障:]]
>     - @[[#知识点索引:]]
>     - @[[#主要要素:]]
> - **See also**: @[[#软件质量的要素:]]

###### 程序质量保障:

> **Ref**: @[XY-QWZ-PPT, p.19](attachment/XY-QWZ-PPT.pdf#page=19)

*编写高质量程序的方法*：

- 遵循好的**编码风格**：
	- **结构**清晰
	- **符号**命名一致且望文生义
	- **注释**得当
	
	好的编码风格让程序可理解、可维护，便于扩展和重用（@[[#程序的内部质量与外部质量|上一点中的“内部质量”]]）
- 程序**模块化**：**高内聚低耦合**、单入单出、接口良好  
  模块化的方式让程序的逻辑和代码组织清晰
- 重视**代码复用**
- **结对编程**
- 加强**代码审查**和**测试**

<u>例题</u>: **编写高质量程序的方法及原因**(多说点) @[[#T1-5:]]

###### 软件质量的要素:

> **To**: @[XY-QWZ-PPT, p.117](attachment/XY-QWZ-PPT.pdf#page=117)

软件质量是指软件**满足给定需求的程度*

- <u>运行性</u>
	- 正确性
	- 可靠性
	- 可用性
	- 健壮性
	- 有效性
	- 安全性
		- 系统安全
		- 信息安全
	- 可信性
	- 持续性
- <u>转移性</u>
	- 可移植性
	- 可重用性
	- 互操作性
- <u>修正性</u>
	- 可维护性
	- 可测试性
	- 灵活性
	- 可理解性

<u>例题</u>: 软件质量要素的内涵(多说点/理解) @[[#T1-18:]]

> **也见**: 程序质量 @[[#程序的内部质量与外部质量:]]

> **也见**: @[[#软件缺陷与质量保证:]]

> __*Back to*__... <!-- omn@backlinks:v2:1cefb18ee41a564f -->
>
> - **See also**: @[[#软件需求的类别:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#次要要素:]]

###### 软件的本质和特点:

*本质*：

> **To**: @[XY-QWZ-PPT, p.99](attachment/XY-QWZ-PPT.pdf#page=99)

- 目的性
- 组成性
- 系统性
- 驻留性

*特点*：

> **To**: @[XY-QWZ-PPT, p.101](attachment/XY-QWZ-PPT.pdf#page=101)

- **逻辑性**
- 由**设计开发而成**
- **易变性**
- **复杂性**
	- 规模大
	- 运行复杂
- **缺陷的隐蔽性**

> **也见**: [[#软件工程的复杂性:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

### 软件工程

###### 软件危机:

> **Ao**: @(MISSING:`SWE_Combo_PPT.pdf`) @[XY-QWZ-PPT, p.142](attachment/XY-QWZ-PPT.pdf#page=142)

*定义*：在计算机软件的开发和维护过程中所遇到的一系列严重问题

*表现*：

**作坊式开发**难以满足大规模复杂软件的要求，开发和维护中出现延期、超支、质量差、维护困难等问题:

- 成本超出预算
- 进度难以控制
- 质量无法保证
- 软件维护困难
- 失败风险很大

*产生原因*：

- 对软件**特点和复杂性认识不足**
- 缺少有效的**开发方法**
- 缺乏**成功实践与经验**

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 软件工程的复杂性:

> **To**: @[XY-QWZ-PPT, p.101](attachment/XY-QWZ-PPT.pdf#page=101) @[XY-QWZ-PPT, p.1010](attachment/XY-QWZ-PPT.pdf#page=1010)

- **复杂性**：规模大、模块多、运行复杂、依赖复杂、需求多变
- **主要挑战**：需求管理、团队协作、测试覆盖、性能优化、缺陷隐蔽
- **困难**：进度控制、质量保障、技术选型

<u>例题</u>: **阐述复杂性与挑战**(抄上去) @[[#T1-22:]]

> __*Back to*__... <!-- omn@backlinks:v2:dee56c0827a11f61 -->
>
> - **See also**: @[[#软件的本质和特点:]]
> - **See also**(UD): @[[#知识点索引:]]

###### 软件工程的认识:

- *概念*：将**系统化**、**规范化**、**可量化**的方法应用于软件的开发、运行和维护的过程；以及上述方法的研究 @[XY-QWZ-PPT, p.154](attachment/XY-QWZ-PPT.pdf#page=154)
- 软件是**产品**，软件开发是一项**工程**，要按**工程化方法**来组织软件生产 @[XY-QWZ-PPT, p.155](attachment/XY-QWZ-PPT.pdf#page=155)

<u>例题</u>: **系统化、规范化与可量化的含义**(多说点) @[[#T2-7:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 软件工程的三要素:

*软件工程三要素*：

- **过程**: 管理的视角；一步步来 @[XY-QWZ-PPT, p.158](attachment/XY-QWZ-PPT.pdf#page=158)
- **方法**: 技术的视角；系统性和规范性 @[XY-QWZ-PPT, p.159](attachment/XY-QWZ-PPT.pdf#page=159)
- **工具**: 工具辅助的视角；高效开发和运维 @[XY-QWZ-PPT, p.160](attachment/XY-QWZ-PPT.pdf#page=160)

*三要素的关系*：

- 工具**辅助**方法和过程
- 方法**支持**过程
- 三者共同**保证**软件质量

> **摘录**(图像): @[XY-QWZ-PPT, p.157](attachment/XY-QWZ-PPT.pdf#page=157)

<img src="attachment/65b068d8a63367b6a1b38fcafff5a85a.png" width="506" alt="">

<u>例题</u>: **三要素关系**(多说点) ；面向对象软件工程三个构成要素的具体内涵（理解/拓展）@[[#T2-8:]]

> __*Back to*__... <!-- omn@backlinks:v2:0f2a543c691654c2 -->
>
> - **See also**: @[[#需求工程三要素:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#主要要素:]]

###### 软件工程的原则:

> **Ao**: @[XY-QWZ-PPT, p.168-177](attachment/XY-QWZ-PPT.pdf#page=168)

*原则的阐述和意义*：

- **抽象和建模** @[XY-QWZ-PPT, p.169](attachment/XY-QWZ-PPT.pdf#page=169)
	- 提取出开发活动的**关键要素**， 丢掉不关心的要素
	- 基于特定抽象，借助**建模语言**，建立**软件模型**
	- 能加深对软件系统的**准确理解**
- **模块化** @[XY-QWZ-PPT, p.170](attachment/XY-QWZ-PPT.pdf#page=170)
	- 将软件系统分解成具有**独立功能的模块**
	- 模块间通过**接口**调用和访问
	- 模块内**高内聚**，模块间**低耦合**
- **软件重用** @[XY-QWZ-PPT, p.171](attachment/XY-QWZ-PPT.pdf#page=171)
	- 重视**利用已有的软件资源**来实现软件系统
	- 重视**开发**出**可被再次利用**的软件资源
	- 有利于**降本增效**，得到**高质量**软件产品
- **信息隐藏** @[XY-QWZ-PPT, p.172](attachment/XY-QWZ-PPT.pdf#page=172)
	- 模块内部信息**对外不可见**，模块间通过**接口交换信息**
	- 模块设计只对外**提供可见接口**，**不提供内部实现**细节
	- *优势*：
		- 减少**错误传播**
		- 提高模块**独立性**
		- 支持模块**并行开发**
- **关注点分离** @[XY-QWZ-PPT, p.173](attachment/XY-QWZ-PPT.pdf#page=173)
	- 将若干**性质不同**的关注点**分离**开来
	- 利用软件系统的**多面性**特点
	- 在每一项开发活动中**聚焦**于某个关注点来**简化开发任务**
	- 通过**整合多个不同视点**获得对软件系统更**清晰**、**系统**和**深入**的认知
- **分而治之** @[XY-QWZ-PPT, p.174](attachment/XY-QWZ-PPT.pdf#page=174)
	- 对**复杂软件系统**进行分解，形成一组**子系统**
	- 有助于**简化开发**、**降低开发复杂度**、**提高开发效率**和**确保质量**
- **双向追踪** @[XY-QWZ-PPT, p.175](attachment/XY-QWZ-PPT.pdf#page=175)
	- 软件制品变化时追踪**变化的影响**（**正向**追踪）
	- 同时追踪**变化的来源**（**反向**追踪）
	- 有助于确保**软件制品的一致性**、发现**无意义变化**和确保**软件质量**
- **工具辅助** @[XY-QWZ-PPT, p.176](attachment/XY-QWZ-PPT.pdf#page=176)
	- **利用软件工具**来辅助软件开发和维护工作
	- *优势*：
		- **降低**开发者和维护者的**工作负担**
		- **提高**软件开发和维护**效率**
		- **提升**软件开发及软件制品的**质量**

<u>例题</u>: **面向对象程序设计体现的软件工程原则**(多说点/理解) @[[#T2-10:]]

> __*Back to*__... <!-- omn@backlinks:v2:c40538d7e46cfa95 -->
>
> - **See also**: @[[#软件设计的基本原则:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#次要要素:]]

###### 其他作业题:

#Pending 

- [[#T2-9:]]: 软件工程和其他工程的差别 @[[软工-不考的章#软件项目的特点:]] @[XY-QWZ-PPT, p.1095-1102](attachment/XY-QWZ-PPT.pdf#page=1095)

---

## 第二章 软件过程

*概念*：

- 软件生命周期 @[XY-QWZ-PPT, p.96](attachment/XY-QWZ-PPT.pdf#page=96)
- 软件过程 @[XY-QWZ-PPT, p.198](attachment/XY-QWZ-PPT.pdf#page=198)
- **软件过程模型** @[XY-QWZ-PPT, p.199](attachment/XY-QWZ-PPT.pdf#page=199)
- <u>传统软件过程模型</u>:
	- **瀑布模型** @[[#瀑布模型的软件过程]]
	- 增量模型 @[XY-QWZ-PPT, p.214](attachment/XY-QWZ-PPT.pdf#page=214)
	- 迭代模型 @[XY-QWZ-PPT, p.216](attachment/XY-QWZ-PPT.pdf#page=216)
	- 原型模型 @[XY-QWZ-PPT, p.222](attachment/XY-QWZ-PPT.pdf#page=222)
	- 螺旋模型 @[XY-QWZ-PPT, p.223](attachment/XY-QWZ-PPT.pdf#page=223)
- **敏捷方法** @[[#敏捷方法:]]
- 群体化开发 @[[#群体化软件开发:]]

*讲解释*：

- “需求分析”、“软件设计”等都是 *软件过程* 中的活动（或阶段），而不是 *软件过程* 本身
- *瀑布模型* 是经典的 *软件过程* 组织方式，而不是 *软件过程* 本身

| 概念     | 示例                  |
| :------: | :-------------------: |
| 软件过程   | 软件开发的一系列活动          |
| 软件过程活动 | 需求分析、概要设计、编码、测试     |
| 软件过程模型 | 瀑布模型、增量模型、螺旋模型、敏捷模型 |

###### 瀑布模型的软件过程:

> **To**: @[XY-QWZ-PPT, p.205](attachment/XY-QWZ-PPT.pdf#page=205) 

*阶段任务*：瀑布模型下的软件过程，各个阶段的任务

> **摘录**(图像): @[XY-QWZ-PPT, p.213](attachment/XY-QWZ-PPT.pdf#page=213)

<img src="attachment/4f32924057308a937196557064ba6e0f.png" width="277" alt="">

- 需求分析 @[XY-QWZ-PPT, p.206](attachment/XY-QWZ-PPT.pdf#page=206)
- 概要设计 @[XY-QWZ-PPT, p.207](attachment/XY-QWZ-PPT.pdf#page=207)
- 详细设计 @[XY-QWZ-PPT, p.208](attachment/XY-QWZ-PPT.pdf#page=208)
- 编码实现 @[XY-QWZ-PPT, p.209](attachment/XY-QWZ-PPT.pdf#page=209)
- 集成测试 @[XY-QWZ-PPT, p.210](attachment/XY-QWZ-PPT.pdf#page=210)
- 确认测试 @[XY-QWZ-PPT, p.211](attachment/XY-QWZ-PPT.pdf#page=211)

> __*Back to*__... <!-- omn@backlinks:v2:339f1dd2f7052e9d -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#软件开发的全过程:]]

###### 敏捷方法:

*敏捷方法*:

- 特点：@[XY-QWZ-PPT, p.231](attachment/XY-QWZ-PPT.pdf#page=231) @[XY-QWZ-PPT, p.234](attachment/XY-QWZ-PPT.pdf#page=234)
	- 一种**轻量级**软件开发方法
	- 以**代码为中心**，少写软件文档
	- 重视**人和交互**
	- 重视**可运行**软件系统；持续、及时交付可运行的软件系统
	- 重视**客户合作**
	- 重视**响应**用户**需求变化**，快速、轻巧和主动应对需求变化
- 基本价值观 @[XY-QWZ-PPT, p.235](attachment/XY-QWZ-PPT.pdf#page=235)
- 指导思想 @[XY-QWZ-PPT, p.236](attachment/XY-QWZ-PPT.pdf#page=236)
- 准则 @[XY-QWZ-PPT, p.237](attachment/XY-QWZ-PPT.pdf#page=237)

*敏捷方法的具体实现*:

- XP @[XY-QWZ-PPT, p.243](attachment/XY-QWZ-PPT.pdf#page=243)
- TDD @[XY-QWZ-PPT, p.249](attachment/XY-QWZ-PPT.pdf#page=249)
- Scrum @[XY-QWZ-PPT, p.252](attachment/XY-QWZ-PPT.pdf#page=252)

<u>例题</u>: 重型和轻型分别体现在哪里 @[[#T3-8:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 重型开发与敏捷开发的对比:

传统重型软件开发方法的不足： @[XY-QWZ-PPT, p.230](attachment/XY-QWZ-PPT.pdf#page=230) @[XY-QWZ-PPT, p.233](attachment/XY-QWZ-PPT.pdf#page=233) @[XY-QWZ-PPT, p.255](attachment/XY-QWZ-PPT.pdf#page=255)

<img src="attachment/daea3adc995f85267166be4ddafe9074.png" width="594" alt="">

<u>例题</u>: 重型和轻型分别体现在哪里 @[[#T3-8:]]

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 传统软件过程模型对比与选用:

> **摘录**(图像): @[XY-QWZ-PPT, p.224](attachment/XY-QWZ-PPT.pdf#page=224)

![](attachment/91f5117da6ed652c075bb3bc22a4c9d0.png)

> **To**: @[XY-QWZ-PPT, p.227](attachment/XY-QWZ-PPT.pdf#page=227)

<u>例题</u>: 模型比对与选用

- 不同类型的开发需求选用何模型 @[XY-QWZ-PPT, p.228](attachment/XY-QWZ-PPT.pdf#page=228)
- 迭代、增量和螺旋模型的区别 @[[#T3-2:]]
- 需求模糊、需要持续反馈时怎样选模型 @[[#T3-6:]]

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 群体化软件开发:

> **To**: @[XY-QWZ-PPT, p.271](attachment/XY-QWZ-PPT.pdf#page=271)

*特点*：@[XY-QWZ-PPT, p.274](attachment/XY-QWZ-PPT.pdf#page=274)

- 软件开发**边界开放**
- 互联网大众**自由参与**
- 利用海量的**大众资源**
- 共享源程序代码
- 兼顾软件创作和生产
- 依托互联网平台

<u>例题</u>: 群体化开发与团队开发的对比(拓展) @[[#T3-11:]] @[XY-QWZ-PPT, p.266](attachment/XY-QWZ-PPT.pdf#page=266)

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 第二章-其他作业题:

- 软件生命周期和软件过程模型的区别 @[[#T3-1:]]
- 软件过程模型的作用 @[[#T3-3:]] @[[软工-不考的章#软件过程的定义与剪裁:]]
- #Pending Chap16

---

## 第三章 需求分析

*概念*：

1. **[[#需求工程基础]]**
	- 软件需求 @[XY-QWZ-PPT, p.289](attachment/XY-QWZ-PPT.pdf#page=289)
		- 类别 @[[#软件需求的类别:]]
		- 特点 @[XY-QWZ-PPT, p.294](attachment/XY-QWZ-PPT.pdf#page=294)
	- **需求工程** @[[#需求工程]]
		- 特点 @[XY-QWZ-PPT, p.302](attachment/XY-QWZ-PPT.pdf#page=302)
		- 三要素 @[[#需求工程三要素:]]
		- 过程 @[[#需求工程的一般过程:]]
		- 方法学：@[[#需求工程的方法学:]]
	- **数据流图** @[[#结构化需求建模和分析 - 数据流图:]]
	- **面向对象** @[[#面对对象的抽象]]
		- 核心概念 @[[#面对对象的核心概念]]
		- 三要素 @[[#面对对象的三要素:]]
2. **[[#获取软件需求]]**
	- 获取软件需求(活动) @[XY-QWZ-PPT, p.356](attachment/XY-QWZ-PPT.pdf#page=356)
		- 方式 @[XY-QWZ-PPT, p.359](attachment/XY-QWZ-PPT.pdf#page=359)
		- 要素 @[XY-QWZ-PPT, p.361](attachment/XY-QWZ-PPT.pdf#page=361)
		- 困难和方法 @[XY-QWZ-PPT, p.362](attachment/XY-QWZ-PPT.pdf#page=362)
		- **过程** @[[#获取需求的过程:]]
	- 利益相关方 @[[#识别软件的利益相关方:]]
3. **[[#分析软件需求]]**
	- 分析软件需求(活动)
		- 动机 @[XY-QWZ-PPT, p.436](attachment/XY-QWZ-PPT.pdf#page=436)
		- 任务 @[[#分析软件需求的任务:]]
		- **过程** @[[#分析需求的过程:]]
	- 软件需求优先级 @[[#软件需求优先级:]]
	- <u>软件需求模型</u>：@[[#软件需求三大模型]]
		- 用例交互模型 @[[#用例的交互模型 - 对象类:]]
			- **边界类** `<<boundary>>` @[XY-QWZ-PPT, p.491](attachment/XY-QWZ-PPT.pdf#page=491)
			- **控制类** `<<controller>>` @[XY-QWZ-PPT, p.493](attachment/XY-QWZ-PPT.pdf#page=493)
			- **实体类** `<<entity>>` @[XY-QWZ-PPT, p.495](attachment/XY-QWZ-PPT.pdf#page=495)
		- 分析类模型 @[[#分析和建立分析类模型:]]
		- 状态模型 @[[#分析和建立状态模型(绘制状态图):]]
	- **分析类** @[[#分析和建立分析类模型:]]
4. **[[#需求工程的输出和评审]]**
	- 需求确认与验证 @[[#需求的确认与验证:]]
	- 软件需求文档 @[XY-QWZ-PPT, p.344](attachment/XY-QWZ-PPT.pdf#page=344) @[[#需求工程的输出制品:]]
	- 需求缺陷 @[XY-QWZ-PPT, p.346](attachment/XY-QWZ-PPT.pdf#page=346)

*讲解释*：

- “**需求分析**”和“**需求工程**”都指的是同一个 *软件过程* 的活动

### 需求工程基础

> **摘录**(图像): @[XY-QWZ-PPT, p.349](attachment/XY-QWZ-PPT.pdf#page=349)

<img src="attachment/a1b5799b6404bd6735985e02d8ee35fa.png" width="674" alt="">

#### 需求工程

###### 需求工程三要素:

> **也见**: @[[#软件工程的三要素:]]：软件工程的三要素和需求工程的三要素基本ji一样

> **To**: @[XY-QWZ-PPT, p.302](attachment/XY-QWZ-PPT.pdf#page=302)(不足)

- **过程**
- **方法学** @[[#需求工程的方法学:]]
- **工具**

<u>例题</u>:

- 各要素用途(多想点) @[[#T4-8:]]

> __*Back to*__... <!-- omn@backlinks:v2:7de47fdc22309364 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#主要要素:]]
 
###### 软件需求的意义:

*软件需求的质量要求*：

> **To**: @[XY-QWZ-PPT, p.297](attachment/XY-QWZ-PPT.pdf#page=297)

- 有价值
- 正确
- 完整
- 无二义
- 可行
- 一致
- 可追踪
- 可验证

*重要性*：

> **Ao**: @[XY-QWZ-PPT, p.300](attachment/XY-QWZ-PPT.pdf#page=300)

1. 需求是所有后续设计、编码、测试、运维活动的**基线与依据**，决定软件的业务方向与**核心价值**；
2. **需求质量**直接决定最终软件产品的质量，需求阶段的缺陷流入后期会带来指数级上升的修复**成本**
3. 需求是项目**验收**、成果判定的核心**依据**。

<u>例题</u>: 软件需求的重要性与需求不可验证的后果 @[[#T4-7:]]

###### 需求工程的一般过程:

> **摘录**(图像): @[XY-QWZ-PPT, p.303](attachment/XY-QWZ-PPT.pdf#page=303)

<img src="attachment/9fb18344bcdc6f06c712e5c995a1e89b.png" width="624" alt="">

- **获取软件需求** @[[#获取软件需求]]
- **分析软件需求** @[[#分析软件需求]]
- 文档化软件需求、确认和验证软件需求 @[[#需求工程的输出和评审]]

<u>例题</u>: (多说点) @[[#T4-9:]]

> __*Back to*__... <!-- omn@backlinks:v2:ff09e56df76370bc -->
>
> - **See also**(UD):
>     - @[[#面对对象的需求分析步骤:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#需求工程的过程:]]

###### 需求工程的方法学:

> **To**: @[XY-QWZ-PPT, p.306](attachment/XY-QWZ-PPT.pdf#page=306)

- **抽象**
- **建模**
- **分析**

<u>例题</u>:

- @[[#T4-11:]]

> __*Back to*__... <!-- omn@backlinks:v2:bd3a29b0522a8cc5 -->
>
> - **See also**(UD):
>     - @[[#需求工程三要素:]]
>     - @[[#知识点索引:]]
>     - @[[#主要要素:]]

###### 需求工程 - 其他作业题 - 软件需求缺失:

- @[[#T4-22:]]: 软件需求缺失的问题(理解)

#### 面对对象的抽象

###### 面对对象的核心概念:

> **Ref**: @[XY-QWZ-PPT, p.317](attachment/XY-QWZ-PPT.pdf#page=317)

- 对象 @[XY-QWZ-PPT, p.318](attachment/XY-QWZ-PPT.pdf#page=318)
	- 属性
	- 方法
- 类 @[XY-QWZ-PPT, p.319](attachment/XY-QWZ-PPT.pdf#page=319)
- 消息 @[XY-QWZ-PPT, p.320](attachment/XY-QWZ-PPT.pdf#page=320)
- 继承 @[XY-QWZ-PPT, p.321](attachment/XY-QWZ-PPT.pdf#page=321)
- 多态 @[XY-QWZ-PPT, p.323](attachment/XY-QWZ-PPT.pdf#page=323)
- 覆盖 @[XY-QWZ-PPT, p.324](attachment/XY-QWZ-PPT.pdf#page=324)
- 重载 @[XY-QWZ-PPT, p.325](attachment/XY-QWZ-PPT.pdf#page=325)
- 聚合和组合 @[XY-QWZ-PPT, p.326](attachment/XY-QWZ-PPT.pdf#page=326)
  > e.g.
	> - **聚合**关系：老师与大学，老师可以兼职
	> - **组合**关系：校长与大学，校长不可兼职

<u>例题</u>: 类和对象的区别 @[[#T4-16:]]

> **后续**: @[[#UML 类图 - 关系的画法:]]: 类间关系

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 面对对象的三要素:

#Pending: 草了好像作业考的不是这个，面对对象软件工程就是软件工程三要素，反正写都写了不删了

PPT 里没得，但作业里有，可能教材里有:

- **类封装**
- **继承**
- **接口**

<u>例题</u>: @[[#T2-8:]]

> __*Back to*__... <!-- omn@backlinks:v2:7de47fdc22309364 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#主要要素:]]

###### 面对对象的需求分析步骤:

> **To**: @[XY-QWZ-PPT, p.339](attachment/XY-QWZ-PPT.pdf#page=339)

基本就是[[#需求工程的一般过程:]].

<u>例题</u>: 面对对象的需求分析的认知 @[[#T4-18:]]

> __*Back to*__... <!-- omn@backlinks:v2:64a2c36abf432eb9 -->
>
> - **See also**(UD): @[[#需求工程的过程:]]

###### 面向对象和面向过程的对比:

> **另见**: @[XY-QWZ-PPT, p.340](attachment/XY-QWZ-PPT.pdf#page=340)

直接看题吧反正

<u>例题</u>: 两种方法的优势和不足 @[[#T4-20:]]

### 获取软件需求

###### 识别软件的利益相关方:

> **To**: @[XY-QWZ-PPT, p.284](attachment/XY-QWZ-PPT.pdf#page=284) @[XY-QWZ-PPT, p.384](attachment/XY-QWZ-PPT.pdf#page=384)

- 利益相关方表现形式:
	- **个人**（终端**用户**、管理者（**客户**）、**开发者**）
	- **组织**
	- **系统**

<u>例题</u>:

- 利益相关方的分析(理解) @[XY-QWZ-PPT, p.286](attachment/XY-QWZ-PPT.pdf#page=286) @[XY-QWZ-PPT, p.385](attachment/XY-QWZ-PPT.pdf#page=385)
- 利益相关方的表现形式(直接问) @[[#T4-1:]]
- 分析利益相关方和非功能需求（理解） @[[#T5-2:]]
- **从利益相关方获取需求的原因**（拓展） @[[#T5-5:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 获取需求的过程:

> **摘录**(图像): @[XY-QWZ-PPT, p.375](attachment/XY-QWZ-PPT.pdf#page=375)

<img src="attachment/55b29878dcc990755f8e3459223ac730.png" width="619" alt="">

- 明确问题及软件解决方案 @[XY-QWZ-PPT, p.378](attachment/XY-QWZ-PPT.pdf#page=378)
- 导出和构思软件需求 @[XY-QWZ-PPT, p.384](attachment/XY-QWZ-PPT.pdf#page=384)
- 描述初步的软件需求 @[XY-QWZ-PPT, p.401](attachment/XY-QWZ-PPT.pdf#page=401)
- 确认和验证初步软件需求 @[XY-QWZ-PPT, p.426](attachment/XY-QWZ-PPT.pdf#page=426)

<u>例题</u>: (多说点) @[[#T5-6:]]

> __*Back to*__... <!-- omn@backlinks:v2:d1165127d4f59124 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#需求工程的过程:]]

###### 软件需求的类别:

> **To**: @[XY-QWZ-PPT, p.391](attachment/XY-QWZ-PPT.pdf#page=391) @[XY-QWZ-PPT, p.290](attachment/XY-QWZ-PPT.pdf#page=290)

> **摘录**(图像): [XY-QWZ-PPT, p.293](attachment/XY-QWZ-PPT.pdf#page=293)

![](attachment/c325640ff1760366bb02b7855caf7889.png)

> **也见**: 大概与非功能需求中的软件质量需求相关 @[[#软件质量的要素:]]

<u>例题</u>:

- 软件需求的形式和关注点区别（多说点） @[[#T4-3:]]
- 分析利益相关方和非功能需求(理解) @[[#T5-2:]]
- **不能用 UML 表述非功能需求, 非功能需求的表述方式**(拓展) @[[#T5-7:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

### 分析软件需求

###### 分析软件需求的任务:

> **To**: 分析软件需求的任务 @[XY-QWZ-PPT, p.439](attachment/XY-QWZ-PPT.pdf#page=439)

<u>例题</u>:

- (直接问); **与获取软件需求工作有何区别和联系**(拓展) @[[#T6-3:]]
- 为什么软件测试工程师、设计工程师等也要参与分析软件需求的工作(理解/拓展) @[[#T6-2:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 分析需求的过程:

> **摘录**(图像): [XY-QWZ-PPT, p.440](attachment/XY-QWZ-PPT.pdf#page=440)

<img src="attachment/13e1f1bcf38b926ab843f5dfd57dff3d.png" width="651" alt="">

- **软件优先级列表** @[[#软件需求优先级:]]
	- 需求重要性 @[XY-QWZ-PPT, p.479](attachment/XY-QWZ-PPT.pdf#page=479)
	- 需求优先级 @[XY-QWZ-PPT, p.482](attachment/XY-QWZ-PPT.pdf#page=482)
	- 需求次序 @[XY-QWZ-PPT, p.486](attachment/XY-QWZ-PPT.pdf#page=486)
	
	> e.g. 需求开发安排表
	> 
	>> **X2**(img): @[XY-QWZ-PPT, p.487](attachment/XY-QWZ-PPT.pdf#page=487)
	> 
	> <img src="attachment/2c90f5fccaad4580d48d3f9c93226b2d.png" width="525" alt="">
- **分析和建立软件需求的步骤** @[XY-QWZ-PPT, p.488](attachment/XY-QWZ-PPT.pdf#page=488)
  <img src="attachment/030d87eb78ae34ef3e26b9e6f47a5264.png" width="536" alt="">
- **软件需求文档化及评审** @[XY-QWZ-PPT, p.527](attachment/XY-QWZ-PPT.pdf#page=527)

> __*Back to*__... <!-- omn@backlinks:v2:d1165127d4f59124 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#需求工程的过程:]]

###### 软件需求优先级:

> **To**: @[XY-QWZ-PPT, p.479](attachment/XY-QWZ-PPT.pdf#page=479)

<u>例题</u>: 优先级分类的原因 @[[#T6-5:]]

> __*Back to*__... <!-- omn@backlinks:v2:34116c446a65449f -->
>
> - **See also**(UD):
>     - @[[#分析需求的过程:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

#### 软件需求三大模型

> [!info] 分析和建立用例的交互模型
> 
> **前置**: [[#UML 时序图:]]
> 
> *步骤*：
> 
> 1. 分析和确定用例所涉及的**对象及其类** @[[#用例的交互模型 - 对象类:]]
> 2. 分析和确定对象之间的**消息传递** @[[#用例的交互模型 - 消息传递:]]
> 3. 绘制用例的**交互图**（通信图或时序图） @[[#用例的交互模型 - 交互图绘制:]]
>  
> <u>例题</u>: **建立交互类模型的原因**(拓展) @[[#T6-6:]]

###### 用例的交互模型 - 对象类:

> **Ao**: @[XY-QWZ-PPT, p.489-490](attachment/XY-QWZ-PPT.pdf#page=489)

*三种类型的类*:

主要就是根据**用例图**来确定**时序图中有哪些对象**：

- **边界类** `<<boundary>>`：与**外部执行者**进行通信的 @[XY-QWZ-PPT, p.491](attachment/XY-QWZ-PPT.pdf#page=491)
- **控制类** `<<controller>>`：负责在边界类和实体类间进行**消息转发**的，自己不负责干活而主要是进行**任务的分解**并决定消息发给谁返回给谁 @[XY-QWZ-PPT, p.493](attachment/XY-QWZ-PPT.pdf#page=493)
- **实体类** `<<entity>>`：负责**干活**（可体现为 *自消息*）并回传结果（体现为 *返回消息*）@[XY-QWZ-PPT, p.495](attachment/XY-QWZ-PPT.pdf#page=495)

确定完后得到一个没有消息的时序图，待后续分析完善

<u>示例</u>: @[XY-QWZ-PPT, p.496](attachment/XY-QWZ-PPT.pdf#page=496)

<img src="attachment/8894ed9bd8061f1d07f213addda5671b.png" width="592" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 用例的交互模型 - 消息传递:

> **Ao**: @[XY-QWZ-PPT, p.497](attachment/XY-QWZ-PPT.pdf#page=497)

根据上面分析出的**对象**来确定对象间的**消息**:

- 确定消息**名称** @[XY-QWZ-PPT, p.498](attachment/XY-QWZ-PPT.pdf#page=498)
- 确定消息**信息** @[XY-QWZ-PPT, p.499](attachment/XY-QWZ-PPT.pdf#page=499)

分析完并按照时序图的规范绘制就完成了**交互模型**的分析

<u>示例</u>: @[XY-QWZ-PPT, p.500](attachment/XY-QWZ-PPT.pdf#page=500)

<img src="attachment/37001991a6d95c076ae608a80d82c7af.png" width="586" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:f67ce76ff61d933b -->
>
> - **Further reading**: @[[#分析类精化为设计类:]]
> - **See also**(UD): @[[#提纲对应:]]

###### 用例的交互模型 - 交互图绘制:

> **To**: @[XY-QWZ-PPT, p.501](attachment/XY-QWZ-PPT.pdf#page=501)

<u>例题</u>:

- 交互图（顺序图和通信图）描述对象间交互行为的方式 @[[#T6-6:]]
- 确认订单的顺序图（应用题） @[[#T6-17:]]

---

###### 分析和建立分析类模型:

> **前置**: 
> 
> - @[[#UML 类图 - 类的画法:]]
> - @[[#UML 类图 - 关系的画法:]]

*步骤*：

根据之前获取的**用例图**和**时序图**，通过下面的步骤确定一个简单的**类图**:

1. **确定分析类** @[XY-QWZ-PPT, p.509](attachment/XY-QWZ-PPT.pdf#page=509)
	- 用例模型中的**外部执行者**应该是分析类图中的类
	- 上面得到的**时序图**中出现的**对象**所对应的类都属于分析类
2. **确定分析类的职责** @[XY-QWZ-PPT, p.513](attachment/XY-QWZ-PPT.pdf#page=513)
	- **接收的消息**与其承担的职责之间存在一一对应关系
	- 可用类的**方法**名来表示分析类的职责
3. **确定分析类的属性** @[XY-QWZ-PPT, p.515](attachment/XY-QWZ-PPT.pdf#page=515)
	- 该类需要**持久保存**哪些信息
4. **确定分析类之间的关系** @[XY-QWZ-PPT, p.517](attachment/XY-QWZ-PPT.pdf#page=517)
5. **绘制分析类图** @[XY-QWZ-PPT, p.519](attachment/XY-QWZ-PPT.pdf#page=519)

<u>例题</u>:

- 分析类的特点及与设计类的区别: @[[#T6-9:]]
- 购物系统从顺序图导出分析类图（**应用题**） @[[#T6-17:]]
- 任务管理系统(**应用题**) @[[#Q3-1:]]

> __*Back to*__... <!-- omn@backlinks:v2:209d4f61d8465664 -->
>
> - **Further reading**: @[[#分析类精化为设计类:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

---

###### 分析和建立状态模型(绘制状态图):

> **前置**: @[[#UML 状态图:]]

> **To**: @[XY-QWZ-PPT, p.522](attachment/XY-QWZ-PPT.pdf#page=522)

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

### 需求工程的输出和评审

###### 需求的确认与验证:

> **Ao**: @[XY-QWZ-PPT, p.347](attachment/XY-QWZ-PPT.pdf#page=347)

- 软件需求**确认**：站在**用户**和**客户**的角度，确保软件需求的**正确性** (是否与他们的期望相符)
- 软件需求**验证**：站在**工程技术**视角，判断软件需求文档和模型是否**准确地刻画**了用户和客户的要求 (文档描述清楚没，建模建对了没)

<u>例题</u>: 两者的区别 @[[#T4-25:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 需求工程的输出制品:

- **获取需求**的输出 @[XY-QWZ-PPT, p.426](attachment/XY-QWZ-PPT.pdf#page=426)
- **分析需求**的输出 @[XY-QWZ-PPT, p.530](attachment/XY-QWZ-PPT.pdf#page=530)

<u>例题</u>: 需求工程输出的软件制品及相互关系(多说点/理解) @[[#T6-13:]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 软件需求评审:

> **To**: @[XY-QWZ-PPT, p.428](attachment/XY-QWZ-PPT.pdf#page=428)

<u>例题</u>:

- 初步软件软件需求的评审人员 @[[#T5-17:]]
- 可行性的问题 @[[#T5-22:]]
- 评审的作用 @[[#T6-14:]]

---

## 第四章 软件设计

*概念*：

1. **[[#软件设计基础]]**
	- **软件设计** @[[#软件设计]]
		- 任务 @[XY-QWZ-PPT, p.540](attachment/XY-QWZ-PPT.pdf#page=540) @[XY-QWZ-PPT, p.543](attachment/XY-QWZ-PPT.pdf#page=543)
		- **过程** @[[#软件设计的一般过程]]
		- 质量要求 @[[#软件设计的质量要求:]]
		- 三要素 @[[#软件设计三要素]]
		- 基本原则 @[[#软件设计的基本原则:]]
	- 内聚度和耦合度 @[[#模块的内聚度与耦合度:]]
2. **[[#概要设计]]**
	- **软件体系结构** @[[#软件体系结构]] @[XY-QWZ-PPT, p.603](attachment/XY-QWZ-PPT.pdf#page=603)
		- 设计元素 @[[#体系结构的三要素:]]
		- 四种视图 @[[#体系结构的四种视图:]]
	- 软件设计模式 @[XY-QWZ-PPT, p.640](attachment/XY-QWZ-PPT.pdf#page=640)
	- 体系结构设计风格 @[[#设计模式及体系结构风格]] @[XY-QWZ-PPT, p.642](attachment/XY-QWZ-PPT.pdf#page=642)
		- 分层体系结构 @[[#分层体系结构:]]
		- 管道与过滤器 @[[#管道与过滤器:]]
		- MVC 体系结构 @[[#MVC 体系结构:]]
		- SOA 与服务注册 @[[#SOA 与服务注册:]]
		- 消息总线 @[[#消息总线:]]
	- 软件体系结构设计(活动) @[[#软件体系结构]] @[[#概要设计]]
		- **过程** @[[#体系结构设计一般过程:]]
		- 任务
		- 目标
		- 要求
		- 原则
3. **[[#详细设计]]**
	- 软件详细设计(活动) @[[#详细设计基础]]
		- **过程** @[[#详细设计的过程:]]
			1. 用例设计 @[[#用例设计]]
				- **设计类** @[[#分析类精化为设计类:]]
			2. 类设计 @[[#类设计]]
			3. 数据设计 @[[#数据设计]]
			4. 子系统设计 @[[#子系统设计]]
			5. 文档化和评审 @[[#详细设计评审]]
4. **[[#软件设计的输出和评审]]**

### 软件设计基础

#### 软件设计

###### 软件设计的一般过程:

> **摘录**(图像): @[XY-QWZ-PPT, p.550](attachment/XY-QWZ-PPT.pdf#page=550)

<img src="attachment/19953f8ed3f765eacb7afdd61616d9d9.png" width="624" alt="">

- **体系结构设计**确定系统由哪些部分构成、各自负责什么、怎样协作。@[XY-QWZ-PPT, p.551](attachment/XY-QWZ-PPT.pdf#page=551)
- **人机交互设计**确定用户要输入什么、系统怎样反馈，关注易懂、易操作。@[XY-QWZ-PPT, p.553](attachment/XY-QWZ-PPT.pdf#page=553)
- **详细设计**落实接口、数据和算法。过程、函数和设计类是基本单元，相关模块可组织成子系统，可独立部署和复用的部分可封装成构件。@[XY-QWZ-PPT, p.554](attachment/XY-QWZ-PPT.pdf#page=554) @[XY-QWZ-PPT, p.558-559](attachment/XY-QWZ-PPT.pdf#page=558)
- 以上工作可以迭代。设计结果要文档化、评审，整个过程都要管理变更。@[XY-QWZ-PPT, p.557](attachment/XY-QWZ-PPT.pdf#page=557)

> __*Back to*__... <!-- omn@backlinks:v2:d3527b04ebd73527 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#软件设计的过程:]]

###### 软件设计的质量要求:

> **Ref**: @[XY-QWZ-PPT, p.547-548](attachment/XY-QWZ-PPT.pdf#page=547)

- **正确性**: 看每项需求是否都得到实现，各元素有无冲突，人员和技术条件是否允许实现。
- **充分性**: 看细节是否足以指导编码。关键技术取舍应在设计中交代清楚。
- **优化性**: 看方案在项目约束下怎样兼顾效率、可靠性、可修改性等质量目标。
- **简单性**: 看模块职责和关系是否容易理解，整体结构是否自然地反映业务问题。

> __*Back to*__... <!-- omn@backlinks:v2:861808c9fc5ddaec -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#次要要素:]]

###### 软件设计三要素:

> **To**: @[XY-QWZ-PPT, p.558](attachment/XY-QWZ-PPT.pdf#page=558)

- **过程**、**函数**、**设计类**
- **软构建**
- **子系统**

> **摘录**(图像): @[XY-QWZ-PPT, p.559](attachment/XY-QWZ-PPT.pdf#page=559)

<img src="attachment/f28939096525d7d1bd59309eb0157c1e.png" width="643" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:7de47fdc22309364 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#主要要素:]]

###### 软件设计的基本原则:

> **Ref**: @[XY-QWZ-PPT, p.563](attachment/XY-QWZ-PPT.pdf#page=563)

- **抽象与逐步求精** @[XY-QWZ-PPT, p.564-567](attachment/XY-QWZ-PPT.pdf#page=564)
	- 软件开发就是一个**从高层抽象到低层抽象逐步过渡**的过程
- **模块化、高内聚、低耦合** @[XY-QWZ-PPT, p.568](attachment/XY-QWZ-PPT.pdf#page=568) @[[#模块的内聚度与耦合度:]]
	- 软件设计涉及的模块包括**包**、**子系统**、**构件**、**类**、**方法**等等
- **信息隐藏** @[XY-QWZ-PPT, p.572-573](attachment/XY-QWZ-PPT.pdf#page=572)
	- 设计成**不需要这些信息的模块不可访问**
- **多视点与关注点分离** @[XY-QWZ-PPT, p.574](attachment/XY-QWZ-PPT.pdf#page=574) 
- **软件重用** @[XY-QWZ-PPT, p.575](attachment/XY-QWZ-PPT.pdf#page=575)
	- 软件设计中支持软件重用的技术手段有**封装**、**接口**、**继承**、**多态**等
- **迭代设计**
- **可追踪性**

> **也见**: 相当于是软件工程的基本原则应用到软件设计中，具体解读不同 @[[#软件工程的原则:]]

<u>例题</u>:

- 七条原则及其对质量的作用 @[[#T7-7:]]

> __*Back to*__... <!-- omn@backlinks:v2:861808c9fc5ddaec -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#次要要素:]]

###### 模块的内聚度与耦合度:

*概念*：

- **内聚度** @[XY-QWZ-PPT, p.569](attachment/XY-QWZ-PPT.pdf#page=569)
- **耦合度** @[XY-QWZ-PPT, p.570](attachment/XY-QWZ-PPT.pdf#page=570)

(课件里还有神秘内聚度和耦合度一大堆分类)

拆小模块能降低单个模块的实现成本，也会增加接口和集成开销。两项成本的合计决定合适的拆分粒度。

> **摘录**(图像): @[XY-QWZ-PPT, p.571](attachment/XY-QWZ-PPT.pdf#page=571)

<img src="attachment/a782f8306ad3902c2a6a5c60164604ad.png" width="462" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8ab34e67958fbe82 -->
>
> - **See also**(UD):
>     - @[[#软件设计的基本原则:]]
>     - @[[#知识点索引:]]

#### 软件设计的方法

###### 结构化设计:

> **To**: @[XY-QWZ-PPT, p.579-581](attachment/XY-QWZ-PPT.pdf#page=579)

结构化软件设计方法学的代表性成果是**面向数据流**的软件设计方法学

*特点*：

- 采用**转换**和**映射**的方法
- 以**数据流**为输入
- 以**层次化**的软件体系结构为输出(属于软件体系结构设计工作, 在此基础上可以进一步开展详细设计工作)

###### 面向对象设计及其优势:

*面向对象的设计*：

> **摘录**: @[XY-QWZ-PPT, p.582](attachment/XY-QWZ-PPT.pdf#page=582)

针对面向对象需求分析所得到的软件需求模型（如用例图、交互图、分析类图），对其进行**不断精化**（**而非转换**） ，获得软件系统的各类软件设计元素，如子系统、构件、设计类等，产生不同视角、不同抽象层次的软件设计模型 ，如软件体系结构图、用例设计交互图、设计类图、活动图等，形成软件系统完整和详尽的设计方

<u>示例</u>: 对照“用户登录”的分析顺序图和设计顺序图。@[XY-QWZ-PPT, p.732-733](attachment/XY-QWZ-PPT.pdf#page=732)

*面对对象的优势*

> **To**: @[XY-QWZ-PPT, p.587](attachment/XY-QWZ-PPT.pdf#page=587)

- **高层抽象**和自然过渡
- 多种形式和粗粒度的**软件重用**
- **系统化**的软件设计
- 支持软件的**扩展和变更**

<u>例题</u>: 从分析模型精化到设计模型，面对对象的优势 @[[#T7-14:]]

### 概要设计

*体系结构设计*：

- 任务 @[XY-QWZ-PPT, p.660](attachment/XY-QWZ-PPT.pdf#page=660)
- 特点 @[XY-QWZ-PPT, p.660](attachment/XY-QWZ-PPT.pdf#page=660)
- 目标 @[XY-QWZ-PPT, p.662](attachment/XY-QWZ-PPT.pdf#page=662)
- 原则 @[XY-QWZ-PPT, p.666](attachment/XY-QWZ-PPT.pdf#page=666)
- 与其他过程的对比 @[XY-QWZ-PPT, p.663](attachment/XY-QWZ-PPT.pdf#page=663)
- **过程** @[[#体系结构设计一般过程:]]

#### 软件体系结构设计基础

##### 软件体系结构

###### 体系结构的三要素:

> **Ref**: @[XY-QWZ-PPT, p.604](attachment/XY-QWZ-PPT.pdf#page=604)

*软件体系结构的设计元素*：

- **构件**: 软件系统中的物理模块，具有特定的功能和精确定义的对外接口  
  @[XY-QWZ-PPT, p.605](attachment/XY-QWZ-PPT.pdf#page=605)
- **连接子**: 表示软构件之间的连接和交互关系   
  @[XY-QWZ-PPT, p.609](attachment/XY-QWZ-PPT.pdf#page=609)
- **约束**: 对软构件的布局及相互之间的交互进行必要的限制  
  @[XY-QWZ-PPT, p.615](attachment/XY-QWZ-PPT.pdf#page=615)

*构件的特点*：@[XY-QWZ-PPT, p.605](attachment/XY-QWZ-PPT.pdf#page=605)

*软构件之间的典型交互方式*: @[XY-QWZ-PPT, p.609](attachment/XY-QWZ-PPT.pdf#page=609)

*接口与端口*：@[XY-QWZ-PPT, p.609-611](attachment/XY-QWZ-PPT.pdf#page=609)

- 两种接口：
	- **供给接口**列出对外能提供的服务
	- **需求接口**列出要向外请求的服务
- 连接**端口**: 端口可以组织一组接口
	- 每个端口绑定了一组供给接口和/或需求接口
	- 构件通过端口与外部世界交互

> __*Back to*__... <!-- omn@backlinks:v2:02307f065ffbaeb9 -->
>
> - **Further reading**: @[[#精化软件体系结构:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#主要要素:]]

###### 体系结构的四种视图:

> **前置**:
> 
> - @[[#UML 包图:]]
> - @[[#UML 构件图:]]
> - @[[#UML 部署图:]]

> **To**: @[XY-QWZ-PPT, p.616](attachment/XY-QWZ-PPT.pdf#page=616)

可从不同视角来理解、认识、表示和分析软件体系结构

- **逻辑视图**: 包图、构件图 @[XY-QWZ-PPT, p.617-618](attachment/XY-QWZ-PPT.pdf#page=617)
- **开发视图**: 目录结构 @[XY-QWZ-PPT, p.619](attachment/XY-QWZ-PPT.pdf#page=619)
- **部署视图**: 部署图 @[XY-QWZ-PPT, p.620](attachment/XY-QWZ-PPT.pdf#page=620)
  也叫**物理视图**
- **运行视图**: 活动图、对象图 @[XY-QWZ-PPT, p.621](attachment/XY-QWZ-PPT.pdf#page=621)  

> __*Back to*__... <!-- omn@backlinks:v2:35923e7368fc99b0 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#UML 多视点建模及图表分类:]]
>     - @[[#软件体系结构四种视图(LINK):]]

##### 设计模式及体系结构风格

###### 体系结构风格对比选用:

> **Ref**: @[XY-QWZ-PPT, p.640-643](attachment/XY-QWZ-PPT.pdf#page=640)

**体系结构风格**是针对一类反复出现的问题，对系统整体的构件、职责和协作方式作出的约定。设计模式也可以只解决一个构件或实现细节里的问题。

1. 找出能决定架构的需求，包括核心业务、基础服务、对外接口、高风险功能，以及性能、安全等质量要求。@[XY-QWZ-PPT, p.662-663](attachment/XY-QWZ-PPT.pdf#page=662) @[XY-QWZ-PPT, p.669](attachment/XY-QWZ-PPT.pdf#page=669)
2. 按这些需求比较候选风格，看哪种组织方式能解决主要问题、它引入的代价是否可以接受。一个系统的不同部分可以采用不同风格。@[XY-QWZ-PPT, p.667-671](attachment/XY-QWZ-PPT.pdf#page=667)
   - 要隔离表示、业务和数据可选 @[[#分层体系结构:]]，同一份业务数据要适配多种界面可选 @[[#MVC 体系结构:]]。
   - 数据逐步加工可选 @[[#管道与过滤器:]]。跨平台查找并调用服务可选 @[[#SOA 与服务注册:]]，异构构件频繁收发消息可选 @[[#消息总线:]]。
3. 先用包图定顶层职责和通信关系，内部类和方法留到精化时设计。@[XY-QWZ-PPT, p.667](attachment/XY-QWZ-PPT.pdf#page=667)

<u>示例</u>: 空巢老人看护软件中，手机端和机器人端的部署约束，与监视、提醒和隐私要求一起决定初始架构。@[XY-QWZ-PPT, p.672-673](attachment/XY-QWZ-PPT.pdf#page=672)

> **摘录**(图像): @[XY-QWZ-PPT, p.671](attachment/XY-QWZ-PPT.pdf#page=671)

<img src="attachment/e03d65d5f8a56c3c1ac0326f0b19df59.png" width="610" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 分层体系结构:

> **Ref**: @[XY-QWZ-PPT, p.644-647](attachment/XY-QWZ-PPT.pdf#page=644)

- 按抽象层次组织职责。典型三层是**表示层**、**业务层**、**基础服务或数据层**。上层向紧邻下层请求服务，下层返回结果，也可向上通知事件。
- **层间约定稳定接口**，就能替换某一层或在别处复用它。分层时用一次真实业务请求检验每层的职责。

<u>例题</u>: 门户的表示、业务与数据访问 @[[#T8-13:]]

> __*Back to*__... <!-- omn@backlinks:v2:fb8047b556a290b4 -->
>
> - **See also**(UD):
>     - @[[#体系结构风格对比选用:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 管道与过滤器:

> **Ref**: @[XY-QWZ-PPT, p.648-650](attachment/XY-QWZ-PPT.pdf#page=648)

一个**过滤器**完成一步数据加工，**管道**把它的输出送给下一个过滤器。各步的输入输出格式约定清楚，就能替换或重新组合处理步骤。

<u>示例</u>: 编译器依次进行词法分析、语法分析、中间代码生成和代码优化。上一步的产物就是下一步的输入。@[XY-QWZ-PPT, p.649](attachment/XY-QWZ-PPT.pdf#page=649)

> __*Back to*__... <!-- omn@backlinks:v2:fb8047b556a290b4 -->
>
> - **See also**(UD):
>     - @[[#体系结构风格对比选用:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### MVC 体系结构:

- **Model**保存业务数据、执行业务规则。**View**从模型取数并展示。**Controller**接收界面事件、调用模型，再按结果选择视图。模型数据改变时，可通知视图重新取数。@[XY-QWZ-PPT, p.651-653](attachment/XY-QWZ-PPT.pdf#page=651)

> **摘录**(图像): @[XY-QWZ-PPT, p.652](attachment/XY-QWZ-PPT.pdf#page=652)

<img src="attachment/01eed737d3a1da845807f524af6a1186.png" width="570" alt="">

*题设应用（新闻门户）*：同一篇新闻可出现在频道列表、搜索结果和详情页。模型维护新闻与查询规则，控制器处理“搜索”或“打开新闻”，各视图决定怎样展示。同一个查询服务可以服务多个页面。@[XY-QWZ-PPT, p.653](attachment/XY-QWZ-PPT.pdf#page=653) @[XY-QWZ-PPT, p.671](attachment/XY-QWZ-PPT.pdf#page=671)

<u>例题</u>: 同一新闻的多种展示 @[[#T8-13:]]

> __*Back to*__... <!-- omn@backlinks:v2:fb8047b556a290b4 -->
>
> - **See also**(UD):
>     - @[[#体系结构风格对比选用:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### SOA 与服务注册:

> **To**: @[XY-QWZ-PPT, p.654-656](attachment/XY-QWZ-PPT.pdf#page=654)

**面向服务的体系结构**把独立功能封装为可通过接口访问的服务。课件采用“注册—查询—访问”模型。提供方向注册中心发布服务，请求方查询描述，再按接口访问提供方。一个服务也可以调用其他服务。

适用于需要组合、替换或跨平台访问多个服务的系统。服务描述和接口约定使异构实现能够协作。@[XY-QWZ-PPT, p.656](attachment/XY-QWZ-PPT.pdf#page=656) @[XY-QWZ-PPT, p.671](attachment/XY-QWZ-PPT.pdf#page=671)

> __*Back to*__... <!-- omn@backlinks:v2:fb8047b556a290b4 -->
>
> - **See also**(UD):
>     - @[[#体系结构风格对比选用:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 消息总线:

> **To**: @[XY-QWZ-PPT, p.657-658](attachment/XY-QWZ-PPT.pdf#page=657)

构件把消息发送到共同的**总线**，由总线转发给接收者。接入新构件时，原有发送者可以继续按同一消息约定工作。课件把它用于异构构件之间通信密集的场合。@[XY-QWZ-PPT, p.671](attachment/XY-QWZ-PPT.pdf#page=671)

> __*Back to*__... <!-- omn@backlinks:v2:fb8047b556a290b4 -->
>
> - **See also**(UD):
>     - @[[#体系结构风格对比选用:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

#### 体系结构设计的活动

###### 体系结构设计一般过程:

> **摘录**(图像): @[XY-QWZ-PPT, p.665](attachment/XY-QWZ-PPT.pdf#page=665)

<img src="attachment/7e38bd49e97baa623d11ea20490872ac.png" width="628" alt="">

- 设计**初步的软件体系结构**: 从[[#设计模式及体系结构风格|体系结构风格]]中确定**设计模式** @[XY-QWZ-PPT, p.667](attachment/XY-QWZ-PPT.pdf#page=667)
  > **摘录**(图像): @[XY-QWZ-PPT, p.668](attachment/XY-QWZ-PPT.pdf#page=668)

   <img src="attachment/7aea3658fe3979eefc53809650bb5ebf.png" width="434" alt="">
- **重用**可用的软件资源 @[XY-QWZ-PPT, p.674](attachment/XY-QWZ-PPT.pdf#page=674)
- **精化**软件体系结构 @[XY-QWZ-PPT, p.675](attachment/XY-QWZ-PPT.pdf#page=675) @[[#精化软件体系结构]]
	- 选择软件体系结构所依赖的**公共基础设施**
	- 确定软件体系结构中的**设计元素**
- 设计**部署模型**: 画[[#UML 部署图:|部署图]] @[XY-QWZ-PPT, p.686](attachment/XY-QWZ-PPT.pdf#page=686)
- **整合**体系结构设计 @[XY-QWZ-PPT, p.687](attachment/XY-QWZ-PPT.pdf#page=687)
- 软件体系结构**评审与文档化** @[[#软件体系结构设计评审和输出:]]

> __*Back to*__... <!-- omn@backlinks:v2:d3527b04ebd73527 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#软件设计的过程:]]

###### 精化软件体系结构:

> **前置**: @[[#体系结构的三要素:|软件体系结构中的设计元素]]

> **To**: @[XY-QWZ-PPT, p.675](attachment/XY-QWZ-PPT.pdf#page=675)

精化软件体系结构包括：

- 选择**公共基础设施**
- 确定**设计元素**(见下文)

*选择公共基础设施*:

> **To**: @[XY-QWZ-PPT, p.676](attachment/XY-QWZ-PPT.pdf#page=676)

从[设计初步的软件体系结构](attachment/XY-QWZ-PPT.pdf#page=667)输出的**设计模式**（主要是**体系结构风格**）开始，确定软件需要依靠的**基础设施**：

- 操作系统
- 软件开发框架
- 数据库管理系统
- 消息中间件
- ...

*确定设计元素*: 从高层到底层，逐步确定每一个设计元素的接口

 从[[#分析软件需求]]输出的**分析类模型**(主要是**类图**)开始，对里面确定的类进行分组，并明确分组间的接口
 
1. 确定**子系统及其接口**: 组织和归类之前得到的分析类，形成软件系统的若干**子系统** @[XY-QWZ-PPT, p.680](attachment/XY-QWZ-PPT.pdf#page=680)  
   每个子系统需要提供二类接口与外界进行交互，我们要在这一步确定这些接口:
	- 服务**请求接口**
	- 服务**提供接口**
2. 确认**构件及其接口**: 将一些分析类的相似或相关职责**封装为一个构件**，通过接口向软件系统的其他部分提供可复用的功能和服务  
   @[XY-QWZ-PPT, p.684](attachment/XY-QWZ-PPT.pdf#page=684)
3. 确定**关键设计类及其接口**: 设计重点关注的一些分析类的接口 @[XY-QWZ-PPT, p.685](attachment/XY-QWZ-PPT.pdf#page=685)

定好这些**接口**后并经过评审后，我们就可以移步**详细设计**去设计每个设计元素的**内部实现**

> __*Back to*__... <!-- omn@backlinks:v2:3b4ca6ad0ba84b9c -->
>
> - **See also**(UD):
>     - @[[#体系结构设计一般过程:]]
>     - @[[#提纲对应:]]
> - **Further reading**: @[[#分析类精化为设计类:]]

###### 软件体系结构设计评审和输出:

*评审原则*：

- 满足性
- 优化性
- 可扩展性
- 可追踪性
- 详尽程度

*输出*：

- 模型: 包图、部署图、构件图
- 文档: 体系结构设计规格说明书文档

> __*Back to*__... <!-- omn@backlinks:v2:c9c1622bc43bed59 -->
>
> - **See also**(UD):
>     - @[[#体系结构设计一般过程:]]
>     - @[[#提纲对应:]]

### 详细设计

#### 详细设计基础

*软件详细设计*：

- 任务 @[[#详细设计的任务与产物:]]
- 过程 @[[#详细设计的过程:]]
- 与概要设计的对比 @[XY-QWZ-PPT, p.698](attachment/XY-QWZ-PPT.pdf#page=698)
- 定位 @[XY-QWZ-PPT, p.701](attachment/XY-QWZ-PPT.pdf#page=701)
- 要求、原则 @[XY-QWZ-PPT, p.704](attachment/XY-QWZ-PPT.pdf#page=704)

###### 详细设计的过程:

> **摘录**(图像): @[XY-QWZ-PPT, p.702](attachment/XY-QWZ-PPT.pdf#page=702)

<img src="attachment/31caa75f4e800e2c2aea77732357af4a.png" width="551" alt="">

1. **用例设计**：把分析类精化为设计类，用交互图(通信图或时序图)表达用例实现方案。@[[#分析类精化为设计类:]] @[XY-QWZ-PPT, p.726-731](attachment/XY-QWZ-PPT.pdf#page=726)
2. **类设计**：确定可见范围、类间关系、属性、方法及实现算法。@[[#类的设计原则:]] @[[#设计类的属性与方法:]]
3. **数据设计**：把需长期保存的对象映射到存储结构，设计访问操作。@[[#持久数据与访问操作:]] @[XY-QWZ-PPT, p.787](attachment/XY-QWZ-PPT.pdf#page=787)
4. **子系统与构件设计**：依据接口分配内部职责，核对协作能否完成服务。@[[#子系统与构件的内部设计:]] @[XY-QWZ-PPT, p.800-803](attachment/XY-QWZ-PPT.pdf#page=800)

> __*Back to*__... <!-- omn@backlinks:v2:d3527b04ebd73527 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#软件设计的过程:]]

###### 详细设计的任务与产物:

> **Ref**: @[XY-QWZ-PPT, p.699-705](attachment/XY-QWZ-PPT.pdf#page=699)

**输入**是需求、体系结构和界面设计。详细设计把已约定的接口和职责落实到可以编码的程度。每项需求都应找到实现它的设计元素。

- **用例设计**明确哪些对象协作完成一次业务。@[[#分析类精化为设计类]]
- **类设计**落实属性、操作及其算法。@[[#设计类的属性与方法:]]
- **数据设计**明确哪些数据持久保存、怎样存取。@[[#持久数据与访问操作:]]
- **子系统与构件设计**展开内部元素，检查它们能否协同提供对外承诺的服务。@[[#子系统与构件的内部设计:]]

四项活动可以迭代。**输出**包括详细设计模型和软件详细设计规格说明书。@[XY-QWZ-PPT, p.702](attachment/XY-QWZ-PPT.pdf#page=702) @[XY-QWZ-PPT, p.819](attachment/XY-QWZ-PPT.pdf#page=819)

###### 详细设计的 UML 选图:

> **前置**: 
> 
> - @[[#UML 包图、构件图与部署图:]]
> - @[[#UML 活动图]]

> **Ref**: @[XY-QWZ-PPT, p.706](attachment/XY-QWZ-PPT.pdf#page=706) @[XY-QWZ-PPT, p.749](attachment/XY-QWZ-PPT.pdf#page=749) @[XY-QWZ-PPT, p.778-782](attachment/XY-QWZ-PPT.pdf#page=778)

- **用例图**从外部角色的视角界定功能，是设计用例实现方案的输入。@[XY-QWZ-PPT, p.409](attachment/XY-QWZ-PPT.pdf#page=409) @[XY-QWZ-PPT, p.721-723](attachment/XY-QWZ-PPT.pdf#page=721)
- 要说明**静态结构**，用**设计类图**画属性、操作、接口及类间关系。要说明某一时刻具体有哪些实例、怎样连接，可以用**对象图**。
- 要说明**对象协作**，用**顺序图**看消息先后、参数和返回，用**通信图**看哪些对象通过哪些连接协作。@[XY-QWZ-PPT, p.445-449](attachment/XY-QWZ-PPT.pdf#page=445) @[XY-QWZ-PPT, p.727](attachment/XY-QWZ-PPT.pdf#page=727)
- 要说明**操作怎样执行**，用**活动图**画工作流、分支、并发或某个方法的算法。要说明**同一对象如何随事件改变**，用**状态图**画状态和迁移。@[XY-QWZ-PPT, p.707-710](attachment/XY-QWZ-PPT.pdf#page=707) @[XY-QWZ-PPT, p.778-782](attachment/XY-QWZ-PPT.pdf#page=778)
- 抽象层次取决于题目。体系结构用包图、构件图组织整个系统，用部署图说明工件放在哪些节点。详细设计也能用包图或构件图展开**某个子系统内部**，再用类图和行为图落实到代码。@[XY-QWZ-PPT, p.622](attachment/XY-QWZ-PPT.pdf#page=622) @[XY-QWZ-PPT, p.800-803](attachment/XY-QWZ-PPT.pdf#page=800) @[XY-QWZ-PPT, p.819](attachment/XY-QWZ-PPT.pdf#page=819)

<u>例题</u>:

- 按任务和抽象层次选择 UML 图 @[[#T7-13:]]
- 从类结构、对象协作、算法和状态选图 @[[#T10-3:]]

> __*Back to*__... <!-- omn@backlinks:v2:4deacff2f8c06cea -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

#### 详细设计的活动

> **另见**: 下面一段中的例子 @[XY-QWZ-PPT, p.738](attachment/XY-QWZ-PPT.pdf#page=738)

详细设计面向软件实现，主要就是把需求分析的产出全部细化并写成和系统中**在需求层面看不到的元素**交互的形式，比如时序图中 `query()` 这一消息被一个 `<<entity>>` 类对象接到后可能被细化成要发送消息给**像数据库这样的基础设施的对象**再干啥啥的才给你返回消息，而貌似作业里没有过多涉及具体的工程实施，到分析需求的产出那一步的笼统的图就没了（最多就是描述一个需求让你画活动图），所以可能不会考这么细，也不好考其实(要是没规定发挥空间太大，要是规定了那还考啥

详细设计主要基于以下产物：

- [[#获取软件需求|用例模型]]（**用例图**）
- [[#用例的交互模型 - 消息传递:|用例交互模型]]（**时序图**）
- 体系结构设计的输出，主要是[[#精化软件体系结构:]]中产出的确定了**设计元素接口**的[[#分析和建立分析类模型:|分析类模型]]（**类图**）
- 还有体系结构设计规定的用户界面等

继续细化，得到可以直接编码实现的模型和设计文档

##### 用例设计

*用例设计的任务*：

> **摘录**(图像): @[XY-QWZ-PPT, p.723](attachment/XY-QWZ-PPT.pdf#page=723)

<img src="attachment/0379d9b141866fa374199d651a2b1c88.png" width="579" alt="">

*用例设计的过程*：

<img src="attachment/79dffbc7d874b825b5ab7ceb3e9a9404.png" width="453" alt="">

###### 分析类精化为设计类:

> **前置**:
> 
> - @[[#获取软件需求]]
> - @[[#用例的交互模型 - 消息传递:]]
> - @[[#分析和建立分析类模型:]]
> - @[[#精化软件体系结构:]]

> **Ref**: @[XY-QWZ-PPT, p.721-727](attachment/XY-QWZ-PPT.pdf#page=721)

设计具体的每一个**用例的软件实现方案**:

1. 从需求用例、交互图和分析类出发，引入体系结构与界面设计中已确定的元素，给每个参与者分配实现职责。
2. 一项分析职责可以落成**一个对象的一项操作**、**一个对象的多项操作**，也可以由**多个对象协作**。用消息写清交接点。@[XY-QWZ-PPT, p.729-731](attachment/XY-QWZ-PPT.pdf#page=729)
3. 画用例实现顺序图，再导出设计类图。合并重复职责，检查一个用例的设计能否与其他用例共用相同的类和接口。@[XY-QWZ-PPT, p.742-744](attachment/XY-QWZ-PPT.pdf#page=742) @[XY-QWZ-PPT, p.748-750](attachment/XY-QWZ-PPT.pdf#page=748)

<u>示例</u>: 对照“查询车次”和“购买车票”在分析、设计两个阶段的模型。@[XY-QWZ-PPT, p.738-741](attachment/XY-QWZ-PPT.pdf#page=738)

<u>例题</u>: **分析类的特点**（拓展）；与设计类的分工和区别（理解） @[[#T6-9:]]

> __*Back to*__... <!-- omn@backlinks:v2:da57be1cf73ad6d3 -->
>
> - **See also**(UD):
>     - @[[#详细设计的过程:]]
>     - @[[#详细设计的任务与产物:]]
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 用例实现的顺序图:

> **前置**: @[[#UML 时序图:]]

把角色、界面和参与实现的对象横向排开，自上而下画消息。调用写明操作、参数，**返回消息**用虚线指回调用方，标结果 @[XY-QWZ-PPT, p.727](attachment/XY-QWZ-PPT.pdf#page=727) @[XY-QWZ-PPT, p.733](attachment/XY-QWZ-PPT.pdf#page=733)

> **摘录**(图像): @[XY-QWZ-PPT, p.733](attachment/XY-QWZ-PPT.pdf#page=733)

<img src="attachment/2fdb4d82482fc3e0489914b64863a373.png" width="650" alt="">

<u>例题</u>:

- 收银的创建、商品循环和返回消息 @[[#P(4)-2:]]
- 教师开课的查重与创建分支 @[[#P(4)-3:]]

> __*Back to*__... <!-- omn@backlinks:v2:6a68d4adac48f2cb -->
>
> - **Further reading**: @[[#用例、顺序图与设计类图的一致性:]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

###### 用例、顺序图与设计类图的一致性:

> **前置**:
> 
> - @[[#UML 用例图:]]
> - @[[#用例实现的顺序图]]

> **Ref**: @[XY-QWZ-PPT, p.744](attachment/XY-QWZ-PPT.pdf#page=744)

先用**用例图**确定角色看得见的目标，再用**顺序图**落实实现该目标所需的消息。最后检查**类图**中每个接收对象都有对应的类，接收类有能处理该消息的操作，长期保存的对象关系也有表示。临时传入一个参数只能说明发生了使用。@[XY-QWZ-PPT, p.409-413](attachment/XY-QWZ-PPT.pdf#page=409) @[XY-QWZ-PPT, p.744](attachment/XY-QWZ-PPT.pdf#page=744) @[XY-QWZ-PPT, p.813](attachment/XY-QWZ-PPT.pdf#page=813)

<u>例题</u>:

- 图书借还的角色、用例及包含与扩展关系 @[[#P(3)-1:]] @[XY-QWZ-PPT, p.417-418](attachment/XY-QWZ-PPT.pdf#page=417)
- 新闻系统的用户与管理员用例 @[[#P(3)-2:]]
- 教务用例、课程成绩模型与跨图核对 @[[#P(4)-3:]]

> __*Back to*__... <!-- omn@backlinks:v2:2023adbfb0e93886 -->
>
> - **See also**(UD): @[[#UML 多视点建模及图表分类:]]

##### 类设计

###### 设计类的关系与多重性:

> **前置**: @[[#UML 类图 - 关系的画法:]]

> **Ref**: @[XY-QWZ-PPT, p.761-765](attachment/XY-QWZ-PPT.pdf#page=761)

- **关联**表示较稳定的业务联系。**依赖**表示一方在实现中用到了另一方，例如一个方法接收另一类对象作为参数。改动被依赖方的接口可能影响调用者。@[XY-QWZ-PPT, p.459](attachment/XY-QWZ-PPT.pdf#page=459) @[XY-QWZ-PPT, p.461](attachment/XY-QWZ-PPT.pdf#page=461) @[XY-QWZ-PPT, p.777](attachment/XY-QWZ-PPT.pdf#page=777)
- **聚合**与**组合**都是整体与部分关系，菱形画在整体端。空心菱形表示共享聚合，部分可独立存在。实心菱形表示组合，部分至多属于一个组合整体，仍归整体拥有的部分随整体销毁。@[XY-QWZ-PPT, p.460](attachment/XY-QWZ-PPT.pdf#page=460)
- **泛化(继承)** 连接子类型与父类型，用实线空心三角指向父类型。**实现**连接实现类与它兑现的接口，用虚线空心三角指向接口。二者都指向抽象端，前者强调分类和继承，后者强调接口契约。@[XY-QWZ-PPT, p.462-464](attachment/XY-QWZ-PPT.pdf#page=462)
- **多重性**标在它所计数的一端。例如 `教师 "1" -- "0..*" 课程`，从一名教师看有零到多门课程，从一门课程看恰有一名教师。@[XY-QWZ-PPT, p.459](attachment/XY-QWZ-PPT.pdf#page=459) @[XY-QWZ-PPT, p.762](attachment/XY-QWZ-PPT.pdf#page=762)

<u>例题</u>:

- 六种关系的语义 @[[#T10-12:]]
- 助教的泛化、关联和两端数量 @[[#P(4)-1:]]

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 类的设计原则:

> **Ref**: @[XY-QWZ-PPT, p.758](attachment/XY-QWZ-PPT.pdf#page=758) @[XY-QWZ-PPT, p.781](attachment/XY-QWZ-PPT.pdf#page=781)

**准确、详细、一致**。类的职责和可见范围要清楚，属性、方法及类间关系要能落实到代码。用高内聚、低耦合决定何时拆类，用信息隐藏控制哪些成员对外公开。这样能缩小改动影响，也便于独立测试。@[XY-QWZ-PPT, p.568-573](attachment/XY-QWZ-PPT.pdf#page=568) @[XY-QWZ-PPT, p.757-760](attachment/XY-QWZ-PPT.pdf#page=757)

*作业补充（常见面向对象原则）*：

- **单一职责**让一项业务变化有明确的修改位置。**开闭原则**借助稳定接口和新实现扩展功能。**里氏替换**要求子类型遵守父类型已承诺的行为，调用者才可安全替换它。
- **依赖倒置**让高层策略和具体实现共同依赖抽象。**接口隔离**让调用者只依赖所需操作。**最少知识原则**限制对象对其他对象内部结构的了解，避免跨多层取数据。

*落到代码*：把结算逻辑依赖的打印服务声明为接口。换打印机时新增实现，测试结算时可换成记录输入的测试对象，两处都沿用同一份接口约定。

<u>例题</u>:

- 用打印服务说明封装与接口的作用 @[[#T2-10:]]
- 设计原则怎样落实到代码 @[[#T10-5:]]

> __*Back to*__... <!-- omn@backlinks:v2:4a50d64a8c72e1df -->
>
> - **See also**(UD):
>     - @[[#详细设计的过程:]]
>     - @[[#提纲对应:]]

###### 设计类的属性与方法:

> **To**: @[XY-QWZ-PPT, p.753-759](attachment/XY-QWZ-PPT.pdf#page=753)

- **属性**用业务名词命名，标类型、可见性和必要的初值。对外公开的范围尽量小。一对多的关系落实到代码时，常需要保存一个对象引用集合。@[XY-QWZ-PPT, p.767-769](attachment/XY-QWZ-PPT.pdf#page=767)
- **方法**要写清名称、可见范围、参数及类型、返回类型、前后条件。复杂算法可配活动图，对生命周期复杂的对象配状态图。@[XY-QWZ-PPT, p.772-774](attachment/XY-QWZ-PPT.pdf#page=772) @[XY-QWZ-PPT, p.778-782](attachment/XY-QWZ-PPT.pdf#page=778)
- 复核时从顺序图挑一条消息，在接收类上找同名操作，再核对参数、返回和可见性。找不到时，类图或交互图还要补。@[XY-QWZ-PPT, p.744](attachment/XY-QWZ-PPT.pdf#page=744)

> __*Back to*__... <!-- omn@backlinks:v2:ee19368bf78d131a -->
>
> - **See also**(UD):
>     - @[[#详细设计的过程:]]
>     - @[[#详细设计的任务与产物:]]
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]
>     - @[[#UML 活动图:]]

##### 数据设计

###### 持久数据与访问操作:

> **To**: @[XY-QWZ-PPT, p.784-789](attachment/XY-QWZ-PPT.pdf#page=784)

1. 从用例找出跨会话仍需保存的数据，确定对象、属性和关系。临时计算值可留在内存中。@[XY-QWZ-PPT, p.784](attachment/XY-QWZ-PPT.pdf#page=784) @[XY-QWZ-PPT, p.790](attachment/XY-QWZ-PPT.pdf#page=790)
2. 选择文件或数据库。映射到关系数据库时，类通常对应表，对象对应记录，属性对应字段，用主键识别记录、外键表达关联。@[XY-QWZ-PPT, p.785](attachment/XY-QWZ-PPT.pdf#page=785) @[XY-QWZ-PPT, p.791-792](attachment/XY-QWZ-PPT.pdf#page=791)
3. 设计写入、查询、更新、删除及完整性验证，再按正确性、一致性、时空效率和扩展需求检查。**输出**可以是数据类图和数据操作活动图。@[XY-QWZ-PPT, p.794-797](attachment/XY-QWZ-PPT.pdf#page=794)

<u>示例</u>: 航空公司、银行的统计记录如何通过键和结算记录关联。@[XY-QWZ-PPT, p.788](attachment/XY-QWZ-PPT.pdf#page=788)

> __*Back to*__... <!-- omn@backlinks:v2:ee19368bf78d131a -->
>
> - **See also**(UD):
>     - @[[#详细设计的过程:]]
>     - @[[#详细设计的任务与产物:]]
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]
>     - @[[#UML 活动图:]]

##### 子系统设计

###### 子系统与构件的内部设计:

> **To**: @[XY-QWZ-PPT, p.799-806](attachment/XY-QWZ-PPT.pdf#page=799)

从子系统或构件的**对外接口**出发，把每项服务分给内部元素。子系统可以包含更小的子系统、构件和类，构件也可以由子构件和类实现。

1. 用顺序图描述内部对象如何协作兑现接口，可以让已有构件或服务承担一部分职责。@[XY-QWZ-PPT, p.807-809](attachment/XY-QWZ-PPT.pdf#page=807)
2. 从交互导出内部设计类图，区分边界内的元素和调用它的外部元素。有明显的状态或并发流程时，再补状态图或活动图。@[XY-QWZ-PPT, p.812-816](attachment/XY-QWZ-PPT.pdf#page=812)
3. 逐项检查服务是否覆盖、接口是否恰当、图和说明是否一致。@[XY-QWZ-PPT, p.817](attachment/XY-QWZ-PPT.pdf#page=817)

<u>示例</u>: RobotController 的内部协作及由此得到的设计类图。@[XY-QWZ-PPT, p.810-814](attachment/XY-QWZ-PPT.pdf#page=810)

> __*Back to*__... <!-- omn@backlinks:v2:ee19368bf78d131a -->
>
> - **See also**(UD):
>     - @[[#详细设计的过程:]]
>     - @[[#详细设计的任务与产物:]]
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]
>     - @[[#UML 活动图:]]

##### 详细设计评审

###### 详细设计的整合与评审:

> **Ref**: @[XY-QWZ-PPT, p.819-826](attachment/XY-QWZ-PPT.pdf#page=819)

- **整合**把架构、界面、用例、类、子系统和数据模型汇入设计规格说明书。**验证**沿需求追踪，检查正确性、充分性、可实施性以及各张图是否一致。@[XY-QWZ-PPT, p.820-822](attachment/XY-QWZ-PPT.pdf#page=820)
- **谁来看**。客户与需求人员核对需求，程序员检查能否据此编码，测试人员看能否导出测试。设计人员修订，质量保证和配置管理人员分别检查质量、管理版本。@[XY-QWZ-PPT, p.823](attachment/XY-QWZ-PPT.pdf#page=823)
- **怎样收尾**。阅读和汇报设计，记录问题，共同确认修改结果，再纳入配置。重点核对文档规范、需求覆盖、图文一致性和质量属性。@[XY-QWZ-PPT, p.824-826](attachment/XY-QWZ-PPT.pdf#page=824)

### 软件设计的输出和评审

###### 软件设计制品与变更管理:

- **设计模型**从不同视角刻画结构和行为。**设计规格说明书**记录目标、约束、接口及具体方案，让读者能结合图和文字理解设计决定。@[XY-QWZ-PPT, p.592-593](attachment/XY-QWZ-PPT.pdf#page=592)
- 建模工具维护图，配置管理工具保存模型和文档的版本。需求一变，先沿追踪关系找受影响的设计元素，再同步改图和说明。@[XY-QWZ-PPT, p.589](attachment/XY-QWZ-PPT.pdf#page=589) @[XY-QWZ-PPT, p.596](attachment/XY-QWZ-PPT.pdf#page=596)
- 评审要找出需求遗漏、相互冲突的模型和妨碍编码的细节缺口。评审通过的版本纳入**基线**，以后能查到改了什么、为什么改。@[XY-QWZ-PPT, p.594-596](attachment/XY-QWZ-PPT.pdf#page=594)

---

## 第六章 软件测试

*概念*：

- **软件测试基础**
	- **软件测试**(概念)
		- 定义 @[XY-QWZ-PPT, p.880](attachment/XY-QWZ-PPT.pdf#page=880) @[XY-QWZ-PPT, p.897](attachment/XY-QWZ-PPT.pdf#page=897)
		- 原理 @[XY-QWZ-PPT, p.883](attachment/XY-QWZ-PPT.pdf#page=883)
		- 任务 @[XY-QWZ-PPT, p.887](attachment/XY-QWZ-PPT.pdf#page=887)
		- 目的 @[XY-QWZ-PPT, p.889](attachment/XY-QWZ-PPT.pdf#page=889) @[XY-QWZ-PPT, p.903](attachment/XY-QWZ-PPT.pdf#page=903)
		- 原则 @[XY-QWZ-PPT, p.904](attachment/XY-QWZ-PPT.pdf#page=904)
		- 步骤 @[XY-QWZ-PPT, p.891](attachment/XY-QWZ-PPT.pdf#page=891)
			1. 明确待测试对象
			2. 设计测试用例
			3. 运行代码和测试用例
			4. 分析运行结果
	- **软件质量** @[[#软件质量的要素:]] @[XY-QWZ-PPT, p.876](attachment/XY-QWZ-PPT.pdf#page=876)
	- **软件质量保障**  @[[#软件缺陷与质量保证:]]
	  SQA
	- **测试用例** @[XY-QWZ-PPT, p.885](attachment/XY-QWZ-PPT.pdf#page=885)
		- 输入数据
		- 前置条件
		- 执行步骤
		- 预期输出
	- 软件缺陷 @[XY-QWZ-PPT, p.898](attachment/XY-QWZ-PPT.pdf#page=898)
	- 验证 @[XY-QWZ-PPT, p.899](attachment/XY-QWZ-PPT.pdf#page=899)
	- 确认 @[XY-QWZ-PPT, p.899](attachment/XY-QWZ-PPT.pdf#page=899)
	- 软件调试 @[XY-QWZ-PPT, p.901](attachment/XY-QWZ-PPT.pdf#page=901)
	- <u>主要测试方法</u>: @[XY-QWZ-PPT, p.905](attachment/XY-QWZ-PPT.pdf#page=905)
		- 白盒测试(概念) @[XY-QWZ-PPT, p.907-908](attachment/XY-QWZ-PPT.pdf#page=907) @[[#白盒测试]]  
		  结构测试  
		  逻辑驱动测试
		- 黑盒测试(概念) @[XY-QWZ-PPT, p.933](attachment/XY-QWZ-PPT.pdf#page=933) @[[#黑盒测试]]
		- 灰盒测试
- **[[#白盒测试]]**
	- 逻辑覆盖 @[[#逻辑覆盖概念区分:]]
		- **语句覆盖** @[XY-QWZ-PPT, p.916](attachment/XY-QWZ-PPT.pdf#page=916)
		- **分支覆盖** @[XY-QWZ-PPT, p.918](attachment/XY-QWZ-PPT.pdf#page=918)  
		  判定覆盖
		- **条件覆盖** @[XY-QWZ-PPT, p.919](attachment/XY-QWZ-PPT.pdf#page=919)
		- **条件组合覆盖** @[XY-QWZ-PPT, p.920](attachment/XY-QWZ-PPT.pdf#page=920)
	- 控制流图覆盖测试
		- 控制流图覆盖测试(概念) @[XY-QWZ-PPT, p.922](attachment/XY-QWZ-PPT.pdf#page=922)
		- 单条件嵌套 @[XY-QWZ-PPT, p.923](attachment/XY-QWZ-PPT.pdf#page=923)
		- 节点覆盖 @[XY-QWZ-PPT, p.924](attachment/XY-QWZ-PPT.pdf#page=924)
		- 边覆盖 @[XY-QWZ-PPT, p.924](attachment/XY-QWZ-PPT.pdf#page=924)
		- 路径覆盖测试 @[XY-QWZ-PPT, p.925](attachment/XY-QWZ-PPT.pdf#page=925)
		- **基本路径测试** @[[#基本路径测试]] @[XY-QWZ-PPT, p.926](attachment/XY-QWZ-PPT.pdf#page=926)
		- **环路复杂度** $V(G)=E-N+2$ @[XY-QWZ-PPT, p.927](attachment/XY-QWZ-PPT.pdf#page=927)  
		  环形复杂度
		- 独立路径 @[XY-QWZ-PPT, p.927](attachment/XY-QWZ-PPT.pdf#page=927)
- **[[#黑盒测试]]**
	- **等价类划分** @[[#黑盒测试的等价类划分:]]
	- **边界值分析** @[[#黑盒测试的边界值分析:]]
- **测试策略**
	- 测试策略(概念) @[XY-QWZ-PPT, p.957](attachment/XY-QWZ-PPT.pdf#page=957)
		- 基本步骤 @[XY-QWZ-PPT, p.965](attachment/XY-QWZ-PPT.pdf#page=965)
	- **V 模型** @[[#V 模型与测试级别:]]
	- <u>测试种类</u>
		- 回归测试 @[XY-QWZ-PPT, p.960](attachment/XY-QWZ-PPT.pdf#page=960)
		- 自动化测试 @[XY-QWZ-PPT, p.962](attachment/XY-QWZ-PPT.pdf#page=962)
		- 单元测试 @[XY-QWZ-PPT, p.967](attachment/XY-QWZ-PPT.pdf#page=967)
		- 集成测试 @[XY-QWZ-PPT, p.978](attachment/XY-QWZ-PPT.pdf#page=978)
			- 驱动
			- 桩
		- 冒烟测试 @[XY-QWZ-PPT, p.985](attachment/XY-QWZ-PPT.pdf#page=985)
		- 系统测试 @[XY-QWZ-PPT, p.987](attachment/XY-QWZ-PPT.pdf#page=987) @[XY-QWZ-PPT, p.989](attachment/XY-QWZ-PPT.pdf#page=989)
			- 压力测试 @[XY-QWZ-PPT, p.992](attachment/XY-QWZ-PPT.pdf#page=992)
			- 性能测试 @[XY-QWZ-PPT, p.991](attachment/XY-QWZ-PPT.pdf#page=991)
			- 功能测试 @[XY-QWZ-PPT, p.990](attachment/XY-QWZ-PPT.pdf#page=990)
			- 恢复测试 @[XY-QWZ-PPT, p.993](attachment/XY-QWZ-PPT.pdf#page=993)
			- 安全测试 @[XY-QWZ-PPT, p.994](attachment/XY-QWZ-PPT.pdf#page=994)
			- ...
		- 验收测试 @[XY-QWZ-PPT, p.995](attachment/XY-QWZ-PPT.pdf#page=995)
			- $\alpha$ 测试 @[XY-QWZ-PPT, p.1000](attachment/XY-QWZ-PPT.pdf#page=1000)
			- $\beta$ 测试 @[XY-QWZ-PPT, p.1001](attachment/XY-QWZ-PPT.pdf#page=1001)
	- 测试级别 @[[#V 模型与测试级别:]]

###### 软件测试名词分类辨析:

*分类*：

一个具体的“测试”可以从以下几个方面来归类，四个维度是相互独立的，同一个具体的"测试"可以同时属于多个分类：

- **测试方法**（按照对程序内部实现的了解程度分类）：
	- 白盒测试
	- 黑盒测试
	- 灰盒测试
- **测试级别**（按照测试对象和范围分类）：
	- 单元测试
	- 集成测试
	- 系统测试
	- 验收测试
- **测试类型**（按照测试目的分类）：
	- 回归测试
	- 冒烟测试
- **测试执行方式**（按照测试执行手段分类）：
	- 手动测试
	- 自动化测试

课程中其他测试比如“压力测试”、“恢复测试”、“$\alpha$ 测试” 均为系统测试或验收测试下的细分小类

*联系*：

- **自动化测试-回归测试**: 因为每次改动都要重新手工测太麻烦，一般会直接写嗯本在每次改动后重新跑一遍就行 @[XY-QWZ-PPT, p.963](attachment/XY-QWZ-PPT.pdf#page=963)
- **单元测试-白盒测试** @[XY-QWZ-PPT, p.975](attachment/XY-QWZ-PPT.pdf#page=975)
- **系统测试-黑盒测试** 系统测试及验收测试的测试级别较高，常不关心内部实现 @[XY-QWZ-PPT, p.987](attachment/XY-QWZ-PPT.pdf#page=987)

<u>示例</u>:

> 开发者修改了计算折扣的函数后，使用 `pytest` 自动执行该函数的单元测试，通过覆盖其内部条件分支并检查输出结果，确认修改没有破坏原有功能。

这是一个“**自动化白盒回归单元测试**”:

- "自动化"：用 `pytest` 而不是手动测试
- "白盒"：使用了**分支覆盖**技术，说明他了解内部逻辑
- "回归"：目的是“修改了......确认修改**没有破坏原有功能**”
- "单元测试"：在一个**函数（模块）层面**进行的测试，测试级别低

###### 逻辑覆盖概念区分:

<u>示例</u>:

假设有以下伪代码:

```c
if (A && B)
    S1;
S2;
```

其中 `A`、`B` 是两个**基本条件**，`A && B` 是一个**判定**。

| 测试用例 | A   | B   | 判定结果 | 执行语句  |
| ---- | --- | --- | ---- | ----- |
| T1   | 真   | 真   | 真    | S1、S2 |
| T2   | 真   | 假   | 假    | S2    |
| T3   | 假   | 真   | 假    | S2    |
| T4   | 假   | 假   | 假    | S2    |

- **语句覆盖**：T1 即可（覆盖 S1、S2）
- **分支覆盖**：T1、T2 即可。虽然 A 始终为真，但**整个判定**已经取遍真假（覆盖这整个判定的两个分支）
- **条件覆盖**：T2、T3 即可。虽然整个判定始终为假，但 A、B **各自**都取遍了真假（覆盖各个判定的分支）
- **条件组合覆盖**：T1、T2、T3、T4 全部需要（覆盖各个判定的真值组合）

因此，需要注意**分支覆盖与条件覆盖互不包含**。

*讲解释*：

> **Ref**: @[XY-QWZ-PPT, p.910](attachment/XY-QWZ-PPT.pdf#page=910)

- **语句覆盖**：**每个语句**都至少执行一次，条件判断的结果无直接影响
- **分支覆盖**：语句覆盖的范围基础上**每个判断语句这一整体**的"是/否"都被覆盖
  > e.g. `if ( A && B)` 中 `A && B` 算作一个整体
- **条件覆盖**：语句覆盖的范围基础上**每个基本判断语句**的"是/否"都被覆盖
  > e.g. `if ( A && B)` 中 `A` 和 `B` 都算作一个基本判断语句
- **条件组合覆盖**：每个基本判断语句的所有可能的条件取值组合至少执行一次（列真值表）

*覆盖的强度关系*：

```ascii
     条件组合覆盖
     ↙        ↘
分支覆盖      条件覆盖
    ↓
语句覆盖
```

<u>示例</u>:

> **To**: @[XY-QWZ-PPT, p.911](attachment/XY-QWZ-PPT.pdf#page=911)

> __*Back to*__... <!-- omn@backlinks:v2:4ed19295f8dc1e3a -->
>
> - **See also**(UD): @[[#知识点索引:]]

###### 软件缺陷与质量保证:

- **缺陷**可以起于需求遗漏、设计错误或编码错误。执行经过相关逻辑并满足触发条件时，缺陷可能表现为用户看得见的**失效**。@[XY-QWZ-PPT, p.867-873](attachment/XY-QWZ-PPT.pdf#page=867)
- **软件质量**既看功能、性能是否满足要求，也看可维护性、易用性等属性和约定的开发标准。**质量保证** 贯穿开发过程，通过评审、监督和审计取得符合要求的证据。@[XY-QWZ-PPT, p.876-879](attachment/XY-QWZ-PPT.pdf#page=876)
- **动态测试**让程序处理选定输入，观察结果。未发现差异，只能说明本次用例下的行为符合预期。缺陷会聚集，反复使用相同用例也可能漏掉新的错误。@[XY-QWZ-PPT, p.880](attachment/XY-QWZ-PPT.pdf#page=880) @[XY-QWZ-PPT, p.889-890](attachment/XY-QWZ-PPT.pdf#page=889) @[XY-QWZ-PPT, p.903-904](attachment/XY-QWZ-PPT.pdf#page=903)

> __*Back to*__... <!-- omn@backlinks:v2:b3c5572931821484 -->
>
> - **See also**: @[[#软件质量的要素:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 验证、确认与调试:

- **验证**检查阶段产物是否按规格实现。
- **确认**从预期用途和用户需要出发，检查交付的软件能否解决要解决的问题。@[XY-QWZ-PPT, p.899](attachment/XY-QWZ-PPT.pdf#page=899) @[XY-QWZ-PPT, p.903](attachment/XY-QWZ-PPT.pdf#page=903)
- **测试**通过运行发现偏差，**调试**则定位原因、修改实现。修复后重新运行触发问题的用例，并检查可能受影响的其他功能。@[XY-QWZ-PPT, p.901](attachment/XY-QWZ-PPT.pdf#page=901) @[XY-QWZ-PPT, p.960-961](attachment/XY-QWZ-PPT.pdf#page=960)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 黑盒、白盒与灰盒测试:

> **Ref**: @[XY-QWZ-PPT, p.905-909](attachment/XY-QWZ-PPT.pdf#page=905) @[XY-QWZ-PPT, p.933-935](attachment/XY-QWZ-PPT.pdf#page=933)

- **白盒测试**依据内部结构选数据，考察语句、分支、基本条件和路径执行到哪些地方。循环与选择叠加后，穷举全部路径往往不可行。
- **黑盒测试**依据需求、输入和可观察的输出来判断功能，常用等价类和边界值选代表数据。可检查功能遗漏、接口、初始化和结束行为。
- **灰盒测试**从外部操作被测软件，同时借助部分内部接口或状态信息选取用例、解释结果，常见于集成测试。

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 程序流程图与 CFG:

> **前置**: @[[#程序流程图]]

> **Ref**: @[XY-QWZ-PPT, p.921-924](attachment/XY-QWZ-PPT.pdf#page=921)

*从流程到图*：流程图在处理框中写动作，在菱形中写判断。控制流图（CFG）把无分支的连续语句合为一个**结点**，用有向**边**表示接下来可能执行的结点。复合判定按实际求值顺序拆开，保留短路、汇合和循环回边。

> **摘录**(图像): @[XY-QWZ-PPT, p.923](attachment/XY-QWZ-PPT.pdf#page=923)

<img src="attachment/ffaa8e4483fc2e6900c920b19c4753c7.png" width="510" alt="">

*题设应用（三数取最大值）*：开始 → 输入 $a,b,c$，令 `max=a` → 若 `b>max` 则更新 `max=b` → 两支汇合后判断 `c>max`，为真则更新 `max=c` → 输出 `max`，结束。第二次比较使用前一次更新后的值。流程图符号见 @[XY-QWZ-PPT, p.713-718](attachment/XY-QWZ-PPT.pdf#page=713)。

*题设应用（数组求和）*：按作业区图号，1 初始化，2 判断循环，3 检查 `x>minVal`，4 检查 `x<maxVal`，5 累加，6 推进下标并回到 2。2 退出后到 7 判断 `sum>targetSum`，分别到 8 或 9 打印，再到 10 返回。3 为假时直接到 6，跳过 4。

<u>例题</u>:

- 三数取最大值的流程图 @[[#Asgn. (5) 应用题 1#（1）程序流程图:|应用题 1（1）]]
- 按短路规则展开数组筛选的控制流 @[[#Asgn. (5) 应用题 3#（1）控制流图:|应用题 3（1）]]

> __*Back to*__... <!-- omn@backlinks:v2:5c436bcbeeff2367 -->
>
> - **See also**(UD):
>     - @[[#白盒测试的逻辑覆盖:]]
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]
	
#### 白盒测试

###### 白盒测试的逻辑覆盖:

> **To**: @[XY-QWZ-PPT, p.910](attachment/XY-QWZ-PPT.pdf#page=910) @[XY-QWZ-PPT, p.916-920](attachment/XY-QWZ-PPT.pdf#page=916)

- **语句覆盖**要求每条可执行语句至少运行一次。一次顺利走通的执行仍可能漏掉相反的分支。
- **分支覆盖（判定覆盖）**要求每个判定的真、假出口都走过。**条件覆盖**要求判定内每个基本条件在实际求值时都取到真和假。多个条件合成一个判定时，两种要求检查的对象不同。
- **条件组合覆盖**检查同一判定中基本条件的可行取值组合。对短路表达式，还要记录实际执行了哪些比较。

*题设应用（三数取最大值）*：按 @[[#程序流程图与 CFG]] 的算法，令 $D_1$ 为 `b>max`、$D_2$ 为 `c>max`。

| 用例 | $(a,b,c)$ | $D_1$ | $D_2$ | 预期最大值 |
| --- | --- | --- | --- | ---: |
| T1 | (1,2,3) | 真 | 真 | 3 |
| T2 | (1,3,2) | 真 | 假 | 3 |
| T3 | (2,1,3) | 假 | 真 | 3 |
| T4 | (3,2,1) | 假 | 假 | 3 |

T1 会执行两次更新，已满足语句覆盖。T1 和 T4 让两个判定分别取过真、假，也满足本题的条件覆盖，因为每个判定都只有一个基本条件。

<u>例题</u>:

- 三数取最大值的语句覆盖 @[[#Asgn. (5) 应用题 1#（2）语句覆盖:|应用题 1（2）]]
- 三数取最大值的分支覆盖 @[[#Asgn. (5) 应用题 1#（3）分支覆盖:|应用题 1（3）]]
- 三数取最大值的条件覆盖 @[[#Asgn. (5) 应用题 1#（4）条件覆盖:|应用题 1（4）]]

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 基本路径测试:

> **Ref**: @[XY-QWZ-PPT, p.924-931](attachment/XY-QWZ-PPT.pdf#page=924)
*基本路径的选法*：

1. *初始化*：画 CFG 并计算 **环路复杂度**
   $$V(G)=E-N+2$$
   ($E$ 是边数，$N$ 是结点数)
2. *循环*：先随便选一条**入口到出口**的路线，记为基准路径，再**回溯改变判定走向**，逐条引入此前未走过的边
3. 重复构造这样的路径**直到得到 $V(G)$ 条独立路径**时结束  
   （环路复杂度时确保程序中每个可执行语句至少执行一次所必需的测试用例数目的上界）

基本路径测试的结果会被用于设计测试用例 @[XY-QWZ-PPT, p.931](attachment/XY-QWZ-PPT.pdf#page=931)

<u>例题</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.930](attachment/XY-QWZ-PPT.pdf#page=930)

<img src="attachment/d7c1a89d5583a46a2f4ceacdd6a3672e.png" width="588" alt="">

<u>例题</u>:

- 三数取最大值的四条可行路径 @[[#Asgn. (5) 应用题 1#（5）路径覆盖:|应用题 1（5）]]
- 求和程序的环形复杂度与路径基 @[[#Asgn. (5) 应用题 3#（2）基本路径集合:|应用题 3（2）]]

> __*Back to*__... <!-- omn@backlinks:v2:caa77608d0400e0e -->
>
> - **Further reading**: @[[#从基本路径反推测试数据:]]
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 从基本路径反推测试数据:

> **前置**: @[[#基本路径测试]]

> **Ref**: @[XY-QWZ-PPT, p.928-931](attachment/XY-QWZ-PPT.pdf#page=928)

沿路径写出每次判断必须成立的条件，再选能同时满足它们的最短输入。**预期结果**要独立算出，包括返回值和可观察的输出。

*题设应用（数组求和）*：令 `minVal=0`、`maxVal=2`，只有严格位于两端之间的数才参与求和。末尾比较也是严格大于，恰好等于目标时走“未超过”分支。

| 路径 | arr | targetSum | 返回值 | 预期打印输出 |
| --- | --- | ---: | ---: | --- |
| P1 | `[]` | 0 | 0 | `Sum does not exceed target. Filtered sum:0` |
| P2 | `[]` | -1 | 0 | `Sum exceeds target! Filtered sum: 0` |
| P3 | `[0]` | 0 | 0 | `Sum does not exceed target. Filtered sum:0` |
| P4 | `[2]` | 0 | 0 | `Sum does not exceed target. Filtered sum:0` |
| P5 | `[1]` | 1 | 1 | `Sum does not exceed target. Filtered sum:1` |

<u>例题</u>: 数组尽量短的五组输入与打印结果 @[[#Asgn. (5) 应用题 3#（3）测试用例:|应用题 3（3）]]

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

#### 黑盒测试

###### 黑盒测试的等价类划分:

*划分*：

> **Ao**: @[XY-QWZ-PPT, p.937](attachment/XY-QWZ-PPT.pdf#page=937) @[XY-QWZ-PPT, p.943](attachment/XY-QWZ-PPT.pdf#page=943)

1. 按照链接中的划分原则将题述的规则表述为多组**有效等价类**和**无效等价类**，范围、枚举、格式、布尔条件都能成为划分依据。
2. 列表并给这些组编号
3. 设计测试用例：
	- *有效*：设计一个新的测试用例，**尽可能多地覆盖尚未被覆盖的有效等价类**，重复这一步， 直到所有的有效等价类都被覆盖为止
	- *无效*：设计一个新的测试用例，**仅覆盖一个尚未被覆盖的无效等价类**，重复这一步，直到所有的无效等价类都被覆盖为止

<u>示例</u>:

> **To**: @[XY-QWZ-PPT, p.944](attachment/XY-QWZ-PPT.pdf#page=944)

<u>例题</u>: 合同资格的年龄类与工龄类 @[[#Asgn. (5) 应用题 2#（1）等价类划分:|应用题 2（1）]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

###### 黑盒测试的边界值分析:

> **Ref**: @[XY-QWZ-PPT, p.948-954](attachment/XY-QWZ-PPT.pdf#page=948)

测试用例的取值范围常在一个数轴上表示，规定一个 *步长* （两个取值间的最小距离）和 *区间*（测试用例的合法范围），根据区间的类型不同，设计测试用例的规则也不同：

- **单侧边界**: 只规定合法输入的最小/最大值
- **区间范围**：规定一个合法输入区间

*单侧边界*: 

根据区间开闭选择测试用例：

- *开区间*：选择**边界点**、边界点**加一个步长**的点和边界点**减一个步长**的点
  > e.g. @[XY-QWZ-PPT, p.949](attachment/XY-QWZ-PPT.pdf#page=949)
- *闭区间*：选择**边界点**、向边界点范围**内移动一个步长**的点
  > e.g. @[XY-QWZ-PPT, p.950](attachment/XY-QWZ-PPT.pdf#page=950)

*区间范围*: @[XY-QWZ-PPT, p.951](attachment/XY-QWZ-PPT.pdf#page=951)

规定如下概念

- **上点**: 数轴上的端点
- **内点**: 一个区间内部的点
- **离点**: 紧邻上点的点，根据区间开闭决定
	- 在**闭端**取**区间外一侧**
	- 在**开端**取**区间内一侧**

然后测试用例设计为：

- 取**两端的上点**
- 取**两端的离点**
- 随便取一个**内点**

<u>示例</u>:

> **To**: 
> 
> - @[XY-QWZ-PPT, p.952](attachment/XY-QWZ-PPT.pdf#page=952)
> - @[XY-QWZ-PPT, p.953](attachment/XY-QWZ-PPT.pdf#page=953)
> - @[XY-QWZ-PPT, p.954](attachment/XY-QWZ-PPT.pdf#page=954)

<u>例题</u>: 合同资格的边界及预期输出 @[[#Asgn. (5) 应用题 2#（2）测试用例:|应用题 2（2）]]

> __*Back to*__... <!-- omn@backlinks:v2:c071c47006a76f8e -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]

### 软件测试策略

- 回归测试 @[XY-QWZ-PPT, p.960](attachment/XY-QWZ-PPT.pdf#page=960)
- 自动化测试 @[XY-QWZ-PPT, p.962](attachment/XY-QWZ-PPT.pdf#page=962)
- 单元测试 @[XY-QWZ-PPT, p.967](attachment/XY-QWZ-PPT.pdf#page=967)
- 集成测试 @[XY-QWZ-PPT, p.978](attachment/XY-QWZ-PPT.pdf#page=978)
- 系统测试 @[XY-QWZ-PPT, p.987](attachment/XY-QWZ-PPT.pdf#page=987)
- 验收测试 @[XY-QWZ-PPT, p.996](attachment/XY-QWZ-PPT.pdf#page=996)
	- $\alpha$ 测试 @[XY-QWZ-PPT, p.1000](attachment/XY-QWZ-PPT.pdf#page=1000) 
	- $\beta$ 测试

*基本步骤*：

> **摘录**(图像): @[XY-QWZ-PPT, p.965](attachment/XY-QWZ-PPT.pdf#page=965)

<img src="attachment/067ec3219e612af499612813cc1f2705.png" width="532" alt="">

###### V 模型与测试级别:

> **摘录**(图像): @[XY-QWZ-PPT, p.958-959](attachment/XY-QWZ-PPT.pdf#page=958)

<img src="attachment/77f6c0764e30ab4a868913827a67cba1.png" width="565" alt="">

- **单元测试**依据详细设计检查函数、类或模块。**集成测试**依据概要设计检查模块接口与协作。
- **系统测试**依据需求规格说明书检查整个系统。**验收测试**由用户或其代表按业务目标和约定标准判断能否接收。

*测试策略*：在资源约束下确定目标、级别、用例、环境和进度。准备阶段评审用例，执行阶段记录结果与问题，返工后安排复测和回归。@[XY-QWZ-PPT, p.957](attachment/XY-QWZ-PPT.pdf#page=957) @[XY-QWZ-PPT, p.964-965](attachment/XY-QWZ-PPT.pdf#page=964)

> __*Back to*__... <!-- omn@backlinks:v2:bcd798d9d4ef1518 -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#提纲对应:]]
>     - @[[#软件实现的过程:]]
>     - @[[#UML 多视点建模及图表分类:]]

###### 单元测试与驱动、桩:

> **To**: @[XY-QWZ-PPT, p.967-976](attachment/XY-QWZ-PPT.pdf#page=967)

*测试内容*：检查模块接口、局部数据结构、重要路径、错误处理和边界。例如核对参数类型、未初始化变量、循环终止条件，以及错误返回是否与实际故障相符。@[XY-QWZ-PPT, p.969-975](attachment/XY-QWZ-PPT.pdf#page=969)

*测试环境*：**驱动模块**模拟上层调用者，向被测单元送入数据并收集结果。**桩模块**模拟被测单元调用的下层依赖，按约定返回可控结果。@[XY-QWZ-PPT, p.976](attachment/XY-QWZ-PPT.pdf#page=976)

*进入与退出*：代码、测试用例与环境就绪后执行。退出时核对用例结果、约定的覆盖率，并审查未执行的代码。@[XY-QWZ-PPT, p.968](attachment/XY-QWZ-PPT.pdf#page=968)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 集成测试与冒烟测试:

> **Ref**: @[XY-QWZ-PPT, p.978-985](attachment/XY-QWZ-PPT.pdf#page=978)

- **自顶向下**从主控模块向下集成，可按深度或广度进行。早期能验证控制逻辑，下层尚未就绪时用桩。@[XY-QWZ-PPT, p.979-981](attachment/XY-QWZ-PPT.pdf#page=979)
- **自底向上**先验证底层模块群，用驱动模拟上层，之后逐层接入真实调用者。适合底层先完成、上层接口仍有变化的情况。@[XY-QWZ-PPT, p.982-984](attachment/XY-QWZ-PPT.pdf#page=982)
- **冒烟测试**对新构建先运行少量关键功能，尽早发现会阻断后续测试的故障。通过后再开展更广的测试。@[XY-QWZ-PPT, p.985](attachment/XY-QWZ-PPT.pdf#page=985)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 系统测试的范围:

> **To**: @[XY-QWZ-PPT, p.987-989](attachment/XY-QWZ-PPT.pdf#page=987)

在接近真实使用条件的环境中，从完整系统的外部接口验证需求。重点看跨组件协作后是否仍能交付用户要求的结果。

- **功能测试**查功能正确性和遗漏。**性能测试**在给定负载下看响应时间、吞吐量等是否达标。@[XY-QWZ-PPT, p.990-991](attachment/XY-QWZ-PPT.pdf#page=990)
- **压力测试**观察资源紧张或异常负载下的表现。**恢复测试**检查故障发生后是否保护数据、切换服务并恢复工作。@[XY-QWZ-PPT, p.992-993](attachment/XY-QWZ-PPT.pdf#page=992)
- 根据需求还可检查访问控制、部署配置、兼容性、易用性和文档。@[XY-QWZ-PPT, p.989](attachment/XY-QWZ-PPT.pdf#page=989)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 验收测试与停止标准:

> **Ref**: @[XY-QWZ-PPT, p.996-1003](attachment/XY-QWZ-PPT.pdf#page=996)

*验收依据*：由用户主导，围绕合同、业务场景和验收准则准备数据、执行测试、分析结果并形成报告。@[XY-QWZ-PPT, p.996-999](attachment/XY-QWZ-PPT.pdf#page=996)

*α 与 β*：**α 测试**在开发方可观察或控制的环境中试用，便于及时记录问题。**β 测试**由用户在实际使用环境中进行，向开发方反馈问题。@[XY-QWZ-PPT, p.1000-1001](attachment/XY-QWZ-PPT.pdf#page=1000)

*何时停止*：综合用例完成情况、覆盖率、未决缺陷、修复和收敛趋势、验收准则及剩余风险作判断。@[XY-QWZ-PPT, p.1002](attachment/XY-QWZ-PPT.pdf#page=1002)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 回归测试与自动化:

> **Ref**: @[XY-QWZ-PPT, p.960-963](attachment/XY-QWZ-PPT.pdf#page=960)

**缺陷复测**重跑曾触发故障的用例，检查修复是否有效。**回归测试**按变更影响重跑已有用例，检查原有功能和质量属性是否仍满足约定。可用于单元、集成或系统等多个级别。

*适合自动化的用例*：重复运行、预期结果明确、环境可以重建的用例。例如每次构建后验证关键路径。还要维护数据和断言，记录使用的制品版本并分析失败原因。@[XY-QWZ-PPT, p.962-963](attachment/XY-QWZ-PPT.pdf#page=962)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

---

## 专题汇总

### 各种概念

###### 知识点索引:

1. **[[#第一章 软件工程概述|软件工程概述]]**
	- **软件**
		- 构成 @[[#软件的构成:]]
		- 本质 @[[#软件的本质和特点]]
		- 特点 @[[#软件的本质和特点]]
		- 质量 @[[#软件质量的要素:]]
	- **程序质量** @[[#程序的内部质量与外部质量:]]
	- **软件危机**
	- 软件工程
		- 复杂性 @[[#软件工程的复杂性:|复杂性]]
		- 要素 @[[#软件工程的三要素:|三要素]]
		- **原则** @[[#软件工程的原则:|原则]]
		- 认知 @[[#软件工程的认识:|认识]]
		- 目标 @[XY-QWZ-PPT, p.167](attachment/XY-QWZ-PPT.pdf#page=167)
	- 软件开发 @[XY-QWZ-PPT, p.166](attachment/XY-QWZ-PPT.pdf#page=166) @[XY-QWZ-PPT, p.264](attachment/XY-QWZ-PPT.pdf#page=264) @[XY-QWZ-PPT, p.838](attachment/XY-QWZ-PPT.pdf#page=838)
		- 软件创作
		- 软件生产
2. **[[#第二章 软件过程|软件过程]]** 和 **[[软工-不考的章#第八章 软件项目管理|项目管理]]**
	- 软件生命周期 @[XY-QWZ-PPT, p.96](attachment/XY-QWZ-PPT.pdf#page=96)
	- 软件过程 @[XY-QWZ-PPT, p.198](attachment/XY-QWZ-PPT.pdf#page=198)
	- **软件过程模型** @[XY-QWZ-PPT, p.199](attachment/XY-QWZ-PPT.pdf#page=199)
	- <u>传统软件过程模型</u>:
		- **瀑布模型** @[[#瀑布模型的软件过程]]
		- 增量模型 @[XY-QWZ-PPT, p.214](attachment/XY-QWZ-PPT.pdf#page=214)
		- 迭代模型 @[XY-QWZ-PPT, p.216](attachment/XY-QWZ-PPT.pdf#page=216)
		- 原型模型 @[XY-QWZ-PPT, p.222](attachment/XY-QWZ-PPT.pdf#page=222)
		- 螺旋模型 @[XY-QWZ-PPT, p.223](attachment/XY-QWZ-PPT.pdf#page=223)
	- **敏捷方法** @[[#敏捷方法:]]
	- 群体化开发 @[[#群体化软件开发:]]
3. **[[#第三章 需求分析|需求分析]]**
	1. **[[#需求工程基础]]**
		- 软件需求 @[XY-QWZ-PPT, p.289](attachment/XY-QWZ-PPT.pdf#page=289)
			- 类别 @[[#软件需求的类别:]]
			- 特点 @[XY-QWZ-PPT, p.294](attachment/XY-QWZ-PPT.pdf#page=294)
		- **需求工程** @[[#需求工程]]
			- 特点 @[XY-QWZ-PPT, p.302](attachment/XY-QWZ-PPT.pdf#page=302)
			- 三要素 @[[#需求工程三要素:]]
			- 过程 @[[#需求工程的一般过程:]]
			- 方法学：@[[#需求工程的方法学:]]
		- **数据流图** @[[#结构化需求建模和分析 - 数据流图:]]
		- **面向对象** @[[#面对对象的抽象]]
			- 核心概念 @[[#面对对象的核心概念]]
			- 三要素 @[[#面对对象的三要素:]]
	2. **[[#获取软件需求]]**
		- 获取软件需求(活动) @[XY-QWZ-PPT, p.356](attachment/XY-QWZ-PPT.pdf#page=356)
			- 方式 @[XY-QWZ-PPT, p.359](attachment/XY-QWZ-PPT.pdf#page=359)
			- 要素 @[XY-QWZ-PPT, p.361](attachment/XY-QWZ-PPT.pdf#page=361)
			- 困难和方法 @[XY-QWZ-PPT, p.362](attachment/XY-QWZ-PPT.pdf#page=362)
			- **过程** @[[#获取需求的过程:]]
		- 利益相关方 @[[#识别软件的利益相关方:]]
	3. **[[#分析软件需求]]**
		- 分析软件需求(活动)
			- 动机 @[XY-QWZ-PPT, p.436](attachment/XY-QWZ-PPT.pdf#page=436)
			- 任务 @[[#分析软件需求的任务:]]
			- **过程** @[[#分析需求的过程:]]
		- 软件需求优先级 @[[#软件需求优先级:]]
		- <u>软件需求模型</u>：@[[#软件需求三大模型]]
			- 用例交互模型 @[[#用例的交互模型 - 对象类:]]
				- **边界类** `<<boundary>>` @[XY-QWZ-PPT, p.491](attachment/XY-QWZ-PPT.pdf#page=491)
				- **控制类** `<<controller>>` @[XY-QWZ-PPT, p.493](attachment/XY-QWZ-PPT.pdf#page=493)
				- **实体类** `<<entity>>` @[XY-QWZ-PPT, p.495](attachment/XY-QWZ-PPT.pdf#page=495)
			- 分析类模型 @[[#分析和建立分析类模型:]]
			- 状态模型 @[[#分析和建立状态模型(绘制状态图):]]
		- **分析类** @[[#分析和建立分析类模型:]]
	4. **[[#需求工程的输出和评审]]**
		- 需求确认与验证 @[[#需求的确认与验证:]]
		- 软件需求文档 @[XY-QWZ-PPT, p.344](attachment/XY-QWZ-PPT.pdf#page=344) @[[#需求工程的输出制品:]]
		- 需求缺陷 @[XY-QWZ-PPT, p.346](attachment/XY-QWZ-PPT.pdf#page=346)
4. **[[#第四章 软件设计|软件设计]]**
	1. **[[#软件设计基础]]**
		- **软件设计** @[[#软件设计]]
			- 任务 @[XY-QWZ-PPT, p.540](attachment/XY-QWZ-PPT.pdf#page=540) @[XY-QWZ-PPT, p.543](attachment/XY-QWZ-PPT.pdf#page=543)
			- **过程** @[[#软件设计的一般过程]]
			- 质量要求 @[[#软件设计的质量要求:]]
			- 三要素 @[[#软件设计三要素]]
			- 基本原则 @[[#软件设计的基本原则:]]
		- 内聚度和耦合度 @[[#模块的内聚度与耦合度:]]
	2. **[[#概要设计]]**
		- **软件体系结构** @[[#软件体系结构]] @[XY-QWZ-PPT, p.603](attachment/XY-QWZ-PPT.pdf#page=603)
			- 设计元素 @[[#体系结构的三要素:]]
			- 四种视图 @[[#体系结构的四种视图:]]
		- 软件设计模式 @[XY-QWZ-PPT, p.640](attachment/XY-QWZ-PPT.pdf#page=640)
		- 体系结构设计风格 @[[#设计模式及体系结构风格]] @[XY-QWZ-PPT, p.642](attachment/XY-QWZ-PPT.pdf#page=642)
			- 分层体系结构 @[[#分层体系结构:]]
			- 管道与过滤器 @[[#管道与过滤器:]]
			- MVC 体系结构 @[[#MVC 体系结构:]]
			- SOA 与服务注册 @[[#SOA 与服务注册:]]
			- 消息总线 @[[#消息总线:]]
		- 软件体系结构设计(活动) @[[#软件体系结构]] @[[#概要设计]]
			- **过程** @[[#体系结构设计一般过程:]]
			- 任务
			- 目标
			- 要求
			- 原则
	3. **[[#详细设计]]**
		- 软件详细设计(活动) @[[#详细设计基础]]
			- **过程** @[[#详细设计的过程:]]
				1. 用例设计 @[[#用例设计]]
					- **设计类** @[[#分析类精化为设计类:]]
				2. 类设计 @[[#类设计]]
				3. 数据设计 @[[#数据设计]]
				4. 子系统设计 @[[#子系统设计]]
				5. 文档化和评审 @[[#详细设计评审]]
	4. **[[#软件设计的输出和评审]]**
5. **[[软工-不考的章#第五章 软件实现|编码实现]]**
6. **[[#第六章 软件测试|软件测试]]**
	- **软件测试基础**
		- **软件测试**(概念)
			- 定义 @[XY-QWZ-PPT, p.880](attachment/XY-QWZ-PPT.pdf#page=880) @[XY-QWZ-PPT, p.897](attachment/XY-QWZ-PPT.pdf#page=897)
			- 原理 @[XY-QWZ-PPT, p.883](attachment/XY-QWZ-PPT.pdf#page=883)
			- 任务 @[XY-QWZ-PPT, p.887](attachment/XY-QWZ-PPT.pdf#page=887)
			- 目的 @[XY-QWZ-PPT, p.889](attachment/XY-QWZ-PPT.pdf#page=889) @[XY-QWZ-PPT, p.903](attachment/XY-QWZ-PPT.pdf#page=903)
			- 原则 @[XY-QWZ-PPT, p.904](attachment/XY-QWZ-PPT.pdf#page=904)
			- 步骤 @[XY-QWZ-PPT, p.891](attachment/XY-QWZ-PPT.pdf#page=891)
				1. 明确待测试对象
				2. 设计测试用例
				3. 运行代码和测试用例
				4. 分析运行结果
		- **软件质量** @[[#软件质量的要素:]] @[XY-QWZ-PPT, p.876](attachment/XY-QWZ-PPT.pdf#page=876)
		- **软件质量保障**  @[[#软件缺陷与质量保证:]]
		  SQA
		- **测试用例** @[XY-QWZ-PPT, p.885](attachment/XY-QWZ-PPT.pdf#page=885)
			- 输入数据
			- 前置条件
			- 执行步骤
			- 预期输出
		- 软件缺陷 @[XY-QWZ-PPT, p.898](attachment/XY-QWZ-PPT.pdf#page=898)
		- 验证 @[XY-QWZ-PPT, p.899](attachment/XY-QWZ-PPT.pdf#page=899)
		- 确认 @[XY-QWZ-PPT, p.899](attachment/XY-QWZ-PPT.pdf#page=899)
		- 软件调试 @[XY-QWZ-PPT, p.901](attachment/XY-QWZ-PPT.pdf#page=901)
		- <u>主要测试方法</u>: @[XY-QWZ-PPT, p.905](attachment/XY-QWZ-PPT.pdf#page=905)
			- 白盒测试(概念) @[XY-QWZ-PPT, p.907-908](attachment/XY-QWZ-PPT.pdf#page=907) @[[#白盒测试]]  
			  结构测试  
			  逻辑驱动测试
			- 黑盒测试(概念) @[XY-QWZ-PPT, p.933](attachment/XY-QWZ-PPT.pdf#page=933) @[[#黑盒测试]]
			- 灰盒测试
	- **[[#白盒测试]]**
		- 逻辑覆盖 @[[#逻辑覆盖概念区分:]]
			- **语句覆盖** @[XY-QWZ-PPT, p.916](attachment/XY-QWZ-PPT.pdf#page=916)
			- **分支覆盖** @[XY-QWZ-PPT, p.918](attachment/XY-QWZ-PPT.pdf#page=918)  
			  判定覆盖
			- **条件覆盖** @[XY-QWZ-PPT, p.919](attachment/XY-QWZ-PPT.pdf#page=919)
			- **条件组合覆盖** @[XY-QWZ-PPT, p.920](attachment/XY-QWZ-PPT.pdf#page=920)
		- 控制流图覆盖测试
			- 控制流图覆盖测试(概念) @[XY-QWZ-PPT, p.922](attachment/XY-QWZ-PPT.pdf#page=922)
			- 单条件嵌套 @[XY-QWZ-PPT, p.923](attachment/XY-QWZ-PPT.pdf#page=923)
			- 节点覆盖 @[XY-QWZ-PPT, p.924](attachment/XY-QWZ-PPT.pdf#page=924)
			- 边覆盖 @[XY-QWZ-PPT, p.924](attachment/XY-QWZ-PPT.pdf#page=924)
			- 路径覆盖测试 @[XY-QWZ-PPT, p.925](attachment/XY-QWZ-PPT.pdf#page=925)
			- **基本路径测试** @[[#基本路径测试]] @[XY-QWZ-PPT, p.926](attachment/XY-QWZ-PPT.pdf#page=926)
			- **环路复杂度** $V(G)=E-N+2$ @[XY-QWZ-PPT, p.927](attachment/XY-QWZ-PPT.pdf#page=927)  
			  环形复杂度
			- 独立路径 @[XY-QWZ-PPT, p.927](attachment/XY-QWZ-PPT.pdf#page=927)
	- **[[#黑盒测试]]**
		- **等价类划分** @[[#黑盒测试的等价类划分:]]
		- **边界值分析** @[[#黑盒测试的边界值分析:]]
	- **测试策略**
		- 测试策略(概念) @[XY-QWZ-PPT, p.957](attachment/XY-QWZ-PPT.pdf#page=957)
			- 基本步骤 @[XY-QWZ-PPT, p.965](attachment/XY-QWZ-PPT.pdf#page=965)
		- **V 模型** @[[#V 模型与测试级别:]]
		- <u>测试种类</u>
			- 回归测试 @[XY-QWZ-PPT, p.960](attachment/XY-QWZ-PPT.pdf#page=960)
			- 自动化测试 @[XY-QWZ-PPT, p.962](attachment/XY-QWZ-PPT.pdf#page=962)
			- 单元测试 @[XY-QWZ-PPT, p.967](attachment/XY-QWZ-PPT.pdf#page=967)
			- 集成测试 @[XY-QWZ-PPT, p.978](attachment/XY-QWZ-PPT.pdf#page=978)
				- 驱动
				- 桩
			- 冒烟测试 @[XY-QWZ-PPT, p.985](attachment/XY-QWZ-PPT.pdf#page=985)
			- 系统测试 @[XY-QWZ-PPT, p.987](attachment/XY-QWZ-PPT.pdf#page=987) @[XY-QWZ-PPT, p.989](attachment/XY-QWZ-PPT.pdf#page=989)
				- 压力测试 @[XY-QWZ-PPT, p.992](attachment/XY-QWZ-PPT.pdf#page=992)
				- 性能测试 @[XY-QWZ-PPT, p.991](attachment/XY-QWZ-PPT.pdf#page=991)
				- 功能测试 @[XY-QWZ-PPT, p.990](attachment/XY-QWZ-PPT.pdf#page=990)
				- 恢复测试 @[XY-QWZ-PPT, p.993](attachment/XY-QWZ-PPT.pdf#page=993)
				- 安全测试 @[XY-QWZ-PPT, p.994](attachment/XY-QWZ-PPT.pdf#page=994)
				- ...
			- 验收测试 @[XY-QWZ-PPT, p.995](attachment/XY-QWZ-PPT.pdf#page=995)
				- $\alpha$ 测试 @[XY-QWZ-PPT, p.1000](attachment/XY-QWZ-PPT.pdf#page=1000)
				- $\beta$ 测试 @[XY-QWZ-PPT, p.1001](attachment/XY-QWZ-PPT.pdf#page=1001)
		- 测试级别 @[[#V 模型与测试级别:]]

###### 提纲对应:

把 QWZ 最后一节课的复习提纲喂给 AI 整理的对应列表

*提示词*：

```md
基于给出的期末复习提纲PPT，找出每一点在笔记和PDF课件中的具体对应，参照笔记中现有的排版和链接风格以多级列表的形式在 `D:\__VAULTS\ALL_Obsidians\CS-SWE\SWE - Draft-0.md#提纲对应:` 下整理出来
```

*提纲*：

> **Bo**: @[[file:D:/__VAULTS/RES/CS-SWE/期末复习/QWZ-软工期末提纲.pptx|QWZ-软工期末提纲]]

1. **[[#第一章 软件工程概述|软件工程概述]]**
	- **软件**
		- *概念*：@[[#软件的构成:]]
		- *特点*：@[[#软件的本质和特点]] @[[#T1-22:]] 
	- **软件危机**
		- *概念与表现*：@[[#软件危机:]]
		- *产生原因*：@[[#软件危机:]]
	- **软件工程**
		- *概念*：@[[#软件工程的认识:]]
		- *构成要素*：@[[#软件工程的三要素:]]
		- *目标*：在成本、进度等约束下满足用户要求，保证软件质量。@[[#T2-9:]]
		- *原则*：@[[#软件工程的原则:]]
	- **开源软件**(补充)
		- *概念*：**源代码可自由获取和传播**，**开源许可证**规定使用、修改和传播的权利。相关 @[[#群体化软件开发:]] @[XY-QWZ-PPT, p.107](attachment/XY-QWZ-PPT.pdf#page=107)
		- *应用*：操作系统 Linux、数据库 MySQL、开发工具 Eclipse 等。可复用现有开源软件来实现子系统或构件 @[XY-QWZ-PPT, p.108](attachment/XY-QWZ-PPT.pdf#page=108) @[XY-QWZ-PPT, p.674](attachment/XY-QWZ-PPT.pdf#page=674)
	- **软件创作与软件生产**：创作靠经验和技能创新，生产靠分工、计划、规范和评审保证交付。软件开发兼有两者。@[XY-QWZ-PPT, p.166](attachment/XY-QWZ-PPT.pdf#page=166) @[XY-QWZ-PPT, p.264](attachment/XY-QWZ-PPT.pdf#page=264) @[XY-QWZ-PPT, p.838](attachment/XY-QWZ-PPT.pdf#page=838)
2. **[[#第二章 软件过程|软件过程]]**
	- **软件生命周期** @[[#软件开发的全过程:]]
	- **软件过程**：开发、维护软件及管理项目的一系列有序活动。@[[#软件开发的全过程:]]
	- **软件过程模型**：规定活动、输入输出及活动间的逻辑关系。@[[#T3-1:]] @[[#T3-3:]] @[XY-QWZ-PPT, p.199](attachment/XY-QWZ-PPT.pdf#page=199)
	- <u>常见过程模型的优缺点与选用</u>：@[[#传统软件过程模型对比与选用:]] @[[#Q1:]]
		- **瀑布**：阶段和交付物明确，便于管理。难适应需求变化，较晚才能得到可运行的软件。@[[#瀑布模型的软件过程:]] @[XY-QWZ-PPT, p.212-213](attachment/XY-QWZ-PPT.pdf#page=212)
		- **增量**：分批交付功能，可并行开发。要求需求较明确、稳定。@[[#T3-2:]] @[XY-QWZ-PPT, p.214-215](attachment/XY-QWZ-PPT.pdf#page=214)
		- **原型**：让用户试用、反馈，澄清模糊需求。快速构造又反复修改，原型质量可能较低。@[[#T3-6:]]
		- **迭代**：每轮经历完整开发过程，便于响应变化。轮数不确定，管理较复杂。@[[#T3-2:]] @[XY-QWZ-PPT, p.216-219](attachment/XY-QWZ-PPT.pdf#page=216)
		- **螺旋**：结合迭代与原型，每轮由**风险分析**决定如何推进，便于及早识别和化解风险。适合需求不明确、变更大且开发风险高的项目，管理较复杂。@[[#T3-2:]] @[XY-QWZ-PPT, p.223-224](attachment/XY-QWZ-PPT.pdf#page=223)
	- **敏捷开发方法**
		- *价值观与准则*：人和交互、可运行软件、客户合作、响应变化。@[[#敏捷方法:]]
		- *实践*：极限编程、测试驱动开发、Scrum。@[[#敏捷方法:]]
		- *与重型开发的区别* @[[#重型开发与敏捷开发的对比:]]
3. **[[#第三章 需求分析|需求分析]]**
	- **需求分析的概念** @[[#需求工程]]
	- **需求分析的过程**：获取、分析、文档化、确认和验证四项活动，需求管理贯穿全程。@[[#需求工程的一般过程:]]  
		1. **[[#获取软件需求|需求获取]]**：识别利益相关方，导出或构思初步需求 @[[#获取需求的过程:]]
			- @[[#识别软件的利益相关方:]]
			- @[[#软件需求的类别:]]
		2. **[[#分析软件需求|分析需求]]**(需求提炼)：确定优先级，精化需求并建模，查找遗漏和冲突
			- @[[#分析软件需求的任务:]]
			- @[[#分析需求的过程:]]
			- @[[#软件需求优先级:]]
		3. **文档化需求**(需求描述)：把模型、功能性及非功能性需求写入需求规格说明书 @[[#需求工程的输出制品:]] @[XY-QWZ-PPT, p.344](attachment/XY-QWZ-PPT.pdf#page=344) #Pending 
		4. **[[#需求工程的输出和评审|需求验证]]**：通过评审、原型等确认需求符合用户意图，验证文档和模型是否准确、一致、完整。@[[#需求的确认与验证:]] @[XY-QWZ-PPT, p.531-533](attachment/XY-QWZ-PPT.pdf#page=531) #Pending 
	- **面向对象的需求分析**：其实本来教的就是面对对象的需求分析，这里主要强调其中运用的面对对象的方法:
		- *用例模型*（功能视角）
			- **用例图**: [[#获取软件需求]]阶段的输出之一，后续需求分析的基础 @[[#UML 用例图:]]
		- *结构模型*（领域概念及关系）
			- **识别分析类**: 建立分析类图的前置 @[[#用例的交互模型 - 对象类:]]
			- **分析类图** @[[#分析和建立分析类模型:]] 
		- *行为模型*（对象交互、状态变化及活动流程）
			- **时序图** @[[#用例的交互模型 - 消息传递]]
			- **状态图** @[[#分析和建立状态模型(绘制状态图):]]
			- **活动图**: (其实课件里是到[[#详细设计]]才用到，用来描述类的方法的实现) @[[#UML 活动图:]]
4. **[[#第四章 软件设计|软件设计]]**
	- **系统设计的两个层次**：*体系结构设计* 和 *详细设计* @[[#软件设计的一般过程:]]
	- **软件设计的基本原则**：@[[#软件设计的基本原则:]]
	1. **[[#概要设计]]**
		- *过程* @[[#体系结构设计一般过程:]]
		- *任务*：划分子系统、构件和关键类的职责，确定协作关系和物理部署。@[XY-QWZ-PPT, p.660](attachment/XY-QWZ-PPT.pdf#page=660)
		- *目标*：满足软件需求，兼顾可扩展性、可伸缩性和可维护性。@[XY-QWZ-PPT, p.662](attachment/XY-QWZ-PPT.pdf#page=662)
		- *要求*：正确性、充分性、优化性、简单性 @[[#软件设计的质量要求:]] @[[#软件体系结构设计评审和输出:]] @[XY-QWZ-PPT, p.661](attachment/XY-QWZ-PPT.pdf#page=661) @[XY-QWZ-PPT, p.664](attachment/XY-QWZ-PPT.pdf#page=664) @[XY-QWZ-PPT, p.690](attachment/XY-QWZ-PPT.pdf#page=690)
		- *原则*：高层抽象和组织、模块化、信息隐藏、软件重用、多视点分离。@[XY-QWZ-PPT, p.666](attachment/XY-QWZ-PPT.pdf#page=666)
		- *风格与选用*：@[[#体系结构风格对比选用]]
			- **分层**：分开表示、业务与数据访问。@[[#分层体系结构:]]
			- **管道与过滤器**：数据经一系列相对独立的加工步骤。@[[#管道与过滤器:]]
			- **MVC**：分离模型、视图和控制器，支持同一模型的多种表示。@[[#MVC 体系结构:]]
			- **SOA**：服务提供者发布服务，使用者查找并调用服务。@[[#SOA 与服务注册:]]
			- **消息总线**：构件经总线交换消息，减少相互依赖。@[[#消息总线:]]
	2. **[[#详细设计]]**
		- *详细设计的过程*：大概率主要是考**名字和顺序**再加上点笼统的内容 @[[#详细设计的过程:]]
			1. **用例设计**：把分析类精化为设计类，用交互图(通信图或时序图)表达用例实现方案。@[[#分析类精化为设计类:]] @[XY-QWZ-PPT, p.726-731](attachment/XY-QWZ-PPT.pdf#page=726)
			2. **类设计**：确定可见范围、类间关系、属性、方法及实现算法。@[[#类的设计原则:]] @[[#设计类的属性与方法:]]
			3. **数据设计**：把需长期保存的对象映射到存储结构，设计访问操作。@[[#持久数据与访问操作:]] @[XY-QWZ-PPT, p.787](attachment/XY-QWZ-PPT.pdf#page=787)
			4. **子系统与构件设计**：依据接口分配内部职责，核对协作能否完成服务。@[[#子系统与构件的内部设计:]] @[XY-QWZ-PPT, p.800-803](attachment/XY-QWZ-PPT.pdf#page=800)
	- <u>系统设计的四个方面</u>：(课件版本对不上，没有这样的表述，下面是AI胡乱找的）
		1. **体系结构设计**：定构件、连接件和约束，明确职责分配、协作及部署。@[[#体系结构的三要素:]] @[[#精化软件体系结构]] @[XY-QWZ-PPT, p.603-604](attachment/XY-QWZ-PPT.pdf#page=603) @[XY-QWZ-PPT, p.686](attachment/XY-QWZ-PPT.pdf#page=686)
		2. **数据设计**：确定持久数据、存储方式、表与键的映射及增删改查操作。@[[#持久数据与访问操作:]]
		3. **接口设计**
			- *构件及外部系统接口*：明确供给接口、需求接口和端口，约定操作的参数、返回值和前后条件。@[[#精化软件体系结构]] @[[#设计类的属性与方法:]] @[XY-QWZ-PPT, p.610](attachment/XY-QWZ-PPT.pdf#page=610) @[XY-QWZ-PPT, p.682](attachment/XY-QWZ-PPT.pdf#page=682)
			- *用户界面*：明确用户如何操作系统、系统如何反馈，保持交互一致。@[[#软件设计的一般过程:]] @(MISSING:`SWE_Combo_PPT.pdf`)
		4. **构件设计**：分解内部子构件和类，设计协作、数据与算法，实现对外接口规定的服务。@[[#子系统与构件的内部设计:]] @[XY-QWZ-PPT, p.800-803](attachment/XY-QWZ-PPT.pdf#page=800)
	- <u>UML 作图</u>：@[[#详细设计的 UML 选图:]]
		- **包图** @[[#UML 包图]]
		- **类图** @[[#UML 类图 - 类的画法:]] @[[#UML 类图 - 关系的画法:]] @[[#设计类的关系与多重性:]]
		- **顺序图** @[[#用例实现的顺序图:]] @[XY-QWZ-PPT, p.732-733](attachment/XY-QWZ-PPT.pdf#page=732)
5. **[[#第六章 软件测试|软件测试]]**
	- **软件质量**
		- *概念*：软件满足给定需求的程度 @[[#软件质量的要素:]]
		- *三个关键点*：满足明示的功能和性能要求，遵循规定的开发标准，符合易用性、可维护性等专业上的隐含要求。@[[#软件缺陷与质量保证:]]
	- **测试策略与 V 模型**：左侧开发阶段的产物给右侧相应级别的测试提供依据。@[[#V 模型与测试级别:]]
		- *详细设计 ↔ 单元测试*：检查模块接口、局部数据结构、路径、错误处理和边界。驱动模拟调用者，桩模拟被调用者。@[[#单元测试与驱动、桩:]]
		- *概要设计 ↔ 集成测试*：自顶向下（深度或广度优先，用桩）、自底向上（用驱动）、冒烟测试（先查新构建的关键功能）。@[[#集成测试与冒烟测试:]]
		- *需求分析 ↔ 系统测试*：按需求规格检查功能、性能、压力、恢复、安全、配置、兼容性、本地化、文档、易用性等。@[[#系统测试的范围:]]
		- *用户需求 ↔ 验收测试*：按合同验收、用户验收、现场测试（α 测试和 β 测试）。@[[#验收测试与停止标准:]] @[XY-QWZ-PPT, p.999-1001](attachment/XY-QWZ-PPT.pdf#page=999)
	- **回归测试**：软件修改后重新执行相关用例，检查原有功能是否受影响，适用于各测试级别。@[[#回归测试与自动化:]]
	- <u>测试技术常见术语</u>
		- *软件缺陷*：功能遗漏、行为违反规格或未满足合理的隐含要求等。@[[#软件缺陷与质量保证:]] @[XY-QWZ-PPT, p.898](attachment/XY-QWZ-PPT.pdf#page=898)
		- *测试与质量保证*：测试执行程序以发现缺陷，质量保证还包括标准、评审、监督、审计和报告。@[[#软件缺陷与质量保证:]]
		- *质量与可靠性*：可靠性是质量要素之一，指在规定条件和时间内无故障完成预期功能的能力。@[[#软件质量的要素:]] @[XY-QWZ-PPT, p.118](attachment/XY-QWZ-PPT.pdf#page=118) @[XY-QWZ-PPT, p.900](attachment/XY-QWZ-PPT.pdf#page=900)
		- *调试与测试*：测试发现缺陷，调试查明原因、定位和修复缺陷。@[[#验证、确认与调试:]]
		- *测试用例*：输入数据、前置条件、测试步骤、预期结果。@[[#测试用例与预期结果:]] @[XY-QWZ-PPT, p.885](attachment/XY-QWZ-PPT.pdf#page=885)
	- **白盒测试**：依据程序内部逻辑选用例，按覆盖要求核对执行情况。@[[#黑盒、白盒与灰盒测试:]] @[XY-QWZ-PPT, p.907-910](attachment/XY-QWZ-PPT.pdf#page=907)
		- *语句覆盖*：每条可执行语句至少执行一次。@[[#白盒测试的逻辑覆盖:]]
		- *分支覆盖*（判定覆盖）：每个判定的真、假分支都走到。@[[#白盒测试的逻辑覆盖:]] @[XY-QWZ-PPT, p.918](attachment/XY-QWZ-PPT.pdf#page=918)
		- *条件覆盖*：每个判定中的每个基本条件都取过真、假。@[[#白盒测试的逻辑覆盖:]] @[XY-QWZ-PPT, p.919](attachment/XY-QWZ-PPT.pdf#page=919)
		- *条件组合覆盖*：同一判定内所有可行的基本条件取值组合都至少出现一次。@[[#白盒测试的逻辑覆盖:]] @[XY-QWZ-PPT, p.920](attachment/XY-QWZ-PPT.pdf#page=920)
		- *路径覆盖*：走遍所有可行的执行路径。@[[#基本路径测试]] @[XY-QWZ-PPT, p.925](attachment/XY-QWZ-PPT.pdf#page=925)
		- *基本路径测试*：画控制流图 → 求环路复杂度 → 列独立路径 → 反推输入和预期结果。@[[#程序流程图与 CFG]] @[[#从基本路径反推测试数据:]] @[XY-QWZ-PPT, p.922-924](attachment/XY-QWZ-PPT.pdf#page=922) @[XY-QWZ-PPT, p.926-931](attachment/XY-QWZ-PPT.pdf#page=926) @[[#Asgn. (5) 应用题 3]]
	- **黑盒测试**：按规格从输入、输出和可观察行为选用例。@[[#黑盒、白盒与灰盒测试:]]
		- *等价类划分*：按规格划分有效等价类与无效等价类，每类选代表值。合同题中的“不符合资格”也是合法输入可能产生的结果。@[[#黑盒测试的等价类划分:]]
		- *测试用例设计*：列等价类表并编号。每例尽量覆盖多个未测有效类，每个无效用例只覆盖一个未测无效类，写出预期结果。@[[#黑盒测试的等价类划分:]] @[XY-QWZ-PPT, p.943](attachment/XY-QWZ-PPT.pdf#page=943) @[XY-QWZ-PPT, p.944-947](attachment/XY-QWZ-PPT.pdf#page=944)
		- *边界值分析*：@[[#黑盒测试的边界值分析:]]
			- **单侧边界**：闭端点取边界及两侧各一步，开端点取边界及向内一步。@[[#黑盒测试的边界值分析:]] @[XY-QWZ-PPT, p.949-950](attachment/XY-QWZ-PPT.pdf#page=949)
			- **区间边界**：取上点、内点和离点。上点在边界，闭端的离点在外侧，开端的离点在内侧。@[[#黑盒测试的边界值分析:]] @[XY-QWZ-PPT, p.951-954](attachment/XY-QWZ-PPT.pdf#page=951)
6. **[[软工-不考的章#第五章 软件实现|软件实现]]**
	- **概念与工作内容**
		- *概念*：依据设计模型编程，测试和修正代码，将可执行程序部署到目标计算机。@[[软工-不考的章#软件实现的输入、工作与输出:]]
		- *主要工作*：编码 → 单元测试 → 发现问题后调试、复测。实现中暴露的设计问题要反馈给设计人员。@[[#软件实现的过程:]] @[[软工-不考的章#软件实现与设计、测试的分工:]] @[XY-QWZ-PPT, p.836](attachment/XY-QWZ-PPT.pdf#page=836)
		- *其他工作与输出*：搭建框架，使用版本管理、编译、调试和测试工具，集成构建，交付源代码、已部署的可执行程序和测试报告。@[[软工-不考的章#软件实现的工具与构建:]]
	- **程序设计语言的选择**：比较语言类别及表达能力，结合应用领域、特殊功能、目标平台和团队经验选择。@[[软工-不考的章#程序设计语言的类别与表达能力:]] @[[软工-不考的章#程序设计语言的选择:]] @[XY-QWZ-PPT, p.844-847](attachment/XY-QWZ-PPT.pdf#page=844)
	- **类代码的实现**（笔记分散在面向对象与类设计两处）
		- *类与属性*：确定类和成员的可见性、类型及初值。按关联方向和多重性选择单个引用或集合。@[[#设计类的关系与多重性:]] @[[#设计类的属性与方法:]] @[XY-QWZ-PPT, p.760](attachment/XY-QWZ-PPT.pdf#page=760) @[XY-QWZ-PPT, p.771](attachment/XY-QWZ-PPT.pdf#page=771)
		- *方法与协作*：把操作落实为签名和算法，处理初始化、资源释放及对象间的消息传递。@[[#设计类的属性与方法:]] @[[#用例实现的顺序图:]] @[XY-QWZ-PPT, p.777](attachment/XY-QWZ-PPT.pdf#page=777)
		- *代码示例*：对照 Contact 的字段和方法声明，再看子类覆盖 getValue、同名 setValue 按参数类型重载。@[[#设计类的属性与方法:]] @[[#面对对象的核心概念:]] @[XY-QWZ-PPT, p.556](attachment/XY-QWZ-PPT.pdf#page=556)
	- **编程习惯**：统一命名与缩进，简化表达式和嵌套，写必要的注释，处理异常，保持代码与设计一致。@[[软工-不考的章#高质量代码的编写原则:]] @[[软工-不考的章#编码风格与注释:]] @(MISSING:`SWE_Combo_PPT.pdf`)
	- **软件缺陷**：需求遗漏、设计错误和编码错误都可能引入缺陷，触发后可能表现为失效。@[[#软件缺陷与质量保证:]] @[XY-QWZ-PPT, p.898](attachment/XY-QWZ-PPT.pdf#page=898)
	- **软件调试**：根据失败用例复现问题、查因定位、修改代码，再复测并做回归测试。@[[软工-不考的章#软件实现的输入、工作与输出:]] @[[#验证、确认与调试:]] @[[#回归测试与自动化:]]
7. **[[软工-不考的章#第八章 软件项目管理|项目管理]]**
	- **软件项目管理**
		- *概念*：度量、分析、规划、组织和控制项目，使其按成本、进度和质量要求完成。@[[软工-不考的章#软件项目管理的对象与目标:]] @[XY-QWZ-PPT, p.1018](attachment/XY-QWZ-PPT.pdf#page=1018)
		- *对象*：过程（怎么做）、人员（谁来做）、产品（交付什么）。@[[软工-不考的章#软件项目管理的对象与目标:]] @[XY-QWZ-PPT, p.1019-1021](attachment/XY-QWZ-PPT.pdf#page=1019)
	- **软件度量、测量和估算** @[[软工-不考的章#软件度量、测量与估算:]] @[[#T16-2:]]
		- *度量*：直接取得产品、过程或资源的简单属性，如代码行数、工作量及费用。@[[软工-不考的章#软件度量、测量与估算:]] @[XY-QWZ-PPT, p.1025](attachment/XY-QWZ-PPT.pdf#page=1025) @[XY-QWZ-PPT, p.1028](attachment/XY-QWZ-PPT.pdf#page=1028)
		- *测量*：用简单属性的度量值计算复杂属性，评价实时或事后状态，如利用失效记录评价可靠性。@[[软工-不考的章#软件度量、测量与估算:]] @[XY-QWZ-PPT, p.1026](attachment/XY-QWZ-PPT.pdf#page=1026)
		- *估算*：根据规模、历史数据及经验模型事前预测工作量、成本和工期。@[[#T16-4:]] @[XY-QWZ-PPT, p.1027](attachment/XY-QWZ-PPT.pdf#page=1027)
		- *方法*：按规模计算生产率、千行成本、出错率等。基本 COCOMO 先由规模估工作量 $E=a(KLOC)^b$（人月），再估工期 $D=cE^d$（月）。@[[软工-不考的章#面向规模的度量与 COCOMO:]] @[XY-QWZ-PPT, p.1029](attachment/XY-QWZ-PPT.pdf#page=1029) @[XY-QWZ-PPT, p.1030](attachment/XY-QWZ-PPT.pdf#page=1030)
	- **软件项目计划**
		- *依据与内容*：结合开发过程、需求、历史数据、估算和约束，安排任务、人员、进度和资源。@[[软工-不考的章#软件项目计划与责任分配:]] @[XY-QWZ-PPT, p.1035-1039](attachment/XY-QWZ-PPT.pdf#page=1035)
		- *进度*：理清活动依赖，用甘特图排期。累计持续时间最长的依赖路径决定最短工期。@[[软工-不考的章#活动依赖与甘特图:]] @[[软工-不考的章#关键路径与项目工期:]] @[XY-QWZ-PPT, p.1040-1044](attachment/XY-QWZ-PPT.pdf#page=1040) @[[#T16-6:]]
		- *分工与跟踪*：用责任矩阵把任务落实到人，定期比较实绩和计划，分析偏差并调整。@[[软工-不考的章#软件项目计划与责任分配:]] @[[软工-不考的章#项目跟踪与偏差处理:]] @[XY-QWZ-PPT, p.1046-1049](attachment/XY-QWZ-PPT.pdf#page=1046) @[XY-QWZ-PPT, p.1050-1052](attachment/XY-QWZ-PPT.pdf#page=1050)
	- **软件配置管理**：识别配置项、建立基线，控制存储、变更和发布，记录状态，核查一致性并审计。@[[软工-不考的章#软件配置项与基线:]] @[XY-QWZ-PPT, p.1056-1058](attachment/XY-QWZ-PPT.pdf#page=1056) @[XY-QWZ-PPT, p.1059-1060](attachment/XY-QWZ-PPT.pdf#page=1059)
	- **软件风险管理**
		- *风险评估*：识别风险，分析概率和损失，按危险度排序。危险度 = 发生概率 × 损失。@[[软工-不考的章#风险评估与控制:]] @[XY-QWZ-PPT, p.1062-1067](attachment/XY-QWZ-PPT.pdf#page=1062) @[XY-QWZ-PPT, p.1068-1069](attachment/XY-QWZ-PPT.pdf#page=1068)
		- *风险控制*：制定计划，规避、转移风险或消除风险根源，跟踪概率、损失和危险度的变化。@[[软工-不考的章#风险评估与控制:]] @[XY-QWZ-PPT, p.1070-1071](attachment/XY-QWZ-PPT.pdf#page=1070)
	- **软件质量保证**：制定标准，审查过程和制品，开展测试，记录偏差和不符合项，向项目组及管理层报告。@[[软工-不考的章#项目质量保证与质量报告:]] @[[#T16-11:]] @[XY-QWZ-PPT, p.1075-1078](attachment/XY-QWZ-PPT.pdf#page=1075)

### 各种过程

过程一般就是 `开始–做事-验证`.

- 软件开发：需求分析-软件设计-软件实现
- 需求分析：
	- 获取需求
	- 分析需求
	- 需求评审
- 软件设计
	- 概要设计
	- 详细设计
	- 设计评审
- 软件实现

###### 软件开发的全过程:

- **软件生命周期** @[XY-QWZ-PPT, p.97](attachment/XY-QWZ-PPT.pdf#page=97)
   <img src="attachment/f58f45b755e9838cb9ee531b870fc39f.png" width="479" alt="">
- **软件过程**：瀑布模型（典型的软件过程）@[[#瀑布模型的软件过程:]]

   <img src="attachment/4f32924057308a937196557064ba6e0f.png" width="277" alt="">

> **也见**: @[[#T3-1:]]: 软件生命周期和软件过程模型的区别

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### 需求工程的过程:

*总览*：@[[#需求工程的一般过程]]

<img src="attachment/9fb18344bcdc6f06c712e5c995a1e89b.png" width="564" alt="">

1. 获取软件需求的过程 @[[#获取需求的过程]]
   <img src="attachment/55b29878dcc990755f8e3459223ac730.png" width="619" alt="">
2. 需求分析的过程 @[[#分析需求的过程]]
   <img src="attachment/13e1f1bcf38b926ab843f5dfd57dff3d.png" width="651" alt="">
	- 分析和建立软件需求的步骤 @[XY-QWZ-PPT, p.488](attachment/XY-QWZ-PPT.pdf#page=488)
	  <img src="attachment/030d87eb78ae34ef3e26b9e6f47a5264.png" width="536" alt="">

*额外*：面对对象需求分析的步骤 @[[#面对对象的需求分析步骤:]]

###### 软件设计的过程:

*总览*: @[[#软件设计的一般过程]]

<img src="attachment/19953f8ed3f765eacb7afdd61616d9d9.png" width="624" alt="">

- 体系结构设计的过程 @[[#体系结构设计一般过程:]]
  <img src="attachment/7e38bd49e97baa623d11ea20490872ac.png" width="628" alt="">

- 软件详细设计的过程 @[[#详细设计的过程:]]
  <img src="attachment/31caa75f4e800e2c2aea77732357af4a.png" width="551" alt="">

###### 软件实现的过程:

*总览*：

![](attachment/82f12e766477d77ed9e447615b5e0d6b.png)

- 软件测试（V模型）: @[[#V 模型与测试级别:]]
  <img src="attachment/77f6c0764e30ab4a868913827a67cba1.png" width="565" alt="">
- 软件测试策略基本步骤: @[[#软件测试策略]]
  <img src="attachment/067ec3219e612af499612813cc1f2705.png" width="532" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:4deacff2f8c06cea -->
>
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

### 各种要素

就是一堆概念列表

###### 主要要素:

- **程序质量**的要素 @[[#程序的内部质量与外部质量:]]
- **软件工程**三要素 @[[#软件工程的三要素:]]
- **面对对象**三要素 @[[#面对对象的三要素:]]
- **需求工程**三要素 @[[#需求工程三要素:]]
- **需求工程方法**三要素 @[[#需求工程的方法学:]]
- **软件设计**三要素 @[[#软件设计三要素:]]
- **体系结构的设计元素** @[[#体系结构的三要素:]]

###### 次要要素:

- 软件质量的要素 @[[#软件质量的要素:]]
- 软件工程的原则 @[[#软件工程的原则:]]
- 软件设计的质量 @[[#软件设计的质量要求:]]
- 软件设计的原则 @[[#软件设计的基本原则:]]
- 要获取的软件需求的要素 @[XY-QWZ-PPT, p.361](attachment/XY-QWZ-PPT.pdf#page=361)

### 各种图

#### UML

###### UML 多视点建模及图表分类:

*UML 图形按视点分类*：

> **To**: @[XY-QWZ-PPT, p.334](attachment/XY-QWZ-PPT.pdf#page=334) @[XY-QWZ-PPT, p.442-443](attachment/XY-QWZ-PPT.pdf#page=442) 

链接的课件为各个视点的意义

> **摘录**(图像): [XY-QWZ-PPT, p.336](attachment/XY-QWZ-PPT.pdf#page=336)

<img src="attachment/48c7de663eac75f6355d69b13464c19f.png" width="573" alt="">

*各个软件过程活动中用到的图*:

1. 支持[[#第三章 需求分析|需求工程]]的UML图：
	1. 支持[[#获取软件需求]]的是 **用例图** @[[#UML 用例图:]]
	2. 支持[[#分析软件需求]]的UML图：
		1. 支持分析和建立用例的交互模型的是 **通信图**/**时序图** @[[#UML 时序图:]]
		2. 支持分析和建立分析类模型的是 **类图** @[[#UML 类图 - 类的画法:]] @[[#UML 类图 - 关系的画法:]]
		3. 支持分析和建立状态模型的是 **状态图** @[[#UML 状态图:]]
2. 支持[[#软件设计|软件设计]]的UML图:
	1. [[#概要设计]]（体系结构设计）主要是以下几种: @[[#体系结构的四种视图:]]
		1. 逻辑视图用 **包图** 画子系统划分和包间依赖，用 **构件图** 画构件的接口和依赖关系。@[[#UML 包图]] @[[#UML 构件图:]]
		2. 开发视图用源码的 **包和目录结构** 展示代码如何组织。
		3. 部署视图用 **部署图** 画运行节点、通信路径和软件工件的部署位置。@[[#UML 部署图:]]
		4. 运行视图可用 **活动图** 画并发与同步，用 **对象图** 画某一时刻的实例及其连接。@[[#UML 活动图:]] @[[#UML 对象图:]]
	2. [[#详细设计]]按具体任务选图: @[[#详细设计的 UML 选图:]]
		1. [[#用例设计]]从需求阶段的 **用例图** 和 **交互图** 出发，画用例实现的 **顺序图**（时序图），再从消息调用导出 **设计类图**。@[[#用例实现的顺序图:]]
		2. [[#类设计]]用 **类图** 细化属性、方法和类间关系，用 **活动图** 画方法的算法。对象的状态变化复杂时，再画 **状态图**。@[[#设计类的属性与方法:]]
		3. [[#数据设计]]用 **类图** 画持久数据的结构和关联，用 **活动图** 画数据的增删改查及校验流程。@[[#持久数据与访问操作:]]
		4. [[#子系统与构件的内部设计:|子系统和构件设计]]用 **交互图**（顺序图或通信图）画内部协作，用 **设计类图** 明确各元素的职责，必要时补 **状态图** 和 **活动图**。
	3. [[#详细设计评审]]对照 **用例图、顺序图和设计类图**，检查用例流程能否走通、每条调用消息在接收类中是否有对应的方法。@[[#用例、顺序图与设计类图的一致性:]]
3. [[#软件实现的过程:|软件实现与测试]]沿用需求和设计阶段的图。
	1. **编码**时按 **设计类图** 写类和方法，按 **顺序图** 落实对象间的调用，按 **活动图** 实现方法内部的逻辑
	2. 按[[#V 模型与测试级别:|V 模型]]选**测试**依据
		- **单元测试**可对照 **类图、活动图**
		- **集成测试**可对照 **构件图** 检查接口
		- **系统测试**可从 **用例图** 和用例描述提取场景
		- **验收测试**依据用户需求和验收标准

*另见[[#非 UML]]图*。结构化需求分析用 **[[#结构化需求建模和分析 - 数据流图:|数据流图]]** 画数据流动和加工，程序设计用 **[[#程序流程图:|程序流程图]]** 画算法，白盒测试用 **[[#程序流程图与 CFG|控制流图]]**（CFG）分析独立路径。

##### 用例及行为视点

###### UML 用例图:

> **To**: @[XY-QWZ-PPT, p.409](attachment/XY-QWZ-PPT.pdf#page=409)

*用例图概念*：

- **执行者** (Actor) @[XY-QWZ-PPT, p.410](attachment/XY-QWZ-PPT.pdf#page=410)
- **用例** (Use case) @[XY-QWZ-PPT, p.413](attachment/XY-QWZ-PPT.pdf#page=413)
- **用例间关系** @[XY-QWZ-PPT, p.416](attachment/XY-QWZ-PPT.pdf#page=416)
	- `<<include>>` @[XY-QWZ-PPT, p.417](attachment/XY-QWZ-PPT.pdf#page=417)
	- `<<extend>>` @[XY-QWZ-PPT, p.418](attachment/XY-QWZ-PPT.pdf#page=418)
	- `<<generalize>>`  
	  `<<inherit>>`
- 用例描述 @[XY-QWZ-PPT, p.421](attachment/XY-QWZ-PPT.pdf#page=421)
	- 用例名
	- 用例标识
	- 主要执行者
	- 目标
	- 范围
	- 前置条件
	- 交互动作

<u>示例</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.420](attachment/XY-QWZ-PPT.pdf#page=420)

<img src="attachment/18bfd17bc5d320ef8ad0ae9b2c2db831.png" width="537" alt="">

*画图技巧*：

将题目描述转为用例图：

- 反正先把你能想到的用例都**平铺**出来，**然后再加上用例间关系**的连线
- 显而易见的 **CRUD 用例**直接写出来然后连上主要的执行者
- `<<include>>` 只在题意提及/你觉得一个动作必须以另一个动作的发生为**前提**时加上
- `<<extend>>` 只在题目强调“如果xxx，就要xxx”这样的**条件语句**，说明了某个动作是一个一般都要执行的动作的**特例**时才加上
- `<<generalize>>`，课件里也叫 `<<inherit>>`，在题目强调某些动作是同一个动作的“**特殊形式**”时才写

*注意事项*：

- **语义上的关联性与 `<<include>>`**：不要用一个 "管理xxx" 的大用例把 CRUD 用例给 `<<include>>` 了，因为增删改查都是独立的动作，并没有说每次都要先 “管理xxx” 才做
- 由于我们有 "*前置条件*" 这一概念，很多时候用 `<<include>>` 强调显而易见的动作前提。题目特意表述成“干嘛干嘛前**要**干啥”的时候就要写 `[干啥] ---<<include>>---> [干嘛干嘛]`
  > e.g. “增加”，“删除”等用例前一般假设执行者已经“登录”
- 绘图注意事项：
	- **箭头方向**别画反
	- `<<include>>` 和 `<<extend>>` 都是虚线加线条箭头
	- `<<generalize>>` 要用**实线加空心箭头**
	
<u>例题</u>:

- **能否用用例图描述非功能需求**（拓展） @[[#T5-7:]]
- 购物系统（**应用题**，三种关系都用到了） @[[#Q2-1:]]
- 图书管理系统 (**应用题**) @[[#P(3)-1:]]

> __*Back to*__... <!-- omn@backlinks:v2:6a68d4adac48f2cb -->
>
> - **Further reading**: @[[#用例、顺序图与设计类图的一致性:]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

###### UML 时序图:

> **Ao**: @[XY-QWZ-PPT, p.445](attachment/XY-QWZ-PPT.pdf#page=445)

**通信图**和**时序图**都是用于刻画对象间的**消息传递**，分析如何通过交互协作完成功能的。由于时序图对交互先后顺序的建模更清晰，我们学习**时序图**(也叫 *顺序图*，但我选择用我先知道的名字)：

*图元规定*：

- **对象**
  > 顶部方框里面写字
- 对象名称 `<对象名>: <类名>`
- 生命线
  > 虚线
- 活跃期
  > 被 *生命线* 穿过的竖长方框
- **消息名称**
- **同步消息**
  <img src="attachment/bff08f8df2bea5fdcc1c24b257e0aa24.png" width="203" alt="">
- 异步消息
  <img src="attachment/c5a3ef62c58fff7830198278ef58a4d5.png" width="191" alt="">
- 带时延的消息
  <img src="attachment/4aede7fdb2432ad97caa7cb76ec83f7b.png" width="264" alt="">
- **返回消息**
  <img src="attachment/2e222c6b89d3a8423842e49680edd426.png" width="153" alt="">
- **自消息**
  <img src="attachment/5d3a00247517a7f86b2a996476b0491a.png" width="188" alt="">

<u>示例</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.450](attachment/XY-QWZ-PPT.pdf#page=450)

<img src="attachment/74072066d6e0cd69220e489c4c54b1b3.png" width="329" alt="">

*图元规则/补充 - 组合片段*：依旧是课件里不讲但作业里有你气不气

组合片段用于体现**控制流**，反正就是照着这张图中的那几个框画，其中 `loop`, `alt`, `opt`, `[<一些条件>]` 为固定的作图规则；注意 `alt` 块上下用一条虚线分开，下面还要有 `[else]`。

> **摘录**(图像): @[神秘韩国网站](https://kio15978.tistory.com/69)

<img src="attachment/a619f5d18cba90fca9b5ce54101f135d.png" width="532" alt="">

<u>例题</u>:

- **顺序图和通信图如何描述对象间交互方式**（拓展）@[[#T6-6:]]
- 确认订单的支付消息（**应用题**） @[[#T6-17:]]
- 商品信息录入（**应用题**）@[[#Q3-2:]]

> __*Back to*__... <!-- omn@backlinks:v2:31c16e87822474c9 -->
>
> - **Further reading**: @[[#用例实现的顺序图:]]
> - **See also**(UD): @[[#UML 多视点建模及图表分类:]]

###### UML 状态图:

> **Ao**: @[XY-QWZ-PPT, p.471](attachment/XY-QWZ-PPT.pdf#page=471)

*状态图基本概念*：@[XY-QWZ-PPT, p.472](attachment/XY-QWZ-PPT.pdf#page=472)

- **状态** @[XY-QWZ-PPT, p.475](attachment/XY-QWZ-PPT.pdf#page=475)
- 活动 @[XY-QWZ-PPT, p.472](attachment/XY-QWZ-PPT.pdf#page=472)
- 动作 @[XY-QWZ-PPT, p.472](attachment/XY-QWZ-PPT.pdf#page=472)
- 事件 @[XY-QWZ-PPT, p.472](attachment/XY-QWZ-PPT.pdf#page=472)
- **迁移** `[事件] [监护条件] [/ 动作]` @[XY-QWZ-PPT, p.476](attachment/XY-QWZ-PPT.pdf#page=476)
- 监护条件 @[XY-QWZ-PPT, p.476](attachment/XY-QWZ-PPT.pdf#page=476)
- 复合状态 @[XY-QWZ-PPT, p.474](attachment/XY-QWZ-PPT.pdf#page=474)

*绘制原则*：@[XY-QWZ-PPT, p.477](attachment/XY-QWZ-PPT.pdf#page=477)

<u>示例</u>: 

> **To**: @[XY-QWZ-PPT, p.473](attachment/XY-QWZ-PPT.pdf#page=473)

<img src="attachment/06eb104b6557eebbfcd0d4156089de83.png" width="676" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:a7ad0540c13d228a -->
>
> - **Further reading**: @[[#分析和建立状态模型(绘制状态图):]]
> - **See also**(UD): @[[#UML 多视点建模及图表分类:]]

###### UML 活动图:

> **Ao**: @[XY-QWZ-PPT, p.707-710](attachment/XY-QWZ-PPT.pdf#page=707)

*绘制方法*：

> **Ref**: @[XY-QWZ-PPT, p.708](attachment/XY-QWZ-PPT.pdf#page=708)

- 画几条竖线，每个被分出来长条就是 ***泳道***
- 确定每个泳道上的 ***对象***（名字加下划线）
- **开始结点**为黑球；**结束结点**为白边黑球(见<u>示例</u>)
- 圆角方框为 ***活动点*** 
- 菱形表示 ***决策点***
	- **表示判断**的一般用**长菱形**；常在出边上写“是”、“否”判断
	  > e.g.
	  > <img src="attachment/b774e1601d1fb66e5d88da4c3d14369c.png" width="219" alt="">
	- **不写内容的斜正方形**用于单纯给几个活动当一个出口的落脚点
	  > e.g. 
	  > <img src="attachment/849bde614080186133e7389b4331a60d.png" width="236" alt="">
	
	决策点的分支和汇合要相互对应
- 用边把这些点连起来，上面写 `[<条件>]` 表示从一个决策点出来在何条件下走这一边

*分叉/合并 与 分支/汇合*:

课件里好像没得，但反正就是这么画的，意义不同

- **分支及汇合**：菱形。分支条件互斥且完备，只走一条，汇合处无需等待其他路径
- **分叉及合并**：粗条。分叉后并行执行，合并处等待各路完成再继续。合编课件称菱形出口为“合并”、并行同步为“汇合”，按图符区分

  <img src="attachment/291f246aaf3cf365187e6e55dadca038.svg" width="310" alt="">

<u>示例</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.711](attachment/XY-QWZ-PPT.pdf#page=711)

<img src="attachment/32d224698ed789753f32a141217da90d.png" width="650" alt="">

*在详细设计中的使用*：

| 详细设计活动   | 笔记对应小点            | 课件页码              |
| -------- | ----------------- | ----------------- |
| 用例设计     | @[[#用例设计]]         | p.722             |
| 类设计      | @[[#设计类的属性与方法:]]   | p.773、782         |
| 数据设计     | @[[#持久数据与访问操作:]]   | p.797             |
| 子系统和构件设计 | @[[#子系统与构件的内部设计:]] | p.800、802、815–816 |

<u>例题</u>:

- 新闻浏览和后台管理的两张活动图 @[[#P(3)-2:]]
- 学生下载课件的登录分支与泳道 @[[#P(3)-3:]]
- 停车收费的角色分工和计费分支 @[[#P(3)-4:]]
- 考试系统（**应用题**）@[[#Q2-2:]]

> __*Back to*__... <!-- omn@backlinks:v2:574257b131d7e813 -->
>
> - **Further reading**: @[[#详细设计的 UML 选图:]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

##### 部署及结构视点

> [!info] 类图
> 
>> **Ao**: @[XY-QWZ-PPT, p.453](attachment/XY-QWZ-PPT.pdf#page=453)
> 
> *图形意味*：
> 
> - **结点**表示一个**类**
> - **边**表示类间**关系**

###### UML 类图 - 类的画法:

*图元规则*：

按照下面这个框画，当没有属性或没有方法时需要留下一个里面是棍母的框（**不能少画一格**）

> **摘录**(图像): [XY-QWZ-PPT, p.454](attachment/XY-QWZ-PPT.pdf#page=454)

<img src="attachment/f14ffe4e0125d3df296f5c47bf3a9aec.png" width="144" alt="">

- 属性 @[XY-QWZ-PPT, p.455](attachment/XY-QWZ-PPT.pdf#page=455)
- 方法 @[XY-QWZ-PPT, p.456](attachment/XY-QWZ-PPT.pdf#page=456)
- 接口 @[XY-QWZ-PPT, p.457](attachment/XY-QWZ-PPT.pdf#page=457)
  <img src="attachment/2c0c2f8559b4fded9af6d156ee9f85fb.png" width="358" alt="">

*属性*：

冷知识，*属性* 和 *方法* 名前的那个**加减小标记**不是 Markdown 无序列表，要按照实际意义选用，如果你不知道我在说什么请看课件里的“**可见性**” @[XY-QWZ-PPT, p.455](attachment/XY-QWZ-PPT.pdf#page=455)

还有很多可选字段，但考试不会让你写一个 `#whatever: integer 0..* = 0 {static}` 这样的属性，随便看两眼记住下面这几个重要的然后看个<u>示例</u>就行.

- `-`: 表示**私有**
  > e.g. `-password`
- `+`: 表示**公开**
  > e.g. `+username`
- `: <type>`: 需要明确属性的**数据类型**时写
  > e.g. `+score: integer`
- `= <init-val>`: 需要**初始化值**时写
  > e.g. `-password: string = 114514`

例题在 Further reading 里找

> __*Back to*__... <!-- omn@backlinks:v2:2d951431fa99777a -->
>
> - **Further reading**:
>     - @[[#分析和建立分析类模型:]]
>     - @[[#UML 类图 - 关系的画法:]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]
j
###### UML 类图 - 关系的画法:

> **前置**: @[[#UML 类图 - 类的画法:]]

*图元规则*：

- **多重性**: `1`, `n` 或 `*`, `1..2`, `1..n` 或 `1..*` 等写连线的两端表示数量对应关系
- **关联名**: 相当于注释，写在连线的中间

*类间关系*:

> **摘录**(图像): @[XY-QWZ-PPT, p.464](attachment/XY-QWZ-PPT.pdf#page=464)

<img src="attachment/6901a0c7287ae82bf21f098e1cc7e27d.png" width="644" alt="">

- **聚合**和**组合** @[XY-QWZ-PPT, p.460](attachment/XY-QWZ-PPT.pdf#page=460)
  <img src="attachment/a25504a8a6c908254927677aee60513d.png" width="49" alt=""> <img src="attachment/f6324fd5a4f20b10a95ae02a21847090.png" width="62" alt="">
- **依赖** @[XY-QWZ-PPT, p.461](attachment/XY-QWZ-PPT.pdf#page=461)
  <img src="attachment/7488d1844fe677c8828bd20fd4b85a98.png" width="317" alt="">
- **实现** @[XY-QWZ-PPT, p.462](attachment/XY-QWZ-PPT.pdf#page=462)
  <img src="attachment/ba3b067dae42558b90c787de798be969.png" width="323" alt="">
- **继承** @[XY-QWZ-PPT, p.463](attachment/XY-QWZ-PPT.pdf#page=463)
  <img src="attachment/8f2a357331d11a86e3b45b10069ffd32.png" width="259" alt="">
- **关联**
  (放了一张两个方框用一条直线连起来的图)

*注意事项*：@[XY-QWZ-PPT, p.465](attachment/XY-QWZ-PPT.pdf#page=465)

- 排列方向
- 箭头方向
- 字的位置
- 命名规范

<u>例题</u>: **六种关系的语义**(多说点) @[[#T10-12:]]

更多例题见 Further reading

> __*Back to*__... <!-- omn@backlinks:v2:631940e654fcd6af -->
>
> - **Prerequite**: @[[#面对对象的核心概念:]]
> - **Further reading**:
>     - @[[#分析和建立分析类模型:]]
>     - @[[#设计类的关系与多重性:]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

###### UML 对象图:

不常用，不知道考不考，反正和类图差不多

> **Ao**: @[XY-QWZ-PPT, p.467](attachment/XY-QWZ-PPT.pdf#page=467)

类图在系统的运行过程中某个时刻点上或某一时间段内的实例化样本，是一种静态瞬时快照

- 对象名称 `<对象名>: <类名>`
- 其他和类图基本一样

> __*Back to*__... <!-- omn@backlinks:v2:2023adbfb0e93886 -->
>
> - **See also**(UD): @[[#UML 多视点建模及图表分类:]]

###### UML 包图:

> **To**: @[XY-QWZ-PPT, p.624-627](attachment/XY-QWZ-PPT.pdf#page=624)

包图用于刻画**包间的构成和依赖**关系

*包*：

> **摘录**(图像): @[XY-QWZ-PPT, p.625](attachment/XY-QWZ-PPT.pdf#page=625)

<img src="attachment/0855d752a1b2a9dc3ca0c1b148c7ebc6.png" width="138" alt="">

*绘制规则*：

- 画一堆上面那样的框当**结点**，加入一些**边**表示包间的关系
- *包* 可以被**嵌套**，常把几个包放在一起表示一个**层级**

<u>示例</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.627](attachment/XY-QWZ-PPT.pdf#page=627)

<img src="attachment/02eec987f833b12473b8fed4f90ff10a.png" width="427" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:15dfa14afd09d2f8 -->
>
> - **Further reading**: @[[#体系结构的四种视图:]]
> - **See also**(UD):
>     - @[[#提纲对应:]]
>     - @[[#UML 多视点建模及图表分类:]]

###### UML 构件图:

> **To**: @[XY-QWZ-PPT, p.628-630](attachment/XY-QWZ-PPT.pdf#page=628)

构件图用于表示构件及**构件间的构成和依赖**关系

*绘制规则*：照着下面的图画

> **摘录**(图像): @[XY-QWZ-PPT, p.630](attachment/XY-QWZ-PPT.pdf#page=630)

<img src="attachment/d01b541d27d719d53b8d3c1902f7d0f4.png" width="595" alt="">

<u>示例</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.632](attachment/XY-QWZ-PPT.pdf#page=632)

<img src="attachment/060c71de37b73fc51d01fea1a5680af7.png" width="502" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:96ea1a02100fc11f -->
>
> - **Further reading**: @[[#体系结构的四种视图:]]
> - **See also**(UD): @[[#UML 多视点建模及图表分类:]]

###### UML 部署图:

> **To**: @[XY-QWZ-PPT, p.634-639](attachment/XY-QWZ-PPT.pdf#page=634)

**部署图**看软件的物理分布。把可执行工件画在运行节点内，用边表示节点通信。描述性部署图画节点类型，实例性部署图画某个配置中的具体节点。

- 节点
- 工件: `<<artifact>>` @[XY-QWZ-PPT, p.635](attachment/XY-QWZ-PPT.pdf#page=635)
- 构件
- 边 @[XY-QWZ-PPT, p.636](attachment/XY-QWZ-PPT.pdf#page=636)

<u>示例</u>:

> **摘录**(图像): @[XY-QWZ-PPT, p.637](attachment/XY-QWZ-PPT.pdf#page=637)

<img src="attachment/f5400fd55dea2e2c37fd424b8c2907f3.png" width="620" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:5f56329027f12baa -->
>
> - **Further reading**: @[[#体系结构的四种视图:]]
> - **See also**(UD):
>     - @[[#体系结构设计一般过程:]]
>     - @[[#UML 多视点建模及图表分类:]]


#### 非 UML

###### 结构化需求建模和分析 - 数据流图:

> **摘录**(图像): @[XY-QWZ-PPT, p.313](attachment/XY-QWZ-PPT.pdf#page=313)

<img src="attachment/72ccc7a999b5892aeabf886e2cb072d1.png" width="518" alt="">

<u>示例</u>:

> **To**: @[XY-QWZ-PPT, p.314](attachment/XY-QWZ-PPT.pdf#page=314)

<img src="attachment/8ef0b8fe7cf71567077954cbd496aae3.png" width="428" alt="">

> __*Back to*__... <!-- omn@backlinks:v2:8a80dd6c55e995da -->
>
> - **See also**(UD):
>     - @[[#知识点索引:]]
>     - @[[#UML 多视点建模及图表分类:]]

###### 程序流程图:

> **To**: @[XY-QWZ-PPT, p.712-715](attachment/XY-QWZ-PPT.pdf#page=712)

*绘制方法*：

> **摘录**(图像): @[XY-QWZ-PPT, p.713-714](attachment/XY-QWZ-PPT.pdf#page=713)

<img src="attachment/9bbcc95acc290b9267ef8610cbfbaba0.png" width="598" alt="">
<img src="attachment/687a1727ba3bba8258a4c64811df5d05.png" width="597" alt="">

<u>示例</u>: 流程图的三个基本结构 @[XY-QWZ-PPT, p.716-718](attachment/XY-QWZ-PPT.pdf#page=716)

> __*Back to*__... <!-- omn@backlinks:v2:6964eefd65271203 -->
>
> - **Further reading**: @[[#程序流程图与 CFG:]]
> - **See also**(UD): @[[#UML 多视点建模及图表分类:]]

###### 软件体系结构四种视图(LINK):

> **To**: @[[#体系结构的四种视图:]]

---

## 作业题全收集

没得往年考题，有的全是还在猛猛考 jvav 的老版本试卷，所以只能看 QWZ 布置的作业来猜大概考啥玩意

### 作业1（软件工程概述）

> **Ref**: 260915 截止的 “软工 01 次作业作业” (真的叫这个名字)

> **Bo**:
> 
> - 第1章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
> - 第2章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

#### Chap1 (Chap1-1) Asgn

###### T1-3:

> 1-3：内部质量与外部质量的区别，结合具体程序分析。

- **外部质量**从用户角度看程序运行时的表现，包括正确性、友好性、高效性、易用性和可靠性。
- **内部质量**从开发者角度看代码和结构，包括可理解性、可维护性、可扩展性和可重用性。

<u>示例</u>：用 `def max3(a, b, c): return max(a, b, c)` 求三个整数的最大值。输入 `(-3, -1, -2)` 可得到 `-1`，输入 `(3, 3, 1)` 可得到 `3`，这两例检查的是**外部质量**中的正确性。函数职责单一、命名清晰，且计算与输入输出分离，便于单独测试和重用，体现了**内部质量**

> __*Back to*__... <!-- omn@backlinks:v2:a16d9ba1c96496cb -->
>
> - **Related knowledge**: @[[#程序的内部质量与外部质量:]]

###### T1-4:

> 1-4：内部质量不高与外部质量差的后果及高质量程序特征

- **内部质量不高**时，代码难读，缺陷难定位。修改一处容易引入新错误，增加维护和扩展成本。
- **外部质量差**时，计算结果可能出错，操作费时，甚至频繁中断服务。用户可能放弃使用，严重时还会造成经济损失或人身伤害。
- **高质量程序**既要运行正确、可靠、高效，界面友好、易用，又要使代码易理解、易维护、易扩展、可重用。

> __*Back to*__... <!-- omn@backlinks:v2:a16d9ba1c96496cb -->
>
> - **Related knowledge**: @[[#程序的内部质量与外部质量:]]

###### T1-5:

> 1-5：编写高质量程序的方法及原因

1. **遵循编码风格**。统一命名和缩进，用注释说明设计意图，减少理解和修改时的误判。
2. **采用程序设计方法**。划分职责单一、接口清晰的模块，做到高内聚、低耦合。校验输入并处理异常，避免局部错误扩散。
3. **重用代码**。选用满足需求且经过验证的函数库或构件，减少重复实现及由此引入的缺陷。
4. **结对编程**。一人编写，一人同步复审，定期交换角色，及时发现逻辑错误和遗漏的边界情况。

再通过**代码审查、静态分析和测试**检查编码规范及运行结果，修复缺陷后复测。

> __*Back to*__... <!-- omn@backlinks:v2:0ab7556b70a5724a -->
>
> - **Related knowledge**: @[[#程序质量保障:]]

###### T1-13:

> 1-13：程序与软件的区别与关系

- **程序**是用程序设计语言描述、可由计算机理解和处理的一组语句序列。一个程序可以由多个模块、多个文件组成。@[XY-QWZ-PPT, p.5](attachment/XY-QWZ-PPT.pdf#page=5) @[XY-QWZ-PPT, p.8](attachment/XY-QWZ-PPT.pdf#page=8)
- **软件**由**程序、数据和相关文档**组成，三者共同支持特定功能和性能要求。@[XY-QWZ-PPT, p.86](attachment/XY-QWZ-PPT.pdf#page=86)

<u>示例</u>：购票软件中，查询余票的程序处理车次和席位数据，需求文档描述查询规则，使用说明指导用户操作。程序是软件中可执行的部分。

> __*Back to*__... <!-- omn@backlinks:v2:be9ba026585f1f97 -->
>
> - **Related knowledge**: @[[#软件的构成:]]

###### T1-18:

> 1-18：结合 12306、微信等软件，说明正确性、可靠性、安全性、私密性和可维护性的内涵。

| 质量要素     | 内涵                                  | 示例                            |
| -------- | ----------------------------------- | ----------------------------- |
| **正确性**  | 在预定环境下满足规格说明和用户要求                   | 12306 按所选日期、区间、席别给出相应票价       |
| **可靠性**  | 在规定条件和时间内持续完成预期功能而不发生故障             | 在规定的并发量下，购票服务能在整个售票时段正常运行     |
| **安全性**  | 系统安全关注避免人身、财产等损害，信息安全关注防止非法获取、篡改和使用 | 支付超时后核对交易状态以避免重复扣款，拒绝未授权的退票请求 |
| **私密性**  | 保护个人信息和通信内容，限制对它们的收集、使用和披露          | 微信聊天记录仅向有权查看的人展示              |
| **可维护性** | 便于修复缺陷、增强功能或适应环境变化                  | 票价规则变化时，可集中修改计价模块并验证影响        |

> __*Back to*__... <!-- omn@backlinks:v2:1e328385c002b7fa -->
>
> - **Related knowledge**: @[[#软件质量的要素:]]

###### T1-22:

> 1-22：软件系统复杂性体现与开发挑战

*复杂性*：代码、模块、数据和参与人员多，各模块相互依赖。并发执行时状态组合多，故障很难复现。需求和运行环境还会持续变化。

*开发挑战*：把各方要求落实为一致、可验证的需求，划清模块职责和接口，集成后仍要保证功能、性能和可靠性。

*组织上的困难*：估算工作量、安排分工和依赖次序，协调团队间的接口变更，保持需求、设计、代码和测试一致，在工期和成本限制下完成质量检查。

> __*Back to*__... <!-- omn@backlinks:v2:a7936f9e0e721906 -->
>
> - **Related knowledge**: @[[#软件工程的复杂性:]]
> - **See also**(UD): @[[#提纲对应:]]

#### Chap2 (Chap1-2) Asgn.

###### T2-7:

> 2-7：怎样理解“系统的、可量化的、规范化的”？

- **系统化**要求统筹开发、运行和维护，给出完整的目标、原则、过程、活动及相应方法，使各环节相互衔接。
- **可量化**要求用数据描述工作量、成本、进度和质量。例如对照计划与实际完成的功能点数，判断进度偏差。
- **规范化**要求遵循统一的语言、编码、文档与质量标准，便于团队协作和检查各阶段的制品。

> __*Back to*__... <!-- omn@backlinks:v2:99014a309b717fe7 -->
>
> - **Related knowledge**: @[[#软件工程的认识:]]

###### T2-8:

> 2-8：软件工程三要素之间有什么关系？请说明面向对象软件工程三个构成要素的具体内涵。

*三要素的关系*：

> **Ref**: @[XY-QWZ-PPT, p.157-160](attachment/XY-QWZ-PPT.pdf#page=157)

- **过程**规定做什么、先后次序以及应交付的制品
- **方法**回答每项工作怎样做，为过程提供技术支持
- **工具**辅助执行过程和运用方法。三者共同保证软件质量

*面向对象软件工程中的三要素*：以开发购票系统为例。

| 要素     | 具体体现                                                        |
| ------ | ----------------------------------------------------------- |
| **过程** | 每轮选定一组用例，完成**面向对象分析、设计、编码和测试**，交付可运行的版本                     |
| **方法** | 由“提交订单”识别订单、车票等对象，用 **UML** 类图描述结构，用顺序图描述对象如何协作，再将类和操作落实为代码 |
| **工具** | 用 **PlantUML** 绘制模型，用 Eclipse 编写和调试程序，用 JUnit 测试订单类         |

> __*Back to*__... <!-- omn@backlinks:v2:0705f3b2907a9f41 -->
>
> - **Related knowledge**:
>     - @[[#软件工程的三要素:]]
>     - @[[#面对对象的三要素:]]

###### T2-9:

> 2-9：软件工程目标与一般工程目标的共性与差异

*共性*：在成本、工期、人员等约束下，按计划交付满足用户要求、达到约定质量的产品。

*差异*：以建筑工程为例，质量目标侧重实体的结构安全、施工精度和耐久性。软件工程面向持续演化的逻辑产品，目标覆盖开发、运行和维护。除了功能正确、运行可靠，还要便于修改、扩展和验证，使需求变化后仍能以可接受的成本维持质量。@[XY-QWZ-PPT, p.167](attachment/XY-QWZ-PPT.pdf#page=167)

> __*Back to*__... <!-- omn@backlinks:v2:079097cd723b9e8b -->
>
> - **See also**(UD):
>     - @[[#其他作业题:]]
>     - @[[#提纲对应:]]

###### T2-10:

> 2-10：面向对象程序设计体现的软件工程原则及示例

以购票系统为例。

- **抽象和建模**。提取车次、车票和订单等类，用类图表达静态关系，用顺序图描述购票时对象的协作。
- **分而治之、模块化**。把购票分解为查票、锁座、支付等子任务，分别交给职责明确的类，通过接口协作。
- **信息隐藏**。订单状态由订单类维护，对外提供付款、取消等操作，调用者不能随意改写状态。
- **软件重用**。不同支付方式实现同一支付接口，复用订单处理流程和已有的支付组件。
- **关注点分离**。界面类负责显示结果，业务类负责计算票价，更换界面时无需重写计价规则。打印车票时只调用打印接口，具体设备由相应的实现类控制。
- **双向追踪**。关联购票用例、订单类和测试用例。修改需求时可以定位实现代码，发现缺陷时也可以回查需求。
- **工具辅助**。借助开发环境重命名方法并同步更新引用，用自动化测试检查修改结果。

> __*Back to*__... <!-- omn@backlinks:v2:42a5726c812770ea -->
>
> - **Related knowledge**:
>     - @[[#软件工程的原则:]]
>     - @[[#类的设计原则:]]

### 作业2（软件过程）

> **Ref**: 260929 截止的 “软工 02 次作业”

> **Bo**:
> 
> - 第3章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
> - 第16章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

#### Chap3 (Chap2) Asgn.

###### T3-1:

> 3‑1：软件过程模型和软件生存周期这两个概念有何区别和联系？

- **软件生存周期**描述软件从提出开发到最终退役所经历的整个时期，涉及需求分析、设计、实现、测试、部署、运行和维护等阶段。@[XY-QWZ-PPT, p.96-98](attachment/XY-QWZ-PPT.pdf#page=96)
- **软件过程模型**描述开发和维护要开展哪些活动、活动的输入输出及其逻辑关系。@[XY-QWZ-PPT, p.198-199](attachment/XY-QWZ-PPT.pdf#page=198)

*联系*：过程模型给出生存周期内各项活动的组织方式。例如瀑布模型按阶段推进，迭代模型则在多轮开发中重复分析、设计、实现和测试。

> __*Back to*__... <!-- omn@backlinks:v2:cc2dc3628acb1ce0 -->
>
> - **See also**(UD):
>     - @[[#第二章-其他作业题:]]
>     - @[[#提纲对应:]]
> - **See also**: @[[#软件开发的全过程:]]

###### T3-2:

> 3‑2：请对比和分析迭代模型、增量模型和螺旋模型之间的差异性。

| 模型 | 每轮如何组织工作 | 适用情形 |
| --- | --- | --- |
| **迭代模型** | 每轮选择部分已明确的需求，经历分析、设计、实现和测试，再根据反馈调整下一轮 | 需求难以一次说清、变化较大 |
| **增量模型** | 先做总体需求分析和概要设计，再按功能分成若干增量，分别详细设计、编码、测试，逐步集成。各增量可并行开发 | 总体需求较明确、较稳定，功能可分批交付 |
| **螺旋模型** | 由风险驱动，结合迭代和原型，每轮经历制订计划、风险分析、实施工程和客户评估 | 需求不明确且开发风险高，管理较复杂 |

*区分*：迭代强调**多轮反馈和调整**，增量强调**分批增加功能**，两者可以结合。螺旋模型还用**风险分析**决定本轮如何推进。@[XY-QWZ-PPT, p.224](attachment/XY-QWZ-PPT.pdf#page=224)

<u>教材补充</u>：原题还列出**统一过程模型**。它由用例驱动，以体系结构为核心，借助 UML 建模，按初始、细化、构造、发布四个阶段组织迭代。@(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

> __*Back to*__... <!-- omn@backlinks:v2:226c267bff20c92a -->
>
> - **Related knowledge**: @[[#传统软件过程模型对比与选用:]]
> - **See also**(UD): @[[#提纲对应:]]

###### T3-3:

> 3‑3：开发一个软件项目为什么需要软件过程模型？如果没有过程模型的指导，将会产生什么样的情况？

- **过程模型**明确各活动的任务、次序、输入和产出，便于安排人员、估算资源、检查进度和质量。
- **缺少指导时**，各人按自己的理解推进，容易遗漏工作或重复劳动。例如接口尚未约定就分别编码，集成时才发现数据格式不一致，导致返工、延期和成本增加。

> **也见**: [[#T4-7:]]: 软件需求的意义

> __*Back to*__... <!-- omn@backlinks:v2:83b2ed54390f8411 -->
>
> - **See also**(UD):
>     - @[[#第二章-其他作业题:]]
>     - @[[#提纲对应:]]

###### T3-6:

> 3‑6：如果要为某企业开发一个业务信息系统，系统的需求来自一线业务工作人员，但是用户并不清楚要做成什么样的信息系统，需要不断进行交流和反馈。针对这一软件项目，请问采用何种软件过程模型或者方法较为合适？为什么？

首选**原型模型**。一线人员熟悉业务，但难以直接描述系统。用可操作的原型把界面和业务流程展示出来，便于他们发现偏差。@[XY-QWZ-PPT, p.222](attachment/XY-QWZ-PPT.pdf#page=222)

*做法*：先收集主要业务场景，快速搭建原型，让用户试用并评价。按反馈修改原型，反复确认业务规则、操作步骤和异常处理，再据此开发正式系统。后续需求仍有变化时，可结合短迭代持续交付。

> __*Back to*__... <!-- omn@backlinks:v2:226c267bff20c92a -->
>
> - **Related knowledge**: @[[#传统软件过程模型对比与选用:]]
> - **See also**(UD): @[[#提纲对应:]]

###### T3-8:

> 3‑8：为什么说传统的软件过程模型是重型的，体现在哪里？为什么说敏捷方法是轻型的，体现在哪里？

| 比较项 | 传统重型方法 | 敏捷轻型方法 |
| --- | --- | --- |
| 计划与协作 | 预先制订详细计划，按规定过程和文档交接工作 | 重视人员直接沟通和客户合作，按反馈调整近期计划 |
| 质量与交付 | 以文档为中心，编写、维护和评审各阶段文档的工作量大，可运行软件通常交付较晚 | 以代码和可运行软件为中心，保留必要文档，短周期开发、测试和交付 |
| 应对变化 | 需求改变后需同步修订多份制品，协调成本高 | 依据反馈调整需求优先级，在后续迭代中尽快验证修改 |

*轻重之别*：主要看过程控制、文档及其维护的工作量。敏捷仍需要计划、文档和质量检查。

> __*Back to*__... <!-- omn@backlinks:v2:bfacc76fa0b1dc5c -->
>
> - **Related knowledge**:
>     - @[[#敏捷方法:]]
>     - @[[#重型开发与敏捷开发的对比:]]

###### T3-11:

> 3‑11：群体化软件开发方法是一种基于群体的开发方式，请对比分析基于群体的开发与基于团队的开发二者有何本质的区别。

*本质区别*：开发边界是否开放，谁能参与、如何组织协作以及成果怎样共享。

| 比较项 | 基于团队的开发 | 基于群体的开发 |
| --- | --- | --- |
| 参与和资源 | 团队边界相对封闭，主要依靠内部人员和资源 | 通过互联网平台开放参与，汇聚大众的知识和资源 |
| 组织方式 | 按共同目标集中协调，分工落实到成员 | 以社区为依托，参与者自主认领任务、协商合作或竞争，维护者评审和整合贡献 |
| 成果和目标 | 以按计划完成生产和交付为主，成果通常限于项目内部 | 共享源代码、知识和成果，兼顾软件创作与生产 |

> __*Back to*__... <!-- omn@backlinks:v2:269b0f5d742db7c2 -->
>
> - **Related knowledge**: @[[#群体化软件开发:]]

#### Chap16 (Chap8) Asgn. #Pending

###### T16-1:

> 16‑1：与一般性项目（如建筑项目）相比较，软件项目有何特点？

- **对象和过程**。建筑项目交付实体，需要现场施工。软件项目交付逻辑产品，主要工作是分析、设计和实现，复制成品无须重复开发。
- **复杂性和易变性**。软件内部逻辑和运行状态复杂，缺陷隐蔽。用户要求常难以事先确定，变更会影响多种制品。
- **度量和估算**。建筑可按已完成的实物工程量检查进度。软件的完成程度和质量较难直接观察，成本、进度和工作量也较难估算。

> **Ref**: @[XY-QWZ-PPT, p.1010](attachment/XY-QWZ-PPT.pdf#page=1010)

###### T16-2:

> 16‑2：软件度量、测量、估算三者之间有何本质性区别？

三者都定量描述软件产品、开发过程或资源的属性。按课件的区分，先看属性能否直接取得，再看是评价已有状态，还是预测未来。@[XY-QWZ-PPT, p.1025-1027](attachment/XY-QWZ-PPT.pdf#page=1025)

| 概念 | 属性及取得方式 | 示例 |
| --- | --- | --- |
| **度量** | 直接取得简单属性的数值 | 统计某版本有 10 KLOC（1 万行代码），已发现 20 个缺陷 |
| **测量** | 由简单属性的度量值计算复杂属性，反映实时或事后状态 | 该版本已发现的缺陷密度为 $20/10=2$ 个/千行 |
| **估算** | 事前借助历史数据、经验或模型预测复杂属性 | 若新版本预计有 15 KLOC，按历史生产率 3 KLOC/人月，预估工作量为 $15/3=5$ 人月 |

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### T16-4:

> 16‑4：请简要说明软件估算的结果有何用途。不准确的软件估算会带来什么样的后果？

*用途*：估算规模、工作量、工期和成本，为投标报价、签订合同、制定进度计划、安排人员与预算提供依据。实施中对照计划和实际投入，及时发现偏差。

*估算失准的后果*：

- **低估**会使报价偏低、人员和工期不足，可能压缩测试时间，导致质量下降、超支或延期。
- **高估**会使报价过高，可能失去项目。若按过高估算投入资源，还会造成人员闲置和资金浪费。

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### T16-6:

> 16‑6：请指出图 16.22 中的关键路径，并求该项目至少需要多少个工作日。
>
>> **X2**(img): @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
>
> <img src="attachment/cd22ac5915170cba5caf20fca891c920.png" width="628" alt="">

| 从 A1 到 A10 的路径 | 工期（工作日） |
| --- | ---: |
| A1 → A2 → A3 → A5 → A10 | $5+3+6+3+2=19$ |
| **A1 → A2 → A4 → A6 → A10** | $5+3+7+5+2=22$ |
| A1 → A7 → A8 → A9 → A10 | $5+5+4+4+2=20$ |

A10 须等 A5、A6、A9 全部结束才能开始。各分支可并行时，**关键路径**为 **A1 → A2 → A4 → A6 → A10**，最短工期为 **22 个工作日**。@[XY-QWZ-PPT, p.1045](attachment/XY-QWZ-PPT.pdf#page=1045)

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

###### T16-11:

> 16‑11：软件开发过程中的软件质量保证活动有哪些？它们是如何进行软件质量保证的？

软件质量保证贯穿开发全过程，使项目组和管理层了解质量是否达到预定目标。@[XY-QWZ-PPT, p.1073-1078](attachment/XY-QWZ-PPT.pdf#page=1073)

1. **明确要求、制定标准和规程**。与用户确认需求和验收条件，规定文档、编码及评审的要求，为检查提供依据。
2. **审核工作产品**。评审需求、设计文档和代码，发现遗漏、矛盾及不符合规范之处，形成审核报告。
3. **审查开发活动**。检查分析、设计、编码等工作是否遵循约定的过程和规程，记录偏差。
4. **分析和测试代码**。用静态分析查找潜在缺陷，运行测试用例比较实际与预期结果，形成测试报告。
5. **报告并跟踪改进**。独立于开发组的质量保证小组记录不符合项及严重程度，向项目组和管理层报告，跟踪整改并复查结果。

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

---

### 作业3（需求分析）

> **Ref**: 261023 截止的 “软件工程作业”

> **Bo**:
> 
> - 第4章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
> - 第5章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
> - 第6章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

#### Chap4 (Chap3-1) Asgn.

###### T4-1:

> 4‑1：软件系统的利益相关者可以表现为哪些形式？硬件或软件系统是否可以作为软件系统的利益相关者？

*表现形式*：**人**（用户、客户代表、开发者）、**组织**（委托单位、运营机构）、**系统**（与目标软件交互的其他系统）。

**可以**。硬件设备和软件系统只要与目标软件发生交互，就可能对它提出要求。例如看护机器人要求看护软件按约定的协议发送控制指令，支付系统要求购票软件按约定的格式提交支付请求。

> __*Back to*__... <!-- omn@backlinks:v2:665be5e22b495166 -->
>
> - **Related knowledge**: @[[#识别软件的利益相关方:]]

###### T4-3:

> 4‑3：软件需求有哪些形式？每种形式的软件需求关注点有何差别？

| 需求形式 | 关注点 | 举例 |
| --- | --- | --- |
| **功能性需求** | 系统提供什么服务，在特定场景下表现出什么行为 | 输入出发地、目的地和日期，查询符合条件的车次 |
| **软件质量需求** | 系统应达到什么质量水平 | 外部质量包括性能、可靠性、易用性等，内部质量包括可维护性、可扩展性等 |
| **软件开发约束性需求** | 开发与交付须遵守哪些限制 | 在规定的成本和工期内交付，支持指定的运行平台 |

后两类合称**非功能性需求**。@[XY-QWZ-PPT, p.290](attachment/XY-QWZ-PPT.pdf#page=290)

> __*Back to*__... <!-- omn@backlinks:v2:18f80b47c164900a -->
>
> - **Related knowledge**: @[[#软件需求的类别:]]

###### T4-7:

> 4‑7：为什么软件需求很重要？如果软件需求不可验证，会对软件项目的验收带来什么样的问题？

*重要性*：

- **价值所在**。需求说明软件要为谁解决什么问题。
- **开发依据**。需求指导设计、编码和测试。需求缺陷发现得越晚，受影响的制品往往越多，返工成本越高。
- **验收标准**。供需双方据此判断交付的软件是否满足约定。

*不可验证的后果*：验收时缺少客观的通过条件，双方容易产生争议。例如只要求“查询要快”，无法判定 3 秒是否合格。约定测试环境、数据量和并发量后，再规定“查询响应时间不超过 2 秒”，就能据此验收。

> __*Back to*__... <!-- omn@backlinks:v2:a3566af77eee37c3 -->
>
> - **Related knowledge**: @[[#软件需求的意义:]]
> - **See also**: @[[#T3-3:]]

###### T4-8:

> 4‑8：需求工程包含哪些要素？每一种要素有何用途？

- **过程**规定要做哪些工作、按什么次序做、各阶段交付什么制品，便于组织和检查需求工作。
- **方法学**指导如何抽象、建模和分析需求，帮助团队逐步澄清需求、发现并解决问题。
- **工具**支持上述活动。例如用建模工具绘制 UML 图，用原型工具演示业务流程，用 Git 管理文档和模型的版本。

> __*Back to*__... <!-- omn@backlinks:v2:b406fe202d205785 -->
>
> - **Related knowledge**: @[[#需求工程三要素:]]

###### T4-9:

> 4‑9：需求工程的过程有哪几个步骤，每个步骤的任务和目的是什么？

*一般过程*：@[XY-QWZ-PPT, p.303](attachment/XY-QWZ-PPT.pdf#page=303)

1. **获取软件需求**。明确问题和解决方案，从利益相关方导出或构思需求，得到初步软件需求。
2. **分析软件需求**。确定优先级，精化需求，建立需求模型，发现并解决遗漏和冲突。
3. **文档化软件需求**。结合模型和文字，完整记录功能性需求、非功能性需求及优先级，形成软件需求规格说明书。
4. **确认和验证软件需求**。评审文档和模型，试用原型，核对需求是否符合用户意图、表达是否准确一致，发现问题后返回相应步骤修正。

*贯穿全过程的工作*：**软件需求管理**，包括变更管理、追溯管理和配置管理。记录需求来源，评估变更影响，维护需求基线。@[XY-QWZ-PPT, p.348](attachment/XY-QWZ-PPT.pdf#page=348)

> __*Back to*__... <!-- omn@backlinks:v2:7f144bf48e95faae -->
>
> - **Related knowledge**: @[[#需求工程的一般过程:]]

###### T4-11:

> 4‑11：何为需求工程的方法学？它可为需求工程的开展提供哪些方面的支持？

需求工程的**方法学**是一套指导需求工程师理解、表达和精化软件需求的方法与策略。@[XY-QWZ-PPT, p.306-308](attachment/XY-QWZ-PPT.pdf#page=306)

1. **抽象**解决“抓住什么”的问题。如结构化方法关注数据及其处理，面向对象方法关注对象、行为及交互。
2. **建模**解决“怎样表达”的问题。用自然语言、数据流图或 UML 图等描述需求，便于各方理解和交流。
3. **分析**解决“怎样逐步弄清细节”的问题。检查需求间的关系，发现并处理遗漏、歧义和冲突，形成准确、一致的模型。

> __*Back to*__... <!-- omn@backlinks:v2:0deced9b191e555e -->
>
> - **Related knowledge**: @[[#需求工程的方法学:]]

###### T4-16:

> 4‑16：结合具体的应用说明类和对象这两个概念有何区别？

以铁路购票系统为例。

- **类**是对一组具有共同特征的对象的抽象，定义共有的属性和操作。如“车票”类有票号、车次、状态等属性，有售出、退票等操作。
- **对象**是类的具体实例，有自己的标识和状态。例如票号为 A001、A002 的两张车票是同一个类的两个对象。退掉 A001 时，这张票的状态改变，A002 的状态不受影响。

> __*Back to*__... <!-- omn@backlinks:v2:f6f0626d860d447a -->
>
> - **Related knowledge**: @[[#面对对象的核心概念:]]

###### T4-18:

> 4‑18：面向对象的需求分析方法学认为软件需求是什么，提供了什么样的步骤来开展需求工程？

*基本思想*：软件的**功能性需求**体现为对象的行为。每个对象有自己的状态并提供服务，多个对象通过消息传递相互协作，完成系统功能。@[XY-QWZ-PPT, p.306](attachment/XY-QWZ-PPT.pdf#page=306)

*开展步骤*：@[XY-QWZ-PPT, p.339](attachment/XY-QWZ-PPT.pdf#page=339)

1. **建立用例模型**。明确问题和系统边界，识别利益相关方，导出或构思需求，识别执行者及用例。
2. **建立分析模型**。逐个分析用例，识别对象及其消息，建立交互模型，由此导出分析类图。对状态变化重要的对象补充状态图。
3. **汇总、文档化和评审**。整合不同视角的需求模型，撰写需求文档，评审模型和文档并修正缺陷。

> __*Back to*__... <!-- omn@backlinks:v2:1a4a924405b0b2a6 -->
>
> - **Related knowledge**: @[[#面对对象的需求分析步骤:]]

###### T4-20:

> 4‑20：面向数据流的需求分析方法学和面向对象的需求分析方法学各有何优点和不足？

| 方法 | 优点 | 不足 |
| --- | --- | --- |
| **面向数据流** | 用数据流图表示数据从哪里来、经哪些加工、到哪里去，便于分解数据处理功能 | 单靠数据流图难以表现对象的状态变化和消息时序。进入结构化设计时，还需把数据流映射为模块层次 |
| **面向对象** | 用领域对象及其协作自然地描述业务，用户与开发者可共用一套概念。需求模型可逐步精化为设计模型 | 识别对象、划分职责需要领域经验。用例图、交互图、类图等多个视图之间要保持一致，简单的数据加工问题也可能因此增加建模工作量 |

> **Ref**: @[XY-QWZ-PPT, p.312-313](attachment/XY-QWZ-PPT.pdf#page=312) @[XY-QWZ-PPT, p.340](attachment/XY-QWZ-PPT.pdf#page=340) @[XY-QWZ-PPT, p.581-582](attachment/XY-QWZ-PPT.pdf#page=581)

> __*Back to*__... <!-- omn@backlinks:v2:5388fda9be9b0eb3 -->
>
> - **Related knowledge**: @[[#面向对象和面向过程的对比:]]

###### T4-22:

> 4‑22：为什么软件测试和软件需求评审无法解决软件需求缺失的问题？

**评审和测试可以发现部分遗漏，但仅凭已有的需求制品，无法保证发现所有缺失的需求。**

- **需求评审**可以发现描述不全或前后矛盾。若某个业务场景从未被提出，文档、模型和原型可能同时漏掉它，互相核对时仍然一致。
- **软件测试**通常依据需求设计用例和预期结果。未记录的功能可能连对应的测试用例都没有，已有测试全部通过也无法证明需求完整。

例如需求只写了正常购票，未写扣款成功却未出票时如何处理。还要向旅客、运营方和支付方核对异常场景，补全处理规则及验收条件。

> __*Back to*__... <!-- omn@backlinks:v2:482a4e0d45edee82 -->
>
> - **See also**(UD): @[[#需求工程 - 其他作业题 - 软件需求缺失:]]

###### T4-25:

> 4‑25：何为软件需求确认，何为软件需求验证？二者之间有何区别？

- **软件需求确认**从用户和客户的角度判断需求是否正确反映其真实意图，可请用户评审需求或试用原型。
- **软件需求验证**检查需求文档和模型能否准确、一致地刻画这些要求，后续还要检查设计、代码等是否正确实现了需求。

例如旅客确认“退票后原路退款”符合其期望，再由工程师核对需求规格说明书、交互模型及后续实现是否都遵循这一规则。@[XY-QWZ-PPT, p.347](attachment/XY-QWZ-PPT.pdf#page=347)

> __*Back to*__... <!-- omn@backlinks:v2:4c6f5022e49220b6 -->
>
> - **Related knowledge**: @[[#需求的确认与验证:]]

#### Chap5 (Chap3-2) Asgn.

###### T5-1:

> 5‑1：请选择一个自己常用的软件，分析该软件欲解决一个什么样的问题以及如何通过软件来解决问题。

*要解决的问题*：旅客在窗口查询余票、购票、退票、改签，需要往返车站、排队等候。铁路运营方在高峰期也承受较大的窗口服务压力。

*基于软件的解决方案*：以铁路 12306 为例。

1. 旅客输入出发地、目的地和日期，系统查询车次、票价和余票，方便比较行程。
2. 旅客选择车次、席别及乘车人，系统核验身份和席位信息，生成订单，接入支付服务并反馈购票结果。
3. 旅客可在订单中发起退票或改签，系统按规则核算费用、更新票务信息并通知旅客，减少到站办理的次数。

###### T5-2:

> 5‑2：针对“12306”软件，分析该软件的利益相关者有哪些，说明他们对该软件提出什么样的功能和非功能需求。

按利益相关方分别分析。下列指标参照课件的 **Mini-12306** 示例。@[XY-QWZ-PPT, p.386](attachment/XY-QWZ-PPT.pdf#page=386) @[XY-QWZ-PPT, p.393](attachment/XY-QWZ-PPT.pdf#page=393)

| 利益相关方 | 功能性需求 | 非功能性需求 |
| --- | --- | --- |
| 旅客 | 查询车次和余票，购票、支付、退票、改签 | 界面操作响应时间不超过 1 秒，个人信息不得被未授权人员访问 |
| 售票员 | 代旅客查询车次，办理购票、退票和改签 | 操作简便，故障时已提交的数据不丢失 |
| 系统管理员 | 设置售票员账号和预售天数 | 只有授权人员才能修改参数，配置变更可追溯 |
| 铁路运营方 | 管理票务规则，统计售票情况，核对账款 | 正常运行时间占比达到 99% 以上，故障后 5 分钟内恢复 |
| 支付系统 | 按约定提交支付、退款请求，接收并核对交易结果 | 双方遵守约定的接口规范，交易数据传输安全 |
| 开发与运维团队 | 查询运行日志、接收故障告警 | 软件便于维护和移植，客户端支持约定的移动平台 |

> __*Back to*__... <!-- omn@backlinks:v2:85c732b0942b5101 -->
>
> - **Related knowledge**:
>     - @[[#识别软件的利益相关方:]]
>     - @[[#软件需求的类别:]]

###### T5-5:

> 5‑5：为什么要从分析软件的利益相关者入手来获取软件需求？

1. **明确来源和动机**。需求来自利益相关方的期望和约束。先识别相关方，才能知道应向谁了解什么问题、为什么需要解决。
2. **减少遗漏**。不同角色看到的业务不同。只访谈旅客，可能漏掉售票员的代办业务和管理员的预售期设置。
3. **协调冲突**。各方诉求可能相互制约，需要协商取舍和优先级。
4. **支持追溯**。记录谁提出了需求及其原因，便于后续确认需求、评审和评估变更影响。

> __*Back to*__... <!-- omn@backlinks:v2:665be5e22b495166 -->
>
> - **Related knowledge**: @[[#识别软件的利益相关方:]]

###### T5-6:

> 5‑6：请说明获得软件需求的具体步骤。

*获取过程*：@[XY-QWZ-PPT, p.375](attachment/XY-QWZ-PPT.pdf#page=375)

1. **明确问题及基于软件的解决方案**。调研业务，界定要解决的问题，说明软件能起什么作用。
2. **导出和构思软件需求**。识别利益相关方，通过访谈、观察、问卷、原型等导出或构思功能需求、质量需求和开发约束。
3. **描述初步软件需求**。用自然语言记录各类需求，用用例图描述系统边界和功能，用原型演示操作与业务流程。
4. **确认和验证初步软件需求**。组织评审，核对需求是否正确、完整、一致且有来源，从技术、设备、进度、成本、商业和社会等方面分析可行性。发现问题则回到前面相应步骤修正。@[XY-QWZ-PPT, p.427-429](attachment/XY-QWZ-PPT.pdf#page=427)

> __*Back to*__... <!-- omn@backlinks:v2:891209af604a1b80 -->
>
> - **Related knowledge**: @[[#获取需求的过程:]]

###### T5-7:

> 5‑7：能否用 UML 的用例图来描述软件的非功能需求，为什么？通常应采用何种方式来描述软件的非功能需求？

**不能仅靠 UML 用例图完整描述非功能性需求**。用例图描述系统边界、外部执行者、可观察的功能及相互关系。例如画出“查询车次”，仍看不出查询须多快、客户端须支持哪些平台。@[XY-QWZ-PPT, p.409](attachment/XY-QWZ-PPT.pdf#page=409)

*通常的描述方式*：在需求文档中用**自然语言**按条目或表格写明质量要求和开发约束。尽量注明适用场景、条件及可验证的指标。@[XY-QWZ-PPT, p.403](attachment/XY-QWZ-PPT.pdf#page=403)

- **质量要求**。在约定的运行环境和负载下，界面操作响应时间不超过 1 秒。
- **开发约束**。客户端须支持 Android、鸿蒙和 iOS，列明各平台的最低版本。

> __*Back to*__... <!-- omn@backlinks:v2:c907291b3d58b0b5 -->
>
> - **Related knowledge**:
>     - @[[#软件需求的类别:]]
>     - @[[#UML 用例图:]]

###### T5-17:

> 5‑17：初步软件需求的评审需要哪些人员来参加？为什么？

| 参与人员 | 评审时重点回答的问题 |
| --- | --- |
| **用户和客户代表** | 问题是否真实，方案是否有价值，需求是否必要、完整并符合原意？ |
| **业务或领域专家** | 业务规则、边界条件和异常场景是否正确，有无遗漏？ |
| **需求工程师** | 各项需求来自哪里，文档、用例模型和原型是否一致？负责解释、记录并修正问题 |
| **设计和开发人员** | 现有技术、设备及外部接口能否支持方案？ |
| **测试和质量保证人员** | 要求是否清晰、可验证，能否据此设计验收测试？ |
| **项目管理人员** | 人力、进度和成本能否满足约束，主要风险是什么？ |

> **Ref**: @[XY-QWZ-PPT, p.304](attachment/XY-QWZ-PPT.pdf#page=304) @[XY-QWZ-PPT, p.427-429](attachment/XY-QWZ-PPT.pdf#page=427)

> __*Back to*__... <!-- omn@backlinks:v2:cb01219c3fa62501 -->
>
> - **Related knowledge**: @[[#软件需求评审:]]

###### T5-22:

> 5‑22：如果一项软件需求项存在可行性问题，但是在需求分析阶段没有发现，会对这个软件项目的开发产生什么影响？请举例说明。

*影响*：项目可能按不可行的前提制定计划、设计方案并投入开发。发现得越晚，需要修改的设计、代码和测试越多，越容易导致延期、超支或无法验收。关键需求无法满足时，项目甚至可能终止。

*举例*：看护软件要求机器人自动跟随老人。若到联调时才发现所选机器人不开放移动控制接口，原定方案就无法实现。更换设备会增加采购成本，修改控制程序和重新测试也会延误交付。需求阶段就应检查设备接口，并用原型验证关键操作。

> __*Back to*__... <!-- omn@backlinks:v2:cb01219c3fa62501 -->
>
> - **Related knowledge**: @[[#软件需求评审:]]

#### Chap6 (Chap3-3) Asgn.

###### T6-2:

> 6‑2：为什么软件测试工程师、设计工程师等也要参与分析软件需求的工作？

- **设计工程师**结合技术条件、接口和资源约束，判断需求能否实现，找出影响体系结构的性能、可靠性等要求。
- **测试工程师**检查需求能否验证，追问输入边界、异常处理和预期结果，为设计测试用例和验收标准提供依据。

共同参与既能及早发现需求缺陷，也能让设计和测试人员理解同一业务意图，避免后续各按自己的理解实现和验收。

> __*Back to*__... <!-- omn@backlinks:v2:30318232fcc967f0 -->
>
> - **Related knowledge**: @[[#分析软件需求的任务:]]

###### T6-3:

> 6‑3：分析软件需求的任务是什么？它与获取软件需求工作有何区别和联系？

*分析任务*：在初步需求的基础上，确定优先级，精化需求并建立模型，发现和解决需求缺陷，形成经过确认和验证的**软件需求模型**和**软件需求规格说明书**。@[XY-QWZ-PPT, p.439-440](attachment/XY-QWZ-PPT.pdf#page=439)

*区别与联系*：

- **获取**侧重从哪里得到哪些需求，明确问题、解决方案和初步需求。例如旅客提出“可以在线退票”。
- **分析**以获取的结果为输入，弄清需求细节及相互关系。例如明确允许退票的时限、手续费、退款路径及失败处理。
- 二者可**反复迭代**。分析时若发现规则缺失或冲突，还要回到利益相关方处补充获取、协商并确认。

> __*Back to*__... <!-- omn@backlinks:v2:30318232fcc967f0 -->
>
> - **Related knowledge**: @[[#分析软件需求的任务:]]

###### T6-5:

> 6‑5：为什么要对软件需求进行优先级分类？你觉得什么样的软件需求应该优先开发？

*分类原因*：不同需求对用户的价值和紧迫程度不同，而每次迭代的工期和人力有限。划分优先级便于安排分析和实现次序，尽早交付用户急需的功能。

*优先开发的需求*：优先考虑用户急需、支撑核心业务的需求及其必要前提。安排迭代时还要考虑依赖关系、工作量、技术难度和可用人力。@[XY-QWZ-PPT, p.482](attachment/XY-QWZ-PPT.pdf#page=482) @[XY-QWZ-PPT, p.485](attachment/XY-QWZ-PPT.pdf#page=485)

*重要性与优先级的区别*：重要性反映业务价值，优先级体现先后缓急。例如 Mini-12306 中退票和改签也很重要，但可先实现注册、登录、查车次、购票和支付，再实现退票、改签，最后实现系统设置。@[XY-QWZ-PPT, p.484](attachment/XY-QWZ-PPT.pdf#page=484)

> __*Back to*__... <!-- omn@backlinks:v2:c7efa99ca10aa20b -->
>
> - **Related knowledge**: @[[#软件需求优先级:]]

###### T6-6:

> 6‑6：为什么要建立用例的交互模型？顺序图和通信图如何描述对象间的交互行为？

*建立原因*：用例图说明谁使用哪些功能。用例的**交互模型**进一步说明在具体场景中，哪些对象按什么次序交换哪些消息，共同完成用例。由此可识别分析类及其职责，并检查正常和异常流程是否完整。

*描述方式*：两类交互图表达能力相同，侧重点不同。@[XY-QWZ-PPT, p.445-446](attachment/XY-QWZ-PPT.pdf#page=445)

- **顺序图**突出消息的时间次序。横向排列对象，纵向画生命线，消息箭头自上而下排列。
- **通信图**突出对象间的协作关系。以对象为节点，用连线表示通信路径，在线上用带方向的消息和序号表示传递方向与先后次序。

> __*Back to*__... <!-- omn@backlinks:v2:f2bab7fb062e5bd8 -->
>
> - **Related knowledge**:
>     - @[[#用例的交互模型 - 交互图绘制:]]
>     - @[[#UML 时序图:]]

###### T6-9:

> 6‑9：软件的分析类图本质上是一个类图，在分析软件需求阶段将分析类图中的类称为分析类，分析类有何特点？它与软件系统自身内部的设计类有何区别？

*分析类的特点*：从用例及其交互中识别，抽象描述对象的**职责、属性和相互关系**。对象接收的消息提示其职责，需要持久保存的信息提示其属性。@[XY-QWZ-PPT, p.490](attachment/XY-QWZ-PPT.pdf#page=490) @[XY-QWZ-PPT, p.513](attachment/XY-QWZ-PPT.pdf#page=513) @[XY-QWZ-PPT, p.515](attachment/XY-QWZ-PPT.pdf#page=515)

- **边界类**负责与用户、外部设备或系统交互。
- **控制类**分解任务，协调对象完成用例。
- **实体类**保存和处理有持久意义的业务信息，提供业务服务。

*与设计类的区别*：分析类说明业务中谁承担什么职责。设计类面向软件实现，要进一步确定接口、可见性、属性类型、操作及算法等。分析类的一项职责可由一个设计类的一项操作、多项操作或多个设计元素协作实现。@[XY-QWZ-PPT, p.729-731](attachment/XY-QWZ-PPT.pdf#page=729)

> __*Back to*__... <!-- omn@backlinks:v2:20153c742923bb93 -->
>
> - **Related knowledge**:
>     - @[[#分析和建立分析类模型:]]
>     - @[[#分析类精化为设计类:]]

###### T6-13:

> 6‑13：需求工程工作结束之后，通常会输出哪些软件制品？这些软件制品之间存在什么样的关系？

*主要输出*：@[XY-QWZ-PPT, p.530](attachment/XY-QWZ-PPT.pdf#page=530)

| 软件制品 | 表达的内容 |
| --- | --- |
| **软件原型** | 通过可操作的界面、业务流程和输入输出，直观展示功能性需求 |
| **软件需求模型** | 用例模型描述外部功能，交互模型描述对象协作，分析类模型描述静态结构，状态模型描述状态变化 |
| **软件需求文档** | 软件需求规格说明书结合文字与模型，详细记录功能性需求、非功能性需求及优先级等 |

*相互关系*：获取阶段形成原型、用例模型和初步需求文档。分析阶段精化用例，补充交互、分析类和状态模型，并把模型纳入规格说明书。原型便于用户试用和确认，原型、模型和文档对同一需求的描述应相互一致。@[XY-QWZ-PPT, p.426](attachment/XY-QWZ-PPT.pdf#page=426) @[XY-QWZ-PPT, p.527](attachment/XY-QWZ-PPT.pdf#page=527)

> __*Back to*__... <!-- omn@backlinks:v2:33356b4bc1779216 -->
>
> - **Related knowledge**: @[[#需求工程的输出制品:]]

###### T6-14:

> 6‑14：为什么分析软件需求结束后，还要对软件需求进行评审？如果不评审而直接进入软件设计工作，会带来什么样的后果？

*评审目的*：需求分析本身也可能引入误解。各方要共同核对需求是否正确、完整、准确、一致、可追踪，有无多余内容，并检查文档规范、UML 图符及图文对应关系。发现问题后讨论、修正，达成一致后纳入配置管理。@[XY-QWZ-PPT, p.531-533](attachment/XY-QWZ-PPT.pdf#page=531)

*直接进入设计的后果*：遗漏或矛盾会传到设计、代码和测试中。例如需求文档允许部分退款，交互图却只描述全额退款。若设计人员按图设计支付接口，到验收时才发现问题，就可能要修改接口、数据结构、代码和测试用例，增加成本并延误交付。

> __*Back to*__... <!-- omn@backlinks:v2:cb01219c3fa62501 -->
>
> - **Related knowledge**: @[[#软件需求评审:]]

###### T6-17:

> 6‑17：在京东和淘宝购物时，其“确认订单功能”的描述如下：一旦用户确认支付，计算购物车中订单的价格，并向支付中心发出支付请求，支付中心将提醒用户选择支付方式（如用微信、支付宝或银行卡支付），根据不同的支付方式向不同的支付方发送具体金额的支付请求，并等待特定支付方的支付结果信息。如果支付成功，则订单确认功能结束；如果支付不成功（如支付方余额不足等），需要向用户反馈支付不成功的原因，并等待用户再次选择支付方式。
>
> 1. 根据上述“确认订单功能”的描述，用顺序图绘制出该功能的业务流程。
> 2. 根据该功能的顺序图模型，绘制出该功能所对应的分析类图。

*（1）顺序图*：

用户确认支付后，系统计算一次订单金额。**每次尝试**都要选择支付方式、请求相应支付方扣款并检查结果。失败时显示原因，成功时确认订单并退出循环。

```plantuml-svg
@startuml
hide footbox
actor 用户 as U
boundary ":确认界面" as UI
control ":订单控制" as C
control ":支付中心" as P
entity ":购物车" as Cart
entity ":订单" as Order
boundary ":支付接口" as G
participant "选定的支付方" as Bank

U -> UI : 确认支付
UI -> C : 确认订单(订单号)
C -> Cart : 计算金额(订单号)
Cart --> C : 金额
C -> P : 发起支付(订单号, 金额)
loop 尚未支付成功
  P -> UI : 提示选择支付方式()
  UI -> U : 显示可选方式
  U -> UI : 选择支付方式
  UI --> P : 选定的方式
  P -> G : 请求支付(方式, 订单号, 金额)
  G -> Bank : 扣款(订单号, 金额)
  Bank --> G : 支付结果
  G --> P : 支付结果
  alt 支付失败
    P -> UI : 显示失败原因(原因)
    UI -> U : 提示原因
  else 支付成功
    P -> P : 记录支付成功()
  end
end
P --> C : 支付成功
C -> Order : 确认()
Order --> C : 已确认
C --> UI : 订单已确认
UI --> U : 显示确认结果
@enduml
```

*（2）分析类图*：

按顺序图中的**对象**找类，按**接收的消息**定职责，按**交互**检查类间关系。支付方是外部执行者，支付接口根据用户选择接入微信、支付宝或银行。@[XY-QWZ-PPT, p.509](attachment/XY-QWZ-PPT.pdf#page=509) @[XY-QWZ-PPT, p.513](attachment/XY-QWZ-PPT.pdf#page=513) @[XY-QWZ-PPT, p.517](attachment/XY-QWZ-PPT.pdf#page=517)

```plantuml-svg
@startuml
hide circle
skinparam classAttributeIconSize 0
class 用户 <<actor>>
class 确认界面 <<boundary>> {
  +确认支付()
  +提示选择支付方式()
  +选择支付方式()
  +显示失败原因(原因)
  +显示确认结果()
}
class 订单控制 <<controller>> {
  +确认订单(订单号)
}
class 支付中心 <<controller>> {
  -支付状态
  +发起支付(订单号, 金额)
  +记录支付成功()
}
class 购物车 <<entity>> {
  -商品明细
  +计算金额(订单号)
}
class 订单 <<entity>> {
  -订单号
  -订单状态
  +确认()
}
class 支付接口 <<boundary>> {
  +请求支付(方式, 订单号, 金额)
}
class 支付方 <<actor>> {
  +扣款(订单号, 金额)
}
用户 -right- 确认界面
确认界面 .right.> 订单控制
订单控制 ..> 购物车
订单控制 .right.> 订单
订单控制 ..> 支付中心
支付中心 ..> 确认界面
支付中心 ..> 支付接口
支付接口 -right- 支付方
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:c65c131d04583e68 -->
>
> - **Related knowledge**:
>     - @[[#用例的交互模型 - 交互图绘制:]]
>     - @[[#分析和建立分析类模型:]]
>     - @[[#UML 时序图:]]

#### Asgn. (3) 应用题

###### P(3)-1:

> 请根据以下描述，补充完整该系统的参与者、用例以及关联的名称。建立图书信息管理系统。系统要求实现以下功能:
> 1. 用户管理功能，包括读者信息的查看、添加、修改、删除，以及登录等。
> 2. 书籍管理功能，如书籍的添加、修改、删除等数据维护功能。
> 3. 书籍借阅功能，读者在借书前还需要先查询图书信息。
> 4. 书籍归还功能，读者归还图书时如果超期，需找管理员通过系统缴纳罚款。
>
> <img src="attachment/8cd536a0700ce3dea60cd977bbcbad00.png" width="475" alt="">

*按题图填空*：

- **参与者**。左为读者，右为管理员，中间两人都连到的用例是**登录**。
- **左侧**。借阅图书 → 查询图书信息（`<<include>>`）。中间靠下的缴纳罚款 → 左下的归还图书（`<<extend>>`，条件为超期）。
- **右侧**。上方三个椭圆可填添加、修改、删除读者信息，右侧单个椭圆填查看读者信息。下方三个椭圆填添加、修改、删除书籍。

*用例图*：读者超期时找管理员办理缴款，按题图由管理员操作系统。@[XY-QWZ-PPT, p.417-418](attachment/XY-QWZ-PPT.pdf#page=417)

```plantuml-svg
@startuml
left to right direction
actor 读者 as R
actor 管理员 as A
rectangle 图书信息管理系统 {
  usecase "借阅图书" as Borrow
  usecase "查询图书信息" as Find
  usecase "归还图书" as GiveBack
  usecase "缴纳罚款" as Fine
  usecase "登录" as Login
  usecase "查看读者信息" as View
  usecase "添加读者信息" as AddR
  usecase "修改读者信息" as EditR
  usecase "删除读者信息" as DelR
  usecase "添加书籍" as AddB
  usecase "修改书籍" as EditB
  usecase "删除书籍" as DelB
}
R -- Borrow
R -- GiveBack
R -- Login
Login -- A
Fine -- A
View -- A
AddR -- A
EditR -- A
DelR -- A
AddB -- A
EditB -- A
DelB -- A
Borrow ..> Find : <<include>>
GiveBack <.. Fine : <<extend>> [超期]
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:a2e84af7a88dc2ab -->
>
> - **Related knowledge**:
>     - @[[#用例、顺序图与设计类图的一致性:]]
>     - @[[#UML 用例图:]]

###### P(3)-2:

> 新闻中心包括新闻浏览模块和新闻后台管理模块。新闻浏览模块可以显示新闻分类标题、新闻内容和其他相关新闻。新闻后台管理模块可以添加、修改和删除新闻。一般用户可以浏览新闻，只有登录成功的后台管理员才能管理新闻。请分别画出它们的用例图和活动图。

*（1）用例图*：

一般用户可以浏览新闻。后台的添加、修改、删除是三个独立用例，共同的**前置条件**是管理员已成功登录。

```plantuml-svg
@startuml
left to right direction
actor 一般用户 as U
actor 后台管理员 as A
rectangle 新闻中心 {
  usecase "浏览分类标题" as Browse
  usecase "阅读新闻" as Read
  usecase "显示相关新闻" as Related
  usecase "后台登录" as Login
  usecase "添加新闻" as Add
  usecase "修改新闻" as Edit
  usecase "删除新闻" as Del
}
U -- Browse
U -- Read
Read ..> Related : <<include>>
A -- Login
A -- Add
A -- Edit
A -- Del
@enduml
```

*（2）新闻浏览活动图*：

```plantuml-svg
@startuml
|一般用户|
start
:进入新闻中心;
|新闻系统|
:按分类显示新闻标题;
|一般用户|
:选择一条新闻;
|新闻系统|
:显示新闻内容;
:显示相关新闻列表;
|一般用户|
:结束浏览;
stop
@enduml
```

*（3）后台管理活动图*：

```plantuml-svg
@startuml
|后台管理员|
start
:输入登录信息;
|新闻系统|
:验证后台管理员身份;
if (验证通过？) then (否)
  :提示登录失败;
  stop
else (是)
  :显示管理界面;
endif
|后台管理员|
:选择操作并提交相应数据;
|新闻系统|
switch (操作类型)
case (添加)
  :保存新稿;
case (修改)
  :更新指定新闻;
case (删除)
  :删除指定新闻;
endswitch
:显示操作结果;
stop
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:7c238a2bf882b9fe -->
>
> - **Related knowledge**:
>     - @[[#用例、顺序图与设计类图的一致性:]]
>     - @[[#UML 活动图:]]

###### P(3)-3:

> 对于“远程网络教学系统”，学生登录后可以下载课件。在登录时，系统需要验证用户的登录信息，如果验证通过系统会显示所有可选服务；如果验证失败，则登录失败。当用户看到系统显示的所有可选服务后，可以选择下载服务，然后下载需要的课件。下载完成后用户退出系统，系统则会注销相应的用户信息。请画出学生下载课件的带泳道的活动图。

*泳道活动图*：学生发起下载，系统提供课件。验证失败就结束，成功退出时注销本次登录会话。

```plantuml-svg
@startuml
|学生|
start
:输入登录信息;
|远程网络教学系统|
:验证登录信息;
if (验证通过？) then (否)
  :显示登录失败;
  stop
else (是)
  :显示所有可选服务;
endif
|学生|
:选择下载服务;
|远程网络教学系统|
:列出可下载的课件;
|学生|
:选择课件并请求下载;
|远程网络教学系统|
:发送课件;
|学生|
:接收并保存课件;
:下载完成后退出;
|远程网络教学系统|
:注销该用户的登录会话;
stop
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:68391f4a4c7ba60a -->
>
> - **Related knowledge**: @[[#UML 活动图:]]

###### P(3)-4:

> 停车收费管理：小区有若干停车位，有私家停车位，也有公共停车位。私家车位只能停放其购买住户所拥有的车辆，管理员每隔半小时检查私家车位上是否有违规停放车辆，如果发现，则在违规车上贴违规停车通知单，并电话通知车主。如果违规停车超过0.5小时，则按照每小时20元钱收取停车费，车主根据违规停车通知单交停车费。如果车停在公共停车位上，则按正常每小时2元收取停车费。
> 
> 请画出停车收费管理的活动图。

*计费规则*：公共车位按 **2 元/小时**收费。私家车位只允许购买住户的车辆停放。违规即贴单、电话通知，违规时长**超过** 0.5 小时才按 **20 元/小时**计费，恰好 0.5 小时不收费。题目未规定取整方式，图中只标费率。

*泳道活动图*：以一辆车的一次停放为例，每隔半小时巡查，发现违规后跟踪到驶离。计费依据是实际停放时长，不能用巡查次数代替。

```plantuml-svg
@startuml
|车主|
start
:驶入车位;
|停车收费系统|
:记录车位及停入时间;
if (车位类型？) then (公共)
  |车主|
  :驶离公共车位;
  |停车收费系统|
  :按停放时长以 2 元/小时计费;
  |车主|
  :缴纳停车费;
  stop
else (私家)
  |管理员|
  :每隔 30 分钟巡查私家车位;
  if (车辆属于购买该车位的住户？) then (是)
    :确认合法停放;
    stop
  else (否)
    :记录违规停车信息;
    :张贴违规停车通知单;
    :电话通知车主;
  endif
  |车主|
  :驶离私家车位;
  |停车收费系统|
  :核算违规停放时长 t;
  if (t > 0.5 小时？) then (是)
    :按 20 元/小时计算违规停车费;
    |车主|
    :凭通知单缴费;
  else (否)
    |停车收费系统|
    :不收取违规停车费;
  endif
  stop
endif
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:68391f4a4c7ba60a -->
>
> - **Related knowledge**: @[[#UML 活动图:]]

### 作业 4（软件设计）

> **Ref**: 261106 截止的“软件工程作业”

> **Bo**:
> 
> - 第7章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
> - 第8章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)
> - 第10章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

#### Chap7 (Chap4-1) Asgn.

###### T7-7:

> 7-7：软件设计要遵循哪些原则？为什么遵循这些原则有助于得到好质量的软件设计？

> **Ref**: @[XY-QWZ-PPT, p.563-576](attachment/XY-QWZ-PPT.pdf#page=563)

| 基本原则 | 如何提高设计质量 |
| --- | --- |
| **抽象与逐步求精** | 先确定系统的职责和关键关系，再细化接口、数据与算法，每次只处理当前层次的问题，控制复杂度。 |
| **模块化、高内聚、低耦合** | 把相关职责集中在同一模块中，减少模块间依赖，便于独立开发、测试和修改。 |
| **信息隐藏** | 只公开必要接口，把易变的数据结构和算法留在模块内部，限制错误和变更的影响范围。 |
| **多视点与关注点分离** | 分别描述结构、行为、部署等，再核对各视图是否一致，便于发现遗漏与冲突。 |
| **软件重用** | 选用与需求、接口和运行环境相符的成熟构件，减少重复开发。设计新模块时也为重用保留清晰的接口。 |
| **迭代设计** | 通过多轮设计、评审和反馈，尽早发现并修正方案中的缺陷。 |
| **可追踪性** | 建立需求与设计元素的双向联系，检查需求覆盖情况，需求变化时能定位受影响的模块。 |

选择方案时还要**权衡**质量、成本与进度。课件将权衡列为设计时要考虑的因素。@[XY-QWZ-PPT, p.562](attachment/XY-QWZ-PPT.pdf#page=562)

> __*Back to*__... <!-- omn@backlinks:v2:1bb8d9816a9343de -->
>
> - **Related knowledge**: @[[#软件设计的基本原则:]]

###### T7-13:

> 7-13：UML 的哪些图可用于表示软件设计模型？它们分别从什么视角和抽象层次来描述软件设计？

> **Ref**: @[XY-QWZ-PPT, p.622](attachment/XY-QWZ-PPT.pdf#page=622) @[XY-QWZ-PPT, p.706](attachment/XY-QWZ-PPT.pdf#page=706)

| 视点 | UML 图 | 抽象层次与表示内容 |
| --- | --- | --- |
| 用例 | **用例图** | 从系统外部看参与者及其使用的功能，给出用例设计的依据。 |
| 结构 | **包图、构件图** | 在体系结构层描述子系统、包的组织与依赖，以及构件提供和需要的接口。还可展开某个子系统的内部结构。 |
| 结构 | **类图、对象图** | 类图从类型层描述属性、操作和类间关系。对象图从实例层描述某一时刻的对象及其链接。 |
| 行为 | **顺序图、通信图** | 从一次用例实现看对象协作，前者突出消息的时间顺序，后者突出对象间的连接和消息传递。 |
| 行为 | **活动图、状态图** | 活动图可从业务流程细化到方法算法。状态图描述单个对象在事件触发下的状态迁移。 |
| 部署 | **部署图** | 从物理运行环境看计算节点、通信路径以及各软件制品部署在哪些节点上。 |

**抽象层次取决于建模任务**。例如，分析类图只需给出业务概念和关系，设计类图还要落实属性类型、操作签名和可见性。

> __*Back to*__... <!-- omn@backlinks:v2:a0264f395bdd49d6 -->
>
> - **Related knowledge**: @[[#详细设计的 UML 选图:]]

###### T7-14:

> 7-14：面向对象的软件设计为什么只需要进行精化，无须进行转换就可以得到软件设计模型？这类软件设计方法学有何优点？

*为什么能直接精化*：面向对象分析和设计都用对象、类、关系和消息建模。分析模型描述问题域，设计模型沿用这些抽象，因而无须把数据流图转换为模块调用结构。@[XY-QWZ-PPT, p.582](attachment/XY-QWZ-PPT.pdf#page=582)

*怎样精化*：从用例、分析顺序图和分析类图出发，结合体系结构及界面设计，把分析职责分配给设计类和构件，补足接口、属性类型、操作签名、算法和对象协作，直到可以据此编码。一个分析类的职责也可以由多个设计类协同实现。

*优点*：@[XY-QWZ-PPT, p.587-588](attachment/XY-QWZ-PPT.pdf#page=587)

- **高层抽象和自然过渡**。业务概念前后一致，便于沟通和追踪需求。
- **多种形式和粗粒度的重用**。既能重用类，也能重用构件和子系统。
- **系统化设计**。同一套抽象能贯穿体系结构、界面、用例、类和数据设计。
- **支持扩展和变更**。用接口、抽象类和多态隔离易变的实现。

> __*Back to*__... <!-- omn@backlinks:v2:408d38c0c11ca44f -->
>
> - **Related knowledge**: @[[#面向对象设计及其优势:]]

#### Chap8 (Chap4-2) Asgn.

###### T8-11:

> 8-11：假设要开发一个银行自动存取款软件，完成用户登录、存款、取款等基本功能，并对系统的安全性等提出很高的要求。请针对该应用实例给出其软件体系结构设计，说明相关的考虑，并评估体系结构设计的质量。

*体系结构*：按**客户端／服务器**部署，按职责**分层**。终端管理现金设备，银行服务端统一控制账户和账务。两端通过加密、双向认证的通道交换请求和结果。

```plantuml-svg
@startuml
skinparam shadowing false
skinparam componentStyle rectangle
skinparam packageStyle rectangle
skinparam packageTitleAlignment left
package "ATM 终端" {
  [界面与交易控制] as ATM
  [读卡、密码与钞箱适配器] as Device
  ATM --> Device : 设备指令
}
package "银行服务端" {
  [安全接入网关] as Gateway
  [身份认证与会话管理] as Auth
  [存取款交易服务] as Tx
  [审计与对账] as Audit
  database "账户与交易流水" as Ledger
  Gateway --> Auth : 登录、验证会话
  Gateway --> Tx : 已认证的交易请求
  Tx --> Ledger : 预留、记账\n与撤销
  Tx --> Audit : 交易及设备结果
  Audit --> Ledger : 核对账务
}
ATM --> Gateway : 登录、交易请求\n及设备结果
@enduml
```

*关键流程与约束*：

- **登录**。终端通过密码模块提交认证请求，服务端检查卡片状态、密码和尝试次数，认证成功后建立限时会话。日志不记录明文密码。
- **取款**。服务端校验会话、权限、余额和额度，按唯一交易号预留资金后才允许终端出钞。确认出钞后扣账，确认未出钞则撤销预留。结果不明时保留待核对状态，避免盲目重发出钞指令。
- **存款**。验钞并确认实收金额后，按交易号入账。若收钞后通信中断，终端保留收钞流水，恢复后按交易号查询、对账。同一交易号重复提交只入账一次。

*质量评估*：@[XY-QWZ-PPT, p.690](attachment/XY-QWZ-PPT.pdf#page=690)

| 评审项      | 结论与验证办法                                                      |
| -------- | ------------------------------------------------------------ |
| **满足性**  | 登录、存取款都有明确的处理流程。网关统一校验会话，终端不能直接修改账本。用越权、重放和卡钞等场景检查安全性及账实一致性。 |
| **优化性**  | 集中记账便于保证一致性，但依赖网络与服务端可用性。可冗余部署网关与交易服务，压测响应时间并演练故障切换。         |
| **可扩展性** | 设备适配器隔离硬件差异，更换钞箱型号时应能沿用原有交易流程。                               |
| **可追踪性** | 登录对应认证与会话管理，存取款对应交易服务和现金设备，异常恢复对应流水与对账，可逐项追踪到需求。             |
| **详尽程度** | 已明确主要构件、接口方向及异常处理策略，详细设计还需定义交易状态迁移、接口参数及恢复算法。                |

###### T8-13:

> 8-13：当前的许多门户网站（如新浪、网易等）为用户提供新闻和信息查询服务，请结合这些网站的展示形式和提供的服务，分析这些门户网站可能采用的软件体系结构风格并解释原因。

可采用**分层体系结构**组织系统，用 **MVC** 处理新闻的多种展示形式。@[XY-QWZ-PPT, p.644-647](attachment/XY-QWZ-PPT.pdf#page=644) @[XY-QWZ-PPT, p.651-653](attachment/XY-QWZ-PPT.pdf#page=651)

- **分层**。表示层处理浏览器请求和页面展示，业务层负责新闻发布、检索与排序，数据访问层读写新闻库和索引。调整页面布局或替换搜索引擎时，改动能限制在相应的层内。
- **MVC**。同一篇新闻可以显示在首页、频道列表、搜索结果和详情页。模型维护新闻数据与查询规则，控制器把点击、搜索等事件转为业务调用并选择视图，各视图按需展示标题、摘要或全文。多种页面可以共用一套查询逻辑。

<u>示例</u>：用户输入关键词，控制器调用模型检索新闻，选择搜索结果视图。用户点击某条标题后，再按新闻编号取出正文，交给详情视图显示。

> __*Back to*__... <!-- omn@backlinks:v2:80632aae3ec7e9aa -->
>
> - **Related knowledge**:
>     - @[[#分层体系结构:]]
>     - @[[#MVC 体系结构:]]

#### Chap10 (Chap4-3) Asgn.

###### T10-3:

> 10-3：软件详细设计需要用到 UML 的哪些图？它们用于描述软件详细设计哪些方面的信息？

> **Ref**: @[XY-QWZ-PPT, p.706](attachment/XY-QWZ-PPT.pdf#page=706) @[XY-QWZ-PPT, p.749](attachment/XY-QWZ-PPT.pdf#page=749)

*按详细设计任务选图*：

- **用例实现**。以**用例图**确定参与者和外部功能，用**顺序图**描述调用、参数、返回及先后次序，用**通信图**描述参与对象间的连接和消息协作。
- **类与数据设计**。用**类图**明确属性类型、方法签名、可见性、类间关系及多重性，用**对象图**核对某一时刻的实例与链接。
- **行为设计**。用**活动图**细化操作算法、分支、循环和并发，用**状态图**说明事件、迁移条件和各状态下允许的行为。
- **子系统与构件设计**。用**包图**组织内部元素，用**构件图**说明接口及依赖，涉及运行环境时用**部署图**核对软件制品与物理节点的对应关系。

*一致性检查*：顺序图中的每条操作调用，都应在接收对象的类或接口上找到相符的方法，参数、返回类型和可见性也要一致。

> __*Back to*__... <!-- omn@backlinks:v2:a0264f395bdd49d6 -->
>
> - **Related knowledge**: @[[#详细设计的 UML 选图:]]

###### T10-5:

> 10-5：为什么要遵循面向对象的软件设计原则？它们在软件设计和编码实现中能发挥什么样的作用？

类的职责、接口和依赖关系会直接影响代码的正确性、可测试性和修改成本。设计时要**准确**描述每个类的职责，**细化**接口、属性和方法，使其与类间关系保持**一致**。代码中按高内聚、低耦合的原则组织类，隐藏实现细节，尽量缩小成员的可见范围。@[XY-QWZ-PPT, p.758](attachment/XY-QWZ-PPT.pdf#page=758) @[XY-QWZ-PPT, p.781](attachment/XY-QWZ-PPT.pdf#page=781)

*设计与编码中的作用*：

| 原则 | 设计时 | 编码时 |
| --- | --- | --- |
| **单一职责** | 按变化原因划分类的职责。 | 将界面、业务规则与持久化操作分开，便于独立测试。 |
| **开闭原则** | 为可预见的变化定义稳定的扩展点。 | 通过新增实现扩展功能，减少对已有代码的修改。 |
| **里氏替换** | 子类型遵守父类型的行为约定。 | 重写方法时不加强前置条件、不削弱后置条件，保持类型不变式。 |
| **依赖倒置** | 高层业务与具体实现共同依赖抽象。 | 通过构造器传入接口的具体实现，方便替换和测试。 |
| **接口隔离** | 按调用者实际需要划分接口。 | 调用者只依赖所需的操作，避免受无关变动影响。 |
| **最少知识** | 对象只需了解直接协作的对象。 | 通过公开操作请求服务，避免跨多层访问内部对象。 |

<u>示例</u>：结算类只依赖小票打印接口。换打印机时增加一个实现类即可，测试时可以传入记录打印内容的测试对象。

> __*Back to*__... <!-- omn@backlinks:v2:f42a9ad60759f9bd -->
>
> - **Related knowledge**: @[[#类的设计原则:]]

###### T10-12:

> 10-12：类间存在多种关系：关联、继承、聚合、组合、实现、依赖等。请说明这些关系有何区别和联系。

> **Ref**: @[XY-QWZ-PPT, p.459-464](attachment/XY-QWZ-PPT.pdf#page=459) @[XY-QWZ-PPT, p.761](attachment/XY-QWZ-PPT.pdf#page=761)

| 关系         | 含义与例子                                         | UML 画法      |
| ---------- | --------------------------------------------- | ----------- |
| **关联**     | 稳定的结构联系，如学生选修课程。可在两端标角色和多重性。                  | 实线          |
| **继承（泛化）** | 子类是父类的一种，继承可继承的特性并可扩展或重写，如研究生与学生。             | 实线、空心三角指向父类 |
| **聚合**     | 整体与部分的弱联系，部分可独立存在和共享，如一名学生能加入多个兴趣小组。          | 空心菱形在整体端    |
| **组合**     | 部分在同一时刻至多属于一个组合整体。整体销毁时仍归它所有的部分也随之销毁，如订单与订单项。 | 实心菱形在整体端    |
| **实现**     | 实现类兑现接口规定的操作，如打印机适配器实现打印接口。                   | 虚线、空心三角指向接口 |
| **依赖**     | 一方使用另一方，供方变化可能影响使用方，如某方法临时使用传入的打印服务。          | 虚线箭头指向被依赖方  |

*联系*：

- 聚合、组合都是特殊的关联，组合的所有权约束更强。
- 实现是特殊的依赖，强调兑现契约。
- 继承强调类型分类。
- 类间关系的语义强度依次为 **继承 ＞ 组合 ＞ 聚合 ＞ 普通关联 ＞ 依赖**，应在符合领域语义的前提下**尽量选较弱的关系**。

> __*Back to*__... <!-- omn@backlinks:v2:7514bf6f00586fbb -->
>
> - **Related knowledge**:
>     - @[[#设计类的关系与多重性:]]
>     - @[[#UML 类图 - 关系的画法:]]

#### Asgn. (4) 应用题

###### P(4)-1:

> 一、根据下面的陈述画出**类图**（只需表明类间关系）。
>
> 1. 学生包括本科生、研究生两种。
> 2. 研究生的一部分利用课余时间担任助教。
> 3. 教师包括讲师和教授两种。
> 4. 一名助教可以为一位讲师或一位教授助课，一位讲师只能有一名助教，一位教授可以有 5 名助教。请用数字标明**多重性**。

*泛化*：本科生、研究生是学生的子类，讲师、教授是教师的子类。这里把**担任助教的研究生**建模为研究生的子类。空心三角指向父类。

*多重性*：沿用原题解的约定，每位讲师配 1 名助教，每位教授配 0 至 5 名助教。每名助教只协助 1 位教师，因此两条关联的教师端都写 `0..1`，并加互斥且必选其一的约束。若把讲师的名额理解为上限，讲师对应的助教端改为 `0..1`。@[XY-QWZ-PPT, p.459](attachment/XY-QWZ-PPT.pdf#page=459)

```plantuml-svg
@startuml
hide circle
hide empty members
skinparam nodesep 86
abstract class 学生
class 本科生
class 研究生
abstract class 教师
class 讲师
class 教授
class 助教

学生 <|-- 本科生
学生 <|-- 研究生
讲师 --|> 教师
教授 --|> 教师
研究生 <|-- 助教
助教 "1" -- "0..1" 讲师 : 协助
助教 "0..5" -- "0..1" 教授 : 协助
note bottom of 助教
  每名助教恰好由一名讲师
  或一名教授指导，二者互斥。
end note
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:556743b132fa79bf -->
>
> - **Related knowledge**: @[[#设计类的关系与多重性:]]

###### P(4)-2:

> 二、顾客提交选购商品后，超市收银员通过商品销售系统处理商品销售，过程如下。
>
> 1. 收银员通过商品销售界面进行商品销售。
> 2. 商品销售界面根据商品编号将商品类实例化并请求该商品信息。
> 3. 商品销售界面对商品进行计价处理。
> 4. 商品销售界面将销售类实例化并请求添加商品销售信息。
> 5. 商品销售界面打印购物清单并显示处理结果。
>
> 请创建该过程的**顺序图**（注意包含**返回消息**）。

*顺序图*：逐件按商品编号取得单价，按 `单价 × 数量` 计入合计。**循环内**创建本次录入的商品对象，**循环后**创建一笔销售并记录明细。实线表示调用，虚线表示返回。

```plantuml-svg
@startuml
hide footbox
actor 收银员 as Cashier
boundary ":商品销售界面" as UI
entity "商品:商品" as Goods
entity "本次销售:销售" as Sale
participant "打印机" as Printer

Cashier -> UI : 开始销售
UI -> UI : 清空明细，合计置零
loop 每种选购的商品
  Cashier -> UI : 输入商品编号和数量
  create Goods
  UI -> Goods : <<create>>(商品编号)
  Goods --> UI : 创建完成
  UI -> Goods : 获取商品信息()
  Goods --> UI : 名称、单价
  UI -> UI : 计算小计、追加明细、累加金额
  UI --> Cashier : 显示本项小计和当前合计
end
Cashier -> UI : 结束录入并结算
create Sale
UI -> Sale : <<create>>()
Sale --> UI : 创建完成
UI -> Sale : 添加销售信息(明细, 合计)
Sale --> UI : 销售编号、合计
UI -> Printer : 打印购物清单(销售编号, 明细, 合计)
Printer --> UI : 打印完成
UI --> Cashier : 显示销售结果
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:4cdf58a81e8720e6 -->
>
> - **Related knowledge**: @[[#用例实现的顺序图:]]

###### P(4)-3:

> 三、学生成绩管理系统的主要使用者为学生、教师和管理员。
>
> *对象及属性*：
>
> - **学生基本信息**：学号、姓名、性别、出生年月、学院、专业。
> - **教师基本信息**：职工编号、姓名、性别、出生年月、学院、专业。
> - **课程基本信息**：课程编号、课程名称、学分、学时数、任课教师编号、任课教师名。
> - **成绩基本信息**：课程号、课程名、任课教师编号、任课教师名、学生编号、学生名、成绩。
> - **教务管理员基本信息**：职工编号、姓名、性别、出生年月、学院、专业。
>
> *使用者的操作*：
>
> - **学生用户**：个人信息维护、成绩信息的查询。学生可以在用户界面查询个人信息，也可以输入课程号查询相关课程成绩。
> - **教师**：个人信息维护、对所授课程的管理（包括开设新课程和课程信息的查询）、成绩信息管理。教师可以向课程添加学生，输入课程号和成绩实现课程成绩录入。
> - **教务管理员**：维护用户账号（包括增加账号和删除账号）。管理员可以增加系统用户，也可以根据用户号修改用户信息。
>
> 请按照上述需求描述，设计**用例图、类图**（不考虑界面及数据保存功能），并绘制**教师开设新课程**用例的**顺序图**。
>
> *教师开设新课程的过程*：
>
> 1. 教师通过开课界面输入开课信息。
> 2. 开课界面实例化控制类对象 `AddCourse`。
> 3. `AddCourse` 检查课程是否存在，如不存在，返回信息给教师。
> 4. 创建新课程对象。
> 5. 返回开课结果。
>
> **注意**：课程对象由控制类对象操作。

*（1）用例图*：

- **学生和教师**都能查看、更新本人的资料。学生按课程号查本人成绩。
- **教师**开课、查看本人所授课程，向所授课程添加学生、录入或修改成绩。
- **教务管理员**维护账号，按用户号修改用户资料。

```plantuml-svg
@startuml
left to right direction
actor 学生 as S
actor 教师 as T
actor 教务管理员 as A
rectangle "学生成绩管理系统" {
  usecase "查看个人资料" as U1
  usecase "更新个人资料" as U2
  usecase "按课程号查询本人成绩" as U3
  usecase "开设新课程" as U4
  usecase "查看本人所授课程" as U5
  usecase "将学生加入课程" as U6
  usecase "录入课程成绩" as U7
  usecase "修改课程成绩" as U8
  usecase "新建用户账号" as U9
  usecase "注销用户账号" as U10
  usecase "按用户号更新用户资料" as U11
}
S -- U3
S -- U1
S -- U2
U1 -- T
U2 -- T
U4 -- T
U5 -- T
U6 -- T
U7 -- T
U8 -- T
A -- U9
A -- U10
A -- U11
@enduml
```

*（2）类图 · 用户与账号*：

用户号对学生取学号，对教职工取职工编号。**每个有效账号只属于 1 名用户，每名用户有 0 或 1 个有效账号**。注销时解除登录资格，保留用户资料和成绩记录。

```plantuml-svg
@startuml
hide circle
skinparam classAttributeIconSize 0
abstract class 用户 {
  -姓名: String
  -性别: String
  -出生年月: Date
  -学院: String
  -专业: String
  +查看个人资料()
  +更新个人资料(资料)
}
class 学生 {
  -学号: String
  +查询本人成绩(课程号)
}
class 教师 {
  -职工编号: String
  +查看所授课程()
}
class 教务管理员 {
  -职工编号: String
  +新建账号(用户号)
  +注销账号(用户号)
  +更新用户资料(用户号, 资料)
}
class 账号 {
  -登录名: String
  -状态: String
  +停用()
}
用户 <|-- 学生
用户 <|-- 教师
用户 <|-- 教务管理员
用户 "1" -right- "0..1" 账号 : 拥有有效账号
教务管理员 .up.> 账号 : 维护
@enduml
```

*（3）类图 · 课程与成绩*：

这里的学生、教师与上图是同一组类。每门课由一位教师任教。学生加入课程时建立一条成绩记录，`(学号, 课程号)` 唯一。**尚未评分**时成绩值为空，与得 0 分不同。

```plantuml-svg
@startuml
hide circle
hide empty members
skinparam classAttributeIconSize 0
skinparam nodesep 65
class 教师
class 学生
class 课程 <<entity>> {
  -课程号: String
  -课程名: String
  -学分: Decimal
  -学时: Integer
  +课程(开课信息, 教师)
  +添加学生(学生)
  +查询课程信息()
}
class 成绩 <<entity>> {
  -成绩值: Float [0..1]
  +录入成绩(成绩值)
  +修改成绩(成绩值)
}
class 开课界面 <<boundary>> {
  +提交开课信息(开课信息)
  +显示开课结果(结果)
}
class AddCourse <<controller>> {
  +检查课程是否存在(课程号): Boolean
  -核对已有课程编号(课程号): Boolean
  +开设课程(开课信息, 教师): 课程
}
教师 "1" -right- "0..*" 课程 : 任教
学生 "1" -right- "0..*" 成绩 : 取得
课程 "1" -- "0..*" 成绩 : 对应
开课界面 .right.> AddCourse : 调用
AddCourse ..> 课程 : 检查、创建
@enduml
```

*（4）教师开设新课程的顺序图*：

`AddCourse` 先检查课程号。**重复**时直接报错，**可用**时才创建课程并关联当前教师。控制对象与新课程的生命线分别从各自的创建消息开始。@[XY-QWZ-PPT, p.744](attachment/XY-QWZ-PPT.pdf#page=744)

```plantuml-svg
@startuml
hide footbox
actor 教师 as Teacher
boundary ":开课界面" as UI
control ":AddCourse" as C
entity "新课程:课程" as Course

Teacher -> UI : 提交开课信息(开课信息)
create C
UI -> C : <<create>>()
C --> UI : 创建完成
UI -> C : 检查课程是否存在(课程号)
C -> C : 核对已有课程编号(课程号)
alt 课程号已存在
  C --> UI : 是
  UI --> Teacher : 显示开课失败及重复原因
else 课程号可用
  C --> UI : 否
  UI -> Teacher : 提示即将创建课程
  UI -> C : 开设课程(开课信息, 当前教师)
  create Course
  C -> Course : <<create>>(开课信息, 当前教师)
  Course --> C : 新课程对象
  C --> UI : 新课程对象
  UI --> Teacher : 显示开课成功及课程号
end
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:546a07ee28a890d1 -->
>
> - **Related knowledge**:
>     - @[[#用例实现的顺序图:]]
>     - @[[#用例、顺序图与设计类图的一致性:]]

### 作业5（软件测试）

> **Ref**: 261115 截止的“软件工程作业”

> **Bo**:
> 
> - 第13章习题 @(MISSING:`软件工程——理论与实践 - 毛新军 董威（作者稿本）.pdf`)

#### Asgn. (5) 应用题 1

> 一、输入 3 个数，求出其中的最大值。
>
> 1. 绘制该程序的**流程图**。
> 2. 设计一组测试用例实现**语句覆盖**。
> 3. 设计一组测试用例实现**分支覆盖**。
> 4. 设计一组测试用例实现**条件覆盖**。
> 5. 设计一组测试用例实现**路径覆盖**（覆盖程序所有执行路径）。

###### （1）程序流程图:

```plantuml-svg
@startuml
skinparam shadowing false
skinparam roundcorner 0
start
:输入 a、b、c;
:max = a;
if (b > max?) then (是)
  :max = b;
else (否)
endif
if (c > max?) then (是)
  :max = c;
else (否)
endif
:输出 max;
stop
@enduml
```

*测试用例*：设 $D_1$ 为 `b > max`，$D_2$ 为 `c > max`。执行 $D_2$ 时，`max` 已是 $a,b$ 中较大的数。

| 用例 | 输入 $(a,b,c)$ | $D_1$ | $D_2$ | 预期输出 |
| --- | --- | --- | --- | ---: |
| T1 | (1,2,3) | 真 | 真 | 3 |
| T2 | (1,3,2) | 真 | 假 | 3 |
| T3 | (2,1,3) | 假 | 真 | 3 |
| T4 | (3,2,1) | 假 | 假 | 3 |

> __*Back to*__... <!-- omn@backlinks:v2:8c5520abe96bfe2a -->
>
> - **Related knowledge**: @[[#程序流程图与 CFG:]]

###### （2）语句覆盖:

选取 **T1**。`max` 依次取 1、2、3，两条更新语句均执行，所有可执行语句至少执行一次。

> __*Back to*__... <!-- omn@backlinks:v2:35a0249c92d65ce0 -->
>
> - **Related knowledge**: @[[#白盒测试的逻辑覆盖:]]

###### （3）分支覆盖:

选取 **T1、T4**。T1 走两个判定的真分支，T4 走两个判定的假分支，覆盖全部四个分支。

> __*Back to*__... <!-- omn@backlinks:v2:35a0249c92d65ce0 -->
>
> - **Related knowledge**: @[[#白盒测试的逻辑覆盖:]]

###### （4）条件覆盖:

选取 **T1、T4**。本题每个判定都只有一个基本条件，`b > max` 和 `c > max` 均实际取过真、假，故上述分支覆盖用例也满足条件覆盖。

> __*Back to*__... <!-- omn@backlinks:v2:35a0249c92d65ce0 -->
>
> - **Related knowledge**: @[[#白盒测试的逻辑覆盖:]]

###### （5）路径覆盖:

选取 **T1、T2、T3、T4**，分别覆盖真真、真假、假真、假假四条可行路径。只用 T1、T4 会漏掉中间两条。

> __*Back to*__... <!-- omn@backlinks:v2:0e76ee5143863666 -->
>
> - **Related knowledge**: @[[#基本路径测试:]]

#### Asgn. (5) 应用题 2

> 二、某企业准备对工龄大于等于 20 年的职工签订“无固定期限合同”。如果职工年龄大于等于 50 岁而小于 60 岁，则不受工龄限制，也应签订“无固定期限合同”。
>
> 现有一代码模块负责判断是否符合该资格并签订合同。输入的工龄、年龄均为整数（无需考虑输入非法的问题）。如果满足上述要求，则输出“已签订合同”，否则输出“不符合条件”。
>
> 请将**等价类划分**与**边界值分析法**相结合，设计测试用例。
>
> **（1）** 按下表样式完成等价类划分表。
>
> | 输入条件 | 有效等价类 | 无效等价类 |
> | --- | --- | --- |
> | 年龄 | | |
> | 工龄 | | |
>
> **（2）** 按下表样式完成测试用例。
>
> | 输入（工龄） | 输入（年龄） | 预期输出 | 覆盖等价类 |
> | --- | --- | --- | --- |
> | | | | |
>
> *注*：原题中的“不受年龄限制”和“输入年龄、年龄”按题意及表头分别读作“不受工龄限制”和“输入工龄、年龄”。

设工龄为 $y$，年龄为 $a$。输出“已签订合同”的条件为

$$
(y\ge20)\lor(50\le a<60)
$$

###### （1）等价类划分:

两项输入都合法。表中的**无效等价类**仅指该项条件未满足。两项都不满足时才输出“不符合条件”。

| 输入条件 | 有效等价类 | 无效等价类 |
| --- | --- | --- |
| 年龄 $a$ | A1：$50\le a<60$ | A2：$a<50$，A3：$a\ge60$ |
| 工龄 $y$ | W1：$y\ge20$ | W2：$y<20$ |

> __*Back to*__... <!-- omn@backlinks:v2:749b85d21c9d0238 -->
>
> - **Related knowledge**: @[[#黑盒测试的等价类划分:]]

###### （2）测试用例:

*边界取值*：@[XY-QWZ-PPT, p.949-954](attachment/XY-QWZ-PPT.pdf#page=949)

- 固定工龄 19 年测年龄，避免工龄条件掩盖年龄判断。区间 $[50,60)$ 的**上点**是 50、60，**离点**是 49、59，**内点**取 51，另测 61。
- 固定年龄 49 岁测工龄，取 19、20、21。再用 $(20,60)$ 和 $(20,55)$ 分别检查年龄达到上界但工龄合格、两项同时合格的情况。

| 工龄 $y$ | 年龄 $a$ | 预期输出 | 覆盖等价类 |
| ---: | ---: | --- | --- |
| 19 | 49 | 不符合条件 | W2、A2 |
| 19 | 50 | 已签订合同 | W2、A1 |
| 19 | 51 | 已签订合同 | W2、A1 |
| 19 | 59 | 已签订合同 | W2、A1 |
| 19 | 60 | 不符合条件 | W2、A3 |
| 19 | 61 | 不符合条件 | W2、A3 |
| 20 | 49 | 已签订合同 | W1、A2 |
| 21 | 49 | 已签订合同 | W1、A2 |
| 20 | 60 | 已签订合同 | W1、A3 |
| 20 | 55 | 已签订合同 | W1、A1 |

> __*Back to*__... <!-- omn@backlinks:v2:b21c33615d761e3a -->
>
> - **Related knowledge**: @[[#黑盒测试的边界值分析:]]

#### Asgn. (5) 应用题 3

> 三、已知某函数的签名为
>
> `int calFilterSum(int[] arr, int minVal, int maxVal, int targerSum)`
>
> 该函数用于筛选数组中满足指定范围的元素并计算其总和，最后根据总和与目标值的关系输出结果。流程图如下。
>
> <img src="attachment/669d71e2b5af94c86dfa778e2255a0a5.png" width="399" alt="">
>
> 请完成以下任务。
>
> 1. 采用**基本路径测试法**，将该流程图转化为**控制流图**。
> 2. 找出该控制流图的一个**基本路径集合**。
> 3. 针对该基本路径集合，设计对应的**测试用例**，用下表描述。其中输入数组 `arr` 的长度要尽量短。表格按实际基本路径情况填写。
>
> | 输入参数 `(arr, minVal, maxVal, targetSum)` | 预期打印输出 | 覆盖第（2）问中的基本路径 |
> | --- | --- | --- |
> | | | |
>
> *注*：原题函数签名中的 `targerSum` 与流程图、表格中的 `targetSum` 指同一参数。

###### （1）控制流图:

按 `&&` 的**短路求值**规则拆开范围判断。结点 3 为假时直接到 6，不求值结点 4。@[XY-QWZ-PPT, p.923](attachment/XY-QWZ-PPT.pdf#page=923)

| 结点 | 语句或判定 | 结点 | 语句或判定 |
| --- | --- | --- | --- |
| 1 | 初始化 `sum = 0, i = 0` | 6 | `i = i + 1`，回到 2 |
| 2 | `i < arr.length` | 7 | `sum > targetSum` |
| 3 | `arr[i] > minVal` | 8 | 输出超过目标的信息 |
| 4 | `arr[i] < maxVal` | 9 | 输出未超过目标的信息 |
| 5 | `sum += arr[i]` | 10 | 返回 `sum` |

```plantuml-svg
@startuml
skinparam shadowing false

usecase "1" as n1
usecase "2" as n2
usecase "3" as n3
usecase "4" as n4
usecase "5" as n5
usecase "6" as n6
usecase "7" as n7
usecase "8" as n8
usecase "9" as n9
usecase "10" as n10

n1 --> n2
n2 --> n3 : 真
n2 --> n7 : 假
n3 --> n4 : 真
n3 --> n6 : 假
n4 --> n5 : 真
n4 --> n6 : 假
n5 --> n6
n6 --> n2
n7 --> n8 : 真
n7 --> n9 : 假
n8 --> n10
n9 --> n10
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:8c5520abe96bfe2a -->
>
> - **Related knowledge**: @[[#程序流程图与 CFG:]]

###### （2）基本路径集合:

控制流图有 10 个结点、13 条边，判定结点为 2、3、4、7。用两种方法计算得到相同的**环形复杂度**。

$$
V(G)=E-N+2=13-10+2=5=4+1
$$

以 P1 为基准，后续每条路径至少引入一条新边。@[XY-QWZ-PPT, p.927-931](attachment/XY-QWZ-PPT.pdf#page=927)

| 路径 | 结点序列 | 新边举例与覆盖情况 |
| --- | --- | --- |
| P1 | 1→2→7→9→10 | 基准路径，空数组且总和未超过目标 |
| P2 | 1→2→7→8→10 | 7→8，空数组且目标为负数 |
| P3 | 1→2→3→6→2→7→9→10 | 3→6，下界判断为假，跳过上界判断 |
| P4 | 1→2→3→4→6→2→7→9→10 | 4→6，上界判断为假 |
| P5 | 1→2→3→4→5→6→2→7→9→10 | 4→5，元素在开区间内，参与累加 |

> __*Back to*__... <!-- omn@backlinks:v2:0e76ee5143863666 -->
>
> - **Related knowledge**: @[[#基本路径测试:]]

###### （3）测试用例:

P1、P2 不进循环，取空数组。P3、P4、P5 只循环一次，分别取下界、上界和区间内的一个元素。P5 的和恰等于目标，按严格大于判断走 7→9。

| 输入参数 `(arr, minVal, maxVal, targetSum)` | 预期打印输出 | 返回值 | 覆盖路径 |
| --- | --- | ---: | --- |
| `([], 0, 2, 0)` | `Sum does not exceed target. Filtered sum:0` | 0 | P1 |
| `([], 0, 2, -1)` | `Sum exceeds target! Filtered sum: 0` | 0 | P2 |
| `([0], 0, 2, 0)` | `Sum does not exceed target. Filtered sum:0` | 0 | P3 |
| `([2], 0, 2, 0)` | `Sum does not exceed target. Filtered sum:0` | 0 | P4 |
| `([1], 0, 2, 1)` | `Sum does not exceed target. Filtered sum:1` | 1 | P5 |

> __*Back to*__... <!-- omn@backlinks:v2:360d18f57322f99e -->
>
> - **Related knowledge**: @[[#从基本路径反推测试数据:]]

### 课堂作业 01

###### Q1:

> 某项目的情况是：项目团队规模大且人员分散在多地，软件包括若干相对独立的功能模块，除核心需求外，许多需求还不明确且可能发生变化。核心部分希望尽快能投入使用，以便用户熟悉和适应新的系统。项目复杂程度中等，有一定风险，产品和文档的再使用率较高。
>
> 1. 在瀑布模型、增量模型中选择一个过程模型并说明选择理由。
> 2. 说明是否适合敏捷方法运用。

*（1）过程模型*：选**增量模型**。@[XY-QWZ-PPT, p.214](attachment/XY-QWZ-PPT.pdf#page=214) @[XY-QWZ-PPT, p.224](attachment/XY-QWZ-PPT.pdf#page=224)

- **先交付核心**。先把明确、可独立使用的核心功能做成第一个增量，让用户尽早试用。瀑布模型通常要等整体完成才能交付。
- **分模块并行**。先约定总体结构和模块接口，再由各地团队分别开发、测试和集成相对独立的增量，复用已有构件和文档。
- **控制变更风险**。课件中的增量模型也以需求较明确为前提。对尚未明确的功能，先用原型和用户反馈澄清，再纳入后续增量。若变化波及核心架构，应先复核接口和总体方案。

*（2）敏捷方法*：**适合在模块团队中采用，整个项目需保留统一的协调和文档机制**。@[XY-QWZ-PPT, p.238](attachment/XY-QWZ-PPT.pdf#page=238) @[XY-QWZ-PPT, p.255-256](attachment/XY-QWZ-PPT.pdf#page=255)

- 需求会变，又希望尽早交付，适合短迭代、频繁演示和持续集成。
- 团队大且分散，难以依赖每天面对面交流。项目级保留必要的架构、接口、版本和验收文档，约定跨团队集成时间。模块内按反馈调整下一轮工作。

> __*Back to*__... <!-- omn@backlinks:v2:8f207d5e42d19b04 -->
>
> - **See also**(UD): @[[#提纲对应:]]

### 课堂作业 02

###### Q2-1:

> 某购物系统给出了如下的需求描述，请根据这些需求描述画出对应的用例图。
>
> - 用户可以根据各种条件查阅商品信息。用户在查阅商品信息时可将其添加到购物车。用户可以查看购物车内商品信息，然后选择想购买的商品进行结账。用户也可以直接发起清空购物车，即对购物车内的所有商品发起结账。
> - 发起结账后，系统计算所有商品的总价，然后提示用户选择付款方式。系统根据付款方式与外部结算服务系统通信，等待外部结算服务系统给出付款结果。
> - 管理员可以设定商品大致信息，计算商品总价时系统可以按照商品打折信息计算打折后的价格。

*用例图*：题中的“清空购物车”指**全部结账**。勾选结账需要先查看购物车，全部结账可以直接发起。两者都要对本次结算的商品计价、选择付款方式、请求外部结算并取得结果。@[XY-QWZ-PPT, p.417-419](attachment/XY-QWZ-PPT.pdf#page=417)

```plantuml-svg
@startuml
left to right direction
actor 用户 as U
actor 管理员 as Admin
actor 外部结算服务系统 as Pay
rectangle 购物系统 {
  usecase "按条件查阅商品" as Browse
  usecase "加入购物车" as Add
  usecase "查看购物车" as View
  usecase "勾选商品结账" as Selected
  usecase "清空购物车\n（全部结账）" as All
  usecase "结账" as Checkout
  usecase "计算总价" as Total
  usecase "计算折后价" as Discount
  usecase "选择付款方式" as Method
  usecase "请求结算并接收结果" as Settle
  usecase "设定商品信息" as Config
}
U -- Browse
Browse <.. Add : <<extend>>
U -- View
U -- Selected
Selected ..> View : <<include>>
U -- All
Selected --|> Checkout: <<generalize>>
All --|> Checkout: <<generalize>>
Checkout ..> Total : <<include>>
Total <.. Discount : <<extend>>
Checkout ..> Method : <<include>>
Checkout ..> Settle : <<include>>
Settle -- Pay
Admin -- Config
@enduml
```

- **包含**。从“结账”指向计价、选择付款方式和外部结算。只有“勾选商品结账”还要包含“查看购物车”。
- **扩展**。用户选择加购时扩展“查阅商品”，商品满足打折条件时扩展“计算总价”。
- **泛化**。两种结账用例的空心三角均指向一般用例“结账”。

> __*Back to*__... <!-- omn@backlinks:v2:27f7f691e61e554c -->
>
> - **Related knowledge**: @[[#UML 用例图:]]

###### Q2-2:

> 以下述场景为例，以教师和学生两个对象设置泳道，使用活动图绘制。
>
> 1. 教师登录系统添加考试信息，添加考试时可选题库以随机出题。学生交卷后批改主观题，发布考试成绩。
> 2. 考试时间到后，学生查看、参加考试、交卷，待教师发布考试成绩后可查看考试详情（得分等）。

*泳道活动图*：题库随机出题是可选分支。**交卷**后教师才能批改，**发布成绩**后学生才能查看得分。@[XY-QWZ-PPT, p.709-711](attachment/XY-QWZ-PPT.pdf#page=709)

```plantuml-svg
@startuml
|教师|
start
:登录系统;
:填写考试信息;
if (随机出题？) then (是)
  :选择题库并随机抽题;
else (否)
  :不启用随机出题;
endif
:确认添加考试;
|学生|
:等待考试开始时间到达;
:查看考试信息;
:参加考试并答题;
:交卷;
|教师|
:批改主观题;
:发布考试成绩;
|学生|
:查看考试详情和得分;
stop
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:68391f4a4c7ba60a -->
>
> - **Related knowledge**: @[[#UML 活动图:]]

### 课堂作业 03

###### Q3-1:

> 某企业希望开发一个内部任务管理系统，用于管理员工、部门、项目和任务信息。系统具有以下功能。
>
> - **员工信息管理**。员工包含姓名、工号、岗位、邮箱等基本信息。员工隶属于部门。
> - **部门管理**。部门包含部门名称、编号和描述。一个部门可包含多个员工，并可管理多个项目。
> - **项目管理**。每个项目包含项目编号、名称、开始与结束日期。项目隶属于部门。项目下包含若干任务，任务依附项目存在。
> - **任务管理**。任务包含任务编号、标题、描述、截止日期和状态。每个任务由一个员工负责（普通关联关系）。任务状态由系统控制模块处理，包括状态更新、权限检查和反馈记录。
> - **界面与操作**。员工可通过界面查看项目及任务详情。界面通过控制模块操作任务数据（依赖关系）。
>
> 1. 从描述中找出相应的类，类的数目不少于 5 个。类包含三种（实体、控制、边界/界面类）。分类列出找出的类。
> 2. 基于识别出的类，用 UML 绘制表示类间关系的类图，需要展示类之间的关系。

*（1）识别分析类*：共 **6 个类**。@[XY-QWZ-PPT, p.490-495](attachment/XY-QWZ-PPT.pdf#page=490)

| 类别 | 类 | 主要职责 |
| --- | --- | --- |
| 实体类 | 员工、部门、项目、任务 | 保存员工和部门信息、项目起止日期、任务内容与状态 |
| 控制类 | 任务控制器 | 查询项目和任务，检查操作权限，协调状态变更并记录反馈 |
| 边界类 | 任务管理界面 | 接收员工请求，显示项目、任务详情及操作结果 |

*（2）类图*：部门与员工按可独立存在的整体与部分建模，部门与项目按管理关系建模。**项目与任务是组合**，实心菱形在项目端。每个任务恰有 1 名负责人，一名员工可负责多项任务。@[XY-QWZ-PPT, p.459-461](attachment/XY-QWZ-PPT.pdf#page=459)

```plantuml-svg
@startuml
hide circle
skinparam classAttributeIconSize 0
skinparam nodesep 65
class 部门 <<entity>> {
  -编号
  -名称
  -描述
}
class 员工 <<entity>> {
  -工号
  -姓名
  -岗位
  -邮箱
}
class 项目 <<entity>> {
  -项目编号
  -名称
  -开始日期
  -结束日期
  +查询详情()
}
class 任务 <<entity>> {
  -任务编号
  -标题
  -描述
  -截止日期
  -状态
  +查询详情()
  +更新状态(新状态)
}
class 任务控制器 <<controller>> {
  +查询项目(项目编号)
  +查询任务(任务编号)
  +变更任务状态(工号, 任务编号, 新状态)
  -检查权限(工号, 任务编号)
  -记录反馈(任务编号, 结果)
}
class 任务管理界面 <<boundary>> {
  +查看项目详情()
  +查看任务详情()
  +提交状态变更()
  +显示操作结果()
}
部门 "1" o-right- "0..*" 员工 : 包含
部门 "1" -- "0..*" 项目 : 管理
项目 "1" *-right- "1..*" 任务 : 包含
员工 "1" -- "0..*" 任务 : 负责
任务管理界面 .left.> 任务控制器 : 请求
项目 <.. 任务控制器 : 查询
任务 <.. 任务控制器 : 查询、更新
@enduml
```

*操作约束*：界面通过控制器访问数据。控制器先检查权限，只有通过时才更新任务状态，并记录处理结果、反馈给界面。图中“若干任务”按至少 1 项理解，若允许先建空项目，任务端改为 `0..*`。

> __*Back to*__... <!-- omn@backlinks:v2:d140848c64faf830 -->
>
> - **Related knowledge**: @[[#分析和建立分析类模型:]]

###### Q3-2:

> 请为商品信息录入流程设计一个顺序图。该流程涉及以下对象：管理员（AdminUI）、商品服务（ProductService）、分类服务（CategoryService）、库存服务（InventoryService）、商品信息（ProduceInfo）和数据库（Database）。具体流程如下。
>
> 1. 管理员通过管理界面（AdminUI）发起新增商品请求。
> 2. 商品服务（ProductService）接收请求后，先调用分类服务（CategoryService）验证商品分类是否存在。
> 3. 分类服务返回验证结果（存在或不存在）。
> 4. 若分类存在，商品服务继续调用库存服务（InventoryService）初始化库存（默认数量为 0）。
> 5. 库存服务返回初始化结果后，商品服务创建完整的商品信息（ProduceInfo），包括名称、价格、分类、库存状态等。
> 6. 商品服务将商品信息保存至数据库（Database）。
> 7. 数据库返回保存结果，商品服务再将最终结果（成功或失败）返回给管理界面。
> 8. 若分类验证失败，商品服务直接返回错误信息给管理界面。

*顺序图*：管理员是执行者，`AdminUI` 是边界对象。保留题设类名 `ProduceInfo`。**分类不存在**时立即返回，只有分类存在且库存初始化完成后才创建商品信息对象。@[XY-QWZ-PPT, p.501-502](attachment/XY-QWZ-PPT.pdf#page=501)

```plantuml-svg
@startuml
hide footbox
actor 管理员 as A
boundary ":AdminUI" as UI
control ":ProductService" as P
participant ":CategoryService" as C
participant ":InventoryService" as I
entity "商品:ProduceInfo" as Info
database "Database" as DB

A -> UI : 输入商品资料并提交
UI -> P : 新增商品(名称, 价格, 分类)
P -> C : 验证分类(分类)
C --> P : 是否存在
alt 分类不存在
  P --> UI : 失败，分类不存在
  UI --> A : 显示分类错误
else 分类存在
  P -> I : 初始化库存(默认数量 = 0)
  I --> P : 初始化结果、库存状态
  create Info
  P -> Info : <<create>>(名称, 价格, 分类, 库存状态)
  Info --> P : 商品信息对象
  P -> DB : 保存(商品信息对象)
  DB --> P : 保存结果（成功或失败）
  P --> UI : 返回保存结果
  UI --> A : 显示新增结果
end
@enduml
```

> __*Back to*__... <!-- omn@backlinks:v2:24ea5bd9e2b0285c -->
>
> - **Related knowledge**: @[[#UML 时序图:]]

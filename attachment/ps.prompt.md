# Prompt

> [!NOTE]
> Below is original prompts from several turns in the same session not edited to build [ps.md](../ps.md)

根据 `C:/__VAULTS/RES/PS/概率论与数理统计教材(第四版).pdf` 在 `C:\__VAULTS\ALL_Obsidians\MATH-P&S\Mian\Basicethods.md` 整理知识点：

- 每一章在开头做一个概念清单，只列出章节中出现的新概念，格式为

   ```md
   - <概念>(<别名>) [<符号>]
   ```

- 用六级标题组织单个知识点，借鉴前面几章的标题划分方法组织他们
- 每个知识点下按照已有格式添加例题

先弄第四章和第五章

find 例题 in `C:\__VAULTS\ALL_Obsidians\MATH-P&S\ps-ex.md` (link only 6-lvl headings). only link to textbook exercises when it's typical

what's that `[$...$]`? Obsidian uses `$...$` for inline math

well that means optional. fix that

bolden those that appears often/important terms

Append link to textbook after each concept like


```lua
- **数学期望**(均值) $E(X)$ @[[file:C:/__VAULTS/RES/PS/概率论与数理统计教材(第四版).pdf#page=109|p.93-94]]
```



You may optionally group closely related concepts under a *list* term like


```markdown
- <u>程序</u>: @[[#程序分类:]]
	- **翻译程序**
	- 编译程序
	- **解释程序**
```



You may group terms that're *under* a bigger concept under it like 


```lua
		- CPU @[[#CPU 结构:]]
			- 控制器 CU
			- 运算器 ALU
```

(`C:\__VAULTS\ALL_Obsidians\CS-CT\CT - Draft-0.md`, `C:\__VAULTS\ALL_Obsidians\CS-CA\CA - Draft-0.md`, `C:\__VAULTS\ALL_Obsidians\CS-SWE\SWE - Draft-0.md` `#知识点索引:` concept lists for refs)

- 例题不必展开，按照 Ln1750 的修改后示例更改：
  - 极其简短，不要解释题目本身的信息
  - 使用知识点中出现的关键词
  - 如果无需解释就不解释（如E4-2纯套公式）
  - 最好链接引用相关知识点而不是长篇解释
  - 选择性加粗强调
  - 链接alt题号

- go on to write notes for chap6 thru 9 following this style
- adjustment: for single ex 例题 like Ln1785, just add the text in that line like Ln1785
- then send msg to another sess for consistency/correctness review and finding links that you missed and ask it for general suggestions (e.g., Ln1796 could be linked to `#贝叶斯公式 $P(B_{i}\mid A)$:`).

adjustment: prefer more tables/lists rather paragraphs; prefer block maths for long expression. format the content in this more structured style when possible

add partition bar `---` before each 2-lvl heading except for the first

incorporate chap3's `多链例题`  exercises into their matching problems in ps-ex:



- Add a *`要点`*`:` above original *`解析`*`:` using `[!note]` callout
- just leave those img if there's no edit on it (if it has, like Ln1548's markup, put it in that callout too)



then delete all those `概念与符号` headings before the concept list and replace them with a uniform *`概念`*`:`. then you first complete the chap1 concept list and merge all concept lists under each headings into Ln3417's sum list nested under a link to chap following exisitng structure.

add missing pdf link to chap2-3 concept lists

and remove those page subscript

correct chap1-3 concept list format according to the rest

there're some left off plain text reference like Ln300, Ln261. change them to wiklinks to ps-ex problems and convert `> **例题**` to underline 例题 format

**ps-ex 里没有 M2024、M2025 这组题，截图也与同号期末题不同。你希望怎样处理这些引用？**

保留 M 系列原标记和截图，只链接已有题目

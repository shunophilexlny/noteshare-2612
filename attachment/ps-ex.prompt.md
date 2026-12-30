# Prompt

> [!NOTE]
> Below is incorporated prompt from several turns to build [ps-ex](../ps-ex.md) (rewritten)

Create a consolidated PDF (`C:\__VAULTS\RES\PS\ps-ex.pdf`) and a structured Obsidian Markdown note (`C:\__VAULTS\ALL_Obsidians\MATH-P&S\ps-ex.md`) from the provided exercise and exam images.

### Given

- **Source Image Folders** (original questions and answers across Chapters 1–9, plus 2021–2024 past exams and answers):
  - `C:\__VAULTS\RES\PS\练习册题目`
  - `C:\__VAULTS\RES\PS\练习册答案`
  - `C:\__VAULTS\RES\PS\往年真题及答案`
- **Textbook Reference** (for chapter naming and section links): `C:\__VAULTS\RES\PS\概率论与数理统计教材(第四版).pdf`
- **Formatting Reference**: `C:\__VAULTS\ALL_Obsidians\CS-CA\Sess\261226 - 作业答案全解.md`

---

### Part 1: PDF Consolidation (`C:\__VAULTS\RES\PS\ps-ex.pdf`)

- Combine all images from the given folders into a single PDF (`C:\__VAULTS\RES\PS\ps-ex.pdf`).
- Crop images where needed for clean visual presentation.
- Make each folder a separate section, preceded by an interlude page with a centered section title.
- Add PDF bookmarks for every page using the following naming rules:
  - Use zero-padded page numbers (`Pxx`) instead of bare numbers.
  - Include the exercise range for both question and answer bookmarks.
  - For past exams, use only `yy年` and the exam page count (`x/y`), omitting `原页`.
  - Examples:
    - `题目 P01 · 第1章 T1–6`
    - `答案 P06 · 第2章 T3–7`
    - `24年 · 试题 1/3`

---

### Part 2: Markdown Conversion (`C:\__VAULTS\ALL_Obsidians\MATH-P&S\ps-ex.md`)

#### Structure Template

Link to the converted pages in `ps-ex.pdf` (not the original images) and use nested lists inside `Bo` / `To` blockquotes when citing multiple references:

```md
# 概率论与数理统计练习题

## 第一章 概率论的基本概念

###### E1-1 随机试验的样本空间:

> **Bo**:
>
> - 原题 @[[file:../../RES/PS/ps-ex.pdf#page=4|ps-ex, p.4 右栏]]
> - 参考答案 @[[file:../../RES/PS/ps-ex.pdf#page=29|ps-ex, p.29]]

> **To**:
>
> - 教材 @[[file:../../RES/PS/概率论与数理统计教材(第四版).pdf#page=34|§1.3 全概率公式，p.18]]
> - 教材 @[[file:../../RES/PS/概率论与数理统计教材(第四版).pdf#page=35|§1.3 贝叶斯公式，p.19]]

*题目*：

> [!cite] 第一章 ∙ 第 1 题
> ...

*答案*：

> [!cite] 第一章 ∙ 第 1 题
> 1. $\Omega=\{3,4,\ldots,18\}$。
> 2. 记 $H$ 为正面，$T$ 为反面。
>     1. $\Omega=\{HHH,HHT,HTH,HTT,THH,THT,TTH,TTT\}$。
>     2. $\Omega=\{0,1,2,3\}$。

*解析*：

> [!example]- 解答
> 1. ...

###### E1-19 两孩家庭中的条件概率与星期二信息\*:
...

## 2024-2025 期末真题

### 一、选择题

###### F24-1-1: 相容、对立与独立的结论

> **Bo**: 原题 @[[...]]

> **To**: 教材 @[[...]]

*题目*：

> [!cite] 24 年真题 ∙ 第一大题 ∙ 第 1 小题
> ...

*解析*：

> [!example]- 解答
> - **答案**: ...
> - **解析**: ...
```

#### Formatting & Transcription Rules

- **Starred Exercises**: Append `\*` immediately after the title text (e.g., `###### E1-19 两孩家庭中的条件概率与星期二信息\*:`).
- **Transcription First**: Transcribe the text from the images and reformat into Markdown rather than mass rephrasing. Log any substantial rephrasing in both `#答案调整表` and the chat report.
- **Obsidian Math**: Use Obsidian-compatible LaTeX, preferring block math (`$$...$$`) for long expressions.
- **Lists & Punctuation**:
  - Use Markdown ordered lists (`1.`, nested `1.`) for sub-questions and sub-answers instead of plain-text `（1）` or `(1)`.
  - Use half-width `(` instead of full-width `（` wherever parentheses are needed.
  - Restructure unclear solution steps into sublists for readability.

#### Discrepancies, Corrections & Adjustment Log

- **Questions Are Authoritative**: When mismatches occur between questions and answers, treat the questions as authoritative and log the mismatch.
  - **Chapter 8 Specific Rule**: Ignore the extra problem in the Chapter 8 answer key, write your own solution for the original question, and shift the subsequent numbering properly.
- **Answer Errors**: The provided answers contain many errors. Put the **corrected version** directly in the exercise block without mentioning the original error inline.
- **Adjustment Log (`ps-ex.md#答案调整表`)**:
  - Add a `## 答案调整表` section logging all answer corrections, mismatches, and substantial rephrasing, consistent with the note's structure.
  - Include a complete **importance markers legend** and add an **importance marker column** to every table in this section.

---

### Output & Execution Scope

1. `C:\__VAULTS\RES\PS\ps-ex.pdf`
2. `C:\__VAULTS\ALL_Obsidians\MATH-P&S\ps-ex.md`
3. **Final Report in Chat**: Summarize numbering gaps (possibly missing pages), errors in provided answers, question–answer mismatches, substantial rephrasing, fuzzy images, unspecified rules, and any other exceptions. Ask directly before making major undecided choices.

**Scope for this run**: `[Specify scope, e.g., All chapters (Ch. 1–9) + 2021–2024 exams / Chapters 1–3 only]`
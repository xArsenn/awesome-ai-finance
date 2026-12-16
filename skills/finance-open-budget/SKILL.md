---
name: finance-open-budget
description: "Use for open budget analysis (可用预算) using budget, paid, committed. Calculate and reconcile the result for a finance review."
---

# 可用预算 · open budget

1. 确认分析期间、主体与单位。将原始列映射到 budget, paid, committed，列出来源。缺项先询问，不能用示例代填。
2. 承诺额仅取未付款部分。同笔交易去重，币种或期间不一致时先分组。百分比转小数。
3. 用计算器或代码计算 `budget-paid-committed`。分母非正时标记 N/A 并解释。保留中间精度，最终展示时再舍入。
4. 输出范围、来源、代入式、结果及单位、待核实事项。区分已知事实和推测。仅做分析，不改账。

## Example · 自测

![可用预算 · open budget](example.svg)

budget=100, paid=40, committed=25 → 35

## English

Map the supplied records to the named inputs for one entity and period. Ask for missing fields. Keep currencies separate and use decimal rates. Evaluate the formula above with a calculator, flag nonpositive denominators as N/A and round only at presentation. Show sources, substitution, units and one check specific to open budget. Reply in the user's language. Do not post entries.

---
name: finance-aging-tail
description: "Use for aging tail analysis (长账龄占比) using over90, overdue. Calculate and reconcile the result for a finance review."
---

# 长账龄占比 · aging tail

1. 确认分析期间、主体与单位。将原始列映射到 over90, overdue，列出来源。缺项先询问，不能用示例代填。
2. 仅纳入逾期超过九十天的未清余额。同笔交易去重，币种或期间不一致时先分组。百分比转小数。
3. 用计算器或代码计算 `over90/overdue`。分母非正时标记 N/A 并解释。保留中间精度，最终展示时再舍入。
4. 输出范围、来源、代入式、结果及单位、待核实事项。区分已知事实和推测。仅做分析，不改账。

## Example · 自测

![长账龄占比 · aging tail](example.svg)

over90=15, overdue=60 → 0.25

## English

Map the supplied records to the named inputs for one entity and period. Ask for missing fields. Keep currencies separate and use decimal rates. Evaluate the formula above with a calculator, flag nonpositive denominators as N/A and round only at presentation. Show sources, substitution, units and one check specific to aging tail. Reply in the user's language. Do not post entries.

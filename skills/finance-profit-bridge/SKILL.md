---
name: finance-profit-bridge
description: "Use for profit bridge analysis (利润桥残差) using profitChange, salesChange, costChange, expenseChange. Calculate and reconcile the result for a finance review."
---

# 利润桥残差 · profit bridge

1. 确认分析期间、主体与单位。将原始列映射到 profitChange, salesChange, costChange, expenseChange，列出来源。缺项先询问，不能用示例代填。
2. 追查其他损益及税费变化。同笔交易去重，币种或期间不一致时先分组。百分比转小数。
3. 用计算器或代码计算 `profitChange-salesChange+costChange+expenseChange`。分母非正时标记 N/A 并解释。保留中间精度，最终展示时再舍入。
4. 输出范围、来源、代入式、结果及单位、待核实事项。区分已知事实和推测。仅做分析，不改账。

## Example · 自测

![利润桥残差 · profit bridge](example.svg)

profitChange=20, salesChange=80, costChange=40, expenseChange=15 → -5

## English

Map the supplied records to the named inputs for one entity and period. Ask for missing fields. Keep currencies separate and use decimal rates. Evaluate the formula above with a calculator, flag nonpositive denominators as N/A and round only at presentation. Show sources, substitution, units and one check specific to profit bridge. Reply in the user's language. Do not post entries.

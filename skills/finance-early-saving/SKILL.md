---
name: finance-early-saving
description: "Use for early saving analysis (提前付款净节约) using eligible, discount, fees. Calculate and reconcile the result for a finance review."
---

# 提前付款净节约 · early saving

1. 确认分析期间、主体与单位。将原始列映射到 eligible, discount, fees，列出来源。缺项先询问，不能用示例代填。
2. 核实折扣截止日期。同笔交易去重，币种或期间不一致时先分组。百分比转小数。
3. 用计算器或代码计算 `eligible*discount-fees`。分母非正时标记 N/A 并解释。保留中间精度，最终展示时再舍入。
4. 输出范围、来源、代入式、结果及单位、待核实事项。区分已知事实和推测。仅做分析，不改账。

## Example · 自测

![提前付款净节约 · early saving](example.svg)

eligible=1000, discount=0.02, fees=5 → 15

## English

Map the supplied records to the named inputs for one entity and period. Ask for missing fields. Keep currencies separate and use decimal rates. Evaluate the formula above with a calculator, flag nonpositive denominators as N/A and round only at presentation. Show sources, substitution, units and one check specific to early saving. Reply in the user's language. Do not post entries.

---
name: finance-weighted-cost
description: "Use for weighted cost analysis (加权平均单价) using openingValue, receiptValue, openingQty, receiptQty. Calculate and reconcile the result for a finance review."
---

# 加权平均单价 · weighted cost

1. 确认分析期间、主体与单位。将原始列映射到 openingValue, receiptValue, openingQty, receiptQty，列出来源。缺项先询问，不能用示例代填。
2. 仅适用于期间加权口径。同笔交易去重，币种或期间不一致时先分组。百分比转小数。
3. 用计算器或代码计算 `(openingValue+receiptValue)/(openingQty+receiptQty)`。分母非正时标记 N/A 并解释。保留中间精度，最终展示时再舍入。
4. 输出范围、来源、代入式、结果及单位、待核实事项。区分已知事实和推测。仅做分析，不改账。

## Example · 自测

![加权平均单价 · weighted cost](example.svg)

openingValue=100, receiptValue=200, openingQty=10, receiptQty=15 → 12

## English

Map the supplied records to the named inputs for one entity and period. Ask for missing fields. Keep currencies separate and use decimal rates. Evaluate the formula above with a calculator, flag nonpositive denominators as N/A and round only at presentation. Show sources, substitution, units and one check specific to weighted cost. Reply in the user's language. Do not post entries.

# 月度费用分析 · Monthly expense review

![variance](figures/variance.svg)

使用虚构人民币数据 [budget.csv](budget.csv)。在项目目录启动 DuckDB，运行以下 SQL。  
Open DuckDB in the project folder and run this query on the synthetic CNY data.

```sql
SELECT coalesce(department,'Total') AS team,
 sum(budget_cny) AS budget, sum(actual_cny) AS actual,
 sum(actual_cny)-sum(budget_cny) AS variance,
 round(100.0*(sum(actual_cny)-sum(budget_cny))/nullif(sum(budget_cny),0),2) AS pct
FROM read_csv_auto('budget.csv')
GROUP BY ROLLUP(department);
```

| Team | Variance (CNY) | % |
|---|---:|---:|
| Marketing | +12,000 | 24 |
| Operations | −4,000 | −5 |
| Engineering | +5,000 | 5 |
| Pilot | +3,000 | N/A |
| Total | +16,000 | 6.96 |

## 复制提示词并附上结果表 · Paste with the result table

> 用三句话向 CFO 解释费用差异。先报总额，再列出最大超支项与抵消项，最后提出一个需要凭证核实的问题。仅使用表内事实，预算为零时不报百分比。

> Brief the CFO in three sentences. State the total variance, identify the largest overrun and offset, then ask one question requiring supporting records. Use only the table. Omit percentages for zero budgets.

## 参考答案 · Reference

本月费用 24.6 万元，比预算 23 万元高 1.6 万元（6.96%）。市场部超支 1.2 万元，运营部节省 4000 元，抵消了部分超支。试点项目没有预算，能否提供这笔 3000 元费用的审批记录？

Expenses reached CNY 246,000 against 230,000 budgeted, an overrun of 16,000 (6.96%). Marketing exceeded budget by 12,000, partly offset by 4,000 in Operations savings. Which approval covers the unbudgeted 3,000 Pilot expense?

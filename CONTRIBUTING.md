# Contributing · 参与贡献

![contribute](figures/contribute.svg)

Edit resources.json with one entry per line. Each array contains GitHub owner/repo, display name, Chinese task, English task and category ID (0 documents, 1 accounting, 2 data, 3 models, 4 quant, 5 benchmarks). Use a primary source and explain one reproducible use case in your PR. No referral links or performance promises.

在 resources.json 添加一行，依次填写 GitHub 所有者/仓库名、名称、中英文用途、分类编号（0 文档、1 财务、2 数据、3 模型、4 量化、5 评测）。请在 PR 中说明如何复现，拒绝返佣链接和收益承诺。

Run node build.cjs and commit both READMEs and index.html. No dependencies.
运行 node build.cjs 并提交生成的两个 README 和网页。无需安装依赖。
For skills, edit metrics.txt and run node build.cjs. Each row contains a slug, Chinese title, formula, comma-separated inputs in first occurrence order, expected result and review check. Review formula changes before running the build.

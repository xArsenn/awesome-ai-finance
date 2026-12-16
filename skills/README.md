![Research notebook](../notebook.png)

# Finance Skills · 财务技能

Each folder works independently. Copy one folder into ~/.codex/skills/ and start a new session, or paste its instructions into your assistant. Use dummy data first.

将所需子目录复制到 ~/.codex/skills/ 后开启新会话，也可直接复制指令。示例：用 $finance-spend-gap 分析本月费用，spend=120，budget=100，单位万元。

Ratios use decimals. In the examples 0.25 means 25%. 比率按小数输入，金额和数量采用一致单位。

<a id="field-0"></a>

## 预算与差异 · Budget variance
- [费用超支 · spend gap](finance-spend-gap/SKILL.md) — 核实追加预算生效日期
- [预算执行率 · budget usage](finance-budget-usage/SKILL.md) — 比较已过月份占比与季节计划
- [可用预算 · open budget](finance-open-budget/SKILL.md) — 承诺额仅取未付款部分
- [销售达成差额 · sales gap](finance-sales-gap/SKILL.md) — 统一退货与折扣口径
- [售价影响 · price effect](finance-price-effect/SKILL.md) — 使用实际销量并按产品拆分
- [销量影响 · volume effect](finance-volume-effect/SKILL.md) — 与售价影响合计核对收入变化
- [采购价差 · purchase variance](finance-purchase-variance/SKILL.md) — 核实到货单位与标准单价单位
- [材料耗用差异 · material usage](finance-material-usage/SKILL.md) — 允许用量按实际产出折算
- [工资率差异 · labor rate](finance-labor-rate/SKILL.md) — 单列加班溢价
- [工时效率差异 · labor efficiency](finance-labor-efficiency/SKILL.md) — 排查停机工时重复归集
- [弹性预算 · flex budget](finance-flex-budget/SKILL.md) — 确认产量处于固定成本适用范围
- [预测偏差 · forecast bias](finance-forecast-bias/SKILL.md) — 正值表示高估并检查连续月份方向
- [单期绝对百分比误差 · forecast ape](finance-forecast-ape/SKILL.md) — 实际值接近零时同时报告金额误差
- [同比增长 · yoy growth](finance-yoy-growth/SKILL.md) — 上年非正时只报告金额变化
- [剩余每月任务 · plan pace](finance-plan-pace/SKILL.md) — 标注均摊假设并排除已结月份

<a id="field-1"></a>

## 盈利与定价 · Profitability
- [毛利率 · gross margin](finance-gross-margin/SKILL.md) — 核对运费是否计入销售成本
- [营业利润率 · operating margin](finance-operating-margin/SKILL.md) — 标记一次性经营项目
- [净利率 · net margin](finance-net-margin/SKILL.md) — 统一合并范围与少数股东口径
- [单位贡献 · unit contribution](finance-unit-contribution/SKILL.md) — 加入按件收取的平台佣金
- [贡献率 · contribution rate](finance-contribution-rate/SKILL.md) — 区分变动与阶梯固定成本
- [盈亏平衡销量 · break even](finance-break-even/SKILL.md) — 单位贡献非正时停止，整件销售向上取整
- [安全边际率 · safety margin](finance-safety-margin/SKILL.md) — 检查盈亏平衡收入与销售组合是否一致
- [目标毛利定价 · target price](finance-target-price/SKILL.md) — 毛利目标须低于一并统一含税口径
- [成本加成率 · markup](finance-markup/SKILL.md) — 分母采用成本并核对折后售价
- [实际折扣率 · discount depth](finance-discount-depth/SKILL.md) — 将返利折算至同一销售单位
- [产品收入占比 · mix share](finance-mix-share/SKILL.md) — 汇总所有互斥产品并核对百分百
- [退货侵蚀率 · return drag](finance-return-drag/SKILL.md) — 退货金额取正并匹配原销售批次
- [利润桥残差 · profit bridge](finance-profit-bridge/SKILL.md) — 追查其他损益及税费变化
- [毛利率基点变化 · margin bps](finance-margin-bps/SKILL.md) — 输出基点且输入用小数
- [目标利润销量 · target units](finance-target-units/SKILL.md) — 贡献须为正并检查产能上限

<a id="field-2"></a>

## 现金与偿债 · Cash and liquidity
- [期末现金 · cash close](finance-cash-close/SKILL.md) — 剔除账户间互转
- [现金缺口 · cash gap](finance-cash-gap/SKILL.md) — 使用最低时点余额复核日内缺口
- [月净消耗 · net burn](finance-net-burn/SKILL.md) — 剔除融资收款并说明一次性支出
- [现金可用月数 · runway](finance-runway/SKILL.md) — 消耗非正时不报有限月数
- [流动比率 · current ratio](finance-current-ratio/SKILL.md) — 核对一年内到期债务重分类
- [速动比率 · quick ratio](finance-quick-ratio/SKILL.md) — 剔除受限现金和非速动投资
- [现金比率 · cash ratio](finance-cash-ratio/SKILL.md) — 分子含可用现金与现金等价物
- [营运资本 · working capital](finance-working-capital/SKILL.md) — 标注季末集中付款影响
- [净债务 · net debt](finance-net-debt/SKILL.md) — 明确租赁负债纳入范围
- [利息保障倍数 · interest cover](finance-interest-cover/SKILL.md) — 利息费用取正并区分资本化利息
- [本息覆盖 · debt service](finance-debt-service/SKILL.md) — 现金与到期本息覆盖相同期间
- [自由现金流 · free cash](finance-free-cash/SKILL.md) — 资本支出用现金支付正数
- [经营现金利润比 · cash conversion](finance-cash-conversion/SKILL.md) — 净利润非正时分列两项
- [现金转换周期 · cash cycle](finance-cash-cycle/SKILL.md) — 三项周转天数采用同一期间
- [现金流勾稽 · cash recon](finance-cash-recon/SKILL.md) — 使用带符号净流量并核查汇率影响

<a id="field-3"></a>

## 应收与应付 · Receivables and payables
- [应收周转天数 · dso](finance-dso/SKILL.md) — 信用销售剔除现销
- [应付周转天数 · dpo](finance-dpo/SKILL.md) — 赊购额与应付款含税口径一致
- [应收滚动 · ar roll](finance-ar-roll/SKILL.md) — 红字与核销按正数扣减
- [应付滚动 · ap roll](finance-ap-roll/SKILL.md) — 排除预付款重复抵扣
- [逾期占比 · overdue share](finance-overdue-share/SKILL.md) — 按合同到期日判断逾期
- [长账龄占比 · aging tail](finance-aging-tail/SKILL.md) — 仅纳入逾期超过九十天的未清余额
- [到期回款率 · collection rate](finance-collection-rate/SKILL.md) — 剔除预收与跨期回款
- [发票未清金额 · invoice open](finance-invoice-open/SKILL.md) — 负数追查重复分配
- [未分配收款 · unapplied](finance-unapplied/SKILL.md) — 按银行流水号追溯
- [三单匹配超额 · three way](finance-three-way/SKILL.md) — 按行匹配并累计历史开票
- [供应商预付余额 · supplier credit](finance-supplier-credit/SKILL.md) — 检查退款与冲销是否重复
- [提前付款净节约 · early saving](finance-early-saving/SKILL.md) — 核实折扣截止日期
- [信用额度余量 · customer limit](finance-customer-limit/SKILL.md) — 在途订单剔除已开票部分
- [争议款占比 · dispute rate](finance-dispute-rate/SKILL.md) — 核实争议部分而非整张发票
- [往来函证差异 · statement gap](finance-statement-gap/SKILL.md) — 统一双方余额方向与截止日

<a id="field-4"></a>

## 库存与生产 · Inventory and production
- [库存结余 · stock roll](finance-stock-roll/SKILL.md) — 报废不得重复计入领用
- [盘点差额金额 · count gap](finance-count-gap/SKILL.md) — 按库位冻结时点核查在途
- [存货周转次数 · inventory turn](finance-inventory-turn/SKILL.md) — 分母采用成本计价
- [存货周转天数 · inventory days](finance-inventory-days/SKILL.md) — 检查季节性期末备货
- [可售覆盖天数 · stock cover](finance-stock-cover/SKILL.md) — 排除冻结和已预留数量
- [补货触发量 · reorder point](finance-reorder-point/SKILL.md) — 交期和日需求使用相同日历
- [呆滞库存占比 · slow stock](finance-slow-stock/SKILL.md) — 记录无移动天数阈值
- [废品率 · scrap rate](finance-scrap-rate/SKILL.md) — 返工件单列
- [一次合格率 · first pass](finance-first-pass/SKILL.md) — 不计复测通过数量
- [产能利用率 · capacity use](finance-capacity-use/SKILL.md) — 明确计划停机扣除范围
- [机器小时成本 · machine cost](finance-machine-cost/SKILL.md) — 核实共用设备分配范围
- [单位入库成本 · landed cost](finance-landed-cost/SKILL.md) — 共用运费先分摊
- [加权平均单价 · weighted cost](finance-weighted-cost/SKILL.md) — 仅适用于期间加权口径
- [完工转出成本 · wip flow](finance-wip-flow/SKILL.md) — 检查在制品结转截止
- [制造费用分配差额 · absorption](finance-absorption/SKILL.md) — 正值表示少分配

<a id="field-5"></a>

## 客户与订阅 · Customer economics
- [月经常性收入滚动 · mrr roll](finance-mrr-roll/SKILL.md) — 排除一次性实施费
- [年化订阅规模 · arr run](finance-arr-run/SKILL.md) — 注明当前月外推假设
- [净收入留存 · nrr](finance-nrr/SKILL.md) — 仅跟踪期初客户
- [毛收入留存 · grr](finance-grr/SKILL.md) — 排除扩容和新增
- [客户流失率 · logo churn](finance-logo-churn/SKILL.md) — 按唯一付费客户去重
- [每用户收入 · arpu](finance-arpu/SKILL.md) — 说明免费用户是否纳入
- [获客成本 · cac](finance-cac/SKILL.md) — 对齐投放与转化窗口
- [获客回收月数 · cac payback](finance-cac-payback/SKILL.md) — 月毛利非正时停止
- [客单价 · order value](finance-order-value/SKILL.md) — 排除取消订单
- [复购率 · repeat rate](finance-repeat-rate/SKILL.md) — 设定观察窗口并去重买家
- [线索转化率 · lead conversion](finance-lead-conversion/SKILL.md) — 跟踪同批成熟线索
- [商机覆盖倍数 · pipeline cover](finance-pipeline-cover/SKILL.md) — 剔除已关闭商机
- [加权商机金额 · weighted pipeline](finance-weighted-pipeline/SKILL.md) — 概率限制在零到一并按商机汇总
- [广告收入回报 · channel roas](finance-channel-roas/SKILL.md) — 核查多渠道重复归因
- [头部客户集中度 · concentration](finance-concentration/SKILL.md) — 合并同一集团后排序

<a id="field-6"></a>

## 月结与核验 · Close and controls
- [试算平衡 · trial balance](finance-trial-balance/SKILL.md) — 按主体币种分组查找不平凭证
- [资产负债勾稽 · balance check](finance-balance-check/SKILL.md) — 检查未结转利润
- [银行余额调节 · bank match](finance-bank-match/SKILL.md) — 在途存款与未兑现支票逐笔核销
- [明细总账差异 · subledger](finance-subledger/SKILL.md) — 检查手工总账调整
- [内部往来抵销差额 · intercompany](finance-intercompany/SKILL.md) — 按双方交易币种匹配
- [留存收益变动差额 · retained](finance-retained/SKILL.md) — 其他变动使用带符号净额
- [预付费用月摊销 · prepaid release](finance-prepaid-release/SKILL.md) — 确认合同按月均匀受益
- [直线月折旧 · depreciation](finance-depreciation/SKILL.md) — 残值不得超过成本并检查启用日
- [固定资产账面净额 · asset book](finance-asset-book/SKILL.md) — 两项累计扣减均取正值
- [暂估冲回差异 · accrual gap](finance-accrual-gap/SKILL.md) — 按同一服务期间匹配
- [工资实发核对 · payroll tie](finance-payroll-tie/SKILL.md) — 津贴仅取应发之外部分
- [外币余额折算变动 · fx bridge](finance-fx-bridge/SKILL.md) — 汇率统一为每外币对应本币
- [月结完成率 · close progress](finance-close-progress/SKILL.md) — 只计复核通过事项
- [抽样异常率 · exception rate](finance-exception-rate/SKILL.md) — 不直接外推总体
- [舍入尾差 · rounding gap](finance-rounding-gap/SKILL.md) — 对比逐行舍入与汇总舍入

import { BRANDS, getVerifiedAverageScore, type BrandRecord } from './brands'

export interface RankingCategory {
  slug: string
  title: string
  shortTitle: string
  h1: string
  description: string
  basis: string
  sortBrands: () => BrandRecord[]
}

const byDefaultRank = () => [...BRANDS].sort((a, b) => a.rank - b.rank)

const byEffectivePrice = () =>
  [...BRANDS].sort((a, b) => (a.effectiveRefValue ?? a.monthlyPriceValue) - (b.effectiveRefValue ?? b.monthlyPriceValue))

const byMonthlyPrice = () =>
  [...BRANDS].sort((a, b) => a.monthlyPriceValue - b.monthlyPriceValue)

const byTraffic = () =>
  [...BRANDS].sort((a, b) => (b.trafficGB ?? -1) - (a.trafficGB ?? -1) || a.rank - b.rank)

const byValuePerGB = () =>
  [...BRANDS].sort((a, b) => {
    const aCost = a.trafficGB ? (a.effectiveRefValue ?? a.monthlyPriceValue) / a.trafficGB : 999
    const bCost = b.trafficGB ? (b.effectiveRefValue ?? b.monthlyPriceValue) / b.trafficGB : 999
    return aCost - bCost || a.rank - b.rank
  })

const byLineAndTransparency = () =>
  [...BRANDS].sort((a, b) => {
    const aLine = a.radar.find((r) => r.key === 'line')?.score ?? 0
    const bLine = b.radar.find((r) => r.key === 'line')?.score ?? 0
    const aTrans = a.radar.find((r) => r.key === 'transparency')?.score ?? 0
    const bTrans = b.radar.find((r) => r.key === 'transparency')?.score ?? 0
    return bLine + bTrans - (aLine + aTrans) || a.rank - b.rank
  })

const byBeginnerFriendly = () =>
  [...BRANDS].sort((a, b) => {
    const aScore =
      (a.radar.find((r) => r.key === 'client')?.score ?? 0) +
      (a.radar.find((r) => r.key === 'transparency')?.score ?? 0) +
      (a.monthlyPriceValue <= 18 ? 20 : 0)
    const bScore =
      (b.radar.find((r) => r.key === 'client')?.score ?? 0) +
      (b.radar.find((r) => r.key === 'transparency')?.score ?? 0) +
      (b.monthlyPriceValue <= 18 ? 20 : 0)
    return bScore - aScore || a.rank - b.rank
  })

const byClientScore = () =>
  [...BRANDS].sort((a, b) => {
    const aScore = a.radar.find((r) => r.key === 'client')?.score ?? -1
    const bScore = b.radar.find((r) => r.key === 'client')?.score ?? -1
    return bScore - aScore || a.rank - b.rank
  })

const byAvgVerified = () =>
  [...BRANDS].sort((a, b) => (getVerifiedAverageScore(b) ?? 0) - (getVerifiedAverageScore(a) ?? 0) || a.rank - b.rank)

export const RANKING_CATEGORIES: RankingCategory[] = [
  {
    slug: 'index',
    title: '2027机场综合排行榜',
    shortTitle: '综合排行榜',
    h1: '2027机场排行榜｜2027机场推荐与12家机场综合评测',
    description: '按资料完整度、价格门槛、流量透明度、线路说明与客户端兼容性综合整理的 2027 年度 12 家机场纵向评测榜单。',
    basis: '依据六维公开资料核验体系排序，商业合作不计入客观分数。B 级品牌缺少具体流量或倍率信息时保持「待核验」。',
    sortBrands: byDefaultRank
  },
  {
    slug: 'recommended',
    title: '2027机场推荐榜',
    shortTitle: '推荐榜',
    h1: '2027机场推荐榜｜优先核验档案与适合人群指南',
    description: '聚焦资料已核验、套餐条件相对透明且入门门槛合理的机场品牌推荐榜。',
    basis: '优先排列已核验维度数量多、基础套餐价透明且支持常见客户端的品牌。',
    sortBrands: byAvgVerified
  },
  {
    slug: 'value',
    title: '高性价比机场排行榜',
    shortTitle: '高性价比榜',
    h1: '2027高性价比机场排行榜｜按折算每 GB 成本与流量配额比较',
    description: '对比公开了明确 GB 流量与价格的机场品牌，帮助用户按真实使用成本判断性价比。',
    basis: '按「折算参考价 ÷ 月度流量 GB」排序；暂未公布 GB 配额的品牌排在末尾并标明待核验。',
    sortBrands: byValuePerGB
  },
  {
    slug: 'budget',
    title: '便宜机场排行榜',
    shortTitle: '便宜入门榜',
    h1: '2027便宜机场排行榜｜低门槛月付与用券折算参考对比',
    description: '整理低门槛月付以及满足年付/优惠条件后的折算参考价，提醒用户区分月付原价与活动折算价。',
    basis: '按折算参考价从低到高排序；标注年付条件的折算价不等同于实际单月付款价格。',
    sortBrands: byEffectivePrice
  },
  {
    slug: 'stability-reference',
    title: '稳定性资料参考榜',
    shortTitle: '稳定性资料榜',
    h1: '2027机场稳定性资料参考榜｜线路架构说明与透明度对比',
    description: '基于公开的 IPLC、IEPL 与 BGP 线路架构说明完整度整理的参考榜，不等同于晚高峰实时测速成绩。',
    basis: '仅比较公开线路说明与服务透明度分数，避免将资料完整度冒充真实网络性能。',
    sortBrands: byLineAndTransparency
  },
  {
    slug: 'beginner',
    title: '新手机场推荐榜',
    shortTitle: '新手推荐榜',
    h1: '2027新手机场推荐榜｜低试错门槛与客户端易用性排行',
    description: '面向第一次购买机场的新手，优先关注低月付体验门槛、清晰规则与 Clash / Shadowrocket 兼容性。',
    basis: '结合月付入门门槛（≤¥18 加权说明）、客户端支持度与服务透明度排列。',
    sortBrands: byBeginnerFriendly
  },
  {
    slug: 'monthly',
    title: '月付机场排行榜',
    shortTitle: '月付榜',
    h1: '2027月付机场排行榜｜12家品牌单月起步价格对比',
    description: '仅按单月起步标价排列，排除年付折算干扰，方便需要短周期自测的用户直观对比。',
    basis: '严格使用各品牌公开的单月标价升序排列，便于先测后买。',
    sortBrands: byMonthlyPrice
  },
  {
    slug: 'annual',
    title: '年付机场排行榜',
    shortTitle: '年付折算榜',
    h1: '2027年付机场排行榜｜长期使用折算参考与风险提示',
    description: '梳理年付体验档与优惠码折算规则，明确提醒长期付款前的验证步骤。',
    basis: '优先展示明确披露年付条件或长周期折算价的品牌；其余暂标注待核验。',
    sortBrands: byEffectivePrice
  },
  {
    slug: 'high-traffic',
    title: '大流量机场排行榜',
    shortTitle: '大流量榜',
    h1: '2027大流量机场排行榜｜月度 GB 配额与不限时包盘点',
    description: '按公开月度流量配额降序排列，适合视频、云盘同步与多设备共享场景参考。',
    basis: '按已核验的起步月度 GB 配额从高到低排列，暂未公布流量数的品牌列后。',
    sortBrands: byTraffic
  },
  {
    slug: 'clients',
    title: '客户端兼容性参考榜',
    shortTitle: '客户端兼容榜',
    h1: '2027机场客户端兼容性参考榜｜Clash / 小火箭 / v2rayN 适配',
    description: '按跨平台客户端支持说明与订阅导入便利度整理的参考榜。',
    basis: '依据官方公开的订阅格式兼容说明排序，部分未核验细节保持待核验标记。',
    sortBrands: byClientScore
  }
]

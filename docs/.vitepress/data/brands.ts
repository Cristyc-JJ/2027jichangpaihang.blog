export type RadarDimensionKey =
  | 'price'
  | 'traffic'
  | 'line'
  | 'client'
  | 'transparency'
  | 'credibility'

export interface RadarDimension {
  key: RadarDimensionKey
  label: string
  shortLabel: string
  /** 0-100 when verified from public record/rules; null means 待核验 */
  score: number | null
  status: '已核验' | '部分核验' | '待核验'
  note: string
}

export interface BrandPlan {
  name: string
  cycle: '月付' | '年付' | '一次性流量' | '活动折算'
  priceLabel: string
  monthlyRef?: number
  trafficLabel: string
  condition?: string
  note?: string
}

export interface BrandRecord {
  rank: number
  id: string
  slug: string
  name: string
  englishName: string
  logo: string
  tier: 'S' | 'A' | 'B'
  isPrimarySponsor?: boolean
  disclosure?: string
  registerUrl: string
  registerUrls?: string[]
  summary: string
  monthlyPriceLabel: string
  monthlyPriceValue: number
  effectiveRefLabel: string
  effectiveRefValue: number | null
  trafficLabel: string
  trafficGB: number | null
  annualPlanLabel: string
  oneTimePlanLabel: string
  couponCode: string
  couponNote: string
  lineInfo: string
  multiplierInfo: string
  deviceLimit: string
  regions: string[]
  clients: string[]
  aiStreamingNote: string
  pros: string[]
  cautions: string[]
  fitFor: string[]
  verifiedDate: string
  verificationStatus: '资料已核验' | '基础资料已录' | '部分待面板复核'
  plans: BrandPlan[]
  radar: RadarDimension[]
  tags: string[]
}

export const RADAR_DIMENSION_META: Record<
  RadarDimensionKey,
  { label: string; shortLabel: string; criteria: string }
> = {
  price: {
    label: '价格竞争力',
    shortLabel: '价格竞争力',
    criteria: '基于已公开月付起步门槛与折扣条件透明度评估；未公布年付细节时标记待核验。'
  },
  traffic: {
    label: '流量配置',
    shortLabel: '流量配置',
    criteria: '基于公开月度流量配额与倍率规则完整度评估；缺少具体 GB 数时标记待核验。'
  },
  line: {
    label: '线路资料',
    shortLabel: '线路资料',
    criteria: '基于公开说明的 IPLC/IEPL/BGP 架构信息完整度评估，不代表实测晚高峰延迟或带宽。'
  },
  client: {
    label: '客户端支持',
    shortLabel: '客户端支持',
    criteria: '基于常见订阅格式与跨平台客户端（Clash、Shadowrocket、v2rayN 等）兼容说明评估。'
  },
  transparency: {
    label: '服务透明度',
    shortLabel: '服务透明度',
    criteria: '基于价格、优惠码条件、倍率、设备限制与退款规则等信息的公开明确程度评估。'
  },
  credibility: {
    label: '资料可信度',
    shortLabel: '资料可信度',
    criteria: '基于官方注册页可达性、品牌信息一致性与核验日期完整度评估；商业合作不计入客观分。'
  }
}

export const SITE_UPDATED_AT = '2026-12-22'

export const BRANDS: BrandRecord[] = [
  {
    rank: 1,
    id: 'edgenova',
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/images/brands/edge-nova.webp',
    tier: 'S',
    isPrimarySponsor: true,
    disclosure: '商业合作披露：边缘节点为本站唯一重点推广品牌，包含联盟注册链接。客观资料分数依据公开字段与核验规则计算，商业合作不参与客观评分。',
    registerUrl: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    summary: '全线 IPLC 专线架构、1x 倍率说明清晰，并提供限时月付体验档与年付折算方案，适合注重透明规则的新手与多设备日常用户。',
    monthlyPriceLabel: '¥15/月（限时体验月付）',
    monthlyPriceValue: 15,
    effectiveRefLabel: '约 ¥5.9/月（年付+用券折算参考，非实际月付）',
    effectiveRefValue: 5.9,
    trafficLabel: '45GB/月（年付体验档）',
    trafficGB: 45,
    annualPlanLabel: '年付体验套餐 45GB/月，叠加优惠券后折算约 ¥5.9/月',
    oneTimePlanLabel: '待核验（以官方下单页显示为准）',
    couponCode: 'xk808',
    couponNote: '年付体验档叠加优惠码 xk808 后折算约 ¥5.9/月；实际月付体验价格为 ¥15/月，二者付款周期与条件不同。',
    lineInfo: '全线 IPLC 专线（官方公开说明，晚高峰实测延迟与丢包待核验）',
    multiplierInfo: '1x 倍率（基础档说明）',
    deviceLimit: '不限设备（官方公开说明，请合理自用避免异常共享）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG', 'Hiddify', 'Karing', 'sing-box'],
    aiStreamingNote: '常见 AI 与流媒体地区节点覆盖以面板实时标注为准，建议先用月付体验档自测目标服务可用性。',
    pros: [
      '月付体验价（¥15/月）与年付用券折算价（约 ¥5.9/月）规则区分清晰',
      '公开标注全线 IPLC 专线、1x 倍率与不限设备说明，查阅门槛低',
      '适合多平台客户端统一导入，覆盖桌面端与移动端主流工具',
      '资料核验字段相对完整，便于新手在下单前核对成本'
    ],
    cautions: [
      '约 ¥5.9/月属于满足年付及优惠条件后的折算参考，不是单独月付价格',
      '年付体验档流量为 45GB/月，重度 4K 视频或大文件下载用户需核对更高档位',
      '本站未虚构晚高峰测速与长期 SLA，实际体验建议以月付自测结果为准'
    ],
    fitFor: ['新手第一次购买', '关注长期年付折算成本', '需要多设备同时使用', '重视规则透明度'],
    verifiedDate: '2026-12-22',
    verificationStatus: '资料已核验',
    plans: [
      {
        name: '限时体验月付',
        cycle: '月付',
        priceLabel: '¥15 / 月',
        monthlyRef: 15,
        trafficLabel: '以结算页档位为准',
        condition: '单月短周期测试，降低试错成本'
      },
      {
        name: '年付体验套餐（折算参考）',
        cycle: '活动折算',
        priceLabel: '约 ¥5.9 / 月（年付+用券折算）',
        monthlyRef: 5.9,
        trafficLabel: '45GB / 月',
        condition: '需满足年付周期及优惠码 xk808 条件，并非月付标价'
      }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 95, status: '已核验', note: '月付 ¥15 入门较低，年付用券折算约 ¥5.9/月（需满足年付条件）' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: 88, status: '部分核验', note: '年付体验档标注 45GB/月，更高档位流量配额需以结算页为准' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 93, status: '已核验', note: '公开标注全线 IPLC 专线与 1x 倍率，实测晚高峰数据待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: 96, status: '已核验', note: '兼容 Clash Verge Rev、Shadowrocket、Stash、v2rayN/NG 等主流工具' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: 95, status: '已核验', note: '明确区分月付价与年付折算价，公开标注倍率与设备说明' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 94, status: '已核验', note: '核心资料核验日期清晰，商业合作关系已在页面明确披露' }
    ],
    tags: ['主推合作', 'IPLC 专线', '1x 倍率', '不限设备', '月付可试']
  },
  {
    rank: 2,
    id: 'jilianyun',
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JiLianYun',
    logo: '/images/brands/jilianyun.webp',
    tier: 'A',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    summary: '全 IPLC 专线搭配多站 BGP 中转说明，公开标注 100GB/月起步档与 600GB 不限时一次性流量包，适合流量需求较清晰的中轻度与备用用户。',
    monthlyPriceLabel: '¥18/月',
    monthlyPriceValue: 18,
    effectiveRefLabel: '¥18/月（基础档参考）',
    effectiveRefValue: 18,
    trafficLabel: '100GB/月（另有 600GB 不限时包）',
    trafficGB: 100,
    annualPlanLabel: '待核验（以官方结算页为准）',
    oneTimePlanLabel: '600GB 不限时流量包（公开参考价 ¥399）',
    couponCode: 'JLY888',
    couponNote: '下单时可尝试填入优惠码 JLY888 核对当前折扣是否仍有效。',
    lineInfo: '全 IPLC 专线 + 多站 BGP 中转（官方公开说明）',
    multiplierInfo: '待核验（下单前建议确认高倍率节点说明）',
    deviceLimit: '待核验（以面板条款为准）',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'FlClash', 'Karing'],
    aiStreamingNote: '实际 AI 工具与流媒体解锁情况会随出口 IP 动态变化，建议按需测试。',
    pros: [
      '基础月付档位直接给出 100GB/月明确配额',
      '额外提供 600GB 不限时一次性流量包，适合低频备用场景',
      '同时标注 IPLC 专线与多站 BGP 中转方案'
    ],
    cautions: [
      '一次性流量包单价较高（¥399/600GB，折合约 ¥0.665/GB），仅适合长期低频用户',
      '设备数量上限与节点倍率细节需以官方后台最新公告为准'
    ],
    fitFor: ['注重套餐性价比', '需要不限时备用流量', '中度日常浏览用户'],
    verifiedDate: '2026-12-22',
    verificationStatus: '资料已核验',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥18 / 月', monthlyRef: 18, trafficLabel: '100GB / 月' },
      { name: '不限时流量包', cycle: '一次性流量', priceLabel: '¥399 一次性', trafficLabel: '600GB 总量不限时', note: '折算约 ¥0.665/GB' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 90, status: '已核验', note: '月付 ¥18 门槛适中，100GB 单价约 ¥0.18/GB' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: 92, status: '已核验', note: '同时具备 100GB/月常规档与 600GB 不限时包' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 91, status: '已核验', note: '标注全 IPLC 专线与多站 BGP 中转，实测指标待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: 92, status: '已核验', note: '主流桌面与移动订阅客户端均可常规导入' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: 89, status: '部分核验', note: '流量与价格明盘，设备数与倍率细则待面板复核' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 90, status: '已核验', note: '已核对注册入口与基础公开档位信息' }
    ],
    tags: ['IPLC + BGP', '100GB/月', '不限时流量包']
  },
  {
    rank: 3,
    id: 'guangnianti',
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/brands/guangnianti.webp',
    tier: 'A',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    summary: '主打全程 IPLC 物理专线与可选独享专线，公开 110GB/月起步档及 8 折码 GNT80，折后参考约 ¥14.4/月。',
    monthlyPriceLabel: '¥18/月（原价参考）',
    monthlyPriceValue: 18,
    effectiveRefLabel: '¥14.4/月（用 8 折码 GNT80 参考）',
    effectiveRefValue: 14.4,
    trafficLabel: '110GB/月',
    trafficGB: 110,
    annualPlanLabel: '待核验（以官方结算页为准）',
    oneTimePlanLabel: '待核验',
    couponCode: 'GNT80',
    couponNote: '8 折优惠码 GNT80，具体适用套餐周期以下单页回显为准。',
    lineInfo: '全程 IPLC 物理专线 + 可选独享专线（官方公开说明）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG', 'Hiddify'],
    aiStreamingNote: '如涉及 AI 工具或流媒体访问，请先核对节点说明并以月付实测为准。',
    pros: [
      '110GB/月配额配合 8 折参考价（¥14.4/月），每 GB 成本较低（约 ¥0.131/GB）',
      '明确提及 IPLC 物理专线与可选独享专线定位',
      '月付起步门槛对普通用户较友好'
    ],
    cautions: [
      '折后价 ¥14.4/月依赖优惠码 GNT80 生效',
      '独享专线价格、退款政策及倍率细节暂未公开，需在面板确认'
    ],
    fitFor: ['注重套餐性价比', '大流量日常用户', '需要专线说明参考'],
    verifiedDate: '2026-12-22',
    verificationStatus: '资料已核验',
    plans: [
      { name: '月付基础档（原价）', cycle: '月付', priceLabel: '¥18 / 月', monthlyRef: 18, trafficLabel: '110GB / 月' },
      { name: '优惠参考档', cycle: '活动折算', priceLabel: '¥14.4 / 月（8 折）', monthlyRef: 14.4, trafficLabel: '110GB / 月', condition: '使用优惠码 GNT80，以实际结算金额为准' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 92, status: '已核验', note: '折后参考 ¥14.4/月，110GB 档每 GB 成本具竞争力' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: 93, status: '已核验', note: '起步档即给到 110GB/月明确配额' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 90, status: '已核验', note: '公开标注 IPLC 物理专线，实测性能待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: 91, status: '已核验', note: '兼容常见 Clash / Shadowrocket / v2ray 系列' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: 88, status: '部分核验', note: '价格与流量清晰，倍率与设备上限待核验' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 89, status: '已核验', note: '已记录注册地址与优惠码公开口径' }
    ],
    tags: ['IPLC 专线', '110GB/月', '8 折码 GNT80']
  },
  {
    rank: 4,
    id: 'sujie',
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/brands/sujie.webp',
    tier: 'A',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    summary: '采用 IEPL 企业级专线说明，起步流量标注为 150GB/月，活动参考价 ¥15/月起，常规月付 ¥25/月，适合流量消耗偏高的用户。',
    monthlyPriceLabel: '¥25/月（常规参考）',
    monthlyPriceValue: 25,
    effectiveRefLabel: '¥15/月起（活动优惠参考）',
    effectiveRefValue: 15,
    trafficLabel: '150GB/月',
    trafficGB: 150,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'sujie888',
    couponNote: '可尝试使用优惠码 sujie888，具体折后金额以结算页为准。',
    lineInfo: 'IEPL 企业级专线（官方公开说明）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Karing'],
    aiStreamingNote: '流媒体与 AI 服务兼容性以节点实时标注为准。',
    pros: [
      '150GB/月流量在同级月付入门档中配额较高',
      '活动折算后约 ¥0.10/GB，适合视频或云盘同步较多场景'
    ],
    cautions: [
      '常规月付 ¥25 与活动价 ¥15/月起存在差价，需确认活动是否含周期限制',
      '倍率与设备限制等条款暂未核验'
    ],
    fitFor: ['大流量需求用户', '关注每 GB 成本', 'IEPL 专线关注者'],
    verifiedDate: '2026-12-22',
    verificationStatus: '资料已核验',
    plans: [
      { name: '常规月付参考', cycle: '月付', priceLabel: '¥25 / 月', monthlyRef: 25, trafficLabel: '150GB / 月' },
      { name: '活动起步参考', cycle: '活动折算', priceLabel: '¥15 / 月起', monthlyRef: 15, trafficLabel: '150GB / 月', condition: '优惠码 sujie888，具体条件以结算页为准' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 89, status: '已核验', note: '常规价 ¥25/月偏中档，活动参考 ¥15/月起' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: 95, status: '已核验', note: '公开标注 150GB/月起步流量，配额较充裕' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 89, status: '已核验', note: '公开说明为 IEPL 企业级专线，实测数据待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: 90, status: '部分核验', note: '支持常见订阅类客户端' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: 86, status: '部分核验', note: '活动价触发条件与倍率说明待面板确认' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 88, status: '已核验', note: '基础档位与注册入口已核对' }
    ],
    tags: ['IEPL 专线', '150GB 大流量', 'sujie888']
  },
  {
    rank: 5,
    id: 'kuaili',
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    tier: 'A',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    summary: '采用 BGP 三网优化中转 + 专线备份说明，提供 ¥15/月（50GB）与 ¥35/月（250GB）两档明盘选择，适合预算控制明确的用户。',
    monthlyPriceLabel: '¥15/月',
    monthlyPriceValue: 15,
    effectiveRefLabel: '¥15/月（50GB 档）',
    effectiveRefValue: 15,
    trafficLabel: '50GB/月（另有 250GB 档 ¥35/月）',
    trafficGB: 50,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'kl888',
    couponNote: '下单时可核对优惠码 kl888 是否支持当前档位。',
    lineInfo: 'BGP 三网优化中转 + 专线备份（官方公开说明）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'FlClash'],
    aiStreamingNote: '以各节点实际出口测试为准。',
    pros: [
      '¥15/月即可直接月付体验，门槛低',
      '高流量档位 250GB/月仅 ¥35（约 ¥0.14/GB），阶梯清晰'
    ],
    cautions: [
      '50GB 入门档不适合重度视频流量，重度用户需看 250GB 档',
      '主打中转 + 专线备份而非全线物理专线，对延迟极敏感场景建议先测'
    ],
    fitFor: ['预算较低的用户', '轻中度办公用户', '需要大流量阶梯档位'],
    verifiedDate: '2026-12-22',
    verificationStatus: '资料已核验',
    plans: [
      { name: '入门月付档', cycle: '月付', priceLabel: '¥15 / 月', monthlyRef: 15, trafficLabel: '50GB / 月' },
      { name: '大流量月付档', cycle: '月付', priceLabel: '¥35 / 月', monthlyRef: 35, trafficLabel: '250GB / 月', note: '折合约 ¥0.14/GB' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 92, status: '已核验', note: '¥15 低门槛月付，250GB 档每 GB 单价合理' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: 90, status: '已核验', note: '50GB 与 250GB 两档阶梯清楚' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 86, status: '已核验', note: 'BGP 中转 + 专线备份，架构说明明确' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: 89, status: '部分核验', note: '常规订阅客户端支持' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: 88, status: '部分核验', note: '两档明盘，设备数与倍率待核验' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 89, status: '已核验', note: '基础价格与流量资料已核对' }
    ],
    tags: ['¥15 月付', 'BGP 中转', '250GB 阶梯档']
  },
  {
    rank: 6,
    id: 'kexinyun',
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing Cloud',
    logo: '/images/brands/kexinyun.webp',
    tier: 'A',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    summary: '公开标注 IEPL 专线与 60GB/月起步档，原价参考 ¥15/月，叠加 8 折码 kxy80 后折算参考 ¥12/月，入门成本较低。',
    monthlyPriceLabel: '¥15/月（原价参考）',
    monthlyPriceValue: 15,
    effectiveRefLabel: '¥12/月（8 折码 kxy80 参考）',
    effectiveRefValue: 12,
    trafficLabel: '60GB/月',
    trafficGB: 60,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'kxy80',
    couponNote: '8 折优惠码 kxy80，下单时核对折后金额。',
    lineInfo: 'IEPL 专线（官方公开说明）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Hiddify'],
    aiStreamingNote: '实际访问效果建议用月付体验核实。',
    pros: [
      '折后参考 ¥12/月（60GB/月），预算门槛在 IEPL 档位中较低',
      '原价 ¥15/月也处于容易接受的试错区间'
    ],
    cautions: [
      '60GB/月流量偏向轻量日常使用',
      '倍率与设备限制信息待进一步面板核验'
    ],
    fitFor: ['预算较低的用户', '新手第一次购买', '轻量网页与 AI 对话用户'],
    verifiedDate: '2026-12-22',
    verificationStatus: '资料已核验',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥15 / 月', monthlyRef: 15, trafficLabel: '60GB / 月' },
      { name: '用券参考档', cycle: '活动折算', priceLabel: '¥12 / 月（8 折）', monthlyRef: 12, trafficLabel: '60GB / 月', condition: '优惠码 kxy80' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 93, status: '已核验', note: '原价 ¥15、折后参考 ¥12/月，入门门槛低' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: 86, status: '已核验', note: '60GB/月偏轻量，适合文字办公与日常检索' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 88, status: '已核验', note: '公开说明为 IEPL 专线，实测指标待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: 89, status: '部分核验', note: '兼容主流订阅客户端' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: 87, status: '部分核验', note: '价格流量清楚，倍率与退款细则待核验' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 89, status: '已核验', note: '基础字段与官方入口已核对' }
    ],
    tags: ['IEPL 专线', '¥12 折后参考', '轻量入门']
  },
  {
    rank: 7,
    id: 'yunjiexian',
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    tier: 'B',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    summary: '公开记录为 IEPL 基础专线定位，月付参考 ¥22/月，7 折码 yjx888 折后参考 ¥15.4/月。详细流量配额与倍率信息待面板复核。',
    monthlyPriceLabel: '¥22/月（基础档参考）',
    monthlyPriceValue: 22,
    effectiveRefLabel: '¥15.4/月（7 折码 yjx888 参考）',
    effectiveRefValue: 15.4,
    trafficLabel: '待核验（请以官方下单页为准）',
    trafficGB: null,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'yjx888',
    couponNote: '7 折优惠码 yjx888，有效期与适用套餐以下单页显示为准。',
    lineInfo: 'IEPL 基础专线（待面板进一步复核）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['待核验（以实时订阅节点列表为准）'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    aiStreamingNote: '待核验，建议先确认套餐详情后再决定。',
    pros: [
      '公开记录有明确基础月付参考价与 7 折优惠码',
      '定位 IEPL 基础专线，可作为备选对比对象'
    ],
    cautions: [
      '具体月度 GB 配额、节点倍率与设备上限暂缺完整核验数据',
      '本站未虚构该品牌雷达分数，缺失维度明确标为待核验'
    ],
    fitFor: ['愿意自行核对面板细节的用户', '备选对比参考'],
    verifiedDate: '2026-12-22',
    verificationStatus: '部分待面板复核',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥22 / 月', monthlyRef: 22, trafficLabel: '待核验' },
      { name: '7 折优惠参考', cycle: '活动折算', priceLabel: '¥15.4 / 月', monthlyRef: 15.4, trafficLabel: '待核验', condition: '优惠码 yjx888' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 86, status: '部分核验', note: '折后参考 ¥15.4/月，缺少流量数据无法计算每 GB 成本' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: null, status: '待核验', note: '官方具体 GB 配额暂待面板复核，未随意赋分' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 82, status: '部分核验', note: '记录为 IEPL 基础专线，具体架构细则待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: null, status: '待核验', note: '订阅格式兼容细节待核验' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: null, status: '待核验', note: '流量/倍率/退款条款待补齐' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 81, status: '部分核验', note: '基础价格与注册链接已录，详情待复核' }
    ],
    tags: ['IEPL 基础专线', '7 折码 yjx888', '部分待核验']
  },
  {
    rank: 8,
    id: 'dalaoyun',
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    tier: 'B',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    summary: '公开记录标注多线 IEPL 专线与多地 BGP，月付参考 ¥23/月，7 折码 dly88 折后参考 ¥16.1/月。部分流量与倍率信息待面板复核。',
    monthlyPriceLabel: '¥23/月（基础档参考）',
    monthlyPriceValue: 23,
    effectiveRefLabel: '¥16.1/月（7 折码 dly88 参考）',
    effectiveRefValue: 16.1,
    trafficLabel: '待核验',
    trafficGB: null,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'dly88',
    couponNote: '7 折优惠码 dly88，以结算页实际抵扣为准。',
    lineInfo: '多线 IEPL 专线 + 多地 BGP（公开记录）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    aiStreamingNote: '待核验。',
    pros: [
      '公开说明提到多线 IEPL + 多地 BGP 组合',
      '折后参考价 ¥16.1/月位于主流区间'
    ],
    cautions: [
      '具体月度流量配额与设备数上限待面板核实',
      '缺失客观数据维度在雷达图中保留「待核验」'
    ],
    fitFor: ['对比多家多线 IEPL 备选的用户'],
    verifiedDate: '2026-12-22',
    verificationStatus: '部分待面板复核',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥23 / 月', monthlyRef: 23, trafficLabel: '待核验' },
      { name: '7 折优惠参考', cycle: '活动折算', priceLabel: '¥16.1 / 月', monthlyRef: 16.1, trafficLabel: '待核验', condition: '优惠码 dly88' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 85, status: '部分核验', note: '折后参考 ¥16.1/月，暂缺 GB 配额' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: null, status: '待核验', note: '具体流量配额待核验' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 83, status: '部分核验', note: '标注多线 IEPL + 多地 BGP，实测待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: null, status: '待核验', note: '客户端细则待核验' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: null, status: '待核验', note: '退款与倍率规则待补充' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 81, status: '部分核验', note: '基础记录齐全，面板细则待核验' }
    ],
    tags: ['多线 IEPL', '7 折码 dly88', '部分待核验']
  },
  {
    rank: 9,
    id: 'huanqiuti',
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    tier: 'B',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    summary: '公开记录为 BGP 中转 + IEPL 专线组合，月付参考 ¥22/月，7 折码 HQ66 折后参考 ¥15.4/月。详细配额待面板复核。',
    monthlyPriceLabel: '¥22/月（基础档参考）',
    monthlyPriceValue: 22,
    effectiveRefLabel: '¥15.4/月（7 折码 HQ66 参考）',
    effectiveRefValue: 15.4,
    trafficLabel: '待核验',
    trafficGB: null,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'HQ66',
    couponNote: '7 折优惠码 HQ66，具体规则以官方结算页为准。',
    lineInfo: 'BGP 中转 + IEPL 专线（公开记录）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    aiStreamingNote: '待核验。',
    pros: [
      '折后参考价 ¥15.4/月，尝试门槛适中',
      '同时标注 BGP 中转与 IEPL 专线方案'
    ],
    cautions: [
      '套餐具体流量配额与倍率信息待面板进一步核实'
    ],
    fitFor: ['希望多做几家价格与线路对比的读者'],
    verifiedDate: '2026-12-22',
    verificationStatus: '部分待面板复核',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥22 / 月', monthlyRef: 22, trafficLabel: '待核验' },
      { name: '7 折优惠参考', cycle: '活动折算', priceLabel: '¥15.4 / 月', monthlyRef: 15.4, trafficLabel: '待核验', condition: '优惠码 HQ66' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 86, status: '部分核验', note: '折后参考 ¥15.4/月' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: null, status: '待核验', note: '具体流量配额待核验' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 82, status: '部分核验', note: 'BGP 中转 + IEPL 专线，细则待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: null, status: '待核验', note: '待面板复核' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: null, status: '待核验', note: '待面板复核' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 80, status: '部分核验', note: '基础记录已收录' }
    ],
    tags: ['BGP + IEPL', '7 折码 HQ66', '部分待核验']
  },
  {
    rank: 10,
    id: 'shandianshu',
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    tier: 'B',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    summary: '公开记录标注 IEPL 双入口专线，月付参考 ¥22/月，7 折码 sd88 折后参考 ¥15.4/月。详细配额与设备规则待面板确认。',
    monthlyPriceLabel: '¥22/月（基础档参考）',
    monthlyPriceValue: 22,
    effectiveRefLabel: '¥15.4/月（7 折码 sd88 参考）',
    effectiveRefValue: 15.4,
    trafficLabel: '待核验',
    trafficGB: null,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'sd88',
    couponNote: '7 折优惠码 sd88，以官方结算页为准。',
    lineInfo: 'IEPL 双入口专线（公开记录）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    aiStreamingNote: '待核验。',
    pros: [
      '公开说明提到双入口 IEPL 架构思路',
      '折后参考价 ¥15.4/月处于常见档位'
    ],
    cautions: [
      '流量配额、倍率与设备上限尚缺核验数据'
    ],
    fitFor: ['关注多入口备选架构的用户'],
    verifiedDate: '2026-12-22',
    verificationStatus: '部分待面板复核',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥22 / 月', monthlyRef: 22, trafficLabel: '待核验' },
      { name: '7 折优惠参考', cycle: '活动折算', priceLabel: '¥15.4 / 月', monthlyRef: 15.4, trafficLabel: '待核验', condition: '优惠码 sd88' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 86, status: '部分核验', note: '折后参考 ¥15.4/月' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: null, status: '待核验', note: '待面板复核' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 83, status: '部分核验', note: 'IEPL 双入口说明，实测指标待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: null, status: '待核验', note: '待面板复核' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: null, status: '待核验', note: '待面板复核' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 80, status: '部分核验', note: '基础记录已收录' }
    ],
    tags: ['双入口 IEPL', '7 折码 sd88', '部分待核验']
  },
  {
    rank: 11,
    id: 'liulianyun',
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    tier: 'B',
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    summary: '公开记录为 IPLC / IEPL 组合专线，月付参考 ¥24/月，7 折码 ll88 折后参考 ¥16.8/月。详细配额待面板复核。',
    monthlyPriceLabel: '¥24/月（基础档参考）',
    monthlyPriceValue: 24,
    effectiveRefLabel: '¥16.8/月（7 折码 ll88 参考）',
    effectiveRefValue: 16.8,
    trafficLabel: '待核验',
    trafficGB: null,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'll88',
    couponNote: '7 折优惠码 ll88，适用条件以官方结算页为准。',
    lineInfo: 'IPLC / IEPL 组合专线（公开记录）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    aiStreamingNote: '待核验。',
    pros: [
      '公开说明采用 IPLC / IEPL 组合专线',
      '具备明确 7 折优惠码与月付参考价'
    ],
    cautions: [
      '原价 ¥24/月略高于榜单中位数，且具体流量配额待核验'
    ],
    fitFor: ['对比组合专线备选方案的用户'],
    verifiedDate: '2026-12-22',
    verificationStatus: '部分待面板复核',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥24 / 月', monthlyRef: 24, trafficLabel: '待核验' },
      { name: '7 折优惠参考', cycle: '活动折算', priceLabel: '¥16.8 / 月', monthlyRef: 16.8, trafficLabel: '待核验', condition: '优惠码 ll88' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 84, status: '部分核验', note: '折后参考 ¥16.8/月，暂缺 GB 配额' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: null, status: '待核验', note: '待面板复核' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 82, status: '部分核验', note: 'IPLC/IEPL 组合说明，实测指标待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: null, status: '待核验', note: '待面板复核' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: null, status: '待核验', note: '待面板复核' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 80, status: '部分核验', note: '基础记录已收录' }
    ],
    tags: ['IPLC/IEPL 组合', '7 折码 ll88', '部分待核验']
  },
  {
    rank: 12,
    id: 'shenxing',
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/brands/shenxing.webp',
    tier: 'B',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    summary: '公开记录为 IEPL 智能选路专线，月付参考 ¥23/月，7 折码 sx0077 折后参考 ¥16.1/月。具体流量与规则待面板复核。',
    monthlyPriceLabel: '¥23/月（基础档参考）',
    monthlyPriceValue: 23,
    effectiveRefLabel: '¥16.1/月（7 折码 sx0077 参考）',
    effectiveRefValue: 16.1,
    trafficLabel: '待核验',
    trafficGB: null,
    annualPlanLabel: '待核验',
    oneTimePlanLabel: '待核验',
    couponCode: 'sx0077',
    couponNote: '7 折优惠码 sx0077，实际抵扣请以结算页回显为准。',
    lineInfo: 'IEPL 智能选路专线（公开记录）',
    multiplierInfo: '待核验',
    deviceLimit: '待核验',
    regions: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    aiStreamingNote: '待核验。',
    pros: [
      '公开标注 IEPL 智能选路专线定位',
      '保留月付基础档参考与 7 折优惠码'
    ],
    cautions: [
      '具体月度流量、节点地区明细与退款政策尚待面板进一步核实'
    ],
    fitFor: ['希望完整浏览 12 家档案再做决策的读者'],
    verifiedDate: '2026-12-22',
    verificationStatus: '部分待面板复核',
    plans: [
      { name: '月付基础档', cycle: '月付', priceLabel: '¥23 / 月', monthlyRef: 23, trafficLabel: '待核验' },
      { name: '7 折优惠参考', cycle: '活动折算', priceLabel: '¥16.1 / 月', monthlyRef: 16.1, trafficLabel: '待核验', condition: '优惠码 sx0077' }
    ],
    radar: [
      { key: 'price', label: '价格竞争力', shortLabel: '价格', score: 85, status: '部分核验', note: '折后参考 ¥16.1/月' },
      { key: 'traffic', label: '流量配置', shortLabel: '流量', score: null, status: '待核验', note: '待面板复核' },
      { key: 'line', label: '线路资料', shortLabel: '线路', score: 82, status: '部分核验', note: 'IEPL 智能选路说明，实测指标待核验' },
      { key: 'client', label: '客户端支持', shortLabel: '客户端', score: null, status: '待核验', note: '待面板复核' },
      { key: 'transparency', label: '服务透明度', shortLabel: '透明度', score: null, status: '待核验', note: '待面板复核' },
      { key: 'credibility', label: '资料可信度', shortLabel: '可信度', score: 80, status: '部分核验', note: '基础记录已收录' }
    ],
    tags: ['IEPL 智能选路', '7 折码 sx0077', '部分待核验']
  }
]

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug)
}

export function getVerifiedAverageScore(brand: BrandRecord): number | null {
  const verified = brand.radar.filter((d) => typeof d.score === 'number')
  if (verified.length === 0) return null
  return Math.round(verified.reduce((sum, d) => sum + (d.score as number), 0) / verified.length)
}

export function getVerifiedDimensionCount(brand: BrandRecord): number {
  return brand.radar.filter((d) => typeof d.score === 'number').length
}

export function handleBrandRegisterClick(
  event: MouseEvent,
  brand: Pick<BrandRecord, 'registerUrl' | 'registerUrls'>
): void {
  if (event.type === 'auxclick' && event.button !== 1) return
  const pool = brand.registerUrls?.filter(Boolean)
  if (!pool || pool.length <= 1) return
  const anchor = event.currentTarget as HTMLAnchorElement | null
  if (anchor && 'href' in anchor) {
    anchor.href = pool[Math.floor(Math.random() * pool.length)]
  }
}

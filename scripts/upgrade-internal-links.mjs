import fs from 'node:fs'
import path from 'node:path'

const linkMap = {
  '2027-airport-recommendation-guide.md': [
    ['2027机场排行榜', '/ranking/'],
    ['2027机场排行榜选购指南', '/articles/2027-ranking-buying-guide'],
    ['12家机场品牌综合对比', '/articles/12-brands-comparison'],
    ['套餐购买前检查清单', '/articles/pre-purchase-checklist']
  ],
  '2027-ranking-buying-guide.md': [
    ['机场排行榜排名方法', '/articles/ranking-methodology'],
    ['机场推荐应该看哪些指标', '/articles/airport-selection-metrics'],
    ['12家机场品牌综合对比', '/articles/12-brands-comparison']
  ],
  'airport-selection-metrics.md': [
    ['2027机场排行榜', '/ranking/'],
    ['机场倍率是什么', '/articles/traffic-multiplier-explained'],
    ['机场设备数量限制怎么看', '/articles/device-limit-guide']
  ],
  'ranking-methodology.md': [
    ['2027机场推荐完整指南', '/articles/2027-airport-recommendation-guide'],
    ['关于本站与商业披露', '/about/'],
    ['12家品牌档案库', '/brands/']
  ],
  'beginner-guide.md': [
    ['Clash订阅导入教程', '/articles/clash-import-guide'],
    ['机场月付套餐选择指南', '/articles/monthly-plan-guide'],
    ['套餐购买前检查清单', '/articles/pre-purchase-checklist']
  ],
  'cheap-vs-value.md': [
    ['高性价比机场排行榜', '/ranking/value'],
    ['机场每GB成本计算方法', '/articles/cost-per-gb-method'],
    ['便宜机场排行榜', '/ranking/budget'],
    ['机场年付套餐注意事项', '/articles/annual-plan-notes']
  ],
  '12-brands-comparison.md': [
    ['2027机场排行榜', '/ranking/'],
    ['套餐价格中心', '/pricing/'],
    ['机场每GB成本计算方法', '/articles/cost-per-gb-method']
  ],
  'monthly-plan-guide.md': [
    ['月付机场排行榜', '/ranking/monthly'],
    ['机场年付套餐注意事项', '/articles/annual-plan-notes'],
    ['套餐购买前检查清单', '/articles/pre-purchase-checklist']
  ],
  'annual-plan-notes.md': [
    ['年付机场排行榜', '/ranking/annual'],
    ['机场月付套餐选择指南', '/articles/monthly-plan-guide'],
    ['机场退款规则怎么看', '/articles/refund-policy-guide'],
    ['边缘节点（EdgeNova）品牌档案', '/brands/edgenova/']
  ],
  'traffic-plan-guide.md': [
    ['大流量机场排行榜', '/ranking/high-traffic'],
    ['机场流量如何计算', '/articles/traffic-calculation-guide'],
    ['机场倍率是什么', '/articles/traffic-multiplier-explained'],
    ['极连云（JiLianYun）档案', '/brands/jilianyun/']
  ],
  'coupon-usage-guide.md': [
    ['2027机场优惠码指南', '/pricing/coupons'],
    ['机场每GB成本计算方法', '/articles/cost-per-gb-method'],
    ['套餐购买前检查清单', '/articles/pre-purchase-checklist'],
    ['2027机场排行榜', '/ranking/']
  ],
  'cost-per-gb-method.md': [
    ['每GB成本比较表', '/pricing/cost-per-gb'],
    ['机场倍率是什么', '/articles/traffic-multiplier-explained'],
    ['光年梯（Lightyear）档案', '/brands/guangnianti/'],
    ['速界（SpeedWorld）档案', '/brands/sujie/']
  ],
  'clash-import-guide.md': [
    ['客户端下载中心', '/clients/'],
    ['Clash Verge Rev使用指南', '/articles/clash-verge-rev-guide'],
    ['机场订阅更新失败怎么办', '/articles/subscription-update-fix'],
    ['2027机场排行榜', '/ranking/']
  ],
  'clash-verge-rev-guide.md': [
    ['Clash订阅导入教程', '/articles/clash-import-guide'],
    ['机场连接失败如何排查', '/articles/connection-failure-debug'],
    ['AI工具连接问题排查', '/articles/ai-connection-troubleshoot'],
    ['客户端兼容性参考榜', '/ranking/clients']
  ],
  'shadowrocket-guide.md': [
    ['客户端下载中心', '/clients/'],
    ['Stash配置教程', '/articles/stash-guide'],
    ['机场订阅更新失败怎么办', '/articles/subscription-update-fix'],
    ['2027新手机场推荐榜', '/ranking/beginner']
  ],
  'stash-guide.md': [
    ['Shadowrocket使用教程', '/articles/shadowrocket-guide'],
    ['Clash订阅导入教程', '/articles/clash-import-guide'],
    ['客户端下载中心', '/clients/'],
    ['2027机场排行榜', '/ranking/']
  ],
  'v2rayn-guide.md': [
    ['v2rayNG配置教程', '/articles/v2rayng-guide'],
    ['机场连接失败如何排查', '/articles/connection-failure-debug'],
    ['Clash Verge Rev使用指南', '/articles/clash-verge-rev-guide'],
    ['客户端下载中心', '/clients/']
  ],
  'v2rayng-guide.md': [
    ['v2rayN订阅教程', '/articles/v2rayn-guide'],
    ['客户端下载中心', '/clients/'],
    ['机场流量如何计算', '/articles/traffic-calculation-guide'],
    ['2027机场排行榜', '/ranking/']
  ],
  'ai-connection-troubleshoot.md': [
    ['AI工具中心（36款）', '/ai/'],
    ['ChatGPT网络使用指南', '/articles/chatgpt-network-guide'],
    ['Claude使用环境与兼容性说明', '/articles/claude-environment-guide'],
    ['Gemini使用环境与兼容性说明', '/articles/gemini-environment-guide']
  ],
  'chatgpt-network-guide.md': [
    ['AI工具连接问题排查', '/articles/ai-connection-troubleshoot'],
    ['Claude使用环境与兼容性说明', '/articles/claude-environment-guide'],
    ['AI工具中心（36款）', '/ai/'],
    ['2027机场排行榜', '/ranking/']
  ],
  'claude-environment-guide.md': [
    ['AI工具连接问题排查', '/articles/ai-connection-troubleshoot'],
    ['ChatGPT网络使用指南', '/articles/chatgpt-network-guide'],
    ['Clash Verge Rev使用指南', '/articles/clash-verge-rev-guide'],
    ['AI工具中心（36款）', '/ai/']
  ],
  'gemini-environment-guide.md': [
    ['AI工具连接问题排查', '/articles/ai-connection-troubleshoot'],
    ['ChatGPT网络使用指南', '/articles/chatgpt-network-guide'],
    ['AI工具中心（36款）', '/ai/'],
    ['2027机场排行榜', '/ranking/']
  ],
  'connection-failure-debug.md': [
    ['机场订阅更新失败怎么办', '/articles/subscription-update-fix'],
    ['Clash Verge Rev使用指南', '/articles/clash-verge-rev-guide'],
    ['机场FAQ问题库（108题）', '/faq/'],
    ['2027机场排行榜', '/ranking/']
  ],
  'subscription-update-fix.md': [
    ['机场连接失败如何排查', '/articles/connection-failure-debug'],
    ['Clash订阅导入教程', '/articles/clash-import-guide'],
    ['机场FAQ问题库（108题）', '/faq/'],
    ['2027机场排行榜', '/ranking/']
  ],
  'pre-purchase-checklist.md': [
    ['机场月付套餐选择指南', '/articles/monthly-plan-guide'],
    ['机场退款规则怎么看', '/articles/refund-policy-guide'],
    ['机场服务商风险如何识别', '/articles/provider-risk-identification'],
    ['2027机场排行榜', '/ranking/']
  ],
  'device-limit-guide.md': [
    ['客户端兼容性参考榜', '/ranking/clients'],
    ['套餐购买前检查清单', '/articles/pre-purchase-checklist'],
    ['边缘节点（EdgeNova）档案', '/brands/edgenova/'],
    ['机场FAQ问题库（108题）', '/faq/']
  ],
  'traffic-multiplier-explained.md': [
    ['机场每GB成本计算方法', '/articles/cost-per-gb-method'],
    ['机场流量如何计算', '/articles/traffic-calculation-guide'],
    ['机场流量套餐怎么看', '/articles/traffic-plan-guide'],
    ['2027机场排行榜', '/ranking/']
  ],
  'traffic-calculation-guide.md': [
    ['机场倍率是什么', '/articles/traffic-multiplier-explained'],
    ['大流量机场排行榜', '/ranking/high-traffic'],
    ['快狸（KuaiLi）档案', '/brands/kuaili/'],
    ['套餐价格中心', '/pricing/']
  ],
  'refund-policy-guide.md': [
    ['机场年付套餐注意事项', '/articles/annual-plan-notes'],
    ['机场服务商风险如何识别', '/articles/provider-risk-identification'],
    ['机场FAQ问题库（108题）', '/faq/'],
    ['2027月付机场排行榜', '/ranking/monthly']
  ],
  'provider-risk-identification.md': [
    ['机场退款规则怎么看', '/articles/refund-policy-guide'],
    ['便宜机场与高性价比机场区别', '/articles/cheap-vs-value'],
    ['套餐购买前检查清单', '/articles/pre-purchase-checklist'],
    ['2027机场排行榜', '/ranking/']
  ]
}

const dir = path.join('docs', 'articles')
let updated = 0

for (const [file, links] of Object.entries(linkMap)) {
  const full = path.join(dir, file)
  if (!fs.existsSync(full)) continue
  let content = fs.readFileSync(full, 'utf8')
  if (content.includes('## 相关阅读与专题入口')) continue
  const toAdd = links.filter(([, url]) => !content.includes(`(${url})`))
  if (toAdd.length === 0) continue
  const block = `\n\n## 相关阅读与专题入口\n\n${toAdd.map(([t, u]) => `- [${t}](${u})`).join('\n')}\n`
  fs.writeFileSync(full, content.trimEnd() + block, 'utf8')
  updated++
}

console.log(`Updated internal link clusters in ${updated} articles.`)

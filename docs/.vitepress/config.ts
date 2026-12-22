import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://2027jichangpaihang.blog'
const IS_DEV_NOINDEX = process.env.SITE_NOINDEX === '1'

function canonicalFor(relativePath: string): string {
  let clean = relativePath
    .replace(/\\/g, '/')
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  if (clean === '') return `${SITE_URL}/`
  if (!clean.startsWith('/')) clean = `/${clean}`
  return `${SITE_URL}${clean}`
}

export default defineConfig({
  lang: 'zh-CN',
  title: '机场排行研究所',
  description:
    '机场排行研究所整理2027机场推荐、机场排行榜、品牌档案与套餐价格，提供12家机场品牌资料、六维雷达评价、价格对比及选购指南。',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter((item) => !item.url.includes('404'))
    }
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#F7F5F0' }],
    ['meta', { property: 'og:site_name', content: '机场排行研究所' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ...(IS_DEV_NOINDEX
      ? ([['meta', { name: 'robots', content: 'noindex,nofollow' }]] as HeadConfig[])
      : [])
  ],
  transformHead({ pageData }) {
    const canonical = canonicalFor(pageData.relativePath)
    const head: HeadConfig[] = [['link', { rel: 'canonical', href: canonical }]]
    if (pageData.title) {
      head.push(['meta', { property: 'og:title', content: pageData.title }])
    }
    if (pageData.description) {
      head.push(['meta', { property: 'og:description', content: pageData.description }])
    }
    head.push(['meta', { property: 'og:url', content: canonical }])

    // Structured data: Organization + WebSite on homepage, ItemList on /ranking/, Article on /articles/, BreadcrumbList on inner pages
    if (pageData.relativePath === 'index.md') {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: '机场排行研究所',
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/logo.svg`
            },
            {
              '@type': 'WebSite',
              name: '机场排行研究所',
              url: `${SITE_URL}/`,
              inLanguage: 'zh-CN'
            }
          ]
        })
      ])
    } else {
      const sectionMap: Array<[string, string, string]> = [
        ['ranking/', '2027机场排行榜', `${SITE_URL}/ranking/`],
        ['brands/', '品牌档案库', `${SITE_URL}/brands/`],
        ['pricing/', '套餐价格中心', `${SITE_URL}/pricing/`],
        ['articles/', '机场知识中心', `${SITE_URL}/articles/`],
        ['clients/', '客户端下载中心', `${SITE_URL}/clients/`],
        ['ai/', 'AI工具中心', `${SITE_URL}/ai/`],
        ['faq/', 'FAQ问题库', `${SITE_URL}/faq/`],
        ['about/', '关于本站', `${SITE_URL}/about/`]
      ]
      const matched = sectionMap.find(([prefix]) => pageData.relativePath.startsWith(prefix))
      const crumbs: Array<Record<string, unknown>> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ]
      if (matched && !pageData.relativePath.endsWith('index.md')) {
        crumbs.push({ '@type': 'ListItem', position: 2, name: matched[1], item: matched[2] })
        crumbs.push({ '@type': 'ListItem', position: 3, name: pageData.title || pageData.relativePath, item: canonical })
      } else if (matched && pageData.relativePath !== `${matched[0]}index.md`) {
        crumbs.push({ '@type': 'ListItem', position: 2, name: matched[1], item: matched[2] })
        crumbs.push({ '@type': 'ListItem', position: 3, name: pageData.title || pageData.relativePath, item: canonical })
      } else {
        crumbs.push({ '@type': 'ListItem', position: 2, name: pageData.title || pageData.relativePath, item: canonical })
      }

      const graph: Array<Record<string, unknown>> = [
        { '@type': 'BreadcrumbList', itemListElement: crumbs }
      ]

      if (pageData.relativePath.startsWith('articles/') && pageData.relativePath !== 'articles/index.md') {
        graph.push({
          '@type': 'Article',
          headline: pageData.title,
          description: pageData.description,
          mainEntityOfPage: canonical,
          inLanguage: 'zh-CN',
          dateModified: '2026-12-22',
          author: { '@type': 'Organization', name: '机场排行研究所', url: `${SITE_URL}/` },
          publisher: {
            '@type': 'Organization',
            name: '机场排行研究所',
            url: `${SITE_URL}/`,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.svg` }
          }
        })
      }

      if (pageData.relativePath === 'ranking/index.md') {
        const names = [
          ['边缘节点', '/brands/edgenova/'],
          ['极连云', '/brands/jilianyun/'],
          ['光年梯', '/brands/guangnianti/'],
          ['速界', '/brands/sujie/'],
          ['快狸', '/brands/kuaili/'],
          ['可信云', '/brands/kexinyun/'],
          ['云界线', '/brands/yunjiexian/'],
          ['大佬云', '/brands/dalaoyun/'],
          ['环球梯', '/brands/huanqiuti/'],
          ['闪电鼠', '/brands/shandianshu/'],
          ['榴莲云', '/brands/liulianyun/'],
          ['神行加速', '/brands/shenxing/']
        ]
        graph.push({
          '@type': 'ItemList',
          name: '2027机场排行榜',
          numberOfItems: names.length,
          itemListElement: names.map(([name, pathUrl], idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name,
            url: `${SITE_URL}${pathUrl}`
          }))
        })
      }

      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
      ])
    }
    return head
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '机场排行研究所',
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目目录',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索全站',
            buttonAriaLabel: '搜索全站内容'
          },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    nav: [
      { text: '首页', link: '/' },
      { text: '机场推荐', link: '/ranking/recommended' },
      { text: '2027机场排行榜', link: '/ranking/' },
      { text: '品牌档案', link: '/brands/' },
      { text: '套餐价格', link: '/pricing/' },
      { text: '机场评测', link: '/articles/' },
      { text: 'AI工具', link: '/ai/' },
      { text: '客户端', link: '/clients/' },
      { text: 'FAQ', link: '/faq/' },
      { text: '关于本站', link: '/about/' }
    ],
    sidebar: [
      {
        text: '机场推荐与排行榜',
        collapsed: false,
        items: [
          { text: '2027机场排行榜总览', link: '/ranking/' },
          { text: '2027机场推荐榜', link: '/ranking/recommended' },
          { text: '高性价比机场榜', link: '/ranking/value' },
          { text: '便宜机场推荐榜', link: '/ranking/budget' },
          { text: '稳定性资料参考榜', link: '/ranking/stability-reference' },
          { text: '新手机场推荐榜', link: '/ranking/beginner' },
          { text: '月付机场排行榜', link: '/ranking/monthly' },
          { text: '年付机场排行榜', link: '/ranking/annual' },
          { text: '大流量机场排行榜', link: '/ranking/high-traffic' },
          { text: '客户端兼容性参考榜', link: '/ranking/clients' }
        ]
      },
      {
        text: '品牌数据库（12家）',
        collapsed: false,
        items: [
          { text: '12家品牌总览', link: '/brands/' },
          { text: '01 边缘节点', link: '/brands/edgenova/' },
          { text: '02 极连云', link: '/brands/jilianyun/' },
          { text: '03 光年梯', link: '/brands/guangnianti/' },
          { text: '04 速界', link: '/brands/sujie/' },
          { text: '05 快狸', link: '/brands/kuaili/' },
          { text: '06 可信云', link: '/brands/kexinyun/' },
          { text: '07 云界线', link: '/brands/yunjiexian/' },
          { text: '08 大佬云', link: '/brands/dalaoyun/' },
          { text: '09 环球梯', link: '/brands/huanqiuti/' },
          { text: '10 闪电鼠', link: '/brands/shandianshu/' },
          { text: '11 榴莲云', link: '/brands/liulianyun/' },
          { text: '12 神行加速', link: '/brands/shenxing/' }
        ]
      },
      {
        text: '套餐价格',
        collapsed: true,
        items: [
          { text: '套餐对比总览', link: '/pricing/' },
          { text: '月付套餐对比', link: '/pricing/monthly' },
          { text: '年付套餐注意', link: '/pricing/annual' },
          { text: '流量套餐盘点', link: '/pricing/traffic' },
          { text: '优惠码指南', link: '/pricing/coupons' },
          { text: '每GB成本比较', link: '/pricing/cost-per-gb' }
        ]
      },
      {
        text: '客户端与 AI 工具',
        collapsed: true,
        items: [
          { text: '客户端下载中心', link: '/clients/' },
          { text: 'AI工具网络指南', link: '/ai/' }
        ]
      },
      {
        text: '机场知识中心（30篇）',
        collapsed: true,
        items: [
          { text: '全部文章索引', link: '/articles/' },
          { text: '2027机场推荐完整指南', link: '/articles/2027-airport-recommendation-guide' },
          { text: '2027机场排行榜选购指南', link: '/articles/2027-ranking-buying-guide' },
          { text: '机场推荐应该看哪些指标', link: '/articles/airport-selection-metrics' },
          { text: '机场排行榜排名方法', link: '/articles/ranking-methodology' },
          { text: '新手如何选择机场', link: '/articles/beginner-guide' },
          { text: '便宜与高性价比的区别', link: '/articles/cheap-vs-value' },
          { text: '12家机场品牌综合对比', link: '/articles/12-brands-comparison' },
          { text: '机场月付套餐选择指南', link: '/articles/monthly-plan-guide' },
          { text: '机场年付套餐注意事项', link: '/articles/annual-plan-notes' },
          { text: '机场流量套餐怎么看', link: '/articles/traffic-plan-guide' },
          { text: '机场优惠码使用方法', link: '/articles/coupon-usage-guide' },
          { text: '机场每GB成本计算方法', link: '/articles/cost-per-gb-method' },
          { text: 'Clash订阅导入教程', link: '/articles/clash-import-guide' },
          { text: 'Clash Verge Rev使用指南', link: '/articles/clash-verge-rev-guide' },
          { text: 'Shadowrocket使用教程', link: '/articles/shadowrocket-guide' },
          { text: 'Stash配置教程', link: '/articles/stash-guide' },
          { text: 'v2rayN订阅教程', link: '/articles/v2rayn-guide' },
          { text: 'v2rayNG配置教程', link: '/articles/v2rayng-guide' },
          { text: 'AI工具连接问题排查', link: '/articles/ai-connection-troubleshoot' },
          { text: 'ChatGPT网络使用指南', link: '/articles/chatgpt-network-guide' },
          { text: 'Claude环境与兼容性说明', link: '/articles/claude-environment-guide' },
          { text: 'Gemini环境与兼容性说明', link: '/articles/gemini-environment-guide' },
          { text: '机场连接失败如何排查', link: '/articles/connection-failure-debug' },
          { text: '机场订阅更新失败怎么办', link: '/articles/subscription-update-fix' },
          { text: '套餐购买前检查清单', link: '/articles/pre-purchase-checklist' },
          { text: '设备数量限制怎么看', link: '/articles/device-limit-guide' },
          { text: '机场倍率是什么', link: '/articles/traffic-multiplier-explained' },
          { text: '机场流量如何计算', link: '/articles/traffic-calculation-guide' },
          { text: '机场退款规则怎么看', link: '/articles/refund-policy-guide' },
          { text: '机场服务商风险如何识别', link: '/articles/provider-risk-identification' }
        ]
      },
      {
        text: '帮助与关于',
        collapsed: true,
        items: [
          { text: 'FAQ 问题库（108题）', link: '/faq/' },
          { text: '关于本站与商业披露', link: '/about/' }
        ]
      }
    ]
  }
})

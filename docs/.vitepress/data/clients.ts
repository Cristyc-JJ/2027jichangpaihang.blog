export interface ClientTool {
  id: string
  name: string
  subtitle: string
  logo: string
  platforms: string[]
  core: string
  license: string
  downloadUrl: string
  guideUrl: string
  summary: string
  recommendedFor: string
}

export const CLIENTS: ClientTool[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    subtitle: 'Windows / macOS / Linux 桌面首选',
    logo: '/images/clients/verge.png',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo (Clash Meta)',
    license: '开源免费',
    downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    guideUrl: '/articles/clash-verge-rev-guide',
    summary: '活跃维护的 Clash 桌面端分支，支持订阅自动更新、规则分流、TUN 虚拟网卡与系统代理切换，是电脑端新手最容易上手的选择。',
    recommendedFor: '大多数桌面端日常与 AI 办公用户'
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    subtitle: 'iOS / iPadOS 小火箭',
    logo: '/images/clients/shadowrocket.jpg',
    platforms: ['iOS', 'iPadOS'],
    core: '原生多协议内核',
    license: 'App Store 付费应用',
    downloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    guideUrl: '/articles/shadowrocket-guide',
    summary: 'iOS 生态普及率最高的轻量订阅客户端，兼容主流协议与二维码/链接一键导入，界面简洁稳定。',
    recommendedFor: 'iPhone 与 iPad 移动端用户（需非国区 Apple ID）'
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    subtitle: 'Windows 轻量老牌工具',
    logo: '/images/clients/v2rayn.png',
    platforms: ['Windows', 'Linux (GUI)'],
    core: 'Xray / sing-box / Mihomo',
    license: '开源免费',
    downloadUrl: 'https://github.com/2dust/v2rayN/releases',
    guideUrl: '/articles/v2rayn-guide',
    summary: '轻量、占用低且支持多内核切换，适合习惯简洁列表界面、需要排查具体端口与节点日志的 Windows 用户。',
    recommendedFor: '注重低占用与排障透明度的 Windows 用户'
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    subtitle: 'Android 经典轻量客户端',
    logo: '/images/clients/v2rayng.png',
    platforms: ['Android'],
    core: 'Xray / V2Ray',
    license: '开源免费',
    downloadUrl: 'https://github.com/2dust/v2rayNG/releases',
    guideUrl: '/articles/v2rayng-guide',
    summary: '安卓端长期稳定更新的轻量客户端，支持分应用代理与订阅分组管理，对低配机型也很友好。',
    recommendedFor: 'Android 轻度与中度用户'
  },
  {
    id: 'clash-meta-android',
    name: 'Clash Meta for Android',
    subtitle: 'Android Mihomo 规则客户端',
    logo: '/images/clients/meta.png',
    platforms: ['Android'],
    core: 'Mihomo (Clash Meta)',
    license: '开源免费',
    downloadUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    guideUrl: '/articles/clash-import-guide',
    summary: '支持 YAML 订阅与复杂分流规则，适合想在安卓上复刻桌面端 Clash 体验的用户。',
    recommendedFor: '熟悉 Clash 规则组的安卓进阶用户'
  },
  {
    id: 'flclash',
    name: 'FlClash',
    subtitle: '跨平台 Flutter 客户端',
    logo: '/images/clients/flclash.webp',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    core: 'Mihomo (Clash Meta)',
    license: '开源免费',
    downloadUrl: 'https://github.com/chen08209/FlClash/releases',
    guideUrl: '/articles/clash-import-guide',
    summary: '基于 Flutter 构建，桌面与安卓界面高度统一，内置现代卡片式仪表盘与策略组管理。',
    recommendedFor: '多设备希望保持界面一致的用户'
  },
  {
    id: 'karing',
    name: 'Karing',
    subtitle: '极简跨平台订阅工具',
    logo: '/images/clients/karing.jpg',
    platforms: ['iOS', 'Android', 'Windows', 'macOS'],
    core: 'sing-box',
    license: '开源免费',
    downloadUrl: 'https://github.com/KaringX/karing/releases',
    guideUrl: '/clients/',
    summary: '主打配置简化与新手向引导，兼容 Clash/V2Ray 等常见订阅链接转换。',
    recommendedFor: '希望快速完成多端统一配置的新手'
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    subtitle: '全平台 sing-box 前端',
    logo: '/images/clients/hiddify.jpg',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    core: 'sing-box',
    license: '开源免费',
    downloadUrl: 'https://github.com/hiddify/hiddify-app/releases',
    guideUrl: '/clients/',
    summary: '界面干净、支持多语言与自动路由，在 macOS / Windows / Android 之间迁移成本较低。',
    recommendedFor: '偏好现代简约 UI 与 sing-box 内核的用户'
  },
  {
    id: 'sing-box',
    name: 'sing-box (SFA / SFI)',
    subtitle: '新一代通用核心客户端',
    logo: '/images/clients/sfa.png',
    platforms: ['Android', 'iOS', 'macOS', 'Linux', 'Windows'],
    core: 'sing-box',
    license: '开源免费',
    downloadUrl: 'https://github.com/SagerNet/sing-box/releases',
    guideUrl: '/clients/',
    summary: '协议支持面广且性能出色，但 JSON 配置学习曲线相对较陡，更适合进阶用户使用。',
    recommendedFor: '重视协议前沿性与自定义路由的进阶玩家'
  },
  {
    id: 'clashmi',
    name: 'ClashMi',
    subtitle: '轻量移动与桌面端',
    logo: '/images/clients/clashmi.jpg',
    platforms: ['iOS', 'Android', 'Windows', 'macOS'],
    core: 'Mihomo (Clash Meta)',
    license: '开源免费',
    downloadUrl: 'https://github.com/KaringX/clashmi/releases',
    guideUrl: '/articles/clash-import-guide',
    summary: '围绕 Mihomo 核心打造的轻量化客户端，适合需要简洁导入和稳定切换节点的用户。',
    recommendedFor: '追求简洁界面与低上手成本的 Mihomo 用户'
  }
]

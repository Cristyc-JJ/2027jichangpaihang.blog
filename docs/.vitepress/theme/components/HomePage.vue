<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BRANDS,
  RADAR_DIMENSION_META,
  SITE_UPDATED_AT,
  getVerifiedAverageScore,
  handleBrandRegisterClick,
  type RadarDimensionKey
} from '../../data/brands'
import { CLIENTS } from '../../data/clients'
import { AI_TOOLS } from '../../data/ai-tools'
import { FAQ_CATEGORIES, FAQ_ENTRIES } from '../../data/faqs'
import { RANKING_CATEGORIES } from '../../data/rankings'
import HexRadarChart from './HexRadarChart.vue'
import TierBadge from './TierBadge.vue'

// Live computed stats from actual databases (never hardcoded fakes)
const totalBrands = BRANDS.length
const verifiedPlanCount = BRANDS.filter((b) => b.trafficGB !== null).length
const totalClients = CLIENTS.length
const totalAiTools = AI_TOOLS.length
const totalFaqs = FAQ_ENTRIES.length

const champion = BRANDS[0]
const runnersUp = BRANDS.slice(1, 3)
const listRanks = BRANDS.slice(3)

// Radar Research Lab selector
const radarBrandId = ref(champion.id)
const radarBrand = computed(() => BRANDS.find((b) => b.id === radarBrandId.value) ?? champion)
const radarMetaList = Object.entries(RADAR_DIMENSION_META) as Array<
  [RadarDimensionKey, { label: string; shortLabel: string; criteria: string }]
>

// Featured Brand Archive selector (Magazine Cover + Vertical Directory)
const coverBrandSlug = ref(BRANDS[1].slug)
const coverBrand = computed(() => BRANDS.find((b) => b.slug === coverBrandSlug.value) ?? BRANDS[1])

// Editorial FAQ split state
const activeFaqCat = ref<string>(FAQ_CATEGORIES[0])
const activeFaqList = computed(() =>
  FAQ_ENTRIES.filter((f) => f.category === activeFaqCat.value).slice(0, 6)
)

const pricingLedger = [
  { label: '限时体验月付（实际单月）', value: '¥15/月', brand: '边缘节点', note: '单月试错，无年付绑定' },
  { label: '年付体验折算参考（非实际月付）', value: '约 ¥5.9/月', brand: '边缘节点', note: '45GB/月 · 需年付 + 码 xk808' },
  { label: '月付 100GB 起步档', value: '¥18/月', brand: '极连云', note: '另有 600GB 不限时包 ¥399' },
  { label: '8 折参考 110GB 档', value: '¥14.4/月', brand: '光年梯', note: '原价 ¥18/月 · 码 GNT80' },
  { label: '大流量 150GB 档', value: '¥15/月起', brand: '速界', note: '常规参考 ¥25/月 · 码 sujie888' }
]

const leadArticle = {
  tag: '年度总指南',
  title: '2027机场推荐完整指南｜从需求拆解到透明选购',
  href: '/articles/2027-airport-recommendation-guide',
  desc: '把预算上限、月度流量、倍率规则、客户端兼容与风险控制拆解为可执行的决策步骤，适合第一次选购或准备替换主力服务商的读者。',
  meta: '阅读导航 · 核心选购'
}

const subFeaturedArticles = [
  {
    tag: '榜单方法',
    title: '2027机场排行榜选购指南｜如何读懂六维雷达图',
    href: '/articles/2027-ranking-buying-guide',
    desc: '区分资料完整度与实际网络性能，避免把单一宣传名词当成实测成绩。'
  },
  {
    tag: '横向对比',
    title: '12家机场品牌综合对比｜价格、流量与核验状态',
    href: '/articles/12-brands-comparison',
    desc: '一览 S / A / B 三级品牌差异，快速定位需要先核对的面板字段。'
  }
]

const articleIndex = [
  { title: '机场每GB成本计算方法', cat: '套餐核算', href: '/articles/cost-per-gb-method' },
  { title: '机场月付套餐选择指南', cat: '付款周期', href: '/articles/monthly-plan-guide' },
  { title: '机场年付套餐注意事项', cat: '风险提示', href: '/articles/annual-plan-notes' },
  { title: 'Clash Verge Rev使用指南', cat: '客户端', href: '/articles/clash-verge-rev-guide' },
  { title: 'Shadowrocket使用教程', cat: '客户端', href: '/articles/shadowrocket-guide' },
  { title: 'ChatGPT网络使用指南', cat: 'AI 工具', href: '/articles/chatgpt-network-guide' },
  { title: '机场连接失败如何排查', cat: '故障排查', href: '/articles/connection-failure-debug' },
  { title: '机场倍率是什么', cat: '流量知识', href: '/articles/traffic-multiplier-explained' }
]
</script>

<template>
  <div class="v2-home">
    <!-- ==================== BAND 1: Mode A 大型杂志式主视觉 ==================== -->
    <section class="v2-hero">
      <div class="clay-shell v2-hero-grid">
        <div class="v2-hero-left">
          <div class="v2-hero-eyebrow">
            <span class="v2-year-tag">2027 年度研究特刊</span>
            <span class="v2-update-text">机场排行研究所 · 更新于 {{ SITE_UPDATED_AT }}</span>
          </div>
          <h1 class="v2-hero-h1">
            2027机场推荐<br />
            <span class="v2-hero-accent">排行榜</span>
          </h1>
          <p class="v2-hero-lead">12家机场品牌评测与套餐对比</p>
          <p class="v2-hero-desc">
            让机场选择更透明，让每一次推荐都有依据。保留真实套餐口径、明确区分月付与年付折算价、未核验维度标注「待核验」，为你提供长期可追溯的年度选购参考。
          </p>
          <div class="v2-hero-actions">
            <a href="/ranking/" class="clay-btn clay-btn-primary">进入完整排行榜</a>
            <a href="/brands/" class="clay-btn clay-btn-secondary">浏览品牌档案</a>
          </div>
        </div>

        <!-- Right: Sculptural 3D Clay Ranking Stage (no small card clutter) -->
        <div class="v2-hero-right" aria-hidden="true">
          <div class="v2-sculpture">
            <div class="v2-orbit v2-orbit-lavender"></div>
            <div class="v2-orbit v2-orbit-orange"></div>
            <div class="v2-orbit v2-orbit-mint"></div>
            <div class="v2-trophy-disc clay-float">
              <img src="/logo.svg" alt="" class="v2-trophy-logo" />
              <div class="v2-trophy-year">2027</div>
              <div class="v2-trophy-sub">{{ totalBrands }} 家品牌 · 6 维评价</div>
            </div>
            <div class="v2-podium-base">
              <div class="v2-pod v2-pod-2"><span>2</span></div>
              <div class="v2-pod v2-pod-1"><span>1</span></div>
              <div class="v2-pod v2-pod-3"><span>3</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 2: Mode B 首页完整 12 家纵向排行榜 ==================== -->
    <section class="v2-band v2-ranking-band">
      <div class="clay-shell">
        <div class="v2-band-head">
          <div>
            <span class="v2-kicker">ANNUAL RANKING · FULL LIST</span>
            <h2>2027 完整机场排行榜（全部 {{ totalBrands }} 家）</h2>
            <p>冠军品牌独立大区展示，第二、三名横向图文对照，第四至十二名紧凑纵向清单排列，完整呈现不隐藏。</p>
          </div>
          <a href="/ranking/" class="v2-text-link">进入可筛选排行榜 →</a>
        </div>

        <!-- #1 Champion Showcase -->
        <article class="v2-champion clay-card">
          <div class="v2-champ-meta">
            <div class="v2-champ-badges">
              <TierBadge :tier="champion.tier" :rank="1" />
              <span class="clay-pill clay-pill-orange">商业推广 · 唯一主推</span>
              <span class="clay-pill clay-pill-mint">全线 IPLC 专线 · 1x 倍率 · 不限设备</span>
            </div>
            <span class="v2-champ-date">核验日期：{{ champion.verifiedDate }}</span>
          </div>

          <div class="v2-champ-body">
            <div class="v2-champ-info">
              <div class="v2-champ-brand">
                <div class="v2-champ-logo">
                  <img :src="champion.logo" :alt="`${champion.name} Logo`" />
                </div>
                <div>
                  <h3>{{ champion.name }} <span>{{ champion.englishName }}</span></h3>
                  <p class="v2-champ-summary">{{ champion.summary }}</p>
                </div>
              </div>

              <div class="v2-champ-prices">
                <div class="v2-cprice">
                  <span class="v2-cprice-tag">限时体验月付（实际单月价）</span>
                  <strong>¥15<em>/月</em></strong>
                  <small>适合先做 1 个月短周期自测</small>
                </div>
                <div class="v2-cprice v2-cprice-warm">
                  <span class="v2-cprice-tag">年付体验折算参考（非实际月付）</span>
                  <strong>约 ¥5.9<em>/月</em></strong>
                  <small>45GB/月 · 需年付并叠加优惠码 <code>{{ champion.couponCode }}</code></small>
                </div>
              </div>

              <p class="v2-champ-disclosure">{{ champion.disclosure }}</p>

              <div class="v2-champ-actions">
                <a
                  :href="champion.registerUrl"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  class="clay-btn clay-btn-orange"
                  @click="handleBrandRegisterClick($event, champion)"
                  @auxclick="handleBrandRegisterClick($event, champion)"
                >
                  前往边缘节点官方注册 ↗
                </a>
                <a :href="`/brands/${champion.slug}/`" class="clay-btn clay-btn-secondary">
                  查看独立档案
                </a>
              </div>
            </div>

            <div class="v2-champ-radar">
              <HexRadarChart :dimensions="champion.radar" :brand-name="champion.name" accent-color="terracotta" />
            </div>
          </div>
        </article>

        <!-- #2 & #3 Medium Horizontal Rows -->
        <div class="v2-runners">
          <article v-for="b in runnersUp" :key="b.id" class="v2-runner-row">
            <div class="v2-runner-rank">
              <TierBadge :tier="b.tier" :rank="b.rank" />
              <div class="v2-runner-logo">
                <img :src="b.logo" :alt="`${b.name} Logo`" loading="lazy" />
              </div>
            </div>
            <div class="v2-runner-main">
              <div class="v2-runner-title">
                <h3>{{ b.name }} <span>{{ b.englishName }}</span></h3>
                <span class="v2-status-dot">{{ b.verificationStatus }}</span>
              </div>
              <p>{{ b.summary }}</p>
            </div>
            <div class="v2-runner-data">
              <div><small>月付参考</small><strong>{{ b.monthlyPriceLabel }}</strong></div>
              <div><small>优惠/折算</small><strong>{{ b.effectiveRefLabel }}</strong></div>
              <div><small>流量配额</small><strong>{{ b.trafficLabel }}</strong></div>
            </div>
            <div class="v2-runner-cta">
              <a :href="`/brands/${b.slug}/`" class="clay-btn clay-btn-primary">品牌档案</a>
              <a
                :href="b.registerUrl"
                target="_blank"
                rel="nofollow noopener noreferrer"
                class="v2-inline-reg"
                @click="handleBrandRegisterClick($event, b)"
                @auxclick="handleBrandRegisterClick($event, b)"
              >注册 ↗</a>
            </div>
          </article>
        </div>

        <!-- #4 - #12 Compact Rich Vertical Ranked Ledger -->
        <div class="v2-ledger">
          <div class="v2-ledger-head" aria-hidden="true">
            <span>排名</span>
            <span>品牌与简介</span>
            <span>套餐与流量参考</span>
            <span>核验状态</span>
            <span>操作</span>
          </div>
          <div v-for="b in listRanks" :key="b.id" class="v2-ledger-row">
            <div class="v2-l-rank">
              <span class="v2-l-num">{{ String(b.rank).padStart(2, '0') }}</span>
              <span class="v2-l-tier" :class="`t-${b.tier.toLowerCase()}`">{{ b.tier }}</span>
            </div>
            <div class="v2-l-brand">
              <img :src="b.logo" :alt="`${b.name} Logo`" loading="lazy" />
              <div>
                <div class="v2-l-name">
                  <strong>{{ b.name }}</strong>
                  <span>{{ b.englishName }}</span>
                </div>
                <p>{{ b.summary }}</p>
              </div>
            </div>
            <div class="v2-l-price">
              <strong>{{ b.effectiveRefLabel }}</strong>
              <span>原价 {{ b.monthlyPriceLabel }} · {{ b.trafficLabel }}</span>
            </div>
            <div class="v2-l-status">
              <span class="v2-status-pill" :class="{ pending: b.tier === 'B' }">{{ b.verificationStatus }}</span>
            </div>
            <div class="v2-l-actions">
              <a :href="`/brands/${b.slug}/`" class="v2-l-link">详情 →</a>
            </div>
          </div>
        </div>

        <!-- Category Quick Links Strip -->
        <div class="v2-cat-strip">
          <span class="v2-cat-label">分类榜单：</span>
          <a
            v-for="cat in RANKING_CATEGORIES.slice(1)"
            :key="cat.slug"
            :href="`/ranking/${cat.slug}`"
            class="v2-cat-item"
          >
            {{ cat.shortTitle }}
          </a>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 3: Mode C Open Data Research Strip ==================== -->
    <section class="v2-stats-band">
      <div class="clay-shell v2-stats-row">
        <div class="v2-stat-item">
          <strong>{{ totalBrands }}</strong>
          <span>机场品牌独立档案</span>
        </div>
        <div class="v2-stat-sep"></div>
        <div class="v2-stat-item">
          <strong>6 维</strong>
          <span>公开资料雷达体系</span>
        </div>
        <div class="v2-stat-sep"></div>
        <div class="v2-stat-item">
          <strong>{{ verifiedPlanCount }} / {{ totalBrands }}</strong>
          <span>已明确标注 GB 配额</span>
        </div>
        <div class="v2-stat-sep"></div>
        <div class="v2-stat-item">
          <strong>{{ totalClients }} + {{ totalAiTools }}</strong>
          <span>客户端与 AI 工具收录</span>
        </div>
        <div class="v2-stat-sep"></div>
        <div class="v2-stat-item">
          <strong>{{ SITE_UPDATED_AT }}</strong>
          <span>最近统一核验日期</span>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 4: Mode C 六维雷达评价中心 ==================== -->
    <section class="v2-band">
      <div class="clay-shell">
        <div class="v2-band-head">
          <div>
            <span class="v2-kicker">METHODOLOGY & RADAR LAB</span>
            <h2>六维雷达评价中心</h2>
            <p>全站唯一集中交互比较区：点击下方任意品牌即可切换雷达图。B 级缺少证据的维度保留「待核验」，不编造分数。</p>
          </div>
        </div>

        <div class="v2-radar-lab">
          <div class="v2-radar-stage">
            <div class="v2-radar-stage-head">
              <TierBadge :tier="radarBrand.tier" :rank="radarBrand.rank" />
              <h3>{{ radarBrand.name }}</h3>
              <span class="v2-radar-avg">
                已核验均值：<strong>{{ getVerifiedAverageScore(radarBrand) ?? '待核验' }}</strong>
              </span>
            </div>
            <HexRadarChart
              :dimensions="radarBrand.radar"
              :brand-name="radarBrand.name"
              :accent-color="radarBrand.tier === 'S' ? 'terracotta' : radarBrand.tier === 'A' ? 'mint' : 'lavender'"
            />
            <div class="v2-radar-stage-foot">
              <a :href="`/brands/${radarBrand.slug}/`" class="v2-text-link">查看 {{ radarBrand.name }} 完整资料依据 →</a>
            </div>
          </div>

          <div class="v2-dim-explainer">
            <div v-for="([key, meta], idx) in radarMetaList" :key="key" class="v2-dim-item">
              <span class="v2-dim-idx">0{{ idx + 1 }}</span>
              <div class="v2-dim-text">
                <strong>{{ meta.label }}</strong>
                <p>{{ meta.criteria }}</p>
              </div>
              <span class="v2-dim-val" :class="{ pending: radarBrand.radar[idx].score === null }">
                {{ radarBrand.radar[idx].score !== null ? radarBrand.radar[idx].score : '待核验' }}
              </span>
            </div>
          </div>
        </div>

        <div class="v2-brand-switch-bar" role="tablist" aria-label="切换雷达图品牌">
          <button
            v-for="b in BRANDS"
            :key="b.id"
            type="button"
            role="tab"
            :aria-selected="b.id === radarBrandId"
            class="v2-switch-pill"
            :class="{ active: b.id === radarBrandId }"
            @click="radarBrandId = b.id"
          >
            <em>#{{ b.rank }}</em> {{ b.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 5: 不对称机场需求选择 ==================== -->
    <section class="v2-band">
      <div class="clay-shell">
        <div class="v2-band-head">
          <div>
            <span class="v2-kicker">BY USER INTENT</span>
            <h2>按真实需求快速选择</h2>
          </div>
        </div>

        <div class="v2-intent-asym">
          <a href="/ranking/beginner" class="v2-intent-hero">
            <span class="clay-pill clay-pill-orange">新手推荐入口</span>
            <h3>第一次购买机场？<br />先看低门槛与规则透明度</h3>
            <p>把试错成本控制在 ¥15–¥18 单月范围，优先确认 Clash Verge Rev 与 Shadowrocket 客户端兼容性，再考虑长期周期。</p>
            <span class="v2-intent-cta">进入新手机场推荐榜 →</span>
          </a>

          <div class="v2-intent-stack">
            <a href="/ranking/budget" class="v2-intent-line">
              <span class="v2-il-tag">预算优先</span>
              <div><strong>便宜机场推荐榜</strong><small>区分单月标价与年付折算价</small></div>
              <span class="v2-il-arr">→</span>
            </a>
            <a href="/ranking/value" class="v2-intent-line">
              <span class="v2-il-tag mint">算清成本</span>
              <div><strong>高性价比机场排行榜</strong><small>按折算每 GB 成本排序对比</small></div>
              <span class="v2-il-arr">→</span>
            </a>
            <a href="/ranking/monthly" class="v2-intent-line">
              <span class="v2-il-tag lav">灵活测试</span>
              <div><strong>月付套餐排行</strong><small>排除年付干扰，纯看单月标价</small></div>
              <span class="v2-il-arr">→</span>
            </a>
            <a href="/ranking/annual" class="v2-intent-line">
              <span class="v2-il-tag">长期成本</span>
              <div><strong>年付折算参考榜</strong><small>明确年付条件与风险核查清单</small></div>
              <span class="v2-il-arr">→</span>
            </a>
            <a href="/ranking/high-traffic" class="v2-intent-line">
              <span class="v2-il-tag mint">高频重度</span>
              <div><strong>大流量套餐排行</strong><small>按公开起步月度 GB 配额降序</small></div>
              <span class="v2-il-arr">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 6: 套餐价格研究中心 (Report Ledger) ==================== -->
    <section class="v2-band v2-pricing-band">
      <div class="clay-shell v2-pricing-grid">
        <div class="v2-pricing-copy">
          <span class="v2-kicker">PRICING RESEARCH</span>
          <h2>套餐价格研究中心</h2>
          <p>选购中最容易被误导的，是将「年付叠加优惠码后的折算单月价」写得像「无条件月付价」。我们把不同周期拆开记录，并公开每 GB 成本计算公式。</p>
          <div class="v2-formula-box">
            <span>真实每 GB 成本公式</span>
            <code>实际支付金额 ÷ (可用流量 GB ÷ 常用倍率)</code>
          </div>
          <div class="v2-pricing-nav">
            <a href="/pricing/" class="clay-btn clay-btn-primary">套餐对比总览</a>
            <a href="/pricing/coupons" class="v2-text-link">优惠码汇总 →</a>
            <a href="/pricing/cost-per-gb" class="v2-text-link">每 GB 成本表 →</a>
          </div>
        </div>

        <div class="v2-pricing-table">
          <div v-for="row in pricingLedger" :key="row.label" class="v2-pt-row">
            <div>
              <strong>{{ row.label }}</strong>
              <small>{{ row.brand }} · {{ row.note }}</small>
            </div>
            <span class="v2-pt-val">{{ row.value }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 7: 杂志式品牌档案 ==================== -->
    <section class="v2-band">
      <div class="clay-shell">
        <div class="v2-band-head">
          <div>
            <span class="v2-kicker">BRAND DOSSIERS</span>
            <h2>12家品牌档案浏览器</h2>
            <p>左侧查看精选品牌档案封面，右侧纵向浏览全部 12 家目录。</p>
          </div>
          <a href="/brands/" class="v2-text-link">进入完整档案库 →</a>
        </div>

        <div class="v2-dossier-mag">
          <div class="v2-dossier-cover clay-card">
            <div class="v2-dc-top">
              <TierBadge :tier="coverBrand.tier" :rank="coverBrand.rank" />
              <span class="v2-dc-date">核验：{{ coverBrand.verifiedDate }}</span>
            </div>
            <div class="v2-dc-logo">
              <img :src="coverBrand.logo" :alt="`${coverBrand.name} Logo`" />
            </div>
            <h3>{{ coverBrand.name }} <span>{{ coverBrand.englishName }}</span></h3>
            <p>{{ coverBrand.summary }}</p>
            <dl class="v2-dc-dl">
              <div><dt>月付参考</dt><dd>{{ coverBrand.monthlyPriceLabel }}</dd></div>
              <div><dt>优惠/折算</dt><dd>{{ coverBrand.effectiveRefLabel }}</dd></div>
              <div><dt>流量配额</dt><dd>{{ coverBrand.trafficLabel }}</dd></div>
              <div><dt>优惠码</dt><dd><code>{{ coverBrand.couponCode }}</code></dd></div>
            </dl>
            <div class="v2-dc-actions">
              <a :href="`/brands/${coverBrand.slug}/`" class="clay-btn clay-btn-primary">打开完整评测档案</a>
              <a
                :href="coverBrand.registerUrl"
                target="_blank"
                :rel="coverBrand.isPrimarySponsor ? 'sponsored noopener noreferrer' : 'nofollow noopener noreferrer'"
                class="v2-text-link"
                @click="handleBrandRegisterClick($event, coverBrand)"
                @auxclick="handleBrandRegisterClick($event, coverBrand)"
              >官方注册 ↗</a>
            </div>
          </div>

          <div class="v2-dossier-list">
            <button
              v-for="b in BRANDS"
              :key="b.slug"
              type="button"
              class="v2-dl-item"
              :class="{ active: b.slug === coverBrandSlug }"
              @click="coverBrandSlug = b.slug"
            >
              <span class="v2-dl-num">{{ String(b.rank).padStart(2, '0') }}</span>
              <img :src="b.logo" :alt="b.name" loading="lazy" />
              <span class="v2-dl-name">{{ b.name }}</span>
              <span class="v2-dl-price">{{ b.monthlyPriceLabel }}</span>
              <a :href="`/brands/${b.slug}/`" class="v2-dl-go" @click.stop>→</a>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 8: 客户端与 AI 工具 Logo 矩阵 ==================== -->
    <section class="v2-band v2-matrix-band">
      <div class="clay-shell">
        <div class="v2-matrix-group">
          <div class="v2-matrix-head">
            <div>
              <span class="v2-kicker">OFFICIAL CLIENTS</span>
              <h2>主流客户端矩阵（{{ totalClients }} 款）</h2>
            </div>
            <a href="/clients/" class="v2-text-link">下载与配置教程 →</a>
          </div>
          <div class="v2-logo-strip">
            <a v-for="c in CLIENTS" :key="c.id" href="/clients/" class="v2-logo-node">
              <img :src="c.logo" :alt="c.name" loading="lazy" />
              <span>{{ c.name }}</span>
            </a>
          </div>
        </div>

        <div class="v2-matrix-group v2-matrix-ai">
          <div class="v2-matrix-head">
            <div>
              <span class="v2-kicker">AI ECOSYSTEM</span>
              <h2>常用 AI 工具网络指引（{{ totalAiTools }} 款）</h2>
            </div>
            <a href="/ai/" class="v2-text-link">查看全部 36 款 →</a>
          </div>
          <div class="v2-logo-wall">
            <a v-for="t in AI_TOOLS.slice(0, 18)" :key="t.id" href="/ai/" class="v2-logo-chip">
              <img :src="t.logo" :alt="t.name" loading="lazy" />
              <span>{{ t.name }}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 9: 编辑部杂志式知识中心 ==================== -->
    <section class="v2-band">
      <div class="clay-shell">
        <div class="v2-band-head">
          <div>
            <span class="v2-kicker">KNOWLEDGE DESK</span>
            <h2>机场知识中心（首批 30 篇原创）</h2>
          </div>
          <a href="/articles/" class="v2-text-link">全部文章目录 →</a>
        </div>

        <div class="v2-mag-grid">
          <a :href="leadArticle.href" class="v2-lead-story clay-card">
            <span class="clay-pill clay-pill-primary">{{ leadArticle.tag }}</span>
            <h3>{{ leadArticle.title }}</h3>
            <p>{{ leadArticle.desc }}</p>
            <div class="v2-lead-foot">
              <span>{{ leadArticle.meta }}</span>
              <strong>阅读全文 →</strong>
            </div>
          </a>

          <div class="v2-side-stories">
            <a v-for="s in subFeaturedArticles" :key="s.href" :href="s.href" class="v2-sub-story">
              <span class="v2-ss-tag">{{ s.tag }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.desc }}</p>
            </a>
          </div>
        </div>

        <div class="v2-article-ledger">
          <a v-for="a in articleIndex" :key="a.href" :href="a.href" class="v2-al-item">
            <span class="v2-al-cat">{{ a.cat }}</span>
            <strong>{{ a.title }}</strong>
            <span class="v2-al-arr">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ==================== BAND 10: 分类式 FAQ + 品牌披露 ==================== -->
    <section class="v2-band v2-faq-band">
      <div class="clay-shell">
        <div class="v2-band-head">
          <div>
            <span class="v2-kicker">FAQ LIBRARY · {{ totalFaqs }} ITEMS</span>
            <h2>高频问题分类速查</h2>
          </div>
          <a href="/faq/" class="v2-text-link">搜索全部 {{ totalFaqs }} 题 →</a>
        </div>

        <div class="v2-faq-split">
          <div class="v2-faq-cats">
            <button
              v-for="cat in FAQ_CATEGORIES.slice(0, 8)"
              :key="cat"
              type="button"
              class="v2-fcat-btn"
              :class="{ active: activeFaqCat === cat }"
              @click="activeFaqCat = cat"
            >
              {{ cat }}
            </button>
          </div>
          <div class="v2-faq-items">
            <details v-for="item in activeFaqList" :key="item.q" class="v2-faq-row">
              <summary>{{ item.q }}</summary>
              <p>{{ item.a }}</p>
            </details>
          </div>
        </div>

        <div class="v2-method-strip">
          <div>
            <h3>编辑原则与商业披露</h3>
            <p>
              <strong>机场排行研究所（2027jichangpaihang.blog）</strong>坚持公开口径与透明披露。本站唯一重点推广商业品牌为<strong>边缘节点（EdgeNova）</strong>，相关链接包含联盟参数，商业合作不参与客观资料评分；缺失证据的维度统一标注为「待核验」。
            </p>
          </div>
          <a href="/about/" class="clay-btn clay-btn-secondary">完整方法论与披露</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.v2-home { padding-bottom: 12px; }
.v2-band { padding: 54px 0; }
.v2-kicker { display: inline-block; font-size: 0.72rem; font-weight: 800; letter-spacing: 0.14em; color: #b99b7d; margin-bottom: 6px; }
.v2-band-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 28px; }
.v2-band-head h2 { margin: 0; font-size: clamp(1.55rem, 2.5vw, 2.15rem); font-weight: 800; color: #37342f; line-height: 1.25; }
.v2-band-head p { margin: 8px 0 0; color: #6e6961; font-size: 0.96rem; max-width: 660px; }
.v2-text-link { font-weight: 700; color: #8f7358; text-decoration: none; font-size: 0.92rem; white-space: nowrap; }
.v2-text-link:hover { text-decoration: underline; }

/* ---- Band 1: Magazine Hero ---- */
.v2-hero { padding: 40px 0 36px; }
.v2-hero-grid { display: grid; grid-template-columns: 1.25fr 0.95fr; gap: 40px; align-items: center; }
.v2-hero-eyebrow { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 16px; }
.v2-year-tag { font-size: 0.8rem; font-weight: 800; padding: 6px 14px; border-radius: 999px; background: linear-gradient(145deg, #efe4d6, #e5d2bc); color: #7d471d; }
.v2-update-text { font-size: 0.86rem; color: #8b877f; font-weight: 600; }
.v2-hero-h1 { margin: 0; font-size: clamp(2.4rem, 5vw, 3.85rem); line-height: 1.12; font-weight: 900; color: #37342f; letter-spacing: -0.02em; }
.v2-hero-accent { color: #9c7957; }
.v2-hero-lead { margin: 14px 0 12px; font-size: clamp(1.15rem, 2vw, 1.48rem); font-weight: 700; color: #5c574f; }
.v2-hero-desc { margin: 0 0 28px; max-width: 560px; font-size: 0.98rem; line-height: 1.8; color: #6e6961; }
.v2-hero-actions { display: flex; flex-wrap: wrap; gap: 14px; }

.v2-hero-right { display: flex; justify-content: center; }
.v2-sculpture { position: relative; width: 340px; height: 340px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.v2-orbit { position: absolute; border-radius: 50%; filter: blur(18px); opacity: 0.65; }
.v2-orbit-lavender { width: 220px; height: 220px; background: #dcd8ea; top: 10px; right: 12px; }
.v2-orbit-orange { width: 170px; height: 170px; background: #f2cfb0; bottom: 26px; left: 8px; }
.v2-orbit-mint { width: 130px; height: 130px; background: #c5e3d4; bottom: 18px; right: 32px; }
.v2-trophy-disc { position: relative; z-index: 2; width: 218px; height: 218px; border-radius: 56px; background: linear-gradient(150deg, #fffdf9 0%, #f1e9dd 100%); box-shadow: var(--shadow-clay-lg); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 18px; }
.v2-trophy-logo { width: 88px; height: 88px; border-radius: 26px; margin-bottom: 10px; }
.v2-trophy-year { font-size: 1.9rem; font-weight: 900; color: #37342f; line-height: 1; }
.v2-trophy-sub { font-size: 0.78rem; font-weight: 700; color: #8b877f; margin-top: 4px; }
.v2-podium-base { position: relative; z-index: 3; display: flex; align-items: flex-end; gap: 10px; margin-top: -18px; }
.v2-pod { width: 56px; border-radius: 16px 16px 12px 12px; display: flex; align-items: center; justify-content: center; font-weight: 900; color: #fff; box-shadow: 0 12px 20px -10px rgba(125, 104, 82, 0.35), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
.v2-pod-2 { height: 40px; background: linear-gradient(180deg, #d7d2e8, #afa5cc); }
.v2-pod-1 { height: 58px; background: linear-gradient(180deg, #f0c299, #cf915d); }
.v2-pod-3 { height: 32px; background: linear-gradient(180deg, #c1e0d0, #88b8a0); }

/* ---- Band 2: Tiered Full Ranking ---- */
.v2-ranking-band { padding-top: 28px; }
.v2-champion { padding: 30px; border-radius: 34px; margin-bottom: 20px; background: radial-gradient(480px 300px at 94% 10%, rgba(232, 181, 138, 0.24), transparent 72%), linear-gradient(155deg, #ffffff 0%, #fcf7f0 100%); }
.v2-champ-meta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 18px; }
.v2-champ-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.v2-champ-date { font-size: 0.82rem; color: #8b877f; }
.v2-champ-body { display: grid; grid-template-columns: 1.45fr 0.95fr; gap: 28px; align-items: center; }
.v2-champ-brand { display: flex; gap: 16px; align-items: flex-start; margin-bottom: 18px; }
.v2-champ-logo { width: 76px; height: 76px; border-radius: 24px; background: #fff; padding: 9px; box-shadow: var(--shadow-clay-sm); flex-shrink: 0; }
.v2-champ-logo img { width: 100%; height: 100%; object-fit: contain; border-radius: 14px; }
.v2-champ-brand h3 { margin: 0 0 6px; font-size: 1.65rem; font-weight: 900; color: #37342f; }
.v2-champ-brand h3 span { font-size: 0.98rem; color: #8b877f; font-weight: 600; margin-left: 6px; }
.v2-champ-summary { margin: 0; color: #5c574f; line-height: 1.7; }
.v2-champ-prices { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
.v2-cprice { padding: 14px 16px; border-radius: 20px; background: #ffffff; box-shadow: var(--shadow-clay-sm); }
.v2-cprice-warm { background: linear-gradient(150deg, #fff9f2, #f8e9d7); }
.v2-cprice-tag { display: block; font-size: 0.76rem; color: #8b877f; font-weight: 600; margin-bottom: 2px; }
.v2-cprice strong { display: block; font-size: 1.65rem; font-weight: 900; color: #37342f; }
.v2-cprice em { font-style: normal; font-size: 0.9rem; color: #8b877f; margin-left: 2px; }
.v2-cprice small { display: block; font-size: 0.78rem; color: #6e6961; margin-top: 4px; }
.v2-champ-disclosure { margin: 0 0 16px; font-size: 0.8rem; color: #7d471d; background: rgba(232, 181, 138, 0.16); padding: 9px 14px; border-radius: 14px; }
.v2-champ-actions { display: flex; flex-wrap: wrap; gap: 12px; }

.v2-runners { display: grid; gap: 14px; margin-bottom: 20px; }
.v2-runner-row { display: grid; grid-template-columns: auto 1.4fr 1.25fr auto; gap: 20px; align-items: center; padding: 20px 24px; border-radius: 26px; background: rgba(255, 255, 255, 0.92); box-shadow: var(--shadow-clay-sm); }
.v2-runner-rank { display: flex; align-items: center; gap: 12px; }
.v2-runner-logo { width: 52px; height: 52px; border-radius: 16px; background: #fff; padding: 6px; box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.04); }
.v2-runner-logo img { width: 100%; height: 100%; object-fit: contain; border-radius: 10px; }
.v2-runner-title { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.v2-runner-title h3 { margin: 0; font-size: 1.22rem; font-weight: 800; color: #37342f; }
.v2-runner-title h3 span { font-size: 0.84rem; color: #8b877f; font-weight: 600; margin-left: 4px; }
.v2-status-dot { font-size: 0.74rem; padding: 2px 9px; border-radius: 999px; background: #e2f2e9; color: #36644f; font-weight: 700; }
.v2-runner-main p { margin: 6px 0 0; font-size: 0.88rem; color: #5c574f; line-height: 1.6; }
.v2-runner-data { display: grid; gap: 4px; font-size: 0.82rem; }
.v2-runner-data small { color: #8b877f; margin-right: 6px; }
.v2-runner-data strong { color: #37342f; }
.v2-runner-cta { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.v2-runner-cta .clay-btn { padding: 9px 18px; font-size: 0.86rem; }
.v2-inline-reg { font-size: 0.82rem; font-weight: 700; color: #8f7358; text-decoration: none; }

.v2-ledger { border-radius: 26px; background: rgba(252, 251, 248, 0.86); padding: 10px 22px; box-shadow: var(--shadow-clay-sm); }
.v2-ledger-head { display: grid; grid-template-columns: 82px 1.6fr 1.2fr 120px 76px; gap: 16px; padding: 12px 0; font-size: 0.76rem; font-weight: 700; color: #8b877f; border-bottom: 1px solid rgba(185, 155, 125, 0.16); }
.v2-ledger-row { display: grid; grid-template-columns: 82px 1.6fr 1.2fr 120px 76px; gap: 16px; align-items: center; padding: 14px 0; border-bottom: 1px solid rgba(185, 155, 125, 0.1); }
.v2-ledger-row:last-child { border-bottom: none; }
.v2-l-rank { display: flex; align-items: center; gap: 8px; }
.v2-l-num { font-size: 1.05rem; font-weight: 900; color: #8f7358; font-variant-numeric: tabular-nums; }
.v2-l-tier { font-size: 0.7rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; }
.v2-l-tier.t-a { background: #e2f2e9; color: #315e49; }
.v2-l-tier.t-b { background: #efecf6; color: #564c78; }
.v2-l-brand { display: flex; align-items: center; gap: 12px; }
.v2-l-brand img { width: 38px; height: 38px; object-fit: contain; border-radius: 10px; background: #fff; padding: 4px; flex-shrink: 0; }
.v2-l-name strong { font-size: 0.98rem; color: #37342f; }
.v2-l-name span { font-size: 0.76rem; color: #8b877f; margin-left: 6px; }
.v2-l-brand p { margin: 2px 0 0; font-size: 0.8rem; color: #6e6961; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
.v2-l-price strong { display: block; font-size: 0.88rem; color: #37342f; }
.v2-l-price span { font-size: 0.76rem; color: #8b877f; }
.v2-status-pill { font-size: 0.72rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #e2f2e9; color: #315e49; }
.v2-status-pill.pending { background: #efecf6; color: #564c78; }
.v2-l-link { font-size: 0.84rem; font-weight: 700; color: #8f7358; text-decoration: none; white-space: nowrap; }

.v2-cat-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 18px; }
.v2-cat-label { font-size: 0.82rem; font-weight: 700; color: #8b877f; }
.v2-cat-item { font-size: 0.82rem; font-weight: 700; color: #5c574f; text-decoration: none; padding: 5px 12px; border-radius: 999px; background: rgba(255, 255, 255, 0.72); }
.v2-cat-item:hover { color: #8f7358; background: #fff; }

/* ---- Band 3: Open Stats Strip ---- */
.v2-stats-band { padding: 34px 0; background: linear-gradient(90deg, rgba(220, 216, 234, 0.28), rgba(232, 181, 138, 0.16), rgba(185, 217, 201, 0.24)); }
.v2-stats-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; }
.v2-stat-item strong { display: block; font-size: clamp(1.4rem, 2.4vw, 1.95rem); font-weight: 900; color: #37342f; line-height: 1.15; }
.v2-stat-item span { font-size: 0.82rem; color: #6e6961; font-weight: 600; }
.v2-stat-sep { width: 1px; height: 34px; background: rgba(185, 155, 125, 0.28); }

/* ---- Band 4: Radar Lab ---- */
.v2-radar-lab { display: grid; grid-template-columns: 0.95fr 1.2fr; gap: 36px; align-items: center; }
.v2-radar-stage { padding: 28px; border-radius: 32px; background: linear-gradient(155deg, #ffffff, #faf6ef); box-shadow: var(--shadow-clay-md); text-align: center; }
.v2-radar-stage-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; margin-bottom: 10px; }
.v2-radar-stage-head h3 { margin: 0; font-size: 1.35rem; font-weight: 800; }
.v2-radar-avg { font-size: 0.82rem; color: #8b877f; }
.v2-radar-stage-foot { margin-top: 10px; }
.v2-dim-explainer { display: grid; gap: 14px; }
.v2-dim-item { display: grid; grid-template-columns: 36px 1fr auto; gap: 14px; align-items: center; padding-bottom: 14px; border-bottom: 1px solid rgba(185, 155, 125, 0.16); }
.v2-dim-item:last-child { border-bottom: none; padding-bottom: 0; }
.v2-dim-idx { font-size: 0.92rem; font-weight: 900; color: #b99b7d; }
.v2-dim-text strong { font-size: 1rem; color: #37342f; }
.v2-dim-text p { margin: 2px 0 0; font-size: 0.84rem; color: #6e6961; line-height: 1.5; }
.v2-dim-val { font-size: 1rem; font-weight: 900; color: #3f7359; white-space: nowrap; }
.v2-dim-val.pending { font-size: 0.78rem; color: #8b877f; }
.v2-brand-switch-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 26px; }
.v2-switch-pill { border: none; cursor: pointer; padding: 8px 14px; border-radius: 999px; background: rgba(255, 255, 255, 0.85); color: #5c574f; font-size: 0.84rem; font-weight: 700; box-shadow: var(--shadow-clay-sm); }
.v2-switch-pill em { font-style: normal; opacity: 0.7; margin-right: 3px; }
.v2-switch-pill.active { background: linear-gradient(145deg, #c7a98a, #a98b6c); color: #fff; }

/* ---- Band 5: Asymmetric Intent ---- */
.v2-intent-asym { display: grid; grid-template-columns: 1.05fr 1fr; gap: 28px; align-items: stretch; }
.v2-intent-hero { padding: 36px; border-radius: 34px; text-decoration: none; display: flex; flex-direction: column; justify-content: space-between; background: radial-gradient(360px 260px at 90% 10%, rgba(232, 181, 138, 0.28), transparent 72%), linear-gradient(155deg, #fffdf9, #f5ebdf); box-shadow: var(--shadow-clay-md); }
.v2-intent-hero h3 { margin: 18px 0 12px; font-size: clamp(1.45rem, 2.5vw, 1.95rem); line-height: 1.3; font-weight: 900; color: #37342f; }
.v2-intent-hero p { margin: 0 0 24px; color: #5c574f; line-height: 1.75; }
.v2-intent-cta { font-weight: 800; color: #8f5324; }
.v2-intent-stack { display: grid; gap: 10px; }
.v2-intent-line { display: grid; grid-template-columns: 74px 1fr 24px; gap: 14px; align-items: center; padding: 16px 20px; border-radius: 20px; background: rgba(255, 255, 255, 0.85); text-decoration: none; box-shadow: var(--shadow-clay-sm); transition: transform 0.2s ease; }
.v2-intent-line:hover { transform: translateX(4px); }
.v2-il-tag { font-size: 0.72rem; font-weight: 800; text-align: center; padding: 4px 8px; border-radius: 999px; background: #efe4d6; color: #7d471d; }
.v2-il-tag.mint { background: #dcf0e5; color: #315e49; }
.v2-il-tag.lav { background: #eae7f5; color: #564c78; }
.v2-intent-line strong { display: block; color: #37342f; font-size: 0.98rem; }
.v2-intent-line small { color: #8b877f; font-size: 0.8rem; }
.v2-il-arr { font-weight: 800; color: #b99b7d; }

/* ---- Band 6: Pricing Research Report ---- */
.v2-pricing-band { background: rgba(252, 251, 248, 0.76); }
.v2-pricing-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; align-items: center; }
.v2-pricing-copy h2 { margin: 4px 0 12px; font-size: clamp(1.5rem, 2.5vw, 2.1rem); font-weight: 800; }
.v2-pricing-copy p { color: #5c574f; line-height: 1.78; margin: 0 0 18px; }
.v2-formula-box { padding: 14px 18px; border-radius: 18px; background: #fff; box-shadow: var(--shadow-clay-sm); margin-bottom: 20px; }
.v2-formula-box span { display: block; font-size: 0.76rem; color: #8b877f; font-weight: 700; margin-bottom: 4px; }
.v2-formula-box code { font-size: 0.92rem; font-weight: 700; color: #7d471d; }
.v2-pricing-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.v2-pricing-table { display: grid; gap: 2px; }
.v2-pt-row { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 16px 0; border-bottom: 1px solid rgba(185, 155, 125, 0.2); }
.v2-pt-row:last-child { border-bottom: none; }
.v2-pt-row strong { display: block; color: #37342f; font-size: 0.96rem; }
.v2-pt-row small { color: #8b877f; font-size: 0.8rem; }
.v2-pt-val { font-size: 1.12rem; font-weight: 900; color: #8f7358; white-space: nowrap; }

/* ---- Band 7: Magazine Brand Archive ---- */
.v2-dossier-mag { display: grid; grid-template-columns: 1fr 1.1fr; gap: 28px; align-items: start; }
.v2-dossier-cover { padding: 30px; border-radius: 32px; position: sticky; top: 84px; }
.v2-dc-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.v2-dc-date { font-size: 0.8rem; color: #8b877f; }
.v2-dc-logo { width: 80px; height: 80px; border-radius: 24px; background: #fff; padding: 10px; box-shadow: var(--shadow-clay-sm); margin-bottom: 14px; }
.v2-dc-logo img { width: 100%; height: 100%; object-fit: contain; border-radius: 14px; }
.v2-dossier-cover h3 { margin: 0 0 8px; font-size: 1.5rem; font-weight: 900; }
.v2-dossier-cover h3 span { font-size: 0.9rem; color: #8b877f; margin-left: 6px; font-weight: 600; }
.v2-dossier-cover p { margin: 0 0 18px; color: #5c574f; line-height: 1.7; }
.v2-dc-dl { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 0 0 20px; }
.v2-dc-dl dt { font-size: 0.74rem; color: #8b877f; }
.v2-dc-dl dd { margin: 2px 0 0; font-weight: 700; font-size: 0.88rem; color: #37342f; }
.v2-dc-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.v2-dossier-list { display: grid; gap: 6px; }
.v2-dl-item { width: 100%; border: none; background: transparent; cursor: pointer; display: grid; grid-template-columns: 32px 34px 96px 1fr 24px; gap: 12px; align-items: center; padding: 10px 14px; border-radius: 16px; text-align: left; color: #5c574f; transition: background 0.2s ease; }
.v2-dl-item:hover, .v2-dl-item.active { background: #fff; box-shadow: var(--shadow-clay-sm); color: #37342f; }
.v2-dl-num { font-weight: 900; font-size: 0.84rem; color: #b99b7d; }
.v2-dl-item img { width: 30px; height: 30px; object-fit: contain; border-radius: 8px; background: #fff; padding: 3px; }
.v2-dl-name { font-weight: 800; font-size: 0.92rem; }
.v2-dl-price { font-size: 0.8rem; color: #8b877f; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.v2-dl-go { color: #8f7358; font-weight: 800; text-decoration: none; text-align: center; }

/* ---- Band 8: Logo Matrix ---- */
.v2-matrix-band { background: linear-gradient(180deg, rgba(220, 216, 234, 0.2), rgba(185, 217, 201, 0.16)); }
.v2-matrix-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 18px; }
.v2-matrix-head h2 { margin: 0; font-size: 1.5rem; font-weight: 800; }
.v2-logo-strip { display: flex; flex-wrap: wrap; gap: 14px; }
.v2-logo-node { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 999px; background: rgba(255, 255, 255, 0.86); text-decoration: none; color: #37342f; font-size: 0.86rem; font-weight: 700; box-shadow: var(--shadow-clay-sm); }
.v2-logo-node img { width: 26px; height: 26px; object-fit: contain; border-radius: 6px; }
.v2-matrix-ai { margin-top: 38px; }
.v2-logo-wall { display: flex; flex-wrap: wrap; gap: 10px; }
.v2-logo-chip { display: inline-flex; align-items: center; gap: 8px; padding: 7px 13px; border-radius: 14px; background: rgba(252, 251, 248, 0.78); text-decoration: none; color: #5c574f; font-size: 0.8rem; font-weight: 600; }
.v2-logo-chip img { width: 20px; height: 20px; object-fit: contain; }

/* ---- Band 9: Magazine Knowledge Center ---- */
.v2-mag-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 28px; margin-bottom: 24px; }
.v2-lead-story { padding: 34px; border-radius: 32px; text-decoration: none; display: flex; flex-direction: column; justify-content: space-between; background: radial-gradient(360px 260px at 92% 10%, rgba(185, 217, 201, 0.3), transparent 72%), linear-gradient(155deg, #fff, #faf7f2); }
.v2-lead-story h3 { margin: 18px 0 12px; font-size: clamp(1.38rem, 2.3vw, 1.85rem); line-height: 1.32; font-weight: 900; color: #37342f; }
.v2-lead-story p { margin: 0 0 24px; color: #5c574f; line-height: 1.78; }
.v2-lead-foot { display: flex; justify-content: space-between; align-items: center; font-size: 0.86rem; color: #8b877f; }
.v2-lead-foot strong { color: #8f7358; }
.v2-side-stories { display: grid; gap: 20px; align-content: space-between; }
.v2-sub-story { padding: 20px 0; border-bottom: 1px solid rgba(185, 155, 125, 0.22); text-decoration: none; }
.v2-sub-story:last-child { border-bottom: none; }
.v2-ss-tag { font-size: 0.74rem; font-weight: 800; color: #8f7358; }
.v2-sub-story h3 { margin: 6px 0 8px; font-size: 1.14rem; font-weight: 800; color: #37342f; line-height: 1.38; }
.v2-sub-story p { margin: 0; font-size: 0.88rem; color: #6e6961; line-height: 1.6; }
.v2-article-ledger { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 36px; border-top: 1px solid rgba(185, 155, 125, 0.22); }
.v2-al-item { display: grid; grid-template-columns: 74px 1fr 20px; gap: 10px; align-items: center; padding: 14px 0; border-bottom: 1px solid rgba(185, 155, 125, 0.14); text-decoration: none; }
.v2-al-cat { font-size: 0.74rem; font-weight: 700; color: #8b877f; }
.v2-al-item strong { font-size: 0.94rem; color: #37342f; }
.v2-al-arr { color: #b99b7d; font-weight: 800; }

/* ---- Band 10: Split FAQ + Disclosure ---- */
.v2-faq-band { background: rgba(252, 251, 248, 0.72); }
.v2-faq-split { display: grid; grid-template-columns: 220px 1fr; gap: 32px; align-items: start; margin-bottom: 36px; }
.v2-faq-cats { display: grid; gap: 6px; }
.v2-fcat-btn { border: none; background: transparent; cursor: pointer; text-align: left; padding: 10px 16px; border-radius: 14px; font-weight: 700; font-size: 0.9rem; color: #6e6961; }
.v2-fcat-btn.active { background: #fff; color: #37342f; box-shadow: var(--shadow-clay-sm); }
.v2-faq-items { display: grid; gap: 10px; }
.v2-faq-row { padding: 14px 18px; border-radius: 18px; background: rgba(255, 255, 255, 0.86); box-shadow: var(--shadow-clay-sm); }
.v2-faq-row summary { cursor: pointer; font-weight: 700; color: #37342f; font-size: 0.94rem; }
.v2-faq-row p { margin: 8px 0 0; font-size: 0.88rem; color: #5c574f; line-height: 1.7; }
.v2-method-strip { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; padding: 26px 30px; border-radius: 26px; background: linear-gradient(145deg, #f3ece2, #ece3d5); }
.v2-method-strip h3 { margin: 0 0 6px; font-size: 1.16rem; font-weight: 800; }
.v2-method-strip p { margin: 0; font-size: 0.88rem; color: #5c574f; line-height: 1.7; max-width: 780px; }

/* ---- Responsive ---- */
@media (max-width: 1024px) {
  .v2-hero-grid, .v2-champ-body, .v2-radar-lab, .v2-intent-asym, .v2-pricing-grid, .v2-dossier-mag, .v2-mag-grid { grid-template-columns: 1fr; }
  .v2-dossier-cover { position: static; }
  .v2-runner-row { grid-template-columns: 1fr; gap: 14px; }
  .v2-runner-cta { flex-direction: row; justify-content: flex-start; }
  .v2-ledger-head { display: none; }
  .v2-ledger-row { grid-template-columns: 64px 1fr; gap: 10px 12px; }
  .v2-l-price, .v2-l-status, .v2-l-actions { grid-column: 2; }
  .v2-faq-split { grid-template-columns: 1fr; }
  .v2-faq-cats { display: flex; flex-wrap: wrap; }
  .v2-stat-sep { display: none; }
}
@media (max-width: 680px) {
  .v2-band { padding: 38px 0; }
  .v2-hero { padding: 24px 0 20px; }
  .v2-sculpture { width: 260px; height: 260px; }
  .v2-trophy-disc { width: 178px; height: 178px; }
  .v2-trophy-logo { width: 68px; height: 68px; }
  .v2-champ-prices, .v2-dc-dl, .v2-article-ledger { grid-template-columns: 1fr; }
  .v2-champion, .v2-intent-hero, .v2-lead-story, .v2-dossier-cover { padding: 20px; border-radius: 26px; }
  .v2-dl-item { grid-template-columns: 26px 30px 76px 1fr 18px; gap: 8px; padding: 9px 8px; }
  .v2-dl-price { font-size: 0.72rem; }
}
</style>

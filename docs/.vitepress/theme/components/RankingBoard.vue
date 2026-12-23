<script setup lang="ts">
import { computed, ref } from 'vue'
import { handleBrandRegisterClick } from '../../data/brands'
import { RANKING_CATEGORIES } from '../../data/rankings'
import BrandRankCard from './BrandRankCard.vue'
import HexRadarChart from './HexRadarChart.vue'
import TierBadge from './TierBadge.vue'

const props = defineProps<{ slug?: string }>()
const category = computed(() => RANKING_CATEGORIES.find((c) => c.slug === (props.slug ?? 'index')) ?? RANKING_CATEGORIES[0])

// Live functional filters (requested in V2.0 spec)
const searchKw = ref('')
const priceFilter = ref<'all' | 'low' | 'mid' | 'high'>('all')
const planFilter = ref<'all' | 'hasGB' | 'oneTime' | 'verified'>('all')
const clientFilter = ref<string>('all')

const filteredBrands = computed(() => {
  const kw = searchKw.value.trim().toLowerCase()
  return category.value.sortBrands().filter((b) => {
    const kwOk = !kw || b.name.toLowerCase().includes(kw) || b.englishName.toLowerCase().includes(kw) || b.summary.toLowerCase().includes(kw)
    const pVal = b.effectiveRefValue ?? b.monthlyPriceValue
    const priceOk =
      priceFilter.value === 'all' ||
      (priceFilter.value === 'low' && pVal <= 15) ||
      (priceFilter.value === 'mid' && pVal > 15 && pVal <= 18) ||
      (priceFilter.value === 'high' && pVal > 18)
    const planOk =
      planFilter.value === 'all' ||
      (planFilter.value === 'hasGB' && b.trafficGB !== null) ||
      (planFilter.value === 'oneTime' && !b.oneTimePlanLabel.includes('待核验')) ||
      (planFilter.value === 'verified' && b.tier !== 'B')
    const clientOk = clientFilter.value === 'all' || b.clients.some((c) => c.includes(clientFilter.value))
    return kwOk && priceOk && planOk && clientOk
  })
})

const hasActiveFilter = computed(
  () => searchKw.value.trim() !== '' || priceFilter.value !== 'all' || planFilter.value !== 'all' || clientFilter.value !== 'all'
)

function resetFilters() {
  searchKw.value = ''
  priceFilter.value = 'all'
  planFilter.value = 'all'
  clientFilter.value = 'all'
}

const champion = computed(() => (filteredBrands.value.length > 0 ? filteredBrands.value[0] : null))
const runnersUp = computed(() => filteredBrands.value.slice(1, 3))
const restList = computed(() => filteredBrands.value.slice(3))
</script>

<template>
  <div class="rb-v2">
    <header class="rb-hero">
      <div class="rb-hero-top">
        <span class="clay-pill clay-pill-primary">2027 年度排行榜专题</span>
        <span class="clay-pill clay-pill-mint">当前展示 {{ filteredBrands.length }} / 12 家</span>
      </div>
      <h1>{{ category.h1 }}</h1>
      <p class="rb-desc">{{ category.description }}</p>
      <div class="rb-basis"><strong>排序依据：</strong>{{ category.basis }}</div>
    </header>

    <!-- Category switcher -->
    <nav class="rb-tabs" aria-label="排行榜分类切换">
      <a
        v-for="cat in RANKING_CATEGORIES"
        :key="cat.slug"
        :href="cat.slug === 'index' ? '/ranking/' : `/ranking/${cat.slug}`"
        class="rb-tab"
        :class="{ active: cat.slug === category.slug }"
      >
        {{ cat.shortTitle }}
      </a>
    </nav>

    <!-- Real working filter bar -->
    <section class="rb-filters clay-card-soft" aria-label="排行榜筛选工具">
      <input
        v-model="searchKw"
        type="search"
        placeholder="搜索品牌名或特点（如：IPLC、不限时）"
        class="rb-search"
        aria-label="搜索机场品牌"
      />
      <select v-model="priceFilter" class="rb-select" aria-label="按折算价格筛选">
        <option value="all">价格：全部区间</option>
        <option value="low">折算参考 ≤ ¥15/月</option>
        <option value="mid">折算参考 ¥15–¥18/月</option>
        <option value="high">折算参考 &gt; ¥18/月</option>
      </select>
      <select v-model="planFilter" class="rb-select" aria-label="按套餐类型筛选">
        <option value="all">套餐：全部类型</option>
        <option value="hasGB">已公布明确 GB 配额</option>
        <option value="oneTime">含不限时一次性流量包</option>
        <option value="verified">仅 S/A 级已核验档案</option>
      </select>
      <select v-model="clientFilter" class="rb-select" aria-label="按客户端筛选">
        <option value="all">客户端：全部</option>
        <option value="Clash Verge Rev">Clash Verge Rev</option>
        <option value="Shadowrocket">Shadowrocket</option>
        <option value="v2rayN">v2rayN</option>
        <option value="v2rayNG">v2rayNG</option>
      </select>
      <button v-if="hasActiveFilter" type="button" class="rb-reset" @click="resetFilters">重置筛选</button>
    </section>

    <div v-if="filteredBrands.length === 0" class="rb-empty clay-card">
      <p>当前筛选条件下没有匹配的品牌，请放宽条件或重置筛选。</p>
      <button type="button" class="clay-btn clay-btn-primary" @click="resetFilters">显示全部 12 家</button>
    </div>

    <template v-else>
      <!-- Tier 1: Champion Full Feature -->
      <BrandRankCard v-if="champion" :brand="champion" :display-rank="1" />

      <!-- Tier 2: #2 & #3 Medium Horizontal Feature -->
      <div v-if="runnersUp.length" class="rb-runners">
        <article v-for="(b, i) in runnersUp" :key="b.id" class="rb-runner clay-card">
          <div class="rb-r-left">
            <div class="rb-r-head">
              <TierBadge :tier="b.tier" :rank="i + 2" />
              <span v-if="b.isPrimarySponsor" class="clay-pill clay-pill-orange">商业推广</span>
              <span v-else class="clay-pill clay-pill-mint">{{ b.verificationStatus }}</span>
            </div>
            <div class="rb-r-brand">
              <img :src="b.logo" :alt="`${b.name} Logo`" loading="lazy" />
              <div><h3>{{ b.name }} <span>{{ b.englishName }}</span></h3><p>{{ b.summary }}</p></div>
            </div>
            <div class="rb-r-specs">
              <div><small>月付参考</small><strong>{{ b.monthlyPriceLabel }}</strong></div>
              <div><small>优惠/折算</small><strong>{{ b.effectiveRefLabel }}</strong></div>
              <div><small>流量配置</small><strong>{{ b.trafficLabel }}</strong></div>
              <div><small>优惠码</small><strong><code>{{ b.couponCode }}</code></strong></div>
            </div>
            <div class="rb-r-actions">
              <a
                :href="b.registerUrl"
                target="_blank"
                :rel="b.isPrimarySponsor ? 'sponsored noopener noreferrer' : 'nofollow noopener noreferrer'"
                class="clay-btn clay-btn-primary"
                @click="handleBrandRegisterClick($event, b)"
                @auxclick="handleBrandRegisterClick($event, b)"
              >官方注册 ↗</a>
              <a :href="`/brands/${b.slug}/`" class="clay-btn clay-btn-secondary">完整档案</a>
            </div>
          </div>
          <div class="rb-r-radar">
            <HexRadarChart :dimensions="b.radar" :brand-name="b.name" :accent-color="b.tier === 'S' ? 'terracotta' : b.tier === 'A' ? 'mint' : 'lavender'" />
          </div>
        </article>
      </div>

      <!-- Tier 3: #4 - #12 Compact Vertical Ranked List WITH Complete Radar Chart -->
      <div v-if="restList.length" class="rb-rest">
        <article v-for="(b, idx) in restList" :key="b.id" class="rb-row">
          <div class="rb-row-left">
            <div class="rb-row-top">
              <div class="rb-row-rank">
                <span class="rb-num">{{ String(idx + 4).padStart(2, '0') }}</span>
                <span class="rb-tier" :class="`t-${b.tier.toLowerCase()}`">{{ b.tier }} 级</span>
              </div>
              <span class="rb-row-status" :class="{ pending: b.tier === 'B' }">{{ b.verificationStatus }}</span>
            </div>

            <div class="rb-row-brand">
              <img :src="b.logo" :alt="`${b.name} Logo`" loading="lazy" />
              <div>
                <div class="rb-row-name"><strong>{{ b.name }}</strong> <span>{{ b.englishName }}</span></div>
                <p>{{ b.summary }}</p>
              </div>
            </div>

            <div class="rb-row-specs">
              <div><small>优惠/折算</small><strong>{{ b.effectiveRefLabel }}</strong></div>
              <div><small>月付参考</small><strong>{{ b.monthlyPriceLabel }}</strong></div>
              <div><small>流量配额</small><strong>{{ b.trafficLabel }}</strong></div>
              <div><small>优惠码</small><strong><code>{{ b.couponCode }}</code></strong></div>
            </div>

            <div class="rb-row-actions">
              <a :href="`/brands/${b.slug}/`" class="clay-btn clay-btn-secondary">查看档案</a>
              <a
                :href="b.registerUrl"
                target="_blank"
                :rel="b.isPrimarySponsor ? 'sponsored noopener noreferrer' : 'nofollow noopener noreferrer'"
                class="clay-btn clay-btn-primary"
                @click="handleBrandRegisterClick($event, b)"
                @auxclick="handleBrandRegisterClick($event, b)"
              >官方注册 ↗</a>
            </div>
          </div>

          <div class="rb-row-radar">
            <HexRadarChart
              :dimensions="b.radar"
              :brand-name="b.name"
              :accent-color="b.tier === 'S' ? 'terracotta' : b.tier === 'A' ? 'mint' : 'lavender'"
            />
          </div>
        </article>
      </div>
    </template>
  </div>
</template>

<style scoped>
.rb-v2 { padding: 10px 0 36px; display: grid; gap: 22px; }
.rb-hero { padding: 34px 36px; border-radius: 34px; background: radial-gradient(420px 260px at 94% 12%, rgba(220, 216, 234, 0.45), transparent 70%), linear-gradient(155deg, #fff, #faf6ef); box-shadow: var(--shadow-clay-md); }
.rb-hero-top { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.rb-hero h1 { margin: 0 0 10px; font-size: clamp(1.65rem, 2.8vw, 2.35rem); font-weight: 900; color: #37342f; line-height: 1.28; }
.rb-desc { margin: 0 0 12px; color: #5c574f; line-height: 1.72; }
.rb-basis { padding: 10px 14px; border-radius: 14px; background: rgba(247, 245, 240, 0.9); font-size: 0.86rem; color: #6e6961; }

.rb-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.rb-tab { padding: 8px 14px; border-radius: 999px; background: #fff; color: #5c574f; text-decoration: none; font-size: 0.85rem; font-weight: 700; box-shadow: var(--shadow-clay-sm); }
.rb-tab.active { background: linear-gradient(145deg, #c7a98a, #a98b6c); color: #fff; }

.rb-filters { display: flex; flex-wrap: wrap; gap: 10px; padding: 14px 16px; border-radius: 22px; align-items: center; }
.rb-search, .rb-select { border: none; border-radius: 999px; padding: 9px 15px; background: #fff; color: #37342f; font-size: 0.86rem; box-shadow: inset 0 1px 4px rgba(125, 104, 82, 0.12); }
.rb-search { flex: 1; min-width: 210px; }
.rb-reset { border: none; cursor: pointer; padding: 8px 14px; border-radius: 999px; background: #efe4d6; color: #7d471d; font-weight: 700; font-size: 0.82rem; }
.rb-empty { padding: 36px; text-align: center; }

.rb-runners { display: grid; gap: 16px; }
.rb-runner { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(260px, 320px); gap: 24px; align-items: center; padding: 24px; border-radius: 28px; min-width: 0; }
.rb-r-left { min-width: 0; }
.rb-r-head { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.rb-r-brand { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 14px; }
.rb-r-brand img { width: 54px; height: 54px; object-fit: contain; border-radius: 16px; background: #fff; padding: 6px; box-shadow: var(--shadow-clay-sm); flex-shrink: 0; }
.rb-r-brand h3 { margin: 0 0 4px; font-size: 1.3rem; font-weight: 800; }
.rb-r-brand h3 span { font-size: 0.86rem; color: #8b877f; font-weight: 600; margin-left: 6px; }
.rb-r-brand p { margin: 0; font-size: 0.9rem; color: #5c574f; line-height: 1.6; }
.rb-r-specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; font-size: 0.84rem; }
.rb-r-specs small { display: block; color: #8b877f; }
.rb-r-specs strong { color: #37342f; }
.rb-r-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.rb-r-actions .clay-btn { padding: 9px 18px; font-size: 0.86rem; }

.rb-rest { display: grid; gap: 18px; }
.rb-row { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(250px, 310px); gap: 24px; align-items: center; padding: 22px 24px; border-radius: 28px; background: rgba(252, 251, 248, 0.94); box-shadow: var(--shadow-clay-sm); min-width: 0; }
.rb-row-left { display: grid; gap: 14px; min-width: 0; }
.rb-row-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.rb-row-rank { display: flex; align-items: center; gap: 8px; }
.rb-num { font-size: 1.25rem; font-weight: 900; color: #8f7358; font-variant-numeric: tabular-nums; }
.rb-tier { font-size: 0.72rem; font-weight: 800; padding: 3px 9px; border-radius: 999px; }
.rb-tier.t-s { background: #f7dfca; color: #7d471d; }
.rb-tier.t-a { background: #e2f2e9; color: #315e49; }
.rb-tier.t-b { background: #efecf6; color: #564c78; }
.rb-row-status { font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #e2f2e9; color: #315e49; }
.rb-row-status.pending { background: #efecf6; color: #564c78; }
.rb-row-brand { display: flex; gap: 14px; align-items: flex-start; min-width: 0; }
.rb-row-brand img { width: 48px; height: 48px; object-fit: contain; border-radius: 14px; background: #fff; padding: 5px; box-shadow: var(--shadow-clay-sm); flex-shrink: 0; }
.rb-row-name strong { font-size: 1.15rem; color: #37342f; }
.rb-row-name span { font-size: 0.82rem; color: #8b877f; margin-left: 6px; }
.rb-row-brand p { margin: 4px 0 0; font-size: 0.88rem; color: #5c574f; line-height: 1.62; }
.rb-row-specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; font-size: 0.84rem; background: rgba(255, 255, 255, 0.78); padding: 12px 14px; border-radius: 18px; }
.rb-row-specs small { display: block; color: #8b877f; font-size: 0.74rem; }
.rb-row-specs strong { color: #37342f; line-height: 1.38; }
.rb-row-specs code { background: rgba(185, 155, 125, 0.16); color: #7d471d; padding: 1px 7px; border-radius: 6px; font-weight: 700; }
.rb-row-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.rb-row-actions .clay-btn { padding: 8px 18px; font-size: 0.85rem; }
.rb-row-radar { display: flex; justify-content: center; min-width: 0; }

@media (max-width: 960px) {
  .rb-runner, .rb-row { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .rb-hero { padding: 22px 18px; border-radius: 24px; }
  .rb-row { padding: 18px; border-radius: 22px; }
  .rb-r-specs, .rb-row-specs { grid-template-columns: 1fr; }
  .rb-search, .rb-select { width: 100%; }
}
</style>

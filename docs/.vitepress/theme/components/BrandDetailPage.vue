<script setup lang="ts">
import { computed } from 'vue'
import { BRANDS, getBrandBySlug, handleBrandRegisterClick } from '../../data/brands'
import HexRadarChart from './HexRadarChart.vue'
import TierBadge from './TierBadge.vue'

const props = defineProps<{ slug: string }>()
const brand = computed(() => getBrandBySlug(props.slug) ?? BRANDS[0])
const relatedBrands = computed(() => BRANDS.filter((b) => b.slug !== brand.value.slug).slice(0, 4))

// Layout mode varies legitimately by brand tier/verification status (no fake facts)
const layoutMode = computed<'champion' | 'verified' | 'audit'>(() => {
  if (brand.value.isPrimarySponsor) return 'champion'
  if (brand.value.tier === 'A') return 'verified'
  return 'audit'
})
</script>

<template>
  <div class="bd-v2" :class="`mode-${layoutMode}`">
    <!-- Hero Dossier Cover -->
    <section class="bd-cover clay-card">
      <div class="bd-cover-grid">
        <div class="bd-cover-main">
          <div class="bd-badges">
            <TierBadge :tier="brand.tier" :rank="brand.rank" />
            <span v-if="brand.isPrimarySponsor" class="clay-pill clay-pill-orange">商业推广 · 唯一主推</span>
            <span class="clay-pill" :class="brand.tier === 'B' ? 'clay-pill-lavender' : 'clay-pill-mint'">
              {{ brand.verificationStatus }}
            </span>
          </div>
          <div class="bd-brand-row">
            <div class="bd-logo-lg"><img :src="brand.logo" :alt="`${brand.name} Logo`" /></div>
            <div>
              <h1>{{ brand.name }}（{{ brand.englishName }}）</h1>
              <span class="bd-sub">2027 品牌独立评测档案 · 核验日期 {{ brand.verifiedDate }}</span>
            </div>
          </div>
          <p class="bd-summary">{{ brand.summary }}</p>
          <div class="bd-actions">
            <a
              :href="brand.registerUrl"
              target="_blank"
              :rel="brand.isPrimarySponsor ? 'sponsored noopener noreferrer' : 'nofollow noopener noreferrer'"
              class="clay-btn"
              :class="brand.isPrimarySponsor ? 'clay-btn-orange' : 'clay-btn-primary'"
              @click="handleBrandRegisterClick($event, brand)"
              @auxclick="handleBrandRegisterClick($event, brand)"
            >
              前往{{ brand.name }}官方注册 ↗
            </a>
            <a href="/ranking/" class="clay-btn clay-btn-secondary">返回排行榜</a>
          </div>
        </div>

        <div class="bd-cover-radar">
          <HexRadarChart
            :dimensions="brand.radar"
            :brand-name="brand.name"
            :accent-color="brand.tier === 'S' ? 'terracotta' : brand.tier === 'A' ? 'mint' : 'lavender'"
          />
        </div>
      </div>

      <div v-if="brand.disclosure" class="bd-disclosure">{{ brand.disclosure }}</div>
    </section>

    <!-- Audit status callout for B-tier brands first -->
    <section v-if="layoutMode === 'audit'" class="bd-audit-banner">
      <strong>资料核验边界提醒：</strong>{{ brand.name }} 目前仅核对到基础价格、优惠码与线路定位说明。暂缺的具体月度 GB 配额、倍率与设备上限均已在雷达图中保留「待核验」，请以官方结算页回显为准。
    </section>

    <!-- Pricing Band -->
    <section class="bd-pricing-band">
      <h2>套餐价格与条件说明</h2>
      <div class="bd-plans-row">
        <div v-for="p in brand.plans" :key="p.name" class="bd-plan-item">
          <span class="bd-plan-cycle">{{ p.cycle }}</span>
          <strong>{{ p.name }}</strong>
          <div class="bd-plan-price">{{ p.priceLabel }}</div>
          <p>流量：{{ p.trafficLabel }}</p>
          <p v-if="p.condition">条件：{{ p.condition }}</p>
          <p v-if="p.note">{{ p.note }}</p>
        </div>
      </div>
      <p class="bd-coupon-line">优惠码：<code>{{ brand.couponCode }}</code> — {{ brand.couponNote }}</p>
    </section>

    <!-- Fact Sheet Ledger -->
    <section class="bd-facts">
      <h2>核心资料对照</h2>
      <div class="bd-facts-grid">
        <div><small>线路资料</small><strong>{{ brand.lineInfo }}</strong></div>
        <div><small>倍率说明</small><strong>{{ brand.multiplierInfo }}</strong></div>
        <div><small>设备限制</small><strong>{{ brand.deviceLimit }}</strong></div>
        <div><small>年付方案</small><strong>{{ brand.annualPlanLabel }}</strong></div>
        <div><small>一次性流量包</small><strong>{{ brand.oneTimePlanLabel }}</strong></div>
        <div><small>节点地区</small><strong>{{ brand.regions.join('、') }}</strong></div>
      </div>
    </section>

    <!-- Pros & Cautions Split -->
    <section class="bd-pc-split">
      <div class="bd-pc-pros">
        <h2>优势说明</h2>
        <ul><li v-for="p in brand.pros" :key="p">{{ p }}</li></ul>
      </div>
      <div class="bd-pc-cons">
        <h2>注意事项</h2>
        <ul><li v-for="c in brand.cautions" :key="c">{{ c }}</li></ul>
      </div>
    </section>

    <!-- Clients & Fit -->
    <section class="bd-compat">
      <h2>客户端兼容与适合人群</h2>
      <div class="bd-chip-wrap">
        <span v-for="c in brand.clients" :key="c" class="clay-pill">{{ c }}</span>
      </div>
      <p><strong>AI 与流媒体提示：</strong>{{ brand.aiStreamingNote }}</p>
      <p><strong>适合人群：</strong>{{ brand.fitFor.join('、') }}</p>
    </section>

    <!-- Related Brands -->
    <section class="bd-related">
      <h2>继续对比其他品牌</h2>
      <div class="bd-rel-strip">
        <a v-for="r in relatedBrands" :key="r.slug" :href="`/brands/${r.slug}/`" class="bd-rel-link">
          <img :src="r.logo" :alt="r.name" loading="lazy" />
          <div><strong>#{{ r.rank }} {{ r.name }}</strong><small>{{ r.monthlyPriceLabel }}</small></div>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bd-v2 { display: grid; gap: 30px; padding: 8px 0 24px; }
.bd-cover { padding: 30px; border-radius: 34px; }
.mode-champion .bd-cover { background: radial-gradient(420px 260px at 92% 8%, rgba(232, 181, 138, 0.24), transparent 72%), linear-gradient(155deg, #fff, #fcf7f0); }
.mode-verified .bd-cover { background: radial-gradient(420px 260px at 92% 8%, rgba(185, 217, 201, 0.22), transparent 72%), linear-gradient(155deg, #fff, #fbfcf9); }
.mode-audit .bd-cover { background: radial-gradient(420px 260px at 92% 8%, rgba(220, 216, 234, 0.28), transparent 72%), linear-gradient(155deg, #fff, #faf9fc); }
.bd-cover-grid { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 28px; align-items: center; }
.bd-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.bd-brand-row { display: flex; align-items: center; gap: 16px; margin-bottom: 12px; }
.bd-logo-lg { width: 84px; height: 84px; border-radius: 26px; background: #fff; padding: 10px; box-shadow: var(--shadow-clay-sm); flex-shrink: 0; }
.bd-logo-lg img { width: 100%; height: 100%; object-fit: contain; border-radius: 16px; }
.bd-brand-row h1 { margin: 0; font-size: clamp(1.5rem, 2.6vw, 2.1rem); font-weight: 900; border: none; padding: 0; }
.bd-sub { font-size: 0.84rem; color: #8b877f; font-weight: 600; }
.bd-summary { margin: 0 0 20px; color: #5c574f; line-height: 1.75; }
.bd-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.bd-disclosure { margin-top: 18px; padding: 10px 14px; border-radius: 14px; background: rgba(232, 181, 138, 0.16); color: #7d471d; font-size: 0.82rem; }
.bd-audit-banner { padding: 14px 18px; border-radius: 18px; background: rgba(220, 216, 234, 0.34); color: #4a416b; font-size: 0.9rem; line-height: 1.68; }

.bd-v2 h2 { margin: 0 0 14px; font-size: 1.32rem; font-weight: 800; border: none; padding: 0; }
.bd-plans-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
.bd-plan-item { padding: 20px; border-radius: 22px; background: rgba(255, 255, 255, 0.88); box-shadow: var(--shadow-clay-sm); }
.bd-plan-cycle { font-size: 0.72rem; font-weight: 800; color: #8f7358; }
.bd-plan-item strong { display: block; font-size: 1.06rem; margin: 4px 0; color: #37342f; }
.bd-plan-price { font-size: 1.32rem; font-weight: 900; color: #8f7358; margin-bottom: 6px; }
.bd-plan-item p { margin: 3px 0; font-size: 0.86rem; color: #5c574f; }
.bd-coupon-line { margin: 14px 0 0; font-size: 0.9rem; color: #5c574f; }

.bd-facts-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 32px; border-top: 1px solid rgba(185, 155, 125, 0.2); }
.bd-facts-grid > div { padding: 14px 0; border-bottom: 1px solid rgba(185, 155, 125, 0.14); }
.bd-facts-grid small { display: block; font-size: 0.76rem; color: #8b877f; margin-bottom: 2px; }
.bd-facts-grid strong { color: #37342f; font-size: 0.94rem; }

.bd-pc-split { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
.bd-pc-pros { padding: 22px; border-radius: 24px; background: rgba(185, 217, 201, 0.22); }
.bd-pc-cons { padding: 22px; border-radius: 24px; background: rgba(220, 216, 234, 0.28); }
.bd-pc-pros ul, .bd-pc-cons ul { margin: 0; padding-left: 18px; line-height: 1.8; color: #5c574f; }

.bd-chip-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.bd-rel-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.bd-rel-link { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 18px; background: rgba(255, 255, 255, 0.86); text-decoration: none; color: #37342f; box-shadow: var(--shadow-clay-sm); }
.bd-rel-link img { width: 38px; height: 38px; object-fit: contain; border-radius: 10px; background: #fff; padding: 4px; }
.bd-rel-link small { display: block; color: #8b877f; font-size: 0.76rem; }

@media (max-width: 900px) {
  .bd-cover-grid, .bd-pc-split { grid-template-columns: 1fr; }
  .bd-rel-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .bd-cover { padding: 20px; border-radius: 24px; }
  .bd-brand-row { flex-direction: column; align-items: flex-start; }
  .bd-facts-grid, .bd-rel-strip { grid-template-columns: 1fr; }
}
</style>

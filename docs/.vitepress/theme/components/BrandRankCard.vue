<script setup lang="ts">
import { handleBrandRegisterClick, type BrandRecord } from '../../data/brands'
import HexRadarChart from './HexRadarChart.vue'
import TierBadge from './TierBadge.vue'

defineProps<{
  brand: BrandRecord
  displayRank: number
}>()
</script>

<template>
  <article class="rank-card clay-card clay-card-hover" :class="{ 'rank-card-sponsor': brand.isPrimarySponsor }">
    <div class="rank-card-header">
      <div class="rank-identity">
        <div class="rank-logo-wrap">
          <img :src="brand.logo" :alt="`${brand.name} Logo`" loading="lazy" />
        </div>
        <div class="rank-title-box">
          <div class="rank-meta-top">
            <TierBadge :tier="brand.tier" :rank="displayRank" />
            <span v-if="brand.isPrimarySponsor" class="clay-pill clay-pill-orange">商业推广 · 唯一主推</span>
            <span v-else class="clay-pill" :class="brand.tier === 'A' ? 'clay-pill-mint' : 'clay-pill-lavender'">
              {{ brand.verificationStatus }}
            </span>
          </div>
          <h3 class="rank-brand-name">
            {{ brand.name }} <span class="rank-brand-en">{{ brand.englishName }}</span>
          </h3>
          <p class="rank-brand-summary">{{ brand.summary }}</p>
        </div>
      </div>

      <div class="rank-verified-date">
        <span>核验日期</span>
        <strong>{{ brand.verifiedDate }}</strong>
      </div>
    </div>

    <div class="rank-card-body">
      <div class="rank-details">
        <div class="rank-spec-grid">
          <div class="spec-item"><span class="spec-label">月付参考</span><strong class="spec-val">{{ brand.monthlyPriceLabel }}</strong></div>
          <div class="spec-item"><span class="spec-label">折算/优惠参考</span><strong class="spec-val">{{ brand.effectiveRefLabel }}</strong></div>
          <div class="spec-item"><span class="spec-label">流量配置</span><strong class="spec-val">{{ brand.trafficLabel }}</strong></div>
          <div class="spec-item"><span class="spec-label">优惠码</span><strong class="spec-val"><code>{{ brand.couponCode }}</code></strong></div>
        </div>

        <div class="rank-line-row"><span class="spec-label">线路资料：</span><span>{{ brand.lineInfo }}</span></div>

        <div class="rank-clients-row">
          <span class="spec-label">客户端参考：</span>
          <div class="client-chips">
            <span v-for="c in brand.clients.slice(0, 6)" :key="c" class="mini-chip">{{ c }}</span>
          </div>
        </div>

        <div class="rank-pros-cons">
          <div class="pc-col pc-pros">
            <h4>优势说明</h4>
            <ul><li v-for="p in brand.pros" :key="p">{{ p }}</li></ul>
          </div>
          <div class="pc-col pc-cons">
            <h4>注意事项</h4>
            <ul><li v-for="c in brand.cautions" :key="c">{{ c }}</li></ul>
          </div>
        </div>

        <div class="rank-actions">
          <a
            :href="brand.registerUrl"
            target="_blank"
            :rel="brand.isPrimarySponsor ? 'sponsored noopener noreferrer' : 'nofollow noopener noreferrer'"
            class="clay-btn"
            :class="brand.isPrimarySponsor ? 'clay-btn-orange' : 'clay-btn-primary'"
            @click="handleBrandRegisterClick($event, brand)"
            @auxclick="handleBrandRegisterClick($event, brand)"
          >
            官方注册入口 ↗
          </a>
          <a :href="`/brands/${brand.slug}/`" class="clay-btn clay-btn-secondary">查看详细档案</a>
        </div>
      </div>

      <div class="rank-radar-col">
        <HexRadarChart
          :dimensions="brand.radar"
          :brand-name="brand.name"
          :accent-color="brand.tier === 'S' ? 'terracotta' : brand.tier === 'A' ? 'mint' : 'lavender'"
        />
      </div>
    </div>

    <div v-if="brand.disclosure" class="rank-disclosure-bar">{{ brand.disclosure }}</div>
  </article>
</template>

<style scoped>
.rank-card { padding: 24px; border-radius: 30px; }
.rank-card-sponsor { background: radial-gradient(420px 260px at 92% 10%, rgba(232, 181, 138, 0.18), transparent 72%), linear-gradient(155deg, #ffffff 0%, #fcf8f2 100%); }
.rank-card-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 18px; }
.rank-identity { display: flex; gap: 16px; align-items: flex-start; flex: 1; min-width: 260px; }
.rank-logo-wrap { width: 64px; height: 64px; border-radius: 20px; background: #ffffff; padding: 7px; flex-shrink: 0; box-shadow: var(--shadow-clay-sm); display: flex; align-items: center; justify-content: center; }
.rank-logo-wrap img { width: 100%; height: 100%; object-fit: contain; border-radius: 14px; }
.rank-meta-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px; }
.rank-brand-name { margin: 0; font-size: 1.4rem; font-weight: 800; color: #37342f; }
.rank-brand-en { font-size: 0.92rem; font-weight: 600; color: #8b877f; margin-left: 6px; }
.rank-brand-summary { margin: 6px 0 0; font-size: 0.94rem; line-height: 1.66; color: #5c574f; }
.rank-verified-date { text-align: right; font-size: 0.78rem; color: #8b877f; background: rgba(247, 245, 240, 0.9); padding: 8px 14px; border-radius: 16px; }
.rank-verified-date strong { display: block; color: #37342f; font-size: 0.85rem; }
.rank-card-body { display: grid; grid-template-columns: 1.45fr 1fr; gap: 24px; align-items: center; }
.rank-spec-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.spec-item { background: #fcfbf8; border-radius: 18px; padding: 12px 14px; box-shadow: var(--shadow-clay-sm); }
.spec-label { display: block; font-size: 0.76rem; color: #8b877f; margin-bottom: 2px; font-weight: 600; }
.spec-val { font-size: 0.92rem; color: #37342f; font-weight: 700; line-height: 1.4; }
.spec-val code { background: rgba(185, 155, 125, 0.18); color: #7d471d; padding: 2px 8px; border-radius: 8px; font-size: 0.86rem; }
.rank-line-row, .rank-clients-row { font-size: 0.88rem; color: #5c574f; margin-bottom: 10px; }
.rank-line-row .spec-label, .rank-clients-row .spec-label { display: inline; margin-right: 4px; }
.client-chips { display: inline-flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
.mini-chip { font-size: 0.76rem; padding: 3px 9px; border-radius: 999px; background: #f2eee8; color: #5c574f; font-weight: 600; }
.rank-pros-cons { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0 18px; }
.pc-col { border-radius: 18px; padding: 12px 14px; font-size: 0.84rem; line-height: 1.6; }
.pc-pros { background: rgba(185, 217, 201, 0.22); }
.pc-cons { background: rgba(220, 216, 234, 0.28); }
.pc-col h4 { margin: 0 0 6px; font-size: 0.84rem; font-weight: 800; color: #37342f; }
.pc-col ul { margin: 0; padding-left: 16px; color: #5c574f; }
.pc-col li { margin: 3px 0; }
.rank-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.rank-disclosure-bar { margin-top: 16px; padding: 10px 14px; border-radius: 14px; background: rgba(232, 181, 138, 0.16); color: #7d471d; font-size: 0.8rem; line-height: 1.55; }
@media (max-width: 940px) { .rank-card-body { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .rank-card { padding: 18px; border-radius: 24px; } .rank-spec-grid, .rank-pros-cons { grid-template-columns: 1fr; } .rank-verified-date { text-align: left; } }
</style>

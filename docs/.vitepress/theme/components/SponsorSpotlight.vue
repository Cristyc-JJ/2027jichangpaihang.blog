<script setup lang="ts">
import { BRANDS, handleBrandRegisterClick } from '../../data/brands'
import HexRadarChart from './HexRadarChart.vue'
import TierBadge from './TierBadge.vue'

const edge = BRANDS[0]
</script>

<template>
  <section class="sponsor-box clay-card">
    <div class="sponsor-top-bar">
      <div class="sponsor-disclosure">
        <span class="clay-pill clay-pill-orange">商业推广 · 唯一主推品牌</span>
        <span class="sponsor-disc-text">含联盟注册链接，客观评分不因合作加权</span>
      </div>
      <span class="sponsor-date">资料核验：{{ edge.verifiedDate }}</span>
    </div>

    <div class="sponsor-grid">
      <div class="sponsor-main">
        <div class="sponsor-brand-head">
          <div class="sponsor-logo-shell">
            <img :src="edge.logo" :alt="`${edge.name} Logo`" loading="lazy" />
          </div>
          <div>
            <div class="sponsor-badges">
              <TierBadge :tier="edge.tier" :rank="1" />
              <span class="clay-pill clay-pill-mint">IPLC 专线 · 1x 倍率 · 不限设备</span>
            </div>
            <h3 class="sponsor-name">
              {{ edge.name }} <span class="sponsor-en">{{ edge.englishName }}</span>
            </h3>
          </div>
        </div>

        <p class="sponsor-summary">{{ edge.summary }}</p>

        <div class="sponsor-price-grid">
          <div class="price-tile">
            <span class="price-tile-label">限时体验月付（实际单月价）</span>
            <strong class="price-tile-val">¥15<span>/月</span></strong>
            <p class="price-tile-note">适合新手先做短周期自测，降低试错成本</p>
          </div>
          <div class="price-tile price-tile-accent">
            <span class="price-tile-label">年付体验折算参考（非实际月付）</span>
            <strong class="price-tile-val">约 ¥5.9<span>/月</span></strong>
            <p class="price-tile-note">45GB/月 · 需满足年付周期并使用优惠码 <code>{{ edge.couponCode }}</code></p>
          </div>
        </div>

        <div class="sponsor-notes">
          <p><strong>优惠条件提醒：</strong>5.9 元/月是满足年付及优惠条件后的折算参考，并非单独月付套餐价格。下单前请以官方结算页金额与流量配额为准。</p>
          <p><strong>适合人群：</strong>{{ edge.fitFor.join('、') }}</p>
        </div>

        <div class="sponsor-actions">
          <a
            :href="edge.registerUrl"
            target="_blank"
            rel="sponsored noopener noreferrer"
            class="clay-btn clay-btn-orange"
            @click="handleBrandRegisterClick($event, edge)"
            @auxclick="handleBrandRegisterClick($event, edge)"
          >
            前往边缘节点官方注册 ↗
          </a>
          <a :href="`/brands/${edge.slug}/`" class="clay-btn clay-btn-secondary">
            查看完整品牌档案
          </a>
        </div>
      </div>

      <div class="sponsor-radar">
        <HexRadarChart :dimensions="edge.radar" :brand-name="edge.name" accent-color="terracotta" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.sponsor-box { padding: 28px; border-radius: 32px; background: radial-gradient(480px 320px at 96% 8%, rgba(232, 181, 138, 0.2), transparent 70%), linear-gradient(155deg, #ffffff 0%, #fcf8f2 100%); }
.sponsor-top-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 20px; }
.sponsor-disclosure { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.sponsor-disc-text, .sponsor-date { font-size: 0.82rem; color: #8b877f; }
.sponsor-grid { display: grid; grid-template-columns: 1.45fr 1fr; gap: 28px; align-items: center; }
.sponsor-brand-head { display: flex; align-items: center; gap: 16px; margin-bottom: 14px; }
.sponsor-logo-shell { width: 68px; height: 68px; border-radius: 22px; background: #ffffff; padding: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-clay-sm); }
.sponsor-logo-shell img { width: 100%; height: 100%; object-fit: contain; border-radius: 14px; }
.sponsor-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 6px; }
.sponsor-name { margin: 0; font-size: 1.55rem; font-weight: 800; color: #37342f; }
.sponsor-en { font-size: 1rem; font-weight: 600; color: #8b877f; margin-left: 6px; }
.sponsor-summary { margin: 0 0 18px; color: #5c574f; line-height: 1.72; }
.sponsor-price-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }
.price-tile { background: #ffffff; border-radius: 20px; padding: 14px 16px; box-shadow: var(--shadow-clay-sm); }
.price-tile-accent { background: linear-gradient(155deg, #fffaf3, #f9ebd9); }
.price-tile-label { display: block; font-size: 0.78rem; font-weight: 600; color: #8b877f; margin-bottom: 4px; }
.price-tile-val { display: block; font-size: 1.55rem; font-weight: 800; color: #37342f; line-height: 1.2; }
.price-tile-val span { font-size: 0.9rem; font-weight: 600; color: #8b877f; margin-left: 3px; }
.price-tile-note { margin: 6px 0 0; font-size: 0.8rem; color: #6b655c; line-height: 1.5; }
.price-tile-note code { background: rgba(185, 155, 125, 0.16); padding: 1px 6px; border-radius: 6px; font-weight: 700; color: #7d471d; }
.sponsor-notes { background: rgba(247, 245, 240, 0.78); border-radius: 18px; padding: 12px 16px; font-size: 0.86rem; color: #5c574f; line-height: 1.65; margin-bottom: 18px; }
.sponsor-notes p { margin: 4px 0; }
.sponsor-actions { display: flex; flex-wrap: wrap; gap: 12px; }
@media (max-width: 900px) { .sponsor-grid { grid-template-columns: 1fr; } .sponsor-box { padding: 20px; border-radius: 26px; } }
@media (max-width: 560px) { .sponsor-price-grid { grid-template-columns: 1fr; } .sponsor-brand-head { align-items: flex-start; } }
</style>

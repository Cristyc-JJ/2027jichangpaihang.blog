<script setup lang="ts">
import { computed, ref } from 'vue'
import { CLIENTS } from '../../data/clients'

const platforms = ['全部', 'Windows', 'macOS', 'iOS', 'Android', 'Linux']
const activePlatform = ref('全部')
const filtered = computed(() =>
  activePlatform.value === '全部'
    ? CLIENTS
    : CLIENTS.filter((c) => c.platforms.some((p) => p.includes(activePlatform.value)))
)
</script>

<template>
  <div class="dir-wrap">
    <div class="filter-bar">
      <button v-for="p in platforms" :key="p" type="button" class="filter-pill" :class="{ active: activePlatform === p }" @click="activePlatform = p">{{ p }}</button>
    </div>

    <div class="client-grid">
      <article v-for="c in filtered" :key="c.id" class="client-card clay-card clay-card-hover">
        <div class="client-head">
          <div class="client-logo"><img :src="c.logo" :alt="`${c.name} Logo`" loading="lazy" /></div>
          <div><h3>{{ c.name }}</h3><span class="client-sub">{{ c.subtitle }}</span></div>
        </div>
        <p class="client-desc">{{ c.summary }}</p>
        <div class="client-tags">
          <span v-for="pf in c.platforms" :key="pf" class="pf-chip">{{ pf }}</span>
          <span class="pf-chip core-chip">{{ c.license }}</span>
        </div>
        <div class="client-meta"><strong>内核：</strong>{{ c.core }}<br /><strong>适合：</strong>{{ c.recommendedFor }}</div>
        <div class="client-actions">
          <a :href="c.downloadUrl" target="_blank" rel="noopener noreferrer" class="clay-btn clay-btn-primary">官方下载入口 ↗</a>
          <a :href="c.guideUrl" class="clay-btn clay-btn-secondary">配置教程</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.filter-bar { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 24px; }
.filter-pill { border: none; cursor: pointer; padding: 8px 16px; border-radius: 999px; background: #ffffff; color: #5c574f; font-weight: 700; font-size: 0.86rem; box-shadow: var(--shadow-clay-sm); }
.filter-pill.active { background: linear-gradient(145deg, #c7a98a, #a98b6c); color: #ffffff; }
.client-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.client-card { padding: 22px; display: flex; flex-direction: column; gap: 12px; }
.client-head { display: flex; align-items: center; gap: 14px; }
.client-logo { width: 56px; height: 56px; border-radius: 18px; background: #fff; padding: 6px; box-shadow: var(--shadow-clay-sm); flex-shrink: 0; }
.client-logo img { width: 100%; height: 100%; object-fit: contain; border-radius: 12px; }
.client-head h3 { margin: 0; font-size: 1.15rem; font-weight: 800; }
.client-sub { font-size: 0.82rem; color: #8b877f; }
.client-desc { margin: 0; font-size: 0.9rem; line-height: 1.66; color: #5c574f; }
.client-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.pf-chip { font-size: 0.74rem; padding: 3px 9px; border-radius: 999px; background: #f1ede6; color: #5c574f; font-weight: 600; }
.core-chip { background: rgba(185, 217, 201, 0.34); color: #36644f; }
.client-meta { font-size: 0.84rem; color: #6b655c; line-height: 1.6; flex: 1; }
.client-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.client-actions .clay-btn { padding: 9px 16px; font-size: 0.86rem; }
@media (max-width: 780px) { .client-grid { grid-template-columns: 1fr; } }
</style>

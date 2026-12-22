<script setup lang="ts">
import { computed, ref } from 'vue'
import { FAQ_CATEGORIES, FAQ_ENTRIES } from '../../data/faqs'

const activeCat = ref<string>('全部')
const query = ref('')
const filtered = computed(() => {
  const kw = query.value.trim().toLowerCase()
  return FAQ_ENTRIES.filter((item) => {
    const catOk = activeCat.value === '全部' || item.category === activeCat.value
    const kwOk = !kw || item.q.toLowerCase().includes(kw) || item.a.toLowerCase().includes(kw)
    return catOk && kwOk
  })
})
</script>

<template>
  <div class="faq-center">
    <div class="faq-toolbar clay-card">
      <div class="faq-cats">
        <button type="button" class="faq-cat-pill" :class="{ active: activeCat === '全部' }" @click="activeCat = '全部'">全部 ({{ FAQ_ENTRIES.length }})</button>
        <button v-for="cat in FAQ_CATEGORIES" :key="cat" type="button" class="faq-cat-pill" :class="{ active: activeCat === cat }" @click="activeCat = cat">{{ cat }}</button>
      </div>
      <input v-model="query" type="search" placeholder="搜索问题关键词（如：年付、倍率、Clash、优惠码）" class="faq-search-input" aria-label="搜索 FAQ" />
    </div>

    <div class="faq-count">当前匹配：<strong>{{ filtered.length }}</strong> 条问答</div>

    <div class="faq-list">
      <details v-for="item in filtered" :key="item.q" class="faq-item clay-card-soft">
        <summary>
          <span class="faq-tag">{{ item.category }}</span>
          <span class="faq-q">{{ item.q }}</span>
        </summary>
        <div class="faq-a">{{ item.a }}</div>
      </details>
    </div>
  </div>
</template>

<style scoped>
.faq-toolbar { padding: 20px; border-radius: 26px; display: grid; gap: 14px; margin: 16px 0 18px; }
.faq-cats { display: flex; flex-wrap: wrap; gap: 8px; }
.faq-cat-pill { border: none; cursor: pointer; padding: 7px 13px; border-radius: 999px; background: #f5f1ea; color: #5c574f; font-weight: 700; font-size: 0.82rem; }
.faq-cat-pill.active { background: linear-gradient(145deg, #c7a98a, #a98b6c); color: #fff; }
.faq-search-input { width: 100%; border: none; padding: 12px 18px; border-radius: 999px; background: #fcfbf8; color: #37342f; font-size: 0.94rem; box-shadow: inset 0 2px 6px rgba(125, 104, 82, 0.12); }
.faq-count { font-size: 0.88rem; color: #8b877f; margin-bottom: 14px; }
.faq-list { display: grid; gap: 12px; }
.faq-item { padding: 14px 18px; border-radius: 20px; }
.faq-item summary { cursor: pointer; list-style: none; display: flex; align-items: center; gap: 10px; font-weight: 700; color: #37342f; }
.faq-item summary::-webkit-details-marker { display: none; }
.faq-tag { font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: rgba(220, 216, 234, 0.55); color: #5b527e; white-space: nowrap; }
.faq-q { font-size: 0.96rem; line-height: 1.5; }
.faq-a { margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(185, 155, 125, 0.14); color: #5c574f; font-size: 0.92rem; line-height: 1.72; }
</style>

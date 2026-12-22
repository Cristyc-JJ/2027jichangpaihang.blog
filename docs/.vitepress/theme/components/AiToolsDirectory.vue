<script setup lang="ts">
import { computed, ref } from 'vue'
import { AI_TOOLS, AI_TOOL_CATEGORIES } from '../../data/ai-tools'

const activeCat = ref<(typeof AI_TOOL_CATEGORIES)[number]>('全部')
const keyword = ref('')
const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return AI_TOOLS.filter((t) => {
    const catOk = activeCat.value === '全部' || t.category === activeCat.value
    const kwOk = !kw || t.name.toLowerCase().includes(kw) || t.summary.toLowerCase().includes(kw)
    return catOk && kwOk
  })
})
</script>

<template>
  <div class="ai-dir">
    <div class="ai-controls">
      <div class="ai-cats">
        <button v-for="cat in AI_TOOL_CATEGORIES" :key="cat" type="button" class="cat-btn" :class="{ active: activeCat === cat }" @click="activeCat = cat">{{ cat }}</button>
      </div>
      <input v-model="keyword" type="search" placeholder="搜索 AI 工具名称..." class="ai-search" aria-label="搜索 AI 工具" />
    </div>

    <div class="ai-grid">
      <article v-for="t in filtered" :key="t.id" class="ai-card clay-card clay-card-hover">
        <div class="ai-head">
          <div class="ai-logo"><img :src="t.logo" :alt="`${t.name} Logo`" loading="lazy" /></div>
          <div><h3>{{ t.name }}</h3><span class="ai-cat-tag">{{ t.category }}</span></div>
        </div>
        <p class="ai-desc">{{ t.summary }}</p>
        <p class="ai-tip"><strong>网络提示：</strong>{{ t.networkTip }}</p>
        <a :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="ai-link">访问官网 ↗</a>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ai-controls { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin: 18px 0 24px; }
.ai-cats { display: flex; flex-wrap: wrap; gap: 8px; }
.cat-btn { border: none; cursor: pointer; padding: 8px 14px; border-radius: 999px; background: #ffffff; color: #5c574f; font-weight: 700; font-size: 0.84rem; box-shadow: var(--shadow-clay-sm); }
.cat-btn.active { background: linear-gradient(145deg, #b8b0d4, #9084bd); color: #ffffff; }
.ai-search { border: none; padding: 10px 16px; border-radius: 999px; background: #ffffff; color: #37342f; min-width: 220px; box-shadow: inset 0 2px 5px rgba(125, 104, 82, 0.12); }
.ai-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.ai-card { padding: 18px; display: flex; flex-direction: column; gap: 10px; }
.ai-head { display: flex; align-items: center; gap: 12px; }
.ai-logo { width: 46px; height: 46px; border-radius: 14px; background: #ffffff; padding: 7px; box-shadow: var(--shadow-clay-sm); flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
.ai-logo img { width: 100%; height: 100%; object-fit: contain; }
.ai-head h3 { margin: 0; font-size: 1.02rem; font-weight: 800; }
.ai-cat-tag { font-size: 0.72rem; color: #6f6594; font-weight: 600; }
.ai-desc { margin: 0; font-size: 0.86rem; line-height: 1.6; color: #5c574f; }
.ai-tip { margin: 0; font-size: 0.8rem; line-height: 1.55; color: #6b655c; background: rgba(247, 245, 240, 0.85); padding: 8px 10px; border-radius: 12px; flex: 1; }
.ai-link { font-size: 0.84rem; font-weight: 700; color: #8f7358; text-decoration: none; }
@media (max-width: 980px) { .ai-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 600px) { .ai-grid { grid-template-columns: 1fr; } .ai-search { width: 100%; } }
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RADAR_DIMENSION_META, type RadarDimension } from '../../data/brands'

const props = withDefaults(
  defineProps<{
    dimensions: RadarDimension[]
    brandName: string
    size?: number
    compact?: boolean
    accentColor?: 'lavender' | 'terracotta' | 'mint'
  }>(),
  {
    size: 280,
    compact: false,
    accentColor: 'lavender'
  }
)

const activeIndex = ref<number | null>(null)
const cx = 180
const cy = 175
const maxR = 104

function angleAt(i: number) {
  return ((Math.PI * 2) / 6) * i - Math.PI / 2
}

function pointAt(i: number, radius: number) {
  const a = angleAt(i)
  return { x: cx + Math.cos(a) * radius, y: cy + Math.sin(a) * radius }
}

function polygonPoints(radii: number[]) {
  return radii
    .map((r, i) => {
      const p = pointAt(i, r)
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ')
}

function radiusForScore(score: number | null) {
  if (typeof score === 'number') {
    // Soft balanced radial scale so 80–96 sits gracefully between mid & outer rings
    const clamped = Math.max(80, Math.min(96, score))
    return maxR * (0.68 + ((clamped - 80) / 16) * 0.28)
  }
  // 待核验维度不伪造分数，停留在中心球外侧的柔和内圈虚线位置，避免图表塌陷
  return maxR * 0.56
}

const gridRings = [1, 0.78, 0.56].map((ratio) => polygonPoints(Array(6).fill(maxR * ratio)))

const dataPolygon = computed(() =>
  polygonPoints(props.dimensions.map((d) => radiusForScore(d.score)))
)

const verifiedCount = computed(() => props.dimensions.filter((d) => typeof d.score === 'number').length)

const avgVerified = computed(() => {
  const list = props.dimensions.filter((d) => typeof d.score === 'number')
  if (!list.length) return null
  return Math.round(list.reduce((s, d) => s + (d.score as number), 0) / list.length)
})

const palette = computed(() => {
  if (props.accentColor === 'terracotta') {
    return { fill: 'rgba(232, 181, 138, 0.34)', stroke: '#B9875B', dot: '#C79263', orb1: '#F7DFC9', orb2: '#C79C77' }
  }
  if (props.accentColor === 'mint') {
    return { fill: 'rgba(185, 217, 201, 0.38)', stroke: '#5C967A', dot: '#5C967A', orb1: '#E0F3E8', orb2: '#7AB196' }
  }
  return { fill: 'rgba(195, 186, 224, 0.36)', stroke: '#8779B5', dot: '#8779B5', orb1: '#EEEBF8', orb2: '#9E91C7' }
})

const labelPoints = computed(() =>
  props.dimensions.map((d, i) => {
    const p = pointAt(i, maxR + 30)
    const a = angleAt(i)
    const anchor = Math.abs(Math.cos(a)) < 0.25 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end'
    return { d, i, x: p.x, y: p.y, anchor }
  })
)

const dataPoints = computed(() =>
  props.dimensions.map((d, i) => {
    const r = radiusForScore(d.score)
    const p = pointAt(i, r)
    return { d, i, x: p.x, y: p.y, verified: typeof d.score === 'number' }
  })
)

const activeDim = computed(() => (activeIndex.value !== null ? props.dimensions[activeIndex.value] : null))
const activeCriteria = computed(() => (activeDim.value ? RADAR_DIMENSION_META[activeDim.value.key].criteria : ''))
const orbGradId = computed(() => `orb-${props.brandName.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '')}-${props.accentColor}`)
</script>

<template>
  <div class="radar-wrap" :class="{ 'radar-compact': compact }">
    <svg
      viewBox="0 0 360 350"
      class="radar-svg"
      role="img"
      :aria-label="`${brandName}六维评价雷达图，已核验 ${verifiedCount} 项`"
    >
      <defs>
        <radialGradient :id="orbGradId" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="55%" :stop-color="palette.orb1" />
          <stop offset="100%" :stop-color="palette.orb2" />
        </radialGradient>
        <filter :id="`${orbGradId}-shadow`" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" :flood-color="palette.stroke" flood-opacity="0.22" />
        </filter>
      </defs>

      <polygon
        v-for="(pts, idx) in gridRings"
        :key="idx"
        :points="pts"
        class="radar-grid-ring"
        :class="{ 'radar-grid-outer': idx === 0 }"
      />

      <line
        v-for="(_, i) in 6"
        :key="`axis-${i}`"
        :x1="cx"
        :y1="cy"
        :x2="pointAt(i, maxR).x"
        :y2="pointAt(i, maxR).y"
        class="radar-axis"
      />

      <polygon
        :points="dataPolygon"
        :fill="palette.fill"
        :stroke="palette.stroke"
        stroke-width="2.2"
        stroke-linejoin="round"
        class="radar-area"
      />

      <circle
        :cx="cx"
        :cy="cy"
        r="34"
        :fill="`url(#${orbGradId})`"
        :filter="`url(#${orbGradId}-shadow)`"
      />
      <text :x="cx" :y="cy - 3" text-anchor="middle" class="radar-center-val">
        {{ avgVerified !== null ? avgVerified : '待核验' }}
      </text>
      <text :x="cx" :y="cy + 15" text-anchor="middle" class="radar-center-sub">
        {{ verifiedCount === 6 ? '6维资料均值' : `${verifiedCount}/6 已核验` }}
      </text>

      <g
        v-for="pt in dataPoints"
        :key="`dot-${pt.i}`"
        class="radar-dot-group"
        @mouseenter="activeIndex = pt.i"
        @mouseleave="activeIndex = null"
        @focus="activeIndex = pt.i"
        @blur="activeIndex = null"
        tabindex="0"
        :aria-label="`${pt.d.label}: ${pt.verified ? pt.d.score + '分' : '待核验'}`"
      >
        <circle :cx="pt.x" :cy="pt.y" r="12" fill="transparent" />
        <circle
          :cx="pt.x"
          :cy="pt.y"
          :r="pt.verified ? 5.5 : 4.5"
          :fill="pt.verified ? '#FFFFFF' : '#FCFBF8'"
          :stroke="pt.verified ? palette.dot : '#A8A29A'"
          :stroke-dasharray="pt.verified ? 'none' : '2 2'"
          stroke-width="2.4"
        />
      </g>

      <g
        v-for="lp in labelPoints"
        :key="`lbl-${lp.i}`"
        class="radar-label-group"
        @mouseenter="activeIndex = lp.i"
        @mouseleave="activeIndex = null"
      >
        <text
          :x="lp.x"
          :y="lp.y - 4"
          :text-anchor="lp.anchor"
          class="radar-label-title"
          :class="{ 'is-active': activeIndex === lp.i }"
        >
          {{ lp.d.shortLabel }}
        </text>
        <text
          :x="lp.x"
          :y="lp.y + 12"
          :text-anchor="lp.anchor"
          class="radar-label-score"
          :class="{ 'is-pending': lp.d.score === null }"
        >
          {{ lp.d.score !== null ? `${lp.d.score} · ${lp.d.status}` : '待核验' }}
        </text>
      </g>
    </svg>

    <div v-if="activeDim" class="radar-tooltip">
      <div class="radar-tooltip-top">
        <strong>{{ activeDim.label }}</strong>
        <span class="radar-tooltip-badge" :class="{ pending: activeDim.score === null }">
          {{ activeDim.score !== null ? `${activeDim.score} / 100 · ${activeDim.status}` : '待核验' }}
        </span>
      </div>
      <p class="radar-tooltip-note">{{ activeDim.note }}</p>
      <p class="radar-tooltip-criteria">口径：{{ activeCriteria }}</p>
    </div>
    <p v-else-if="!compact" class="radar-hint">
      悬停或聚焦六边形顶点查看评价依据；缺少证据的维度标记「待核验」，不代表实测网速。
    </p>
  </div>
</template>

<style scoped>
.radar-wrap { display: flex; flex-direction: column; align-items: center; width: 100%; max-width: 340px; margin: 0 auto; }
.radar-compact { max-width: 260px; }
.radar-svg { width: 100%; height: auto; overflow: visible; display: block; }
.radar-grid-ring { fill: rgba(252, 251, 248, 0.55); stroke: rgba(168, 156, 142, 0.22); stroke-width: 1.2; }
.radar-grid-outer { fill: rgba(244, 240, 234, 0.42); stroke: rgba(168, 156, 142, 0.28); }
.radar-axis { stroke: rgba(168, 156, 142, 0.18); stroke-width: 1; stroke-dasharray: 3 3; }
.radar-area { transition: all 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
.radar-center-val { font-size: 17px; font-weight: 800; fill: #37342f; }
.radar-center-sub { font-size: 9.5px; font-weight: 600; fill: #6e6961; }
.radar-dot-group, .radar-label-group { cursor: pointer; outline: none; }
.radar-label-title { font-size: 11.5px; font-weight: 700; fill: #4f4b44; transition: fill 0.2s ease; }
.radar-label-title.is-active { fill: #8f7358; }
.radar-label-score { font-size: 9.5px; font-weight: 600; fill: #6d8c7a; }
.radar-label-score.is-pending { fill: #9b958c; }
.radar-tooltip { width: 100%; margin-top: 4px; padding: 10px 14px; border-radius: 16px; background: #ffffff; box-shadow: 0 10px 24px -10px rgba(125, 104, 82, 0.2); font-size: 12.5px; line-height: 1.55; color: #5c574f; }
.radar-tooltip-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; color: #37342f; }
.radar-tooltip-badge { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #e1f2e8; color: #3f7359; white-space: nowrap; }
.radar-tooltip-badge.pending { background: #f1ede6; color: #8b877f; }
.radar-tooltip-note { margin: 2px 0; }
.radar-tooltip-criteria { margin: 4px 0 0; font-size: 11.5px; color: #8b877f; }
.radar-hint { margin: 4px 0 0; text-align: center; font-size: 11.5px; line-height: 1.5; color: #8b877f; }
</style>

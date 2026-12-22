<script setup lang="ts">
defineProps<{
  tier: 'S' | 'A' | 'B'
  rank?: number
}>()
</script>

<template>
  <span class="badge-group">
    <span v-if="rank" class="rank-medal" :class="`rank-${rank <= 3 ? rank : 'other'}`">
      <span class="rank-num">#{{ rank }}</span>
    </span>
    <span class="tier-chip" :class="`tier-${tier.toLowerCase()}`">
      {{ tier }} 级
    </span>
  </span>
</template>

<style scoped>
.badge-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.rank-medal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  height: 36px;
  padding: 0 10px;
  border-radius: 14px;
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow:
    0 8px 18px -6px rgba(143, 115, 88, 0.25),
    inset 0 2px 4px rgba(255, 255, 255, 0.85),
    inset 0 -3px 6px rgba(125, 104, 82, 0.12);
}

.rank-1 {
  background: linear-gradient(145deg, #fbe2c4, #e8b58a);
  color: #5c3314;
}

.rank-2 {
  background: linear-gradient(145deg, #f1eef8, #dcd8ea);
  color: #4a416b;
}

.rank-3 {
  background: linear-gradient(145deg, #e2f3ea, #b9d9c9);
  color: #2f5b46;
}

.rank-other {
  background: linear-gradient(145deg, #ffffff, #efe9e0);
  color: #5c574f;
}

.tier-chip {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.85), 0 4px 10px -4px rgba(125, 104, 82, 0.15);
}

.tier-s {
  background: linear-gradient(145deg, #f7dfca, #ebd0b6);
  color: #7d471d;
}

.tier-a {
  background: linear-gradient(145deg, #e2f2e9, #cbe5d7);
  color: #315e49;
}

.tier-b {
  background: linear-gradient(145deg, #efecf6, #e1dced);
  color: #564c78;
}
</style>

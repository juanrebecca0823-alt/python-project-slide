<!--
  A seismogram trace draws itself: small P-wave first, then the large S/surface waves.
  No words. Final frame = whole trace drawn, the P-arrival marker shown.
-->
<script setup lang="ts">
import { useMotion } from '../setup/motion'
const { play } = useMotion()
const pts: string[] = []
for (let x = 0; x <= 600; x += 3) {
  let a = 1.2 * Math.sin(x * 0.9)
  if (x > 150) a = 9 * Math.exp(-(x - 150) / 120) * Math.sin(x * 0.55) + 2 * Math.sin(x * 1.3)
  if (x > 300) a = 34 * Math.exp(-(x - 300) / 110) * Math.sin(x * 0.32)
  pts.push(`${x},${60 - a}`)
}
const d = `M${pts.join(' L')}`
</script>

<template>
  <svg class="seis motion" :class="{ go: play }" viewBox="0 0 600 120" aria-hidden="true">
    <line x1="0" y1="60" x2="600" y2="60" stroke="#d6d2c4" stroke-width="1" />
    <path class="trace" :d="d" fill="none" stroke="#2B2B2B" stroke-width="1.6" pathLength="1" />
    <g class="pmark">
      <line x1="150" y1="8" x2="150" y2="112" stroke="#C85A32" stroke-width="2.5" stroke-dasharray="5 5" />
      <circle cx="150" cy="60" r="6" fill="#C85A32" />
    </g>
    <g class="smark">
      <line x1="300" y1="8" x2="300" y2="112" stroke="#2B6CB0" stroke-width="2" stroke-dasharray="3 6" opacity=".6" />
    </g>
  </svg>
</template>

<style scoped>
.seis { width: 100%; height: auto; }
.trace { stroke-dasharray: 1; stroke-dashoffset: 0; }
.go .trace { animation: draw 2.6s linear both; }
.go .pmark { animation: pulse .6s .62s cubic-bezier(.3,1.6,.5,1) both; transform-origin: 150px 60px; }
.go .smark { animation: fade .4s 1.3s both; }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes pulse { from { transform: scale(0); opacity: 0; } }
@keyframes fade { from { opacity: 0; } }
</style>

<!--
  VOISS-Net CNN visual pipeline: 2-min seismic waveform -> spectrogram heatmap -> 3-layer CNN -> 7-class probability bars.
  No words; final frame shows complete pipeline for exports.
-->
<script setup lang="ts">
import { useMotion } from '../setup/motion'
const { play } = useMotion()

const pts: string[] = []
for (let x = 0; x <= 180; x += 3) {
  const env = Math.exp(-((x - 95) ** 2) / 1400)
  const y = 75 - (4 + 34 * env) * Math.sin(x * 0.45)
  pts.push(`${34 + x},${y.toFixed(1)}`)
}
const waveD = `M${pts.join(' L')}`
const bars = [
  { w: 28, c: '#94A3B8' },
  { w: 96, c: '#E43D30' },
  { w: 18, c: '#CBD5E1' },
  { w: 46, c: '#3B82F6' },
  { w: 62, c: '#2B6CB0' },
  { w: 22, c: '#94A3B8' },
  { w: 14, c: '#CBD5E1' },
]
</script>

<template>
  <div class="sflow-card">
    <svg class="sflow motion" :class="{ go: play }" viewBox="0 0 1000 150" aria-hidden="true">
      <defs>
        <linearGradient id="specGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#1E3A8A" />
          <stop offset="48%" stop-color="#2B6CB0" />
          <stop offset="78%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#EF4444" />
        </linearGradient>
      </defs>

      <!-- Stage 1: Waveform -->
      <rect x="20" y="18" width="208" height="114" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2" />
      <line x1="34" y1="75" x2="214" y2="75" stroke="#CBD5E1" stroke-width="1" />
      <path class="wave" :d="waveD" fill="none" stroke="#2B6CB0" stroke-width="2.4" pathLength="1" />

      <!-- Arrow 1 -->
      <path class="arr a1" d="M242 75 L286 75 M276 66 L286 75 L276 84" fill="none" stroke="#2B6CB0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Stage 2: Spectrogram -->
      <g class="spec">
        <rect x="302" y="18" width="160" height="114" rx="14" fill="url(#specGrad)" opacity="0.92" />
        <ellipse cx="382" cy="86" rx="44" ry="22" fill="#FDE047" opacity="0.55" />
        <ellipse cx="382" cy="92" rx="22" ry="12" fill="#EF4444" opacity="0.72" />
      </g>

      <!-- Arrow 2 -->
      <path class="arr a2" d="M476 75 L520 75 M510 66 L520 75 L510 84" fill="none" stroke="#2B6CB0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Stage 3: 3-Layer CNN -->
      <g class="cnn">
        <rect class="l1" x="536" y="24" width="44" height="102" rx="10" fill="#DBEAFE" stroke="#2B6CB0" stroke-width="2" />
        <rect class="l2" x="594" y="34" width="44" height="82" rx="10" fill="#93C5FD" stroke="#2B6CB0" stroke-width="2" />
        <rect class="l3" x="652" y="44" width="44" height="62" rx="10" fill="#2B6CB0" stroke="#1E40AF" stroke-width="2" />
      </g>

      <!-- Arrow 3 -->
      <path class="arr a3" d="M712 75 L756 75 M746 66 L756 75 L746 84" fill="none" stroke="#2B6CB0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Stage 4: 7-class probability bars -->
      <rect x="772" y="16" width="208" height="118" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2" />
      <g class="bars">
        <g v-for="(b, i) in bars" :key="i">
          <rect x="790" :y="26 + i * 15" width="168" height="9" rx="4.5" fill="#E2E8F0" />
          <rect class="bar" x="790" :y="26 + i * 15" :width="b.w * 1.65" height="9" rx="4.5" :fill="b.c" :style="{ '--d': `${0.9 + i * 0.08}s` }" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.sflow-card {
  padding: 14px 20px;
  border-radius: 18px;
  border: 1px solid #C9D8E8;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 12px 30px rgba(43, 108, 176, 0.06);
}
.sflow { width: 100%; height: auto; max-height: 155px; display: block; }
.go .wave { stroke-dasharray: 1; animation: drawWave 0.9s ease-out both; }
.go .a1 { animation: fadePop 0.35s 0.45s both; }
.go .spec { animation: fadePop 0.5s 0.55s both; transform-origin: 382px 75px; }
.go .a2 { animation: fadePop 0.35s 0.8s both; }
.go .l1 { animation: fadePop 0.4s 0.9s both; transform-origin: 558px 75px; }
.go .l2 { animation: fadePop 0.4s 1.05s both; transform-origin: 616px 75px; }
.go .l3 { animation: fadePop 0.4s 1.2s both; transform-origin: 674px 75px; }
.go .a3 { animation: fadePop 0.35s 1.3s both; }
.go .bar { transform-origin: 790px center; animation: growBar 0.55s var(--d) cubic-bezier(.22,1,.36,1) both; }
@keyframes drawWave { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes fadePop { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style>

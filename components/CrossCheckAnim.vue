<!--
  Multi-sensor cross-check animation: seismic stream + infrasound stream -> combined probability ring alert.
  No words; final frame shows complete converged state for exports.
-->
<script setup lang="ts">
import { useMotion } from '../setup/motion'
const { play } = useMotion()

const seisPts: string[] = []
const infraPts: string[] = []
for (let x = 0; x <= 260; x += 4) {
  const sY = 46 - 18 * Math.exp(-((x - 140) ** 2) / 1500) * Math.sin(x * 0.52)
  const iY = 124 - 16 * Math.exp(-((x - 150) ** 2) / 2600) * Math.sin(x * 0.16)
  seisPts.push(`${34 + x},${sY.toFixed(1)}`)
  infraPts.push(`${34 + x},${iY.toFixed(1)}`)
}
</script>

<template>
  <div class="ccheck-card">
    <svg class="ccheck motion" :class="{ go: play }" viewBox="0 0 1000 170" aria-hidden="true">
      <!-- Top Sensor: Seismic -->
      <rect x="20" y="16" width="290" height="60" rx="14" fill="#FFF7ED" stroke="#FDBA74" stroke-width="2" />
      <circle cx="48" cy="46" r="10" fill="#C85A32" />
      <path class="stream s1" :d="`M${seisPts.join(' L')}`" fill="none" stroke="#C85A32" stroke-width="2.6" pathLength="1" />

      <!-- Bottom Sensor: Infrasound -->
      <rect x="20" y="94" width="290" height="60" rx="14" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2" />
      <circle cx="48" cy="124" r="10" fill="#2B6CB0" />
      <path class="stream s2" :d="`M${infraPts.join(' L')}`" fill="none" stroke="#2B6CB0" stroke-width="2.6" pathLength="1" />

      <!-- Converging paths -->
      <path class="merge m1" d="M322 46 C395 46, 415 85, 488 85" fill="none" stroke="#C85A32" stroke-width="3.5" stroke-dasharray="7 6" pathLength="1" />
      <path class="merge m2" d="M322 124 C395 124, 415 85, 488 85" fill="none" stroke="#2B6CB0" stroke-width="3.5" stroke-dasharray="7 6" pathLength="1" />

      <!-- Sum / Cross-Check Hub -->
      <g class="hub">
        <rect x="498" y="37" width="176" height="96" rx="18" fill="#F8FAFC" stroke="#2B6CB0" stroke-width="2.5" />
        <rect x="522" y="60" width="40" height="12" rx="6" fill="#E43D30" />
        <rect x="570" y="60" width="40" height="12" rx="6" fill="#F59E0B" />
        <rect x="618" y="60" width="34" height="12" rx="6" fill="#2B6CB0" />
        <rect x="522" y="88" width="130" height="14" rx="7" fill="#E2E8F0" />
        <rect class="sum-bar" x="522" y="88" width="112" height="14" rx="7" fill="#C85A32" />
      </g>

      <!-- Arrow to Alert Pulse -->
      <path class="arr" d="M688 85 L756 85 M745 74 L756 85 L745 96" fill="none" stroke="#C85A32" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Alert Beacon Ring -->
      <g class="beacon">
        <circle class="pulse p2" cx="860" cy="85" r="56" fill="none" stroke="#EF4444" stroke-width="2.5" opacity="0.28" />
        <circle class="pulse p1" cx="860" cy="85" r="40" fill="none" stroke="#EF4444" stroke-width="3" opacity="0.55" />
        <circle cx="860" cy="85" r="24" fill="#EF4444" />
        <path d="M860 72 L860 89" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
        <circle cx="860" cy="97" r="2.6" fill="#FFFFFF" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.ccheck-card {
  padding: 12px 20px;
  border-radius: 18px;
  border: 1px solid #C9D8E8;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 12px 30px rgba(43, 108, 176, 0.06);
}
.ccheck { width: 100%; height: auto; max-height: 165px; display: block; }
.go .stream { stroke-dasharray: 1; animation: drawLine 0.9s ease-out both; }
.go .merge { stroke-dasharray: 1; animation: drawLine 0.7s 0.55s ease-out both; }
.go .hub { animation: popIn 0.45s 0.85s both; transform-origin: 586px 85px; }
.go .sum-bar { transform-origin: 522px center; animation: scaleW 0.6s 1.05s cubic-bezier(.22,1,.36,1) both; }
.go .arr { animation: popIn 0.35s 1.3s both; }
.go .beacon { animation: popIn 0.5s 1.4s cubic-bezier(.3,1.5,.5,1) both; transform-origin: 860px 85px; }
.go .p1 { animation: ripple 1.8s 1.7s ease-out infinite; transform-origin: 860px 85px; }
.go .p2 { animation: ripple 1.8s 2.1s ease-out infinite; transform-origin: 860px 85px; }
@keyframes drawLine { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes popIn { from { opacity: 0; transform: scale(0.88); } to { opacity: 1; transform: scale(1); } }
@keyframes scaleW { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ripple { 0% { transform: scale(0.85); opacity: 0.65; } 100% { transform: scale(1.22); opacity: 0; } }
</style>

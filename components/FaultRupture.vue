<!--
  Elastic rebound: two crust blocks strain, the fault slips, wave rings spread from the focus.
  Labels are the slide's own words, passed in as props. Final frame = ruptured fault with rings.
-->
<script setup lang="ts">
import { useMotion } from '../setup/motion'
defineProps<{ top: string, mid: string, bottom: string }>()
const { play } = useMotion()
</script>

<template>
  <svg class="fault motion" :class="{ go: play }" viewBox="0 0 700 420" aria-hidden="true">
    <defs>
      <pattern id="rock" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 16 L16 0" stroke="#c8bfae" stroke-width="1" />
      </pattern>
    </defs>
    <!-- crust blocks -->
    <g class="left">
      <polygon points="70,150 350,150 320,330 70,330" fill="#efe7da" />
      <polygon points="70,150 350,150 320,330 70,330" fill="url(#rock)" opacity=".6" />
      <rect x="70" y="200" width="270" height="26" fill="#C85A32" opacity=".55" />
    </g>
    <g class="right">
      <polygon points="350,150 630,150 630,330 320,330" fill="#e9e2d4" />
      <polygon points="350,150 630,150 630,330 320,330" fill="url(#rock)" opacity=".6" />
      <rect x="337" y="214" width="293" height="26" fill="#C85A32" opacity=".55" />
    </g>
    <line x1="350" y1="150" x2="320" y2="330" stroke="#1a1a1a" stroke-width="3" />
    <!-- strain arrows -->
    <g class="arrows" stroke="#6B6860" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M120 120 L220 120 M205 108 L220 120 L205 132" />
      <path d="M580 360 L480 360 M495 348 L480 360 L495 372" />
    </g>
    <!-- focus + rings -->
    <g class="rings" fill="none" stroke="#C85A32">
      <circle cx="336" cy="236" r="40" stroke-width="3" opacity=".7" />
      <circle cx="336" cy="236" r="80" stroke-width="2.5" opacity=".45" />
      <circle cx="336" cy="236" r="125" stroke-width="2" opacity=".25" />
    </g>
    <circle class="focus" cx="336" cy="236" r="14" fill="#C85A32" />
    <text x="350" y="70" text-anchor="middle" class="lbl">{{ top }}</text>
    <text x="350" y="395" text-anchor="middle" class="lbl strong">{{ mid }}</text>
    <text x="520" y="300" text-anchor="middle" class="lbl small">{{ bottom }}</text>
  </svg>
</template>

<style scoped>
.fault { width: 100%; height: auto; overflow: visible; }
.lbl { font-size: 26px; fill: #3a3833; font-weight: 600; }
.lbl.strong { fill: #C85A32; }
.lbl.small { font-size: 22px; fill: #6B6860; }
.go .left { animation: slipL 2.2s cubic-bezier(.6,0,.2,1) both; }
.go .right { animation: slipR 2.2s cubic-bezier(.6,0,.2,1) both; }
.go .arrows { animation: fadeOut 2.2s ease both; }
.go .rings circle { animation: ring 1.4s 1.3s ease-out both; transform-origin: 336px 236px; }
.go .rings circle:nth-child(2) { animation-delay: 1.45s; }
.go .rings circle:nth-child(3) { animation-delay: 1.6s; }
.go .focus { animation: pop .5s 1.25s cubic-bezier(.3,1.6,.5,1) both; transform-origin: 336px 236px; }
@keyframes slipL { 0% { transform: translateY(14px); } 55% { transform: translateY(18px) skewY(-1.5deg); } 62%,100% { transform: none; } }
@keyframes slipR { 0% { transform: translateY(-14px); } 55% { transform: translateY(-18px) skewY(1.5deg); } 62%,100% { transform: none; } }
@keyframes fadeOut { 0%,50% { opacity: 1; } 100% { opacity: .35; } }
@keyframes ring { from { transform: scale(.2); opacity: 0; } }
@keyframes pop { from { transform: scale(0); } }
</style>

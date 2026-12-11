<!--
  Hero: full-bleed background photo with a readable gradient, for cover and section slides.
    <Hero src="/photos/x.jpg" tone="dark|quake|volcano" pos="center 40%" />
  The photo drifts slowly (Ken Burns) only while the slide is live; exports show the still frame.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { asset } from '../setup/asset'
import { useMotion } from '../setup/motion'

const props = withDefaults(defineProps<{ src: string, tone?: 'dark' | 'quake' | 'volcano', pos?: string }>(), { tone: 'dark', pos: 'center' })
const { play } = useMotion()
const bg = computed(() => ({ backgroundImage: `url("${asset(props.src)}")`, backgroundPosition: props.pos }))
</script>

<template>
  <div class="hero-bg" aria-hidden="true">
    <div class="hero-img" :class="{ drift: play }" :style="bg" />
    <div class="hero-shade" :class="`tone-${tone}`" />
  </div>
</template>

<style scoped>
.hero-bg { position: absolute; inset: 0; overflow: hidden; z-index: 0; }
.hero-img { position: absolute; inset: 0; background-size: cover; transform-origin: 65% 45%; }
.drift { animation: hero-drift 14s ease-out forwards; }
@keyframes hero-drift { from { transform: scale(1); } to { transform: scale(1.08); } }
.hero-shade { position: absolute; inset: 0; }
.tone-dark { background: linear-gradient(90deg, rgba(14, 12, 11, .88) 0%, rgba(14, 12, 11, .62) 45%, rgba(14, 12, 11, .1) 100%); }
.tone-quake { background: linear-gradient(90deg, rgba(250, 249, 246, .97) 0%, rgba(250, 249, 246, .9) 42%, rgba(250, 249, 246, .25) 75%, rgba(200, 90, 50, .15) 100%); }
.tone-volcano { background: linear-gradient(90deg, rgba(234, 244, 252, .97) 0%, rgba(234, 244, 252, .9) 42%, rgba(234, 244, 252, .2) 75%, rgba(43, 108, 176, .12) 100%); }
</style>

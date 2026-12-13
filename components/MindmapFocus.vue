<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { asset } from '../setup/asset'
import { useMotion } from '../setup/motion'

const props = withDefaults(defineProps<{
  src: string
  x: number
  y: number
  w: number
  h: number
  scale?: number
  accent?: string
  hold?: number
}>(), {
  scale: 1.85,
  accent: '#C85A32',
  hold: 1500, // ms the whole mind map stays on screen before zooming in
})

const { play } = useMotion()
const focused = ref(!play.value)
let timer: ReturnType<typeof setTimeout> | undefined

function trigger() {
  clearTimeout(timer)
  if (!play.value) {
    focused.value = true
    return
  }
  focused.value = false
  timer = setTimeout(() => {
    focused.value = true
  }, props.hold)
}

onMounted(trigger)
watch(play, trigger)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="mindmap-focus-stage">
    <div
      class="mindmap-focus-canvas"
      :class="{ 'is-focused': focused, 'is-animated': play }"
      :style="{
        '--mf-scale': String(props.scale),
        '--mf-dx': `${50 - props.x}%`,
        '--mf-dy': `${50 - props.y}%`,
        '--mf-accent': props.accent,
      }"
    >
      <img :src="asset(props.src)" alt="心智圖重點導覽" />
      <div
        class="mindmap-focus-spotlight"
        :style="{
          left: `${props.x - props.w / 2}%`,
          top: `${props.y - props.h / 2}%`,
          width: `${props.w}%`,
          height: `${props.h}%`,
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.mindmap-focus-stage {
  position: absolute;
  inset: 0;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.mindmap-focus-canvas {
  position: relative;
  width: 100%;
  aspect-ratio: 1752 / 897;
  max-height: 100%;
  transform-origin: center center;
  transform: scale(1) translate(0, 0);
}

.mindmap-focus-canvas.is-animated {
  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}

.mindmap-focus-canvas.is-focused {
  transform: scale(var(--mf-scale)) translate(var(--mf-dx), var(--mf-dy));
}

.mindmap-focus-canvas img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.mindmap-focus-spotlight {
  position: absolute;
  border-radius: 18px;
  border: 3px solid var(--mf-accent);
  box-shadow:
    0 0 0 9999px rgba(15, 23, 42, 0.36),
    0 0 28px rgba(0, 0, 0, 0.14);
  opacity: 0;
  pointer-events: none;
}

.mindmap-focus-canvas.is-animated .mindmap-focus-spotlight {
  transition: opacity 0.65s ease 0.45s;
}

.mindmap-focus-canvas.is-focused .mindmap-focus-spotlight {
  opacity: 1;
}
</style>

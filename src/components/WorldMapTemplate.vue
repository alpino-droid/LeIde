<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { createMap } from 'svg-world-maps'

const props = defineProps({
  selectedId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['select'])

const mapContainerRef = ref(null)
const zoom = ref(1)
const hoveredName = ref('')

const mapSvgMarkup = computed(() =>
  createMap('world', {
    background: '#e0f2fe',
    borders: '#64748b',
    hoverColor: '#3b82f6',
    showTooltip: true,
    size: 'xl',
  }),
)

function applySelectedHighlight() {
  const container = mapContainerRef.value
  if (!container) return

  const previous = container.querySelectorAll('path.is-selected-country')
  previous.forEach((el) => el.classList.remove('is-selected-country'))

  if (!props.selectedId) return
  const targetCode = props.selectedId.toUpperCase()
  const matches = container.querySelectorAll(`path[data-code="${targetCode}"]`)
  matches.forEach((el) => el.classList.add('is-selected-country'))
}

function handleMapClick(event) {
  const path = event.target.closest('path[data-code]')
  if (!path) return
  const code = path.getAttribute('data-code')
  const name = path.getAttribute('data-name') || code
  if (code) {
    emit('select', { code, name })
  }
}

function handleMapMouseOver(event) {
  const path = event.target.closest('path[data-code]')
  hoveredName.value = path ? path.getAttribute('data-name') || '' : ''
}

function handleMapMouseLeave() {
  hoveredName.value = ''
}

function zoomIn() {
  zoom.value = Math.min(2.5, Number((zoom.value + 0.25).toFixed(2)))
}

function zoomOut() {
  zoom.value = Math.max(1, Number((zoom.value - 0.25).toFixed(2)))
}

function resetZoom() {
  zoom.value = 1
}

watch(
  () => props.selectedId,
  () => {
    nextTick(applySelectedHighlight)
  },
)

onMounted(() => {
  nextTick(applySelectedHighlight)
})
</script>

<template>
  <div class="world-map-stage position-relative w-100 h-100 overflow-hidden">
    <!-- Area SVG Peta Dunia (svg-world-maps) -->
    <div
      class="world-map-scroll w-100 h-100 overflow-auto d-flex align-items-center justify-content-center"
    >
      <div
        ref="mapContainerRef"
        class="world-map-canvas"
        :style="{ transform: `scale(${zoom})` }"
        @click="handleMapClick"
        @mouseover="handleMapMouseOver"
        @mouseleave="handleMapMouseLeave"
        v-html="mapSvgMarkup"
      ></div>
    </div>

    <!-- Indikator Negara yang Di-hover -->
    <div
      v-if="hoveredName"
      class="map-hover-pill position-absolute bottom-0 start-0 m-3 px-3 py-1 rounded-pill bg-white border shadow-sm small fw-semibold"
    >
      {{ hoveredName }}
    </div>

    <!-- Kontrol Zoom Mengambang -->
    <div
      class="position-absolute bottom-0 end-0 m-3 btn-group btn-group-sm shadow-sm bg-white rounded-2"
      role="group"
      aria-label="Kontrol zoom peta"
    >
      <button type="button" class="btn btn-outline-secondary" :disabled="zoom <= 1" @click="zoomOut">
        -
      </button>
      <button type="button" class="btn btn-outline-secondary" @click="resetZoom">
        {{ Math.round(zoom * 100) }}%
      </button>
      <button
        type="button"
        class="btn btn-outline-secondary"
        :disabled="zoom >= 2.5"
        @click="zoomIn"
      >
        +
      </button>
    </div>
  </div>
</template>

<style scoped>
.world-map-stage {
  background-color: #e0f2fe;
}

.world-map-canvas {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
  transition: transform 0.2s ease;
}

.world-map-canvas :deep(svg) {
  width: 100%;
  height: 100%;
  max-height: 100%;
  display: block;
}

.world-map-canvas :deep(path[data-code]) {
  cursor: pointer;
  transition: fill 0.15s ease;
}

.world-map-canvas :deep(path.is-selected-country) {
  fill: #0d6efd !important;
}

.map-hover-pill {
  pointer-events: none;
  z-index: 2;
}
</style>

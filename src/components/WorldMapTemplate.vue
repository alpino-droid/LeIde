<script setup>
import { ref } from 'vue'

defineProps({
  countries: {
    type: Array,
    required: true,
  },
  selectedId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['select'])

const zoom = ref(1)
const hoveredId = ref(null)

// Koordinat titik/wilayah placeholder pada SVG peta dunia (viewBox 0 0 1000 500)
const countryPositions = {
  usa: { x: 205, y: 175, label: 'Amerika Serikat' },
  bra: { x: 315, y: 320, label: 'Brasil' },
  fra: { x: 495, y: 155, label: 'Prancis' },
  egy: { x: 545, y: 215, label: 'Mesir' },
  idn: { x: 775, y: 295, label: 'Indonesia' },
  jpn: { x: 845, y: 185, label: 'Jepang' },
  aus: { x: 830, y: 375, label: 'Australia' },
}

function zoomIn() {
  zoom.value = Math.min(2, Number((zoom.value + 0.25).toFixed(2)))
}

function zoomOut() {
  zoom.value = Math.max(1, Number((zoom.value - 0.25).toFixed(2)))
}

function resetZoom() {
  zoom.value = 1
}

function handleSelect(id) {
  emit('select', id)
}
</script>

<template>
  <div class="template-box p-3 h-100 d-flex flex-column">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <div>
        <span class="template-badge me-2">Template Peta Interaktif</span>
        <span class="small text-secondary">Klik negara pada peta untuk melihat info &amp; gambar</span>
      </div>
      <div class="btn-group btn-group-sm" role="group" aria-label="Kontrol zoom peta">
        <button type="button" class="btn btn-outline-secondary" @click="zoomOut" :disabled="zoom <= 1">
          -
        </button>
        <button type="button" class="btn btn-outline-secondary" @click="resetZoom">
          Reset ({{ Math.round(zoom * 100) }}%)
        </button>
        <button type="button" class="btn btn-outline-secondary" @click="zoomIn" :disabled="zoom >= 2">
          +
        </button>
      </div>
    </div>

    <!-- Area Peta Dunia SVG (Struktur Template) -->
    <div class="map-viewport border rounded-3 bg-light position-relative overflow-auto flex-grow-1">
      <svg
        viewBox="0 0 1000 500"
        class="world-map-svg w-100 h-auto"
        :style="{ transform: `scale(${zoom})`, transformOrigin: 'center center' }"
        role="img"
        aria-label="Peta dunia interaktif pemilihan negara"
      >
        <!-- Latar Samudra -->
        <rect width="1000" height="500" fill="#e0f2fe" />

        <!-- Grid Garis Lintang & Bujur Template -->
        <g stroke="#bae6fd" stroke-width="1" stroke-dasharray="4 4">
          <line x1="0" y1="125" x2="1000" y2="125" />
          <line x1="0" y1="250" x2="1000" y2="250" />
          <line x1="0" y1="375" x2="1000" y2="375" />
          <line x1="250" y1="0" x2="250" y2="500" />
          <line x1="500" y1="0" x2="500" y2="500" />
          <line x1="750" y1="0" x2="750" y2="500" />
        </g>

        <!-- Siluet Benua Template (Placeholder GeoJSON/SVG nantinya) -->
        <g fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5">
          <!-- Amerika Utara -->
          <path d="M90,90 L270,80 L300,150 L250,220 L180,235 L130,185 Z" />
          <!-- Amerika Selatan -->
          <path d="M255,255 L340,265 L370,335 L320,435 L275,415 L250,320 Z" />
          <!-- Eropa -->
          <path d="M445,85 L560,80 L575,155 L520,180 L455,170 Z" />
          <!-- Afrika -->
          <path d="M455,190 L575,190 L610,275 L560,390 L495,380 L450,275 Z" />
          <!-- Asia -->
          <path d="M575,85 L850,95 L885,200 L805,270 L660,265 L585,195 Z" />
          <!-- Kepulauan Asia Tenggara -->
          <path d="M735,280 L820,285 L815,315 L735,310 Z" />
          <!-- Australia / Oseania -->
          <path d="M765,340 L885,340 L895,415 L780,420 Z" />
        </g>

        <!-- Marker / Area Negara yang Dapat Diklik -->
        <g v-for="country in countries" :key="country.id">
          <g
            v-if="countryPositions[country.id]"
            class="country-node"
            tabindex="0"
            role="button"
            :aria-label="`Pilih negara ${country.nama}`"
            :aria-pressed="selectedId === country.id ? 'true' : 'false'"
            @click="handleSelect(country.id)"
            @keydown.enter.prevent="handleSelect(country.id)"
            @keydown.space.prevent="handleSelect(country.id)"
            @mouseenter="hoveredId = country.id"
            @mouseleave="hoveredId = null"
          >
            <circle
              :cx="countryPositions[country.id].x"
              :cy="countryPositions[country.id].y"
              :r="selectedId === country.id ? 16 : hoveredId === country.id ? 14 : 11"
              :fill="selectedId === country.id ? '#0d6efd' : '#ffffff'"
              :stroke="selectedId === country.id ? '#0a58ca' : '#0d6efd'"
              stroke-width="3"
            />
            <text
              :x="countryPositions[country.id].x"
              :y="countryPositions[country.id].y - 18"
              text-anchor="middle"
              class="country-label"
              :class="{ 'fw-bold': selectedId === country.id }"
            >
              {{ country.nama }}
            </text>
          </g>
        </g>
      </svg>
    </div>

    <!-- Daftar cepat negara di bawah peta (memudahkan akses di layar sentuh/mobile) -->
    <div class="mt-3 pt-2 border-top">
      <div class="small text-secondary mb-2">Pilihan cepat negara pada peta:</div>
      <div class="d-flex flex-wrap gap-2">
        <button
          v-for="country in countries"
          :key="country.id"
          type="button"
          class="btn btn-sm"
          :class="selectedId === country.id ? 'btn-primary' : 'btn-outline-secondary'"
          @click="handleSelect(country.id)"
        >
          {{ country.nama }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.map-viewport {
  min-height: 300px;
}

.world-map-svg {
  display: block;
  transition: transform 0.2s ease;
}

.country-node {
  cursor: pointer;
  outline: none;
}

.country-node:focus-visible circle {
  stroke: #000000;
  stroke-width: 4;
}

.country-label {
  font-size: 12px;
  fill: #0f172a;
  paint-order: stroke;
  stroke: #ffffff;
  stroke-width: 3px;
  pointer-events: none;
}
</style>

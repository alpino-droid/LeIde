<script setup>
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNegaraStore } from '@/stores/negaraStore'
import WorldMapTemplate from '@/components/WorldMapTemplate.vue'
import CountryInfoPopup from '@/components/CountryInfoPopup.vue'

const route = useRoute()
const router = useRouter()
const negaraStore = useNegaraStore()

// Sinkronkan query URL (?negara=... atau ?cari=...) agar pencarian langsung menampilkan popup info negara
watch(
  () => [route.query.negara, route.query.cari],
  ([negaraId, cariQuery]) => {
    if (negaraId) {
      const code = String(negaraId)
      const found = negaraStore.getCountryById(code)
      if (found) {
        negaraStore.selectCountry(found.id)
      } else {
        negaraStore.selectFromMap({ code, name: code.toUpperCase() })
      }
    } else if (cariQuery) {
      const q = String(cariQuery).trim().toLowerCase()
      negaraStore.searchQuery = String(cariQuery)
      const matched = negaraStore.countries.find(
        (c) =>
          c.nama.toLowerCase().includes(q) ||
          c.kode.toLowerCase().includes(q) ||
          c.benua.toLowerCase().includes(q),
      )
      if (matched) {
        negaraStore.selectCountry(matched.id)
      }
    }
  },
  { immediate: true },
)

function handleSelectFromMap(payload) {
  const selected = negaraStore.selectFromMap(payload)
  router.replace({ name: 'peta', query: { negara: selected.id } })
}

function handleClosePopup() {
  negaraStore.clearSelection()
  if (route.query.negara || route.query.cari) {
    router.replace({ name: 'peta' })
  }
}
</script>

<template>
  <section class="peta-fullscreen position-relative w-100 overflow-hidden">
    <!-- Bar Info Mengambang di Atas Peta -->
    <div class="peta-overlay-header position-absolute top-0 start-0 m-3 z-2">
      <div class="bg-white/95 border rounded-3 shadow-sm px-3 py-2">
        <span class="template-badge me-2">Peta Dunia Full</span>
        <span class="small text-secondary">
          Klik negara pada peta untuk membuka popup informasi &amp; gambar
        </span>
      </div>
    </div>

    <!-- Peta Dunia 1 Halaman Full (svg-world-maps) -->
    <WorldMapTemplate :selected-id="negaraStore.selectedCountryId" @select="handleSelectFromMap" />

    <!-- Popup Informasi & Gambar Negara -->
    <CountryInfoPopup :country="negaraStore.selectedCountry" @close="handleClosePopup" />
  </section>
</template>

<style scoped>
.peta-fullscreen {
  height: calc(100dvh - 59px);
  min-height: 420px;
}

.peta-overlay-header {
  max-width: calc(100% - 2rem);
  pointer-events: none;
}

.peta-overlay-header > div {
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(4px);
}
</style>

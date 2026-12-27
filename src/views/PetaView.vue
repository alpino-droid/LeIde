<script setup>
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNegaraStore } from '@/stores/negaraStore'
import WorldMapTemplate from '@/components/WorldMapTemplate.vue'
import CountryInfoPanel from '@/components/CountryInfoPanel.vue'

const route = useRoute()
const router = useRouter()
const negaraStore = useNegaraStore()

// Sinkronkan query URL (?negara=... atau ?cari=...) agar pencarian langsung menampilkan info negara
watch(
  () => [route.query.negara, route.query.cari],
  ([negaraId, cariQuery]) => {
    if (negaraId) {
      const found = negaraStore.getCountryById(String(negaraId))
      if (found) {
        negaraStore.selectCountry(found.id)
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

function handleSelectCountry(id) {
  negaraStore.selectCountry(id)
  router.replace({ name: 'peta', query: { negara: id } })
}

function handleClearSelection() {
  negaraStore.clearSelection()
  router.replace({ name: 'peta' })
}

function handleQuickSearchInput() {
  const q = negaraStore.searchQuery.trim().toLowerCase()
  if (!q) return
  const matched = negaraStore.countries.find(
    (c) => c.nama.toLowerCase().includes(q) || c.kode.toLowerCase() === q,
  )
  if (matched) {
    handleSelectCountry(matched.id)
  }
}
</script>

<template>
  <div class="container py-4">
    <!-- Header Halaman Peta + Pencarian Langsung -->
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
      <div>
        <span class="template-badge mb-2">Halaman Peta Dunia</span>
        <h1 class="h3 fw-bold mb-1">Peta Eksplorasi Negara</h1>
        <p class="text-secondary small mb-0">
          Klik negara pada peta atau ketik nama negara pada pencarian untuk langsung menampilkan
          informasi dan gambar.
        </p>
      </div>

      <div class="peta-search-box">
        <label for="peta-quick-search" class="visually-hidden">Cari negara di peta</label>
        <input
          id="peta-quick-search"
          v-model="negaraStore.searchQuery"
          type="search"
          class="form-control"
          placeholder="Ketik nama negara (cth: Indonesia)..."
          @input="handleQuickSearchInput"
        />
      </div>
    </div>

    <!-- Layout Responsif: Peta + Panel Informasi & Gambar Negara -->
    <div class="row g-4 align-items-stretch">
      <div class="col-12 col-lg-8">
        <WorldMapTemplate
          :countries="negaraStore.countries"
          :selected-id="negaraStore.selectedCountryId"
          @select="handleSelectCountry"
        />
      </div>
      <div class="col-12 col-lg-4">
        <CountryInfoPanel
          :country="negaraStore.selectedCountry"
          @clear="handleClearSelection"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.peta-search-box {
  width: 100%;
}

@media (min-width: 768px) {
  .peta-search-box {
    width: 300px;
  }
}
</style>

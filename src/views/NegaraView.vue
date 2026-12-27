<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useNegaraStore } from '@/stores/negaraStore'

const router = useRouter()
const negaraStore = useNegaraStore()
const selectedContinent = ref('Semua')

const continents = computed(() => {
  const unique = new Set(negaraStore.countries.map((c) => c.benua))
  return ['Semua', ...unique]
})

const displayedCountries = computed(() => {
  return negaraStore.filteredCountries.filter((c) => {
    if (selectedContinent.value === 'Semua') return true
    return c.benua === selectedContinent.value
  })
})

function openOnMap(country) {
  negaraStore.selectCountry(country.id)
  router.push({ name: 'peta', query: { negara: country.id } })
}
</script>

<template>
  <div class="container py-4">
    <div class="mb-4">
      <span class="template-badge mb-2">Halaman Pendukung &bull; Direktori</span>
      <h1 class="h3 fw-bold mb-1">Daftar Negara</h1>
      <p class="text-secondary small mb-0">
        [Template halaman daftar negara dengan filter benua dan pencarian langsung.]
      </p>
    </div>

    <!-- Filter & Pencarian -->
    <div class="template-box p-3 mb-4">
      <div class="row g-3 align-items-center">
        <div class="col-12 col-md-5">
          <label for="directory-search" class="visually-hidden">Cari di daftar negara</label>
          <input
            id="directory-search"
            v-model="negaraStore.searchQuery"
            type="search"
            class="form-control"
            placeholder="Cari nama negara atau kode..."
          />
        </div>
        <div class="col-12 col-md-7">
          <div class="d-flex flex-wrap gap-2">
            <button
              v-for="continent in continents"
              :key="continent"
              type="button"
              class="btn btn-sm"
              :class="selectedContinent === continent ? 'btn-primary' : 'btn-outline-secondary'"
              @click="selectedContinent = continent"
            >
              {{ continent }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Grid Kartu Negara Template -->
    <div
      v-if="displayedCountries.length > 0"
      class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4"
    >
      <div v-for="country in displayedCountries" :key="country.id" class="col">
        <article class="template-box p-3 h-100 d-flex flex-column gap-3">
          <div class="template-placeholder-media">
            <span class="fw-semibold small">{{ country.gambarPlaceholder }}</span>
          </div>

          <div class="flex-grow-1">
            <span class="template-badge mb-2">{{ country.benua }} &bull; {{ country.kode }}</span>
            <h2 class="h5 fw-bold mb-2">{{ country.nama }}</h2>
            <p class="small text-secondary mb-0">{{ country.deskripsi }}</p>
          </div>

          <div class="d-flex gap-2 pt-2 border-top">
            <button
              type="button"
              class="btn btn-sm btn-outline-primary flex-grow-1"
              @click="openOnMap(country)"
            >
              Tampilkan di Peta
            </button>
            <RouterLink
              :to="{ name: 'negara-detail', params: { id: country.id } }"
              class="btn btn-sm btn-primary flex-grow-1"
            >
              Detail
            </RouterLink>
          </div>
        </article>
      </div>
    </div>

    <div v-else class="template-box p-5 text-center text-secondary">
      Tidak ada negara yang cocok dengan filter atau pencarian saat ini.
    </div>
  </div>
</template>

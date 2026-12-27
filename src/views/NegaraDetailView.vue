<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNegaraStore } from '@/stores/negaraStore'

const route = useRoute()
const router = useRouter()
const negaraStore = useNegaraStore()

const country = computed(() => negaraStore.getCountryById(String(route.params.id)))

function backToMap() {
  if (country.value) {
    negaraStore.selectCountry(country.value.id)
    router.push({ name: 'peta', query: { negara: country.value.id } })
  } else {
    router.push({ name: 'peta' })
  }
}
</script>

<template>
  <div class="container py-4">
    <div class="mb-3 d-flex flex-wrap gap-2">
      <button type="button" class="btn btn-sm btn-outline-secondary" @click="backToMap">
        &larr; Kembali ke Peta
      </button>
      <RouterLink to="/negara" class="btn btn-sm btn-outline-secondary">
        Daftar Negara
      </RouterLink>
    </div>

    <div v-if="country" class="d-flex flex-column gap-4">
      <!-- Header & Gambar Utama -->
      <section class="template-box p-4">
        <div class="row g-4 align-items-center">
          <div class="col-lg-6">
            <div class="template-placeholder-media">
              <span class="fw-semibold">{{ country.gambarPlaceholder }}</span>
              <span class="small text-muted">Slot Gambar Utama Negara (16:9)</span>
            </div>
          </div>
          <div class="col-lg-6">
            <span class="template-badge mb-2">{{ country.benua }} &bull; {{ country.kode }}</span>
            <h1 class="template-title mb-3">{{ country.nama }}</h1>
            <p class="text-secondary mb-4">{{ country.deskripsi }}</p>

            <dl class="row mb-0 gy-2 small border-top pt-3">
              <dt class="col-4 text-secondary">Ibu Kota</dt>
              <dd class="col-8 mb-0 fw-semibold">{{ country.info.ibuKota }}</dd>

              <dt class="col-4 text-secondary">Populasi</dt>
              <dd class="col-8 mb-0 fw-semibold">{{ country.info.populasi }}</dd>

              <dt class="col-4 text-secondary">Bahasa</dt>
              <dd class="col-8 mb-0 fw-semibold">{{ country.info.bahasa }}</dd>

              <dt class="col-4 text-secondary">Mata Uang</dt>
              <dd class="col-8 mb-0 fw-semibold">{{ country.info.mataUang }}</dd>

              <dt class="col-4 text-secondary">Luas Wilayah</dt>
              <dd class="col-8 mb-0 fw-semibold">{{ country.info.luasWilayah }}</dd>
            </dl>
          </div>
        </div>
      </section>

      <!-- Template Bagian Konten Tambahan Negara -->
      <section class="row row-cols-1 row-cols-md-2 g-4">
        <div class="col">
          <div class="template-box p-4 h-100">
            <h2 class="h5 fw-bold mb-2">[Geografi &amp; Iklim]</h2>
            <p class="text-secondary small mb-0">
              [Template konten informasi geografi, batas wilayah, dan iklim negara
              {{ country.nama }}.]
            </p>
          </div>
        </div>
        <div class="col">
          <div class="template-box p-4 h-100">
            <h2 class="h5 fw-bold mb-2">[Budaya &amp; Pariwisata]</h2>
            <p class="text-secondary small mb-0">
              [Template konten informasi budaya, bahasa, dan tempat terkenal di negara
              {{ country.nama }}.]
            </p>
          </div>
        </div>
      </section>

      <!-- Template Galeri Gambar Negara -->
      <section class="template-box p-4">
        <h2 class="h5 fw-bold mb-3">[Galeri Gambar Negara]</h2>
        <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          <div v-for="n in 3" :key="n" class="col">
            <div class="template-placeholder-media">
              <span class="small fw-semibold">[Gambar {{ n }}: {{ country.nama }}]</span>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div v-else class="template-box p-5 text-center">
      <h1 class="h4 fw-bold mb-2">Negara Tidak Ditemukan</h1>
      <p class="text-secondary small mb-3">
        Data template untuk negara yang diminta tidak tersedia.
      </p>
      <RouterLink to="/peta" class="btn btn-primary">Kembali ke Peta</RouterLink>
    </div>
  </div>
</template>

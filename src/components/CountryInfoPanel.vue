<script setup>
defineProps({
  country: {
    type: Object,
    default: null,
  },
})

defineEmits(['clear'])
</script>

<template>
  <aside class="template-box p-3 p-md-4 h-100" aria-live="polite">
    <!-- State saat negara terpilih -->
    <div v-if="country" class="d-flex flex-column gap-3">
      <div class="d-flex justify-content-between align-items-start gap-2">
        <div>
          <span class="template-badge mb-2">{{ country.benua }} &bull; {{ country.kode }}</span>
          <h2 class="h4 fw-bold mb-0">{{ country.nama }}</h2>
        </div>
        <button
          type="button"
          class="btn btn-sm btn-outline-secondary"
          aria-label="Tutup panel informasi negara"
          @click="$emit('clear')"
        >
          Tutup
        </button>
      </div>

      <!-- Placeholder Gambar Negara -->
      <div class="template-placeholder-media">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          class="mb-2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <span class="fw-semibold small">{{ country.gambarPlaceholder }}</span>
        <span class="small text-muted">Slot Gambar / Foto Negara (16:9)</span>
      </div>

      <!-- Placeholder Deskripsi -->
      <div>
        <h3 class="h6 fw-semibold text-secondary text-uppercase small mb-1">Informasi Umum</h3>
        <p class="mb-0 text-secondary">{{ country.deskripsi }}</p>
      </div>

      <!-- Struktur Data Atribut Negara -->
      <div class="border-top pt-3">
        <h3 class="h6 fw-semibold text-secondary text-uppercase small mb-2">Data Ringkas</h3>
        <dl class="row mb-0 small gy-2">
          <dt class="col-5 text-secondary">Ibu Kota</dt>
          <dd class="col-7 mb-0 fw-medium">{{ country.info.ibuKota }}</dd>

          <dt class="col-5 text-secondary">Populasi</dt>
          <dd class="col-7 mb-0 fw-medium">{{ country.info.populasi }}</dd>

          <dt class="col-5 text-secondary">Bahasa</dt>
          <dd class="col-7 mb-0 fw-medium">{{ country.info.bahasa }}</dd>

          <dt class="col-5 text-secondary">Mata Uang</dt>
          <dd class="col-7 mb-0 fw-medium">{{ country.info.mataUang }}</dd>

          <dt class="col-5 text-secondary">Luas Wilayah</dt>
          <dd class="col-7 mb-0 fw-medium">{{ country.info.luasWilayah }}</dd>
        </dl>
      </div>

      <div class="pt-2">
        <RouterLink
          :to="{ name: 'negara-detail', params: { id: country.id } }"
          class="btn btn-primary w-100"
        >
          Lihat Halaman Detail Negara
        </RouterLink>
      </div>
    </div>

    <!-- Empty State saat belum ada negara dipilih -->
    <div
      v-else
      class="h-100 d-flex flex-column align-items-center justify-content-center text-center py-5 px-3"
    >
      <div
        class="rounded-circle bg-light border d-flex align-items-center justify-content-center mb-3"
        style="width: 64px; height: 64px"
        aria-hidden="true"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.5" />
        </svg>
      </div>
      <h2 class="h5 fw-bold mb-2">Pilih Negara</h2>
      <p class="text-secondary small mb-0">
        Klik salah satu negara pada peta dunia atau gunakan kolom pencarian untuk langsung
        menampilkan informasi dan gambar negara.
      </p>
    </div>
  </aside>
</template>

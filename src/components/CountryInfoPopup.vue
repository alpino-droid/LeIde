<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  country: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const dialogRef = ref(null)
let pressedOutside = false

function isOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

function handlePointerDown(event) {
  if (!dialogRef.value) return
  pressedOutside = isOutsideDialog(event, dialogRef.value)
}

function handlePointerUp(event) {
  if (!dialogRef.value) return
  if (pressedOutside && isOutsideDialog(event, dialogRef.value)) {
    dialogRef.value.close()
  }
  pressedOutside = false
}

function handleDialogClose() {
  if (dialogRef.value) {
    dialogRef.value.returnValue = ''
  }
  emit('close')
}

function closePopup() {
  dialogRef.value?.close()
}

watch(
  () => props.country,
  (newCountry) => {
    const dialog = dialogRef.value
    if (!dialog) return
    if (newCountry) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  },
)

onMounted(() => {
  const dialog = dialogRef.value
  if (!dialog) return

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
  }

  if (props.country && !dialog.open) {
    dialog.showModal()
  }
})

onBeforeUnmount(() => {
  const dialog = dialogRef.value
  if (!dialog) return
  dialog.removeEventListener('pointerdown', handlePointerDown)
  dialog.removeEventListener('pointerup', handlePointerUp)
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="country-popup p-0 border-0 rounded-4 shadow-lg"
    closedby="any"
    aria-labelledby="country-popup-title"
    @close="handleDialogClose"
  >
    <div v-if="country" class="p-3 p-md-4 d-flex flex-column gap-3">
      <!-- Header Popup -->
      <div class="d-flex justify-content-between align-items-start gap-3">
        <div>
          <span class="template-badge mb-2">{{ country.benua }} &bull; {{ country.kode }}</span>
          <h1 id="country-popup-title" class="h4 fw-bold mb-0">{{ country.nama }}</h1>
        </div>
        <button
          type="button"
          class="btn btn-sm btn-outline-secondary"
          autofocus
          aria-label="Tutup popup informasi negara"
          @click="closePopup"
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
        <h2 class="h6 fw-semibold text-secondary text-uppercase small mb-1">Informasi Umum</h2>
        <p class="mb-0 text-secondary">{{ country.deskripsi }}</p>
      </div>

      <!-- Struktur Data Atribut Negara -->
      <div class="border-top pt-3">
        <h2 class="h6 fw-semibold text-secondary text-uppercase small mb-2">Data Ringkas</h2>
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

      <!-- Aksi -->
      <div class="d-flex flex-wrap gap-2 pt-2 border-top">
        <RouterLink
          :to="{ name: 'negara-detail', params: { id: country.id } }"
          class="btn btn-primary flex-grow-1"
          @click="closePopup"
        >
          Lihat Halaman Detail Negara
        </RouterLink>
        <button type="button" class="btn btn-outline-secondary" @click="closePopup">
          Kembali ke Peta
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.country-popup {
  width: min(92dvw, 560px);
  max-height: 90dvh;
  margin: auto;
  background-color: var(--surface-card);
  color: var(--text-primary);
  overflow-y: auto;
}

.country-popup:modal {
  overscroll-behavior: contain;
}

.country-popup::backdrop {
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(2px);
  overflow: hidden;
  overscroll-behavior: contain;
}
</style>

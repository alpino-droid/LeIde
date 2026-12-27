<script setup>
import { ref } from 'vue'

const formSubmitted = ref(false)
const form = ref({
  nama: '',
  email: '',
  pesan: '',
})

function handleSubmit() {
  formSubmitted.value = true
}
</script>

<template>
  <div class="container py-4">
    <div class="mb-4">
      <span class="template-badge mb-2">Halaman Pendukung &bull; Kontak</span>
      <h1 class="h3 fw-bold mb-1">Kontak &amp; Masukan</h1>
      <p class="text-secondary small mb-0">
        [Template halaman kontak untuk saran, koreksi data negara, atau pertanyaan pengguna.]
      </p>
    </div>

    <div class="row g-4">
      <div class="col-12 col-lg-7">
        <div class="template-box p-4">
          <h2 class="h5 fw-bold mb-3">[Form Pesan Template]</h2>

          <div v-if="formSubmitted" class="alert alert-info mb-3" role="status">
            [Simulasi template: Form berhasil dikirim. Konten handler backend dapat ditambahkan
            nanti.]
          </div>

          <form @submit.prevent="handleSubmit" class="d-flex flex-column gap-3">
            <div>
              <label for="contact-name" class="form-label small fw-semibold">Nama</label>
              <input
                id="contact-name"
                v-model="form.nama"
                type="text"
                class="form-control"
                placeholder="[Masukkan nama]"
                required
              />
            </div>

            <div>
              <label for="contact-email" class="form-label small fw-semibold">Email</label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                class="form-control"
                placeholder="[Masukkan email]"
                required
              />
            </div>

            <div>
              <label for="contact-message" class="form-label small fw-semibold">Pesan</label>
              <textarea
                id="contact-message"
                v-model="form.pesan"
                rows="4"
                class="form-control"
                placeholder="[Tulis masukan atau pertanyaan...]"
                required
              ></textarea>
            </div>

            <div>
              <button type="submit" class="btn btn-primary">Kirim Pesan</button>
            </div>
          </form>
        </div>
      </div>

      <div class="col-12 col-lg-5">
        <div class="template-box p-4 h-100 d-flex flex-column gap-3">
          <h2 class="h5 fw-bold mb-0">[Informasi &amp; Panduan Singkat]</h2>
          <div class="p-3 bg-light rounded-3 border">
            <h3 class="h6 fw-semibold mb-1">[Email / Kontak Pengelola]</h3>
            <p class="small text-secondary mb-0">kontak@contoh-negara.test</p>
          </div>
          <div class="p-3 bg-light rounded-3 border">
            <h3 class="h6 fw-semibold mb-1">[FAQ / Bantuan]</h3>
            <p class="small text-secondary mb-0">
              [Template area pertanyaan umum mengenai cara menggunakan peta dan pencarian negara.]
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

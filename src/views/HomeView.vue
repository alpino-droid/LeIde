<script setup></script>

<template>
  <div class="container py-4 py-md-5">
    <!-- Hero Section Template -->
    <section class="template-box p-4 p-md-5 mb-4 mb-md-5">
      <div class="row align-items-center gy-4">
        <div class="col-lg-7">
          <span class="template-badge mb-3">Home &bull; Tentang Web Ini</span>
          <h1 class="template-title mb-3">[Judul Utama Web Informasi Negara]</h1>
          <p class="template-subtitle mb-4">
            [Template deskripsi pengantar tentang web ini: platform interaktif untuk mengenal
            informasi dan gambar negara-negara di dunia melalui peta dunia dan pencarian langsung.]
          </p>
          <div class="d-flex flex-wrap gap-2">
            <RouterLink to="/peta" class="btn btn-primary btn-lg">
              Buka Peta Dunia
            </RouterLink>
            <RouterLink to="/negara" class="btn btn-outline-secondary btn-lg">
              Lihat Daftar Negara
            </RouterLink>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="template-placeholder-media">
            <span class="fw-semibold">[Ilustrasi / Preview Peta Dunia]</span>
            <span class="small text-muted">Slot Gambar Hero (16:9)</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Bagian Tentang Web Ini -->
    <section class="mb-4 mb-md-5">
      <div class="template-box p-4">
        <h2 class="h4 fw-bold mb-3">Tentang Web Ini</h2>
        <div class="row gy-3">
          <div class="col-md-6">
            <div class="p-3 bg-light rounded-3 h-100 border">
              <h3 class="h6 fw-bold mb-2">[Tujuan Website]</h3>
              <p class="text-secondary small mb-0">
                [Template konten penjelasan mengenai tujuan dibuatnya web informasi negara-negara
                berbasis peta interaktif.]
              </p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 bg-light rounded-3 h-100 border">
              <h3 class="h6 fw-bold mb-2">[Sumber &amp; Cakupan Data]</h3>
              <p class="text-secondary small mb-0">
                [Template konten penjelasan mengenai cakupan informasi negara, gambar, dan data
                yang akan ditampilkan.]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bagian Fitur Utama / Alur Penggunaan -->
    <section>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2 class="h4 fw-bold mb-0">Struktur Fitur Utama</h2>
        <span class="small text-secondary">[Template 3 Kolom]</span>
      </div>
      <div class="row row-cols-1 row-cols-md-3 g-3">
        <div class="col">
          <div class="template-box p-4 h-100">
            <span class="template-badge mb-2">Fitur 1</span>
            <h3 class="h5 fw-bold mb-2">Pilih Negara di Peta</h3>
            <p class="text-secondary small mb-0">
              [Template penjelasan: klik negara pada peta dunia untuk langsung menampilkan
              informasi dan gambar negara tersebut.]
            </p>
          </div>
        </div>
        <div class="col">
          <div class="template-box p-4 h-100">
            <span class="template-badge mb-2">Fitur 2</span>
            <h3 class="h5 fw-bold mb-2">Pencarian Langsung</h3>
            <p class="text-secondary small mb-0">
              [Template penjelasan: cari nama negara dan langsung tampilkan informasi serta gambar
              negara yang dicari.]
            </p>
          </div>
        </div>
        <div class="col">
          <div class="template-box p-4 h-100">
            <span class="template-badge mb-2">Fitur 3</span>
            <h3 class="h5 fw-bold mb-2">Direktori &amp; Detail</h3>
            <p class="text-secondary small mb-0">
              [Template penjelasan: jelajahi daftar negara berdasarkan benua dan buka halaman detail
              masing-masing negara.]
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

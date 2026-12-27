<script setup></script>

<template>
  <footer class="bg-white border-top mt-auto py-4">
    <div class="container">
      <div class="row align-items-center gy-3">
        <div class="col-md-6 text-center text-md-start">
          <p class="mb-1 fw-semibold text-dark">[Nama Web Negara]</p>
          <p class="mb-0 small text-secondary">
            [Template deskripsi singkat footer web informasi negara-negara.]
          </p>
        </div>
        <div class="col-md-6">
          <ul class="nav justify-content-center justify-content-md-end gap-3 small">
            <li class="nav-item">
              <RouterLink to="/" class="text-secondary text-decoration-none">Home</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/peta" class="text-secondary text-decoration-none">Peta</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/negara" class="text-secondary text-decoration-none">
                Daftar Negara
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/kontak" class="text-secondary text-decoration-none">Kontak</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

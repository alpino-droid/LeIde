<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useNegaraStore } from '@/stores/negaraStore'

const router = useRouter()
const route = useRoute()
const negaraStore = useNegaraStore()

const isMobileMenuOpen = ref(false)
const isSearchFocused = ref(false)
const isComposing = ref(false)

const navLinks = [
  { name: 'home', path: '/', label: 'Home' },
  { name: 'peta', path: '/peta', label: 'Peta' },
  { name: 'negara', path: '/negara', label: 'Daftar Negara' },
  { name: 'kontak', path: '/kontak', label: 'Kontak' },
]

const searchResults = computed(() => {
  const q = negaraStore.searchQuery.trim().toLowerCase()
  if (!q) return []
  return negaraStore.countries.filter(
    (c) =>
      c.nama.toLowerCase().includes(q) ||
      c.kode.toLowerCase().includes(q) ||
      c.benua.toLowerCase().includes(q),
  )
})

function isActiveRoute(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function selectAndOpenCountry(country) {
  negaraStore.selectCountry(country.id)
  negaraStore.searchQuery = country.nama
  isSearchFocused.value = false
  isMobileMenuOpen.value = false
  router.push({ name: 'peta', query: { negara: country.id } })
}

function handleSearchSubmit() {
  if (isComposing.value) return
  if (searchResults.value.length > 0) {
    selectAndOpenCountry(searchResults.value[0])
  } else if (negaraStore.searchQuery.trim()) {
    isSearchFocused.value = false
    isMobileMenuOpen.value = false
    router.push({ name: 'peta', query: { cari: negaraStore.searchQuery.trim() } })
  }
}

function handleSearchBlur() {
  setTimeout(() => {
    isSearchFocused.value = false
  }, 150)
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="navbar-wrapper sticky-top bg-white border-bottom shadow-sm">
    <nav class="container py-2" aria-label="Navigasi Utama">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <!-- Brand -->
        <RouterLink
          to="/"
          class="navbar-brand d-flex align-items-center gap-2 fw-bold text-dark text-decoration-none"
          @click="closeMobileMenu"
        >
          <span
            class="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white"
            style="width: 34px; height: 34px"
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </span>
          <span>[Nama Web Negara]</span>
        </RouterLink>

        <!-- Toggle Mobile -->
        <button
          type="button"
          class="btn btn-outline-secondary d-lg-none"
          :aria-expanded="isMobileMenuOpen ? 'true' : 'false'"
          aria-controls="main-nav-collapse"
          aria-label="Buka menu navigasi"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path v-if="!isMobileMenuOpen" d="M3 6h18M3 12h18M3 18h18" />
            <path v-else d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <!-- Links + Search -->
        <div
          id="main-nav-collapse"
          class="nav-collapse-area w-100 w-lg-auto d-lg-flex align-items-lg-center gap-3 mt-2 mt-lg-0"
          :class="{ 'd-none': !isMobileMenuOpen, 'd-block': isMobileMenuOpen }"
        >
          <ul class="nav flex-column flex-lg-row gap-1 me-lg-2 mb-2 mb-lg-0">
            <li v-for="item in navLinks" :key="item.path" class="nav-item">
              <RouterLink
                :to="item.path"
                class="nav-link px-3 py-2 rounded-2"
                :class="
                  isActiveRoute(item.path)
                    ? 'active-nav-link fw-semibold text-primary bg-primary-subtle'
                    : 'text-secondary'
                "
                :aria-current="isActiveRoute(item.path) ? 'page' : undefined"
                @click="closeMobileMenu"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>

          <!-- Pencarian langsung ke informasi negara -->
          <form
            class="position-relative search-form"
            role="search"
            @submit.prevent="handleSearchSubmit"
          >
            <div class="input-group input-group-sm">
              <label for="global-country-search" class="visually-hidden">Cari negara</label>
              <input
                id="global-country-search"
                v-model="negaraStore.searchQuery"
                type="search"
                class="form-control"
                placeholder="Cari negara..."
                autocomplete="off"
                @focus="isSearchFocused = true"
                @blur="handleSearchBlur"
                @compositionstart="isComposing = true"
                @compositionend="isComposing = false"
              />
              <button class="btn btn-primary" type="submit" aria-label="Cari negara">
                Cari
              </button>
            </div>

            <!-- Hasil dropdown pencarian langsung -->
            <ul
              v-if="isSearchFocused && negaraStore.searchQuery.trim()"
              class="list-group position-absolute start-0 end-0 mt-1 shadow-sm z-3"
              role="listbox"
              aria-label="Hasil pencarian negara"
            >
              <li
                v-for="country in searchResults"
                :key="country.id"
                class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                role="option"
                style="cursor: pointer"
                @mousedown.prevent="selectAndOpenCountry(country)"
              >
                <span>{{ country.nama }}</span>
                <small class="text-muted">{{ country.benua }}</small>
              </li>
              <li
                v-if="searchResults.length === 0"
                class="list-group-item text-muted small"
              >
                Negara tidak ditemukan dalam template.
              </li>
            </ul>
          </form>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.search-form {
  min-width: 230px;
}

.active-nav-link {
  border-bottom: 2px solid var(--accent-primary);
}

@media (min-width: 992px) {
  .w-lg-auto {
    width: auto !important;
  }
}
</style>

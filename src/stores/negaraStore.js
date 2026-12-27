import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNegaraStore = defineStore('negara', () => {
  // Struktur data template negara (konten detail dapat diisi nanti)
  const countries = ref([
    {
      id: 'id',
      nama: 'Indonesia',
      kode: 'ID',
      benua: 'Asia',
      gambarPlaceholder: '[Gambar Negara: Indonesia]',
      deskripsi: '[Template deskripsi singkat mengenai negara Indonesia akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
    {
      id: 'jp',
      nama: 'Jepang',
      kode: 'JP',
      benua: 'Asia',
      gambarPlaceholder: '[Gambar Negara: Jepang]',
      deskripsi: '[Template deskripsi singkat mengenai negara Jepang akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
    {
      id: 'us',
      nama: 'Amerika Serikat',
      kode: 'US',
      benua: 'Amerika Utara',
      gambarPlaceholder: '[Gambar Negara: Amerika Serikat]',
      deskripsi:
        '[Template deskripsi singkat mengenai negara Amerika Serikat akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
    {
      id: 'br',
      nama: 'Brasil',
      kode: 'BR',
      benua: 'Amerika Selatan',
      gambarPlaceholder: '[Gambar Negara: Brasil]',
      deskripsi: '[Template deskripsi singkat mengenai negara Brasil akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
    {
      id: 'fr',
      nama: 'Prancis',
      kode: 'FR',
      benua: 'Eropa',
      gambarPlaceholder: '[Gambar Negara: Prancis]',
      deskripsi: '[Template deskripsi singkat mengenai negara Prancis akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
    {
      id: 'eg',
      nama: 'Mesir',
      kode: 'EG',
      benua: 'Afrika',
      gambarPlaceholder: '[Gambar Negara: Mesir]',
      deskripsi: '[Template deskripsi singkat mengenai negara Mesir akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
    {
      id: 'au',
      nama: 'Australia',
      kode: 'AU',
      benua: 'Oseania',
      gambarPlaceholder: '[Gambar Negara: Australia]',
      deskripsi: '[Template deskripsi singkat mengenai negara Australia akan ditampilkan di sini.]',
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    },
  ])

  const selectedCountryId = ref(null)
  const dynamicCountry = ref(null)
  const searchQuery = ref('')

  const selectedCountry = computed(() => {
    if (!selectedCountryId.value) return null
    return (
      countries.value.find(
        (c) =>
          c.id === selectedCountryId.value ||
          c.kode.toLowerCase() === String(selectedCountryId.value).toLowerCase(),
      ) || dynamicCountry.value
    )
  })

  const filteredCountries = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    if (!q) return countries.value
    return countries.value.filter(
      (c) =>
        c.nama.toLowerCase().includes(q) ||
        c.kode.toLowerCase().includes(q) ||
        c.benua.toLowerCase().includes(q),
    )
  })

  function selectCountry(id) {
    dynamicCountry.value = null
    selectedCountryId.value = String(id).toLowerCase()
  }

  function selectFromMap({ code, name }) {
    const normalizedId = String(code || '').toLowerCase()
    const existing = countries.value.find(
      (c) => c.id === normalizedId || c.kode.toLowerCase() === normalizedId,
    )
    if (existing) {
      dynamicCountry.value = null
      selectedCountryId.value = existing.id
      return existing
    }

    const displayName = name || code || 'Negara'
    const fallback = {
      id: normalizedId,
      nama: displayName,
      kode: String(code || '').toUpperCase(),
      benua: '[Benua]',
      gambarPlaceholder: `[Gambar Negara: ${displayName}]`,
      deskripsi: `[Template deskripsi singkat mengenai negara ${displayName} akan ditampilkan di sini.]`,
      info: {
        ibuKota: '[Ibu Kota]',
        populasi: '[Jumlah Populasi]',
        bahasa: '[Bahasa Resmi]',
        mataUang: '[Mata Uang]',
        luasWilayah: '[Luas Wilayah]',
      },
    }
    dynamicCountry.value = fallback
    selectedCountryId.value = normalizedId
    return fallback
  }

  function clearSelection() {
    selectedCountryId.value = null
    dynamicCountry.value = null
  }

  function getCountryById(id) {
    const normalizedId = String(id || '').toLowerCase()
    return (
      countries.value.find(
        (c) => c.id === normalizedId || c.kode.toLowerCase() === normalizedId,
      ) ||
      (dynamicCountry.value?.id === normalizedId ? dynamicCountry.value : null)
    )
  }

  return {
    countries,
    selectedCountryId,
    searchQuery,
    selectedCountry,
    filteredCountries,
    selectCountry,
    selectFromMap,
    clearSelection,
    getCountryById,
  }
})

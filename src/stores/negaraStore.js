import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNegaraStore = defineStore('negara', () => {
  // Struktur data template negara (konten detail dapat diisi nanti)
  const countries = ref([
    {
      id: 'idn',
      nama: 'Indonesia',
      kode: 'ID',
      benua: 'Asia',
      labelPeta: 'Indonesia',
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
      id: 'jpn',
      nama: 'Jepang',
      kode: 'JP',
      benua: 'Asia',
      labelPeta: 'Jepang',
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
      id: 'usa',
      nama: 'Amerika Serikat',
      kode: 'US',
      benua: 'Amerika Utara',
      labelPeta: 'Amerika Serikat',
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
      id: 'bra',
      nama: 'Brasil',
      kode: 'BR',
      benua: 'Amerika Selatan',
      labelPeta: 'Brasil',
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
      id: 'fra',
      nama: 'Prancis',
      kode: 'FR',
      benua: 'Eropa',
      labelPeta: 'Prancis',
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
      id: 'egy',
      nama: 'Mesir',
      kode: 'EG',
      benua: 'Afrika',
      labelPeta: 'Mesir',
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
      id: 'aus',
      nama: 'Australia',
      kode: 'AU',
      benua: 'Oseania',
      labelPeta: 'Australia',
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
  const searchQuery = ref('')

  const selectedCountry = computed(
    () => countries.value.find((c) => c.id === selectedCountryId.value) || null,
  )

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
    selectedCountryId.value = id
  }

  function clearSelection() {
    selectedCountryId.value = null
  }

  function getCountryById(id) {
    return countries.value.find((c) => c.id === id) || null
  }

  return {
    countries,
    selectedCountryId,
    searchQuery,
    selectedCountry,
    filteredCountries,
    selectCountry,
    clearSelection,
    getCountryById,
  }
})

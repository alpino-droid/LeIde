<script setup>
import { ref } from 'vue'

const nama = ref('')
const pesan = ref('')

function kirimPesan() {
  pesan.value = `Halo, ${nama.value || 'dunia'}!`
}
</script>

<template>
  <div class="halaman">
    <h1>Halaman utama</h1>
    <input v-model="nama" placeholder="Masukkan nama" />
    <button @click="kirimPesan">Kirim pesan</button>
    <p>{{ pesan }}</p>
  </div>
</template>

<style scoped>
.halaman {
  max-width: 6000px;
  margin: 40px auto;
  font-family: sans-serif;
}
</style>

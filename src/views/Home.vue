<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-400 to-yellow-200 p-4">
    <div class="flex items-center justify-center mb-4">
      <img src="@/assets/logo.svg" alt="SimpFinder Logo" class="w-[150px] h-[150px] mr-4 flex-shrink-0">
      <h1 class="text-4xl font-bold text-yellow-400 drop-shadow-2xl">SimpFinder</h1>
    </div>
    <p class="text-2xl text-black mb-8">The Ultimate Simpsons Character Browser</p>

    <div v-if="store.loading" class="text-black mb-4">Loading characters...</div>
    <div v-else-if="store.error" class="text-red-500 mb-4">{{ store.error }}</div>
    <div v-else-if="store.randomCharacter" class="mb-8">
      <img :src="getImageUrl(store.randomCharacter)" alt="Featured Character" class="w-64 h-64 object-cover rounded-lg shadow-2xl border-4 border-yellow-400">
      <h2 class="text-3xl font-bold text-black mt-4 drop-shadow-lg">{{ store.randomCharacter.name }}</h2>
    </div>

    <input
      v-model="searchQuery"
      @input="onInput"
      @keyup.enter="search"
      placeholder="Search characters..."
      class="w-80 p-3 border-2 border-yellow-400 rounded-lg mb-4 text-center font-bold"
      list="characters"
    >

    <datalist id="characters">
      <option v-for="char in filteredSuggestions" :key="char.id" :value="char.name" />
    </datalist>

    <router-link
      to="/search"
      class="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors shadow-lg"
    >
      Browse All Characters
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCharactersStore } from '@/stores/characters'
import { getImageUrl } from '@/services/api'

const router = useRouter()
const store = useCharactersStore()
const searchQuery = ref('')

onMounted(() => {
  store.fetchAll()
})

const search = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value)}`)
  }
}

const onInput = () => {
  const char = store.characters.find(c => c.name === searchQuery.value)
  if (char) {
    router.push(`/character/${char.id}`)
  }
}

const filteredSuggestions = computed(() => {
  if (!searchQuery.value) return []
  return store.characters
    .filter(c => c.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
    .slice(0, 10)
})
</script>
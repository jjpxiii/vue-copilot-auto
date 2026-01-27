<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-400 to-yellow-200 p-4">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-4xl font-bold text-yellow-400 drop-shadow-2xl text-center mb-8">Search Results</h1>

      <input
        v-model="query"
        placeholder="Search characters..."
        class="w-full p-3 border-2 border-yellow-400 rounded-lg mb-4 text-center font-bold"
        list="characters"
      >

      <datalist id="characters">
        <option v-for="char in filteredSuggestions" :key="char.id" :value="char.name" />
      </datalist>

      <div v-if="store.loading" class="text-black mb-4">Loading characters...</div>
      <div v-else-if="store.error" class="text-red-500 mb-4">{{ store.error }}</div>
      <div v-else>
        <p class="text-center text-black mb-4">Showing {{ filtered.length }} characters</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="char in filtered"
          :key="char.id"
          class="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition-shadow"
        >
          <img :src="getImageUrl(char)" :alt="char.name" class="w-full h-48 object-cover rounded-lg mb-4">
          <h3 class="text-xl font-bold text-black">{{ char.name }}</h3>
          <router-link
            :to="`/character/${char.id}`"
            class="bg-yellow-400 text-black px-4 py-2 rounded mt-2 inline-block hover:bg-yellow-500 transition-colors"
          >
            View Details
          </router-link>
        </div>
      </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCharactersStore } from '@/stores/characters'
import { getImageUrl } from '@/services/api'

const route = useRoute()
const router = useRouter()
const store = useCharactersStore()
const query = ref(route.query.q as string || '')

onMounted(() => {
  store.fetchAll()
})

watch(query, (newQuery) => {
  router.replace({ query: newQuery ? { q: newQuery } : {} })
})

const filtered = computed(() => store.filteredCharacters(query.value))

const filteredSuggestions = computed(() => {
  if (!query.value) return []
  return store.characters
    .filter(c => c.name.toLowerCase().includes(query.value.toLowerCase()))
    .slice(0, 10)
})
</script>
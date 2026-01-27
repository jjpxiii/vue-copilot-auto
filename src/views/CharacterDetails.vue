<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-400 to-yellow-200 p-4">
    <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <div v-if="store.loading">Loading...</div>
      <div v-else-if="store.error">{{ store.error }}</div>
      <div v-else-if="store.currentCharacter" class="text-center">
        <img :src="getImageUrl(store.currentCharacter)" :alt="store.currentCharacter.name" class="w-64 h-64 object-cover rounded-lg mx-auto mb-6 shadow-lg">
        <h1 class="text-4xl font-bold text-black mb-4">{{ store.currentCharacter.name }}</h1>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div>
            <h2 class="text-2xl font-bold text-yellow-400 mb-2">Details</h2>
            <p><strong>Age:</strong> {{ store.currentCharacter.age || 'Unknown' }}</p>
            <p><strong>Gender:</strong> {{ store.currentCharacter.gender || 'Unknown' }}</p>
            <p><strong>Occupation:</strong> {{ store.currentCharacter.occupation || 'Unknown' }}</p>
            <p><strong>Status:</strong> {{ store.currentCharacter.status || 'Unknown' }}</p>
          </div>
          <div>
            <h2 class="text-2xl font-bold text-yellow-400 mb-2">Famous Phrases</h2>
            <ul class="list-disc list-inside">
              <li v-for="phrase in store.currentCharacter.phrases" :key="phrase">{{ phrase }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCharactersStore } from '@/stores/characters'
import { getImageUrl } from '@/services/api'

const route = useRoute()
const store = useCharactersStore()

onMounted(() => {
  const id = route.params.id as string
  store.fetchOne(id)
})
</script>
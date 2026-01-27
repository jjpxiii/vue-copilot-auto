import { defineStore } from 'pinia'
import type { Character } from '@/services/api'
import { fetchCharacters, fetchCharacter } from '@/services/api'

export const useCharactersStore = defineStore('characters', {
    state: () => ({
        characters: [] as Character[],
        loading: false,
        error: null as string | null,
        currentCharacter: null as Character | null,
    }),
    getters: {
        filteredCharacters: (state) => (query: string) => {
            if (!query) return state.characters;
            return state.characters.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
        },
        randomCharacter: (state) => {
            if (state.characters.length === 0) return null;
            return state.characters[Math.floor(Math.random() * state.characters.length)];
        }
    },
    actions: {
        async fetchAll() {
            this.loading = true;
            this.error = null;
            try {
                this.characters = await fetchCharacters();
            } catch (e) {
                this.error = e instanceof Error ? e.message : 'Unknown error';
            } finally {
                this.loading = false;
            }
        },
        async fetchOne(id: string) {
            this.loading = true;
            this.error = null;
            try {
                this.currentCharacter = await fetchCharacter(id);
            } catch (e) {
                this.error = e instanceof Error ? e.message : 'Unknown error';
            } finally {
                this.loading = false;
            }
        }
    }
})
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCharactersStore } from '../characters'

describe('characters store', () => {
    beforeEach(() => {
        setActivePinia(createPinia())
    })

    it('should initialize with empty state', () => {
        const store = useCharactersStore()
        expect(store.characters).toEqual([])
        expect(store.loading).toBe(false)
        expect(store.error).toBe(null)
    })

    it('should filter characters', () => {
        const store = useCharactersStore()
        store.characters = [
            { id: 1, name: 'Homer', portrait_path: '' },
            { id: 2, name: 'Marge', portrait_path: '' }
        ]
        expect(store.filteredCharacters('hom')).toEqual([{ id: 1, name: 'Homer', portrait_path: '' }])
    })
})
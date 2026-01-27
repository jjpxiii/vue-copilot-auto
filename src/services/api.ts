export interface Character {
    id: number; // API uses number
    name: string;
    portrait_path: string;
    age?: number;
    gender?: string;
    occupation?: string;
    status?: string;
    phrases?: string[];
    birthdate?: string;
}

const baseURL = 'https://thesimpsonsapi.com/api';

export async function fetchCharacters(): Promise<Character[]> {
    const allCharacters: Character[] = [];
    let url = `${baseURL}/characters`;

    while (url) {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch characters');
        const data = await res.json();
        allCharacters.push(...data.results);
        url = data.next || null; // Next page URL or null
    }

    return allCharacters;
}

export async function fetchCharacter(id: string): Promise<Character> {
    const res = await fetch(`${baseURL}/characters/${id}`);
    if (!res.ok) throw new Error('Failed to fetch character');
    return res.json();
}

export function getImageUrl(character: Character): string {
    return `https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp`;
}
import { http, HttpResponse } from 'msw'

export const handlers = [
    http.get('https://thesimpsonsapi.com/api/characters', () => {
        return HttpResponse.json({
            count: 9,
            next: null,
            prev: null,
            pages: 1,
            results: [
                {
                    id: 1,
                    name: 'Homer Simpson',
                    portrait_path: '/character/1.webp',
                    age: 39,
                    gender: 'Male',
                    occupation: 'Safety Inspector',
                    status: 'Alive',
                    phrases: ['Doh!', 'Why you little...!']
                },
                {
                    id: 2,
                    name: 'Marge Simpson',
                    portrait_path: '/character/2.webp',
                    age: 39,
                    gender: 'Female',
                    occupation: 'Housewife',
                    status: 'Alive',
                    phrases: ['Hrmmm...']
                },
                {
                    id: 3,
                    name: 'Bart Simpson',
                    portrait_path: '/character/3.webp',
                    age: 10,
                    gender: 'Male',
                    occupation: 'Student',
                    status: 'Alive',
                    phrases: ['¡Ay Caramba!', 'Eat my shorts!']
                },
                {
                    id: 4,
                    name: 'Lisa Simpson',
                    portrait_path: '/character/4.webp',
                    age: 8,
                    gender: 'Female',
                    occupation: 'Student',
                    status: 'Alive',
                    phrases: ['If anyone wants me, I\'ll be in my room.']
                },
                {
                    id: 5,
                    name: 'Maggie Simpson',
                    portrait_path: '/character/5.webp',
                    age: 1,
                    gender: 'Female',
                    occupation: 'Baby',
                    status: 'Alive',
                    phrases: ['*suck-suck*']
                },
                {
                    id: 6,
                    name: 'Abraham Simpson',
                    portrait_path: '/character/6.webp',
                    age: 1381,
                    gender: 'Male',
                    occupation: 'Retired',
                    status: 'Alive',
                    phrases: ['Ahh!']
                },
                {
                    id: 9,
                    name: 'Ned Flanders',
                    portrait_path: '/character/9.webp',
                    age: 60,
                    gender: 'Male',
                    occupation: 'The Leftorium',
                    status: 'Alive',
                    phrases: ['Howdily-doodily, neighborino!']
                },
                {
                    id: 13,
                    name: 'Mr. Burns',
                    portrait_path: '/character/13.webp',
                    age: 1381,
                    gender: 'Male',
                    occupation: 'Owner of Springfield Nuclear Power Plant',
                    status: 'Alive',
                    phrases: ['Excellent!']
                }
            ]
        })
    }),
    http.get('https://thesimpsonsapi.com/api/characters/:id', ({ params }) => {
        const { id } = params
        const characters: Record<string, any> = {
            '1': {
                id: 1,
                name: 'Homer Simpson',
                portrait_path: '/character/1.webp',
                age: 39,
                gender: 'Male',
                occupation: 'Safety Inspector',
                status: 'Alive',
                phrases: ['Doh!', 'Why you little...!']
            },
            '2': {
                id: 2,
                name: 'Marge Simpson',
                portrait_path: '/character/2.webp',
                age: 39,
                gender: 'Female',
                occupation: 'Housewife',
                status: 'Alive',
                phrases: ['Hrmmm...']
            },
            '3': {
                id: 3,
                name: 'Bart Simpson',
                portrait_path: '/character/3.webp',
                age: 10,
                gender: 'Male',
                occupation: 'Student',
                status: 'Alive',
                phrases: ['¡Ay Caramba!', 'Eat my shorts!']
            },
            '4': {
                id: 4,
                name: 'Lisa Simpson',
                portrait_path: '/character/4.webp',
                age: 8,
                gender: 'Female',
                occupation: 'Student',
                status: 'Alive',
                phrases: ['If anyone wants me, I\'ll be in my room.']
            },
            '5': {
                id: 5,
                name: 'Maggie Simpson',
                portrait_path: '/character/5.webp',
                age: 1,
                gender: 'Female',
                occupation: 'Baby',
                status: 'Alive',
                phrases: ['*suck-suck*']
            },
            '6': {
                id: 6,
                name: 'Abraham Simpson',
                portrait_path: '/character/6.webp',
                age: 1381,
                gender: 'Male',
                occupation: 'Retired',
                status: 'Alive',
                phrases: ['Ahh!']
            },
            '9': {
                id: 9,
                name: 'Ned Flanders',
                portrait_path: '/character/9.webp',
                age: 60,
                gender: 'Male',
                occupation: 'The Leftorium',
                status: 'Alive',
                phrases: ['Howdily-doodily, neighborino!']
            },
            '13': {
                id: 13,
                name: 'Mr. Burns',
                portrait_path: '/character/13.webp',
                age: 1381,
                gender: 'Male',
                occupation: 'Owner of Springfield Nuclear Power Plant',
                status: 'Alive',
                phrases: ['Excellent!']
            }
        }
        return HttpResponse.json(characters[id as string] || characters['1'])
    })
]
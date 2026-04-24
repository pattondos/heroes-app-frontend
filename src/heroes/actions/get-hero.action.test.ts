import { describe, expect, test } from 'vitest'
import { getHeroAction } from './get-hero.action';

describe('getHeroAction', () => {
    test('Should fetch hero & data return with complete image URL', async() => {
        const result = await getHeroAction('clark-kent');

        expect(result.image).toContain('http');
        expect(result).toStrictEqual(
            {
                id: '1',
                name: 'Clark Kent',
                slug: 'clark-kent',
                alias: 'Superman',
                powers: [
                    'Súper fuerza',
                    'Vuelo',
                    'Visión de calor',
                    'Visión de rayos X',
                    'Invulnerabilidad',
                    'Súper velocidad'
                ],
                description: 'El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.',
                strength: 10,
                intelligence: 8,
                speed: 9,
                durability: 10,
                team: 'Liga de la Justicia',
                image: 'http://localhost:3001/images/1.jpeg',
                firstAppearance: '1938',
                status: 'Active',
                category: 'Hero',
                universe: 'DC'
            })
    });


    test('Should throw an error if hero isn´t found', async() => {
        const slugId = 'batman-2';

        const result = await getHeroAction(slugId).catch((error) => {
            expect(error).toBeDefined();
            expect(error.message).toBe('Request failed with status code 404')
        });
        
        expect(result).toBeUndefined();
    });
});
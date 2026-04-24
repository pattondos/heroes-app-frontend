import { beforeEach, describe, expect, test } from 'vitest'
import AxiosMockAdapter from 'axios-mock-adapter'

import { getHeroesByPage } from './get-heroes-by-page.action';
import { heroApi } from '../api/hero.api';

const BASE_URL = import.meta.env.VITE_API_URL;

describe('getHeroesByPageAction', () => {

    const heroesApiMock = new AxiosMockAdapter(heroApi) 

    beforeEach(() => {
        heroesApiMock.reset();
    })

    test('should return default heroes', async() => {

        heroesApiMock.onGet('/').reply(200, {
            total: 10,
            pages: 2,
            heroes: [
                {
                image: '1.jpg'
                },
                {
                image: '2.jpg'
                },
            ]
        });

        const res = await getHeroesByPage(1);

        expect(res).toStrictEqual({
            total: 10,
            pages: 2,
            heroes:[
                { image: `${BASE_URL}/images/1.jpg` },
                { image: `${BASE_URL}/images/2.jpg` },
            ]
        });

    });

    test('should return the correst heroes when page isnt a number', async() => {

        const respObj = {
            total: 10,
            pages: 2,
            heroes: []
        }

        heroesApiMock.onGet('/').reply(200, respObj);

        await getHeroesByPage('abc' as unknown as number); 

        const req = heroesApiMock.history.get[0].params;
        expect(req).toStrictEqual({
            limit: 6,
            offset:0,
            category: 'all'
        });
    });

    test('should return the correst heroes when page is string a number', async() => {

        const respObj = {
            total: 10,
            pages: 1,
            heroes: []
        }

        heroesApiMock.onGet('/').reply(200, respObj);

        await getHeroesByPage('5' as unknown as number); 

        const req = heroesApiMock.history.get[0].params;
        expect(req).toStrictEqual({ limit: 6, offset: 24, category: 'all' });
    });

    test('should call the API with correct params', async() => {

        const respObj = {
            total: 10,
            pages: 1,
            heroes: []
        }

        heroesApiMock.onGet('/').reply(200, respObj);

        await getHeroesByPage(2, 10, 'heroes'); 

        const req = heroesApiMock.history.get[0].params;
        expect(req).toStrictEqual({ limit: 10, offset: 10, category: 'heroes' });
    });
});
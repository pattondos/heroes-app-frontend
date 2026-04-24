import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { usePaginatedHero } from "./usePaginatedHero";
import { getHeroesByPage } from "../actions/get-heroes-by-page.action";

vi.mock('../actions/get-heroes-by-page.action', () => ({
    getHeroesByPage: vi.fn()
}));

const mockGetHeroesByPage = vi.mocked(getHeroesByPage);
const queryClient = new QueryClient({
    defaultOptions:{
        queries:{
            retry: false,
        }
    }
});

const tankCustomProvider = () => {
    return ( {children}: PropsWithChildren) => (
        <QueryClientProvider client={queryClient} > { children } </QueryClientProvider>

    );
}

describe('usePaginatedHero', () => {

    beforeEach(() => {
        vi.clearAllMocks();
        queryClient.clear();
    });

    test('should return the initial state (isLoading)', () => {
            const { result } = renderHook( () => usePaginatedHero(1, 6), {
                wrapper: tankCustomProvider()
            } );
    
            expect(result.current.isLoading).toBe(true);
            expect(result.current.isError).toBe(false);
            expect(result.current.data).toBeUndefined();
    
    });

    test('should return success state with data whne API call succed', async () => {
        
        const mockHeroesData = {
            total:20,
            pages: 4,
            heroes: []
        };
        
        mockGetHeroesByPage.mockResolvedValue(mockHeroesData);
        
        const { result } = renderHook( () => usePaginatedHero(1, 6), {
            wrapper: tankCustomProvider()
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });

        expect(result.current.status).toBe('success');
        expect(mockGetHeroesByPage).toHaveBeenCalled()
        expect(mockGetHeroesByPage).toHaveBeenCalledWith(1, 6, 'all');
    });

    test('should call geetHeroesByPage with arguments', async () => {
        
        const mockHeroesData = {
            total:20,
            pages: 4,
            heroes: []
        };
        
        mockGetHeroesByPage.mockResolvedValue(mockHeroesData);
        
        const { result } = renderHook( () => usePaginatedHero(1, 6, 'heroes'), {
            wrapper: tankCustomProvider()
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });

        expect(result.current.status).toBe('success');
        expect(mockGetHeroesByPage).toHaveBeenCalled()
        expect(mockGetHeroesByPage).toHaveBeenCalledWith(1, 6, 'heroes');

    });
});
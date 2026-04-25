import { describe, expect, test, vi } from "vitest";
import { appRouter } from "./app.router";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider, useParams } from "react-router";


vi.mock('@/heroes/pages/home/HomePage', () =>({
    HomePage: () => <div data-testid='home-page'></div>
}));

vi.mock('@/heroes/layouts/HeroesLayout', () =>({
    HeroesLayout: () => 
        <div data-testid='heroes-layout'>
            <Outlet/>
        </div>
    }
));

vi.mock('@/heroes/pages/hero/HeroPage', () =>({
    HeroPage: () =>{
            const { slugId = '' } = useParams()
            return( 
                <div data-testid='heroe-page'>HeroPage-{slugId}</div>
            );
        }
    }
));

vi.mock('@/heroes/pages/search/SearchPage', () => ({
    default: () => <div data-testid='search'></div>
}));

describe('app.router', () => {

    test('should be configured as expected', () => {
        expect(appRouter.routes).toMatchSnapshot();
    });

    test('homePage at root path', () =>{
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/'],
        });

        render(<RouterProvider router={router}/>);

        expect(screen.getByTestId('home-page')).toBeDefined();
    });

    test('hero page at /heroes/:slugId', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/heroes/superman'],
        });

        render(<RouterProvider router={router}/>);

        expect(screen.getByTestId('heroe-page').innerHTML).toContain('superman');
    });

    test('render search page at serach path', async() =>{
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/search'],
        });

        render(<RouterProvider router={router}/>);

        expect( await screen.findByTestId('search')).toBeDefined();
    });
    test('redirect to home for unknown routes', () =>{
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/otra-pagina-bien-rara'],
        });

        render(<RouterProvider router={router}/>);
        screen.debug()
        expect(screen.getByTestId('home-page')).toBeDefined();
    });
})
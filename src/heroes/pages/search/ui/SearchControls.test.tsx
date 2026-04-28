import { describe, test, expect } from "vitest";
import SearchControls from "./SearchControls";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

if(typeof window.ResizeObserver === 'undefined'){
    class ResizeObserver{
        observe() {}
        unobserve() {}
        disconnect() {}
    }
    window.ResizeObserver = ResizeObserver
}

const renderWtihRouter = ( initialEntries: string[] = ['/'] ) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
                <SearchControls/>
        </MemoryRouter>
    );
};

describe('SearchControls', () => {

    test('should render SearchControls with default values', () => {
        const { container} = renderWtihRouter();

        expect(container).toMatchSnapshot()

    });

    test('should set input value when search param name is set', () => {
        renderWtihRouter(['/?name=batman']);

        const input = screen.getByPlaceholderText('Search heroes, villains, powers, teams...');
        expect(input.getAttribute('value')).toBe('batman');

    });

    test('should change params when input is changed and ENTER key is pressed', () => {
        renderWtihRouter(['/?name=batman']);

        const input = screen.getByPlaceholderText('Search heroes, villains, powers, teams...');
        expect(input.getAttribute('value')).toBe('batman');

        fireEvent.change(input, { target:{ value: 'Superman'} });
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(input.getAttribute('value')).toBe('Superman');

    });

    test('should change param strength when slider is changed', () => {
        renderWtihRouter(['/?name=batman&active-accordion=advance-filters']);

        const slider = screen.getByRole('slider');
        expect(slider.getAttribute('aria-valuenow')).toBe('0');
        
        fireEvent.keyDown(slider, { key: 'ArrowRight' });
        expect(slider.getAttribute('aria-valuenow')).toBe('1');
    });

    test('should accordion be open when active-accordion param is set', () => {
        renderWtihRouter(['/?name=batman&active-accordion=advance-filters']);
        const accordion = screen.getByTestId('accordion');

        const accordionItem = accordion.querySelector('div');


        expect(accordionItem?.getAttribute('data-state')).toBe('open');
    });
    
    test('should accordion be open when active-accordion param is set', () => {
        renderWtihRouter(['/?name=batman']);
        const accordion = screen.getByTestId('accordion');

        const accordionItem = accordion.querySelector('div');


        expect(accordionItem?.getAttribute('data-state')).toBe('closed');
    });
});
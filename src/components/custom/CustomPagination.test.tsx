import { fireEvent, render, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import CustomPagination from "./CustomPagination";
import { MemoryRouter } from "react-router";
import type { PropsWithChildren } from "react";

vi.mock('../ui/button', () => ({
    Button: ( { children, ...props }: PropsWithChildren ) => (
        <button {...props}>{children}</button>
    ),
}));

const renderWIthRouter = ( 
        component: React.ReactElement,
        initalEntries?: string[] 
    ) => {
            return render(
                <MemoryRouter initialEntries={initalEntries}>{component}</MemoryRouter>
            );
};


describe('CustomPagination', () => {  

    test('should render component with default values', () => {
        renderWIthRouter(<CustomPagination totalPages={5}/>);

        expect(screen.getByText('Anterior')).toBeDefined();
        expect(screen.getByText('Siguiente')).toBeDefined();

        expect(screen.getByText('1')).toBeDefined();
        expect(screen.getByText('2')).toBeDefined();
        expect(screen.getByText('3')).toBeDefined();
        expect(screen.getByText('4')).toBeDefined();
        expect(screen.getByText('5')).toBeDefined();

    });
    
    test('should disabled previous button when page is 1', () => {
        renderWIthRouter(<CustomPagination totalPages={5}/>);

        const previousButton = screen.getByText('Anterior');

        expect(previousButton.getAttributeNames()).toContain('disabled');
    });

    test('should disabled next button when page is last one', () => {
        renderWIthRouter(<CustomPagination totalPages={5}/>, ['/?page=5']);

        const nextButton = screen.getByText('Siguiente');

        expect(nextButton.getAttributeNames()).toContain('disabled');
    });

    test('should disabled button 3 when page is 3', () => {
        renderWIthRouter(<CustomPagination totalPages={6}/>, ['/?page=3']);

        const button2 = screen.getByText('2');
        const button3 = screen.getByText('3');

        expect(button2.getAttribute('variant')).toBe('outline');
        expect(button3.getAttribute('variant')).toBe('default');
    });

    test('should chage page when click on number button', () => {
        renderWIthRouter(<CustomPagination totalPages={5}/>, ['/?page=3']);

        const button2 = screen.getByText('2');
        const button3 = screen.getByText('3');

        expect(button2.getAttribute('variant')).toBe('outline');
        expect(button3.getAttribute('variant')).toBe('default');

        fireEvent.click(button2);

        expect(button2.getAttribute('variant')).toBe('default');
        expect(button3.getAttribute('variant')).toBe('outline');

    });
});
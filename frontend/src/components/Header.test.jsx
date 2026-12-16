import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { Header } from './Header'

function LocationDisplay() {
    const location = useLocation()
    return <div data-testid="location">{location.pathname + location.search}</div>
}

function renderHeader(cart = [], search) {
    return render(
        <MemoryRouter>
            <Header cart={cart} search={search} />
            <Routes>
                <Route path="*" element={<LocationDisplay />} />
            </Routes>
        </MemoryRouter>,
    )
}

describe('Header component', () => {
    it('shows the total quantity of items in the cart', () => {
        renderHeader([{ quantity: 2 }, { quantity: 3 }])
        expect(screen.getByText('5')).toHaveClass('cart-quantity')
    })

    it('shows 0 for an empty cart', () => {
        renderHeader([])
        expect(screen.getByText('0')).toHaveClass('cart-quantity')
    })

    it('prefills the search input', () => {
        renderHeader([], 'socks')
        expect(screen.getByPlaceholderText('Search')).toHaveValue('socks')
    })

    it('navigates to the search URL when the search button is clicked', async () => {
        const user = userEvent.setup()
        renderHeader()

        await user.type(screen.getByPlaceholderText('Search'), 'socks')
        await user.click(screen.getByRole('button'))

        expect(screen.getByTestId('location')).toHaveTextContent('/?search=socks')
    })

    it('links to the orders and checkout pages', () => {
        renderHeader()
        expect(screen.getByRole('link', { name: 'Orders' })).toHaveAttribute('href', '/orders')
        expect(screen.getByRole('link', { name: /Cart/ })).toHaveAttribute('href', '/checkout')
    })
})

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { HomePage } from './HomePage'

const product = {
    id: 'product-1',
    image: 'images/products/athletic-cotton-socks-6-pairs.jpg',
    name: 'Black and Gray Athletic Cotton Socks - 6 Pairs',
    rating: {
        stars: 4.5,
        count: 87,
    },
    priceCents: 1090,
    keywords: ['socks', 'sports', 'apparel'],
}

describe('Home page component', () => {
    let fetchMock

    beforeEach(() => {
        fetchMock = vi.fn()
        vi.stubGlobal('fetch', fetchMock)
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('loads and displays products without a search query', async () => {
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => [product],
        })

        render(
            <MemoryRouter>
                <HomePage cart={[]} loadCart={vi.fn()} />
            </MemoryRouter>,
        )

        expect(await screen.findByText(product.name)).toBeInTheDocument()
        expect(fetchMock).toHaveBeenCalledWith('/api/products/')
    })

    it('loads products using the search query from the URL', async () => {
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => [product],
        })

        render(
            <MemoryRouter initialEntries={['/?search=athletic%20socks']}>
                <HomePage cart={[]} loadCart={vi.fn()} />
            </MemoryRouter>,
        )

        expect(await screen.findByText(product.name)).toBeInTheDocument()
        expect(fetchMock).toHaveBeenCalledWith(
            '/api/products?search=athletic%20socks',
        )
        expect(screen.getByPlaceholderText('Search')).toHaveValue(
            'athletic socks',
        )
    })

    it('displays an error when products cannot be loaded', async () => {
        fetchMock.mockResolvedValueOnce({
            ok: false,
            status: 500,
        })

        render(
            <MemoryRouter>
                <HomePage cart={[]} loadCart={vi.fn()} />
            </MemoryRouter>,
        )

        expect(await screen.findByRole('alert')).toHaveTextContent(
            'Request failed: 500',
        )
    })
})

import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import axios from 'axios'
import App from './App'

vi.mock('axios')

const cart = [
    {
        id: 'c1',
        productId: 'p1',
        quantity: 3,
        deliveryOptionId: '1',
        product: { name: 'Socks', image: 'images/socks.jpg', priceCents: 1090 },
    },
]

function renderApp(path) {
    return render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>,
    )
}

describe('App routing', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({ ok: true, json: async () => [] }),
        )
        axios.get.mockImplementation(async (url) => {
            if (url === '/api/cart-items?expand=product') return { data: cart }
            if (url.startsWith('/api/orders')) return { data: [] }
            if (url.startsWith('/api/delivery-options'))
                return { data: [{ id: '1', priceCents: 0, estimatedDeliveryTimeMs: Date.UTC(2026, 0, 15, 12) }] }
            if (url === '/api/payment-summary')
                return { data: { totalItems: 3, productCostCents: 0, shippingCostCents: 0, totalCostBeforeTaxCents: 0, taxCents: 0, totalCostCents: 0 } }
            throw new Error(`Unexpected request: ${url}`)
        })
    })

    afterEach(() => vi.unstubAllGlobals())

    it('loads the cart and shows its quantity in the header', async () => {
        renderApp('/')
        expect(await screen.findByText('3')).toHaveClass('cart-quantity')
    })

    it('renders the home page at /', async () => {
        renderApp('/')
        expect(await screen.findByPlaceholderText('Search')).toBeInTheDocument()
        expect(fetch).toHaveBeenCalledWith('/api/products/')
    })

    it('renders the orders page at /orders', async () => {
        renderApp('/orders')
        expect(await screen.findByText('Your Orders')).toBeInTheDocument()
    })

    it('renders the checkout page at /checkout', async () => {
        renderApp('/checkout')
        expect(await screen.findByText('Review your order')).toBeInTheDocument()
        expect(await screen.findByText('Socks')).toBeInTheDocument()
    })

    it('renders the 404 page for unknown routes', async () => {
        renderApp('/no-such-page')
        expect(await screen.findByText("We can't find that page")).toBeInTheDocument()
    })

    it('navigates between pages through the header links', async () => {
        const user = userEvent.setup()
        renderApp('/')

        await user.click(await screen.findByRole('link', { name: 'Orders' }))

        expect(await screen.findByText('Your Orders')).toBeInTheDocument()
    })
})

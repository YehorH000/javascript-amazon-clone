import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import axios from 'axios'
import { OrdersPage } from './OrdersPage'

vi.mock('axios')

const orders = [
    {
        id: 'order-1',
        orderTimeMs: Date.UTC(2026, 0, 10, 12),
        totalCostCents: 2398,
        products: [
            {
                productId: 'p1',
                quantity: 2,
                estimatedDeliveryTimeMs: Date.UTC(2026, 0, 15, 12),
                product: { name: 'Socks', image: 'images/socks.jpg' },
            },
        ],
    },
]

describe('OrdersPage component', () => {
    let loadCart

    beforeEach(() => {
        vi.clearAllMocks()
        loadCart = vi.fn()
        axios.get.mockResolvedValue({ data: orders })
        render(
            <MemoryRouter>
                <OrdersPage cart={[]} loadCart={loadCart} />
            </MemoryRouter>,
        )
    })

    it('loads and displays orders', async () => {
        expect(await screen.findByText('Socks')).toBeInTheDocument()
        expect(axios.get).toHaveBeenCalledWith('/api/orders?expand=products')
        expect(screen.getByText('January 10')).toBeInTheDocument()
        expect(screen.getByText('$23.98')).toBeInTheDocument()
        expect(screen.getByText('order-1')).toBeInTheDocument()
        expect(screen.getByText(/Arriving on:\s*January 15/)).toBeInTheDocument()
    })

    it('links to the tracking page', async () => {
        await screen.findByText('Socks')
        expect(screen.getByRole('link', { name: 'Track package' })).toHaveAttribute(
            'href',
            '/tracking/order-1/p1',
        )
    })

    it('adds a product to the cart again', async () => {
        const user = userEvent.setup()
        await user.click(await screen.findByRole('button', { name: 'Add to Cart' }))

        expect(axios.post).toHaveBeenCalledWith('/api/cart-items', {
            productId: 'p1',
            quantity: 1,
        })
        expect(loadCart).toHaveBeenCalled()
    })
})

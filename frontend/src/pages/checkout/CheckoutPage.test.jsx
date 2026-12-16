import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import axios from 'axios'
import { CheckoutPage } from './CheckoutPage'

vi.mock('axios')

const deliveryOptions = [
    { id: '1', priceCents: 0, estimatedDeliveryTimeMs: Date.UTC(2026, 0, 15, 12) },
    { id: '2', priceCents: 499, estimatedDeliveryTimeMs: Date.UTC(2026, 0, 12, 12) },
]
const cart = [
    {
        id: 'c1',
        productId: 'p1',
        quantity: 2,
        deliveryOptionId: '1',
        product: { name: 'Socks', image: 'images/socks.jpg', priceCents: 1090 },
    },
]
const paymentSummary = {
    totalItems: 2,
    productCostCents: 2180,
    shippingCostCents: 0,
    totalCostBeforeTaxCents: 2180,
    taxCents: 218,
    totalCostCents: 2398,
}

describe('CheckoutPage component', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        axios.get.mockImplementation(async (url) => {
            if (url === '/api/delivery-options?expand=estimatedDeliveryTime')
                return { data: deliveryOptions }
            if (url === '/api/payment-summary') return { data: paymentSummary }
            throw new Error(`Unexpected request: ${url}`)
        })
    })

    it('loads and displays cart items and the payment summary', async () => {
        render(
            <MemoryRouter>
                <CheckoutPage cart={cart} loadCart={vi.fn()} />
            </MemoryRouter>,
        )

        expect(screen.getByText('Review your order')).toBeInTheDocument()
        expect(await screen.findByText('Socks')).toBeInTheDocument()
        expect(screen.getByText('Delivery date : Thursday, January 15')).toBeInTheDocument()
        expect(await screen.findByText('$23.98')).toBeInTheDocument()
        expect(screen.getByText(/2 items/)).toBeInTheDocument()
    })
})

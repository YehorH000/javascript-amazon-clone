import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import { DeliveryOptions } from './DeliveryOptions'

vi.mock('axios')

const deliveryOptions = [
    { id: '1', priceCents: 0, estimatedDeliveryTimeMs: Date.UTC(2026, 0, 15, 12) },
    { id: '2', priceCents: 499, estimatedDeliveryTimeMs: Date.UTC(2026, 0, 12, 12) },
]
const cartItem = { productId: 'p1', deliveryOptionId: '1' }

describe('DeliveryOptions component', () => {
    let loadCart

    beforeEach(() => {
        vi.clearAllMocks()
        loadCart = vi.fn()
        render(
            <DeliveryOptions
                deliveryOptions={deliveryOptions}
                cartItem={cartItem}
                loadCart={loadCart}
            />,
        )
    })

    it('displays dates and prices', () => {
        expect(screen.getByText('Thursday, January 15')).toBeInTheDocument()
        expect(screen.getByText('Monday, January 12')).toBeInTheDocument()
        expect(screen.getByText(/FREE/)).toBeInTheDocument()
        expect(screen.getByText(/\$4\.99 - Shipping/)).toBeInTheDocument()
    })

    it('checks the selected option', () => {
        const radios = screen.getAllByRole('radio')
        expect(radios[0]).toBeChecked()
        expect(radios[1]).not.toBeChecked()
    })

    it('updates the delivery option on click', async () => {
        const user = userEvent.setup()

        await user.click(screen.getByText('Monday, January 12'))

        expect(axios.put).toHaveBeenCalledWith('/api/cart-items/p1', { deliveryOptionId: '2' })
        expect(loadCart).toHaveBeenCalled()
    })
})

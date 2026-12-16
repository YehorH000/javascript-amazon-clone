import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import axios from 'axios'
import { PaymentSummary } from './PaymentSummary'

vi.mock('axios')

const paymentSummary = {
    totalItems: 3,
    productCostCents: 4275,
    shippingCostCents: 499,
    totalCostBeforeTaxCents: 4774,
    taxCents: 477,
    totalCostCents: 5251,
}

function renderSummary(summary, loadCart) {
    return render(
        <MemoryRouter initialEntries={['/checkout']}>
            <Routes>
                <Route
                    path="/checkout"
                    element={<PaymentSummary paymentSummary={summary} loadCart={loadCart} />}
                />
                <Route path="/orders" element={<div>Orders page</div>} />
            </Routes>
        </MemoryRouter>,
    )
}

describe('PaymentSummary component', () => {
    beforeEach(() => vi.clearAllMocks())

    it('displays the payment amounts', () => {
        renderSummary(paymentSummary, vi.fn())

        expect(screen.getByText('Items (3):')).toBeInTheDocument()
        expect(screen.getByText('$42.75')).toBeInTheDocument()
        expect(screen.getByText('$4.99')).toBeInTheDocument()
        expect(screen.getByText('$47.74')).toBeInTheDocument()
        expect(screen.getByText('$4.77')).toBeInTheDocument()
        expect(screen.getByText('$52.51')).toBeInTheDocument()
    })

    it('shows no order button until the summary is loaded', () => {
        renderSummary(null, vi.fn())
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    it('places the order and goes to the orders page', async () => {
        const user = userEvent.setup()
        const loadCart = vi.fn()
        renderSummary(paymentSummary, loadCart)

        await user.click(screen.getByRole('button', { name: 'Place your order' }))

        expect(axios.post).toHaveBeenCalledWith('/api/orders')
        expect(loadCart).toHaveBeenCalled()
        expect(await screen.findByText('Orders page')).toBeInTheDocument()
    })
})

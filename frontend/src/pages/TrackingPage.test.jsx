import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import axios from 'axios'
import { TrackingPage } from './TrackingPage'

vi.mock('axios')

const orderTimeMs = Date.UTC(2026, 0, 10, 12)
const deliveryMs = Date.UTC(2026, 0, 20, 12) // 10 days later
const DAY = 24 * 60 * 60 * 1000

const order = {
    id: 'order-1',
    orderTimeMs,
    products: [
        {
            productId: 'p1',
            quantity: 2,
            estimatedDeliveryTimeMs: deliveryMs,
            product: { name: 'Socks', image: 'images/socks.jpg' },
        },
    ],
}

function renderTracking(nowMs) {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(nowMs)
    axios.get.mockResolvedValue({ data: order })
    return render(
        <MemoryRouter initialEntries={['/tracking/order-1/p1']}>
            <Routes>
                <Route
                    path="/tracking/:orderId/:productId"
                    element={<TrackingPage cart={[]} />}
                />
            </Routes>
        </MemoryRouter>,
    )
}

describe('TrackingPage component', () => {
    beforeEach(() => vi.clearAllMocks())
    afterEach(() => vi.useRealTimers())

    it('loads the order and shows the product', async () => {
        renderTracking(orderTimeMs + 1 * DAY)

        expect(await screen.findByText('Socks')).toBeInTheDocument()
        expect(axios.get).toHaveBeenCalledWith('/api/orders/order-1?expand=products')
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument()
        expect(screen.getByText(/Arriving on\s*Tuesday, January 20/)).toBeInTheDocument()
    })

    it('marks the order as preparing at the start', async () => {
        renderTracking(orderTimeMs + 1 * DAY)

        await screen.findByText('Socks')
        expect(screen.getByText('Preparing')).toHaveClass('current-status')
        expect(screen.getByText('Delivered')).not.toHaveClass('current-status')
        expect(document.querySelector('.progress-bar')).toHaveStyle({ width: '10%' })
    })

    it('shows the order as delivered when the date has passed', async () => {
        renderTracking(deliveryMs + 1 * DAY)

        await screen.findByText('Socks')
        expect(screen.getByText('Delivered', { selector: '.progress-label' })).toHaveClass(
            'current-status',
        )
        expect(screen.getByText(/Delivered on/)).toBeInTheDocument()
        expect(document.querySelector('.progress-bar')).toHaveStyle({ width: '100%' })
    })
})

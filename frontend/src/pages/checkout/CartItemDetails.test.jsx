import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import { CartItemDetails } from './CartItemDetails'

vi.mock('axios')

const cartItem = {
    productId: 'p1',
    quantity: 2,
    product: { name: 'Socks', image: 'images/socks.jpg', priceCents: 1090 },
}

describe('CartItemDetails component', () => {
    let loadCart

    beforeEach(() => {
        vi.clearAllMocks()
        loadCart = vi.fn()
        render(<CartItemDetails cartItem={cartItem} loadCart={loadCart} />)
    })

    it('displays the product details', () => {
        expect(screen.getByText('Socks')).toBeInTheDocument()
        expect(screen.getByText('$10.90')).toBeInTheDocument()
        expect(screen.getByText('2')).toBeInTheDocument()
    })

    it('updates the quantity', async () => {
        const user = userEvent.setup()

        await user.click(screen.getByText('Update'))
        const input = screen.getByRole('textbox')
        await user.clear(input)
        await user.type(input, '5')
        await user.click(screen.getByText('Update'))

        expect(axios.put).toHaveBeenCalledWith('/api/cart-items/p1', { quantity: 5 })
        expect(loadCart).toHaveBeenCalled()
    })

    it('cancels the quantity edit with Escape', async () => {
        const user = userEvent.setup()

        await user.click(screen.getByText('Update'))
        await user.type(screen.getByRole('textbox'), '9{Escape}')

        expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
        expect(axios.put).not.toHaveBeenCalled()
    })

    it('deletes the item', async () => {
        const user = userEvent.setup()

        await user.click(screen.getByText('Delete'))

        expect(axios.delete).toHaveBeenCalledWith('/api/cart-items/p1')
        expect(loadCart).toHaveBeenCalled()
    })
})

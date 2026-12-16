import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { NotFoundPage } from './NotFoundPage'

describe('NotFoundPage component', () => {
    it('displays the message and links back', () => {
        render(
            <MemoryRouter>
                <NotFoundPage cart={[]} />
            </MemoryRouter>,
        )

        expect(
            screen.getByRole('heading', { name: "We can't find that page" }),
        ).toBeInTheDocument()
        expect(
            screen.getByRole('link', { name: 'Go to homepage' }),
        ).toHaveAttribute('href', '/')
        expect(
            screen.getByRole('link', { name: 'View your orders' }),
        ).toHaveAttribute('href', '/orders')
    })
})

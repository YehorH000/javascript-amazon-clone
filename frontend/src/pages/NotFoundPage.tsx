import { Header } from '../components/Header'
import { Link } from 'react-router'
import './NotFoundPage.css'
import type { CartItem } from '../types/CartItem'

export function NotFoundPage({ cart }: { cart: CartItem[] }) {
    return (
        <>
            <title>Page not found</title>

            <Header cart={cart} search="" />

            <main className="not-found-page">
                <section className="not-found-card">
                    <div className="not-found-code" aria-hidden="true">
                        404
                    </div>
                    <p className="not-found-eyebrow">Page not found</p>
                    <h1 className="not-found-title">We can't find that page</h1>
                    <p className="not-found-description">
                        The page may have moved, or the address might be
                        incorrect. Let’s get you back to shopping.
                    </p>
                    <div className="not-found-actions">
                        <Link className="not-found-home-button" to="/">
                            Go to homepage
                        </Link>
                        <Link className="not-found-orders-link" to="/orders">
                            View your orders
                        </Link>
                    </div>
                </section>
            </main>
        </>
    )
}

import { Header } from '../../components/Header.jsx'
import { ProductsGrid } from './ProductsGrid'
import './HomePage.css'

export function HomePage({ cart, products, error, loadCart }) {
    return (
        <>
            <title>Home</title>
            <link rel="icon" href="/home-favicon.png" />

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid
                    products={products}
                    error={error}
                    loadCart={loadCart}
                />
            </div>
        </>
    )
}

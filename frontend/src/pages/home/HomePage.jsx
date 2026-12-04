import { useSearchParams } from 'react-router'
import { useState, useEffect } from 'react'
import { Header } from '../../components/Header.jsx'
import { ProductsGrid } from './ProductsGrid'
import './HomePage.css'

async function getProducts(search) {
    const response = await fetch(
        search
            ? `/api/products?search=${encodeURIComponent(search)}`
            : '/api/products/',
    )
    if (!response.ok) throw new Error(`Request failed: ${response.status}`)

    return response.json()
}

export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)

    const [searchParams] = useSearchParams()
    const search = searchParams.get('search')

    useEffect(() => {
        getProducts(search)
            .then((response) => {
                setProducts(response)
            })
            .catch((error) => setError(error.message))
    }, [search])

    return (
        <>
            <title>Home</title>
            <link rel="icon" href="/home-favicon.png" />

            <Header cart={cart} search={search} key={search ?? ''} />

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

import axios from 'axios'
import { useState, useEffect } from 'react'
import { Header } from '../components/Header'
import checkmark from '../assets/images/icons/checkmark.png'
import './HomePage.css'

async function getProducts() {
    const response = await fetch('http://localhost:3000/api/products/')
    if (!response.ok) throw new Error(`Request failed: ${response.status}`)

    return response.json()
}

export function HomePage() {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [error, setError] = useState(null)

    useEffect(() => {
        getProducts()
            .then((response) => setProducts(response)) // .then(setProducts)
            .catch((error) => setError(error.message))

        axios.get('http://localhost:3000/api/cart-items/').then((response) => {
            setCart(response.data)
        })
    }, [])

    return (
        <>
            <title>Home</title>
            <link rel="icon" href="/home-favicon.png" />

            <Header cart={cart} />

            <div className="home-page">
                <div className="products-grid">
                    {error && (
                        <p role="alert">Can not load the page: {error}</p>
                    )}
                    {products.map((product) => {
                        return (
                            <div key={product.id} className="product-container">
                                <div className="product-image-container">
                                    <img
                                        className="product-image"
                                        src={product.image}
                                    />
                                </div>

                                <div className="product-name limit-text-to-2-lines">
                                    {product.name}
                                </div>

                                <div className="product-rating-container">
                                    <img
                                        className="product-rating-stars"
                                        src={`images/ratings/rating-${product.rating.stars * 10}.png`}
                                    />
                                    <div className="product-rating-count link-primary">
                                        {product.count}
                                    </div>
                                </div>

                                <div className="product-price">
                                    ${(product.priceCents / 100).toFixed(2)}
                                </div>

                                <div className="product-quantity-container">
                                    <select>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                        <option value="6">6</option>
                                        <option value="7">7</option>
                                        <option value="8">8</option>
                                        <option value="9">9</option>
                                        <option value="10">10</option>
                                    </select>
                                </div>

                                <div className="product-spacer"></div>

                                <div className="added-to-cart">
                                    <img src={checkmark} />
                                    Added
                                </div>

                                <button className="add-to-cart-button button-primary">
                                    Add to Cart
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

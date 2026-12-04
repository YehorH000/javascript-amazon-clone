import axios from 'axios'
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

async function getProducts() {
    const response = await fetch('/api/products/')
    if (!response.ok) throw new Error(`Request failed: ${response.status}`)

    return response.json()
}

function App() {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [error, setError] = useState(null)

    useEffect(() => {
        getProducts()
            .then((response) => setProducts(response)) // .then(setProducts)
            .catch((error) => setError(error.message))

        const getCartItems = async () => {
            const response = await axios.get('/api/cart-items?expand=product')
            setCart(response.data)
        }
        getCartItems()

        // axios.get('/api/cart-items?expand=product').then((response) => {
        //     setCart(response.data)
        // })
    }, [])

    return (
        <Routes>
            <Route
                element={
                    <HomePage error={error} cart={cart} products={products} />
                }
                index
            />
            <Route
                element={<CheckoutPage cart={cart} products={products} />}
                path="/checkout"
            />
            <Route element={<OrdersPage cart={cart} />} path="/orders" />
            <Route
                element={<TrackingPage cart={cart} />}
                path="/tracking/:orderId/:productId"
            />
            <Route element={<NotFoundPage cart={cart} />} path="*" />
        </Routes>
    )
}

export default App

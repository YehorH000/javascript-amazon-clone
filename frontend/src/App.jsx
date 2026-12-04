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

// Reset
// fetch('/api/reset', { method: 'POST' })
//   .then((response) => {
//     if (!response.ok) throw new Error(`Reset failed: ${response.status}`)
//     window.location.reload()
//   })
//   .catch(console.error)

function App() {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [error, setError] = useState(null)

    const loadCart = async () => {
        const response = await axios.get('/api/cart-items?expand=product')
        setCart(response.data)
    }

    useEffect(() => {
        getProducts()
            .then((response) => setProducts(response)) // .then(setProducts)
            .catch((error) => setError(error.message))

        axios
            .get('/api/cart-items?expand=product')
            .then((response) => setCart(response.data))

        // axios.get('/api/cart-items?expand=product').then((response) => {
        //     setCart(response.data)
        // })
    }, [])

    return (
        <Routes>
            <Route
                element={
                    <HomePage
                        error={error}
                        cart={cart}
                        products={products}
                        loadCart={loadCart}
                    />
                }
                index
            />
            <Route
                element={
                    <CheckoutPage
                        cart={cart}
                        products={products}
                        loadCart={loadCart}
                    />
                }
                path="/checkout"
            />
            <Route
                element={<OrdersPage cart={cart} loadCart={loadCart} />}
                path="/orders"
            />
            <Route
                element={<TrackingPage cart={cart} />}
                path="/tracking/:orderId/:productId"
            />
            <Route element={<NotFoundPage cart={cart} />} path="*" />
        </Routes>
    )
}

export default App

import axios from 'axios'
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

function App() {
    const [cart, setCart] = useState([])

    const loadCart = async () => {
        const response = await axios.get('/api/cart-items?expand=product')
        setCart(response.data)
    }

    useEffect(() => {
        axios
            .get('/api/cart-items?expand=product')
            .then((response) => setCart(response.data))
    }, [])

    return (
        <Routes>
            <Route
                element={<HomePage cart={cart} loadCart={loadCart} />}
                index
            />
            <Route
                element={<CheckoutPage cart={cart} loadCart={loadCart} />}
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

import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import './App.css'

function App() {
    return (
        <Routes>
            <Route element={<HomePage />} index />
            <Route element={<CheckoutPage />} path="checkout" />
            <Route element={<OrdersPage />} path="orders" />
            <Route element={<TrackingPage />} path="tracking" />
        </Routes>
    )
}

export default App

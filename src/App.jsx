import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage'
import './App.css'

function App() {
    return (
        <Routes>
            <Route element={<HomePage />} index />
            <Route element={<CheckoutPage />} path="checkout" />
        </Routes>
    )
}

export default App

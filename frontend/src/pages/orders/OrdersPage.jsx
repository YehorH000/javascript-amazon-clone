import axios from 'axios'
import { useState, useEffect } from 'react'
import { Header } from '../../components/Header'
import { OrdersGrid } from './OrdersGrid'

import './OrdersPage.css'

export function OrdersPage({ cart, loadCart }) {
    const [orders, setOrders] = useState([])

    useEffect(() => {
        const fetchOrders = async () => {
            const response = await axios.get('/api/orders?expand=products')
            setOrders(response.data)
        }

        fetchOrders()

        // axios.get('/api/orders?expand=products').then((response) => {
        //     setOrders(response.data)
        // })
    }, [])

    return (
        <>
            <title>Orders</title>
            <link rel="icon" href="/orders-favicon.png" />

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrdersGrid orders={orders} loadCart={loadCart} />
            </div>
        </>
    )
}

import axios from 'axios'
import dayjs from 'dayjs'
import { Link, useParams } from 'react-router'
import { useEffect, useState } from 'react'
import { Header } from '../components/Header'
import './TrackingPage.css'

export function TrackingPage({ cart }) {
    const { orderId, productId } = useParams()
    const [order, setOrder] = useState(null)
    let isPreparing
    let isShipped
    let isDelivered

    useEffect(() => {
        axios.get(`/api/orders/${orderId}?expand=products`).then((response) => {
            setOrder(response.data)
        })
    }, [orderId])

    if (!order) return null
    // console.log(order)

    const orderProduct = order.products.find(
        (product) => productId === product.productId,
    )

    const totalDeliveryTimeMs =
        orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs
    const timePassendMs = dayjs().valueOf() - order.orderTimeMs
    const deliveryPercent =
        (timePassendMs / totalDeliveryTimeMs) * 100 > 100
            ? 100
            : (timePassendMs / totalDeliveryTimeMs) * 100

    if (deliveryPercent < 33) isPreparing = true
    else if (deliveryPercent >= 33 && deliveryPercent < 100) isShipped = true
    else isDelivered = true

    return (
        <>
            <title>Tracking</title>
            <link rel="icon" href="/tracking-favicon.png" />

            <Header cart={cart} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link
                        className="back-to-orders-link link-primary"
                        to="/orders"
                    >
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveryPercent === 100 ? 'Delivered' : 'Arriving'} on
                        {dayjs(orderProduct.estimatedDeliveryTimeMs).format(
                            'dddd, MMMM D',
                        )}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {orderProduct.quantity}
                    </div>

                    <img
                        className="product-image"
                        src={orderProduct.product.image}
                    />

                    <div className="progress-labels-container">
                        <div
                            className={`progress-label ${isPreparing && 'current-status'}`}
                        >
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped}`}>
                            Shipped
                        </div>
                        <div
                            className={`progress-label ${isDelivered && 'current-status'}`}
                        >
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div
                            className="progress-bar"
                            style={{ width: `${deliveryPercent}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </>
    )
}

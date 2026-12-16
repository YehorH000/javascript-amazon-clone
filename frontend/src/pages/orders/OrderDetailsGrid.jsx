import axios from 'axios'
import dayjs from 'dayjs'
import { Fragment } from 'react'
import { Link } from 'react-router'
import buyAgain from '../../assets/images/icons/buy-again.png'

export function OrderDetailsGrid({ order, loadCart }) {
    const addToCart = async (product) => {
        console.log(product)
        await axios.post('/api/cart-items', {
            productId: product.productId,
            quantity: 1,
        })
        await loadCart()
    }
    return (
        <div className="order-details-grid">
            {order.products.map((product) => {
                const productDetails = product.product
                return (
                    <Fragment key={product.productId}>
                        <div className="product-image-container">
                            <img src={productDetails.image} />
                        </div>

                        <div className="product-details">
                            <div className="product-name">
                                {productDetails.name}
                            </div>
                            <div className="product-delivery-date">
                                Arriving on:
                                {dayjs(product.estimatedDeliveryTimeMs).format(
                                    'MMMM D',
                                )}
                            </div>
                            <div className="product-quantity">
                                Quantity:
                                {product.quantity}
                            </div>
                            <button
                                className="buy-again-button button-primary"
                                onClick={() => {
                                    addToCart(product)
                                }}
                            >
                                <img
                                    className="buy-again-icon"
                                    src={buyAgain}
                                />
                                <span className="buy-again-message">
                                    Add to Cart
                                </span>
                            </button>
                        </div>

                        <div className="product-actions">
                            <Link
                                to={`/tracking/${order.id}/${product.productId}`}
                            >
                                <button className="track-package-button button-secondary">
                                    Track package
                                </button>
                            </Link>
                        </div>
                    </Fragment>
                )
            })}
        </div>
    )
}

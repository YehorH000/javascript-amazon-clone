import { DeliveryOptions } from './DeliveryOptions'
import { CartItemDetails } from './CartItemDetails'
import { DeliveryDate } from './DeliveryDate'

export function OrderSummary({ deliveryOptions, cart, loadCart }) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 &&
                cart.map((cartItem) => {
                    // const product = products.find(
                    //     (product) => product.id === cartItem.productId,
                    // )
                    const selectedDeliveryOption = deliveryOptions.find(
                        (deliveryOption) =>
                            deliveryOption.id === cartItem.deliveryOptionId,
                    )
                    return (
                        <div key={cartItem.id} className="cart-item-container">
                            <DeliveryDate
                                selectedDeliveryOption={selectedDeliveryOption}
                            />

                            <div className="cart-item-details-grid">
                                <CartItemDetails
                                    cartItem={cartItem}
                                    loadCart={loadCart}
                                />

                                <DeliveryOptions
                                    deliveryOptions={deliveryOptions}
                                    cartItem={cartItem}
                                    loadCart={loadCart}
                                />
                            </div>
                        </div>
                    )
                })}
        </div>
    )
}

import axios from 'axios'
import { useEffect, useRef, useState } from 'react'
import { formatMoney } from '../../utils/money.js'

export function CartItemDetails({ cartItem, loadCart }) {
    const [isUpdated, setIsUpdated] = useState(false)
    const [quantity, setQuantity] = useState(cartItem.quantity)
    const quantityInputRef = useRef(null)

    useEffect(() => {
        if (isUpdated) {
            quantityInputRef.current?.focus()
            quantityInputRef.current?.select()
        }
    }, [isUpdated])

    const updateCartItem = async () => {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
            quantity: Number(quantity),
        })
        await loadCart()
    }

    const handleQuantityInputKey = (event) => {
        if (event.key === 'Enter') {
            handleUpdateButton()
        } else if (event.key === 'Escape') {
            setIsUpdated(false)
            setQuantity(cartItem.quantity)
        }
    }

    const handleUpdateButton = () => {
        if (isUpdated) {
            setIsUpdated(false)
            updateCartItem()
        } else {
            setIsUpdated(true)
        }
    }

    const handleUpdateInput = (event) => {
        setQuantity(event.target.value)
    }

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`)
        await loadCart()
    }

    return (
        <>
            <img className="product-image" src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">{cartItem.product.name}</div>
                <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity:
                        {isUpdated ? (
                            <input
                                ref={quantityInputRef}
                                type="text"
                                className="quantity-input"
                                value={quantity}
                                onChange={handleUpdateInput}
                                onKeyDown={handleQuantityInputKey}
                            />
                        ) : (
                            <span className="quantity-label">
                                {cartItem.quantity}
                            </span>
                        )}
                    </span>
                    <span
                        className="update-quantity-link link-primary"
                        onClick={handleUpdateButton}
                    >
                        Update
                    </span>
                    <span
                        className="delete-quantity-link link-primary"
                        onClick={deleteCartItem}
                    >
                        Delete
                    </span>
                </div>
            </div>
        </>
    )
}

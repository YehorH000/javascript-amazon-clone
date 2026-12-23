import type { Product } from './Product'

export type CartItem = {
    id: number
    productId: string
    quantity: number
    deliveryOptionId: string
}

export type CartItemWithProduct = CartItem & {
    product: Product
}

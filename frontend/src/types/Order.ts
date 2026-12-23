import type { Product } from './Product'

export interface Order {
    id: string
    orderTimeMs: number
    totalCostCents: number
    products: OrderItemWithProduct[]
    // createdAt: string,
    // updatedAt: string
}

export interface OrderItem {
    productId: string
    quantity: number
    estimatedDeliveryTimeMs: number
}

export interface OrderItemWithProduct extends OrderItem {
    product: Product
}

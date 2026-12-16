import { Product } from './Product'

export function ProductsGrid({ products, error, loadCart }) {
    return (
        <div className="products-grid">
            {error && <p role="alert">Can not load the page: {error}</p>}
            {products.map((product) => {
                return (
                    <Product
                        key={product.id}
                        product={product}
                        loadCart={loadCart}
                    />
                )
            })}
        </div>
    )
}

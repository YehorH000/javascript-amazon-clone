import { Header } from '../components/Header'
import { formatMoney } from '../utils/money.js'
import checkmark from '../assets/images/icons/checkmark.png'
import './HomePage.css'

export function HomePage({ cart, products, error }) {
    return (
        <>
            <title>Home</title>
            <link rel="icon" href="/home-favicon.png" />

            <Header cart={cart} />

            <div className="home-page">
                <div className="products-grid">
                    {error && (
                        <p role="alert">Can not load the page: {error}</p>
                    )}
                    {products.map((product) => {
                        return (
                            <div key={product.id} className="product-container">
                                <div className="product-image-container">
                                    <img
                                        className="product-image"
                                        src={product.image}
                                    />
                                </div>

                                <div className="product-name limit-text-to-2-lines">
                                    {product.name}
                                </div>

                                <div className="product-rating-container">
                                    <img
                                        className="product-rating-stars"
                                        src={`images/ratings/rating-${product.rating.stars * 10}.png`}
                                    />
                                    <div className="product-rating-count link-primary">
                                        {product.count}
                                    </div>
                                </div>

                                <div className="product-price">
                                    {formatMoney(product.priceCents)}
                                </div>

                                <div className="product-quantity-container">
                                    <select>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                        <option value="6">6</option>
                                        <option value="7">7</option>
                                        <option value="8">8</option>
                                        <option value="9">9</option>
                                        <option value="10">10</option>
                                    </select>
                                </div>

                                <div className="product-spacer"></div>

                                <div className="added-to-cart">
                                    <img src={checkmark} />
                                    Added
                                </div>

                                <button className="add-to-cart-button button-primary">
                                    Add to Cart
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

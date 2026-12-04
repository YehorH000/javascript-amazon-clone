import { NavLink, useNavigate } from 'react-router'
import { useState } from 'react'
import searchIcon from '../assets/images/icons/search-icon.png'
import cartIcon from '../assets/images/icons/cart-icon.png'
import './Header.css'

export function Header({ cart, search }) {
    const [searchInput, setSearchInput] = useState(search ?? '')
    const navigate = useNavigate()

    let totalQuantity = 0

    const handleSearchInput = (event) => {
        setSearchInput(event.target.value)
    }

    const handleSearchButton = () => {
        navigate(`/?search=${searchInput}`)
        console.log(searchInput)
    }

    for (let cartItem of cart) {
        totalQuantity += cartItem.quantity
    }

    return (
        <div className="header">
            <div className="left-section">
                <NavLink to="/" className="header-link brand-link">
                    Shop
                </NavLink>
            </div>

            <div className="middle-section">
                <input
                    className="search-bar"
                    type="text"
                    placeholder="Search"
                    value={searchInput}
                    onChange={handleSearchInput}
                />

                <button className="search-button" onClick={handleSearchButton}>
                    <img className="search-icon" src={searchIcon} />
                </button>
            </div>

            <div className="right-section">
                <NavLink className="orders-link header-link" to="/orders">
                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink className="cart-link header-link" to="/checkout">
                    <img className="cart-icon" src={cartIcon} />
                    <div className="cart-quantity">{totalQuantity}</div>
                    <div className="cart-text">Cart</div>
                </NavLink>
            </div>
        </div>
    )
}

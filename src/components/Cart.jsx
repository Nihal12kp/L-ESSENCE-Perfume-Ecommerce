import { useCart } from '../context/CartContext';
import './Cart.css';

import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const navigate = useNavigate();
    const {
        cartItems,
        isCartOpen,
        toggleCart,
        removeFromCart,
        updateQuantity,
        cartTotal
    } = useCart();

    const handleCheckout = () => {
        toggleCart();
        navigate('/checkout');
    };

    if (!isCartOpen) return null;

    return (
        <div className="cart-overlay">
            <div className="cart-backdrop" onClick={toggleCart}></div>
            <div className="cart-sidebar slide-in-right">
                <div className="cart-header">
                    <h2>Your Bag ({cartItems.length})</h2>
                    <button className="close-btn" onClick={toggleCart}>×</button>
                </div>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your cart is empty.</p>
                            <button className="btn-text" onClick={toggleCart}>Continue Shopping</button>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className="cart-item-details">
                                    <div className="cart-item-header">
                                        <h3>{item.name}</h3>
                                        <span className="cart-item-price">${item.price * item.quantity}</span>
                                    </div>
                                    <p className="cart-item-variant">50ml</p>
                                    <div className="cart-item-controls">
                                        <div className="quantity-controls">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Subtotal</span>
                            <span>${cartTotal}</span>
                        </div>
                        <p className="shipping-text">Shipping & taxes calculated at checkout</p>
                        <button className="btn-checkout">Checkout</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;

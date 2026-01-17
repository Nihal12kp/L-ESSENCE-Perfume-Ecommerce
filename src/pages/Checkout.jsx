import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import './Auth.css'; // Reuse form styles

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { placeOrder, currentUser } = useShop();
    const navigate = useNavigate();

    const [shipping, setShipping] = useState({
        name: currentUser ? currentUser.name : '',
        address: '',
        city: '',
        zip: ''
    });

    const [payment, setPayment] = useState({
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        const orderData = {
            customer: shipping.name,
            address: `${shipping.address}, ${shipping.city} ${shipping.zip}`,
            total: cartTotal,
            items: cartItems,
            userId: currentUser ? currentUser.id : null
        };

        placeOrder(orderData);
        clearCart();
        navigate('/order-success');
    };

    if (cartItems.length === 0) {
        return <div className="container" style={{ marginTop: '100px', textAlign: 'center' }}>Your cart is empty.</div>;
    }

    return (
        <div className="container fade-in-up" style={{ paddingTop: '100px', paddingBottom: '50px' }}>
            <h1 className="text-gold" style={{ marginBottom: '2rem', textAlign: 'center' }}>Checkout</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Forms */}
                <div>
                    <h3 style={{ marginBottom: '1rem' }}>Shipping Details</h3>
                    <form id="checkout-form" onSubmit={handlePlaceOrder}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input className="form-control" required value={shipping.name} onChange={e => setShipping({ ...shipping, name: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input className="form-control" required value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label>City</label>
                                <input className="form-control" required value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Zip Code</label>
                                <input className="form-control" required value={shipping.zip} onChange={e => setShipping({ ...shipping, zip: e.target.value })} />
                            </div>
                        </div>

                        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Payment Details (Mock)</h3>
                        <div className="form-group">
                            <label>Card Number</label>
                            <input className="form-control" placeholder="0000 0000 0000 0000" required maxLength="19" value={payment.cardNumber} onChange={e => setPayment({ ...payment, cardNumber: e.target.value })} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label>Expiry</label>
                                <input className="form-control" placeholder="MM/YY" required maxLength="5" value={payment.expiry} onChange={e => setPayment({ ...payment, expiry: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>CVV</label>
                                <input className="form-control" placeholder="123" required maxLength="3" value={payment.cvv} onChange={e => setPayment({ ...payment, cvv: e.target.value })} />
                            </div>
                        </div>
                    </form>
                </div>

                {/* Summary */}
                <div style={{ background: 'var(--color-bg-soft)', padding: '2rem', borderRadius: '8px', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
                    {cartItems.map(item => (
                        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                            <span>{item.name} x {item.quantity}</span>
                            <span>${item.price * item.quantity}</span>
                        </div>
                    ))}
                    <div style={{ borderTop: '1px solid var(--color-glass-border)', margin: '1rem 0', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span className="text-gold">${cartTotal}</span>
                    </div>

                    <button type="submit" form="checkout-form" className="btn-primary" style={{ width: '100%' }}>
                        Pay Now
                    </button>
                    <p style={{ fontSize: '0.8rem', color: 'gray', marginTop: '1rem', textAlign: 'center' }}>
                        This is a secure mock payment gateway.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Checkout;

import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    return (
        <div className="container fade-in-up" style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
        }}>
            <h1 className="text-gold" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Thank You!</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Your order has been placed successfully.</p>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/profile" className="btn-primary">View My Orders</Link>
                <Link to="/" style={{ padding: '0.8rem 2rem', border: '1px solid var(--color-primary)', borderRadius: '4px' }}>
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccess;

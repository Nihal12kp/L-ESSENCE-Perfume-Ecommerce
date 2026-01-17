import { useShop } from '../context/ShopContext';
import { Navigate } from 'react-router-dom';

const UserProfile = () => {
    const { currentUser, orders } = useShop();

    if (!currentUser) return <Navigate to="/login" />;

    const myOrders = orders.filter(o => o.userId === currentUser.id || o.customer === currentUser.name);

    const handlePrintInvoice = (order) => {
        const invoiceWindow = window.open('', '_blank');
        invoiceWindow.document.write(`
            <html>
                <head>
                    <title>Invoice #${order.id}</title>
                    <style>
                        body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #333; }
                        h1 { color: #D4AF37; }
                        .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
                        .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        .table th, .table td { padding: 10px; border-bottom: 1px solid #ddd; text-align: left; }
                        .total { text-align: right; margin-top: 20px; font-size: 1.2rem; font-weight: bold; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <div>
                            <h1>L'ESSENCE</h1>
                            <p>Luxury Perfumes</p>
                        </div>
                        <div style="text-align: right;">
                            <h2>INVOICE</h2>
                            <p>Order #${order.id}</p>
                            <p>Date: ${order.date}</p>
                        </div>
                    </div>
                    
                    <p><strong>Bill To:</strong><br>${order.customer}<br>${order.address}</p>

                    <table class="table">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.items ? order.items.map(item => `
                                <tr>
                                    <td>${item.name || 'Perfume'}</td>
                                    <td>${item.quantity}</td>
                                    <td>$${item.price}</td>
                                    <td>$${item.price * item.quantity}</td>
                                </tr>
                            `).join('') : '<tr><td colspan="4">No item details available</td></tr>'}
                        </tbody>
                    </table>

                    <div class="total">
                        Total Paid: $${order.total}
                    </div>
                    
                    <p style="margin-top: 40px; text-align: center; font-size: 0.8rem; color: #777;">
                        Thank you for choosing L'ESSENCE.
                    </p>
                    <script>
                        window.onload = function() { window.print(); }
                    </script>
                </body>
            </html>
        `);
        invoiceWindow.document.close();
    };

    return (
        <div className="container fade-in-up" style={{ paddingTop: '100px', minHeight: '80vh' }}>
            <h1 className="text-gold" style={{ marginBottom: '0.5rem' }}>My Account</h1>
            <p style={{ marginBottom: '2rem' }}>Welcome back, {currentUser.name}</p>

            <div className="admin-card">
                <h3>Order History</h3>
                {myOrders.length === 0 ? (
                    <p style={{ marginTop: '1rem', color: 'gray' }}>You haven't placed any orders yet.</p>
                ) : (
                    <table className="data-table" style={{ marginTop: '1rem' }}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myOrders.map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.date}</td>
                                    <td>${order.total}</td>
                                    <td>{order.status}</td>
                                    <td>
                                        <button
                                            className="action-btn"
                                            onClick={() => handlePrintInvoice(order)}
                                        >
                                            Download Invoice
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default UserProfile;

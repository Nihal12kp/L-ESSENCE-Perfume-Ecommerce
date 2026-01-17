import { useState } from 'react';
import { useShop } from '../../context/ShopContext';

const OrderManager = () => {
    const { orders, updateOrder } = useShop();
    const [editingOrder, setEditingOrder] = useState(null);
    const [editForm, setEditForm] = useState({ address: '', status: '' });

    const startEdit = (order) => {
        setEditingOrder(order.id);
        setEditForm({ address: order.address, status: order.status });
    };

    const handleSave = () => {
        if (editingOrder) {
            updateOrder(editingOrder, editForm);
            setEditingOrder(null);
        }
    };

    const handleCancel = () => {
        setEditingOrder(null);
    };

    return (
        <div>
            <div className="admin-header">
                <h2>Order Management</h2>
            </div>

            <div className="admin-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Customer</th>
                            <th>Shipping Details</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>#{order.id}</td>
                                <td>{order.date}</td>
                                <td>{order.customer}</td>
                                <td>
                                    {editingOrder === order.id ? (
                                        <textarea
                                            className="form-control"
                                            value={editForm.address}
                                            onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                            rows="2"
                                            style={{ fontSize: '0.85rem' }}
                                        />
                                    ) : (
                                        order.address
                                    )}
                                </td>
                                <td>${order.total}</td>
                                <td>
                                    {editingOrder === order.id ? (
                                        <select
                                            className="form-control"
                                            value={editForm.status}
                                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                            style={{ padding: '0.25rem' }}
                                        >
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    ) : (
                                        <span style={{
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: '4px',
                                            background: order.status === 'Shipped' ? 'var(--color-primary)' : 'var(--color-glass)',
                                            color: order.status === 'Shipped' ? 'black' : 'white',
                                            fontSize: '0.8rem'
                                        }}>
                                            {order.status}
                                        </span>
                                    )}
                                </td>
                                <td>
                                    {editingOrder === order.id ? (
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                className="action-btn"
                                                onClick={handleSave}
                                                style={{ color: 'white', borderColor: '#4caf50' }}
                                            >
                                                Save
                                            </button>
                                            <button
                                                className="action-btn"
                                                onClick={handleCancel}
                                                style={{ color: 'white', borderColor: '#ff4d4d' }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            className="action-btn"
                                            onClick={() => startEdit(order)}
                                            style={{ color: 'white', borderColor: 'var(--color-glass-border)' }}
                                        >
                                            Update
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderManager;

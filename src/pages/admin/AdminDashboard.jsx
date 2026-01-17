import { useShop } from '../../context/ShopContext';

const AdminDashboard = () => {
    const { products, orders, users } = useShop();

    return (
        <div>
            <div className="admin-header">
                <h2>Dashboard Overview</h2>
            </div>

            <div className="admin-stats-grid">
                <div className="stat-card">
                    <span className="stat-value">${orders.reduce((acc, curr) => acc + curr.total, 0)}</span>
                    <span className="stat-label">Total Revenue</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{orders.length}</span>
                    <span className="stat-label">Total Orders</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{products.length}</span>
                    <span className="stat-label">Products</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{users.length}</span>
                    <span className="stat-label">Registered Users</span>
                </div>
            </div>

            <div className="admin-card">
                <h3>Recent Activity</h3>
                <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                    Welcome to the L'ESSENCE Admin Panel. Use the sidebar to manage your store.
                </p>
            </div>
        </div>
    );
};

export default AdminDashboard;

import { useRef } from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Admin.css';

const AdminLayout = () => {
    const { isAdmin, logoutAdmin } = useShop();

    if (!isAdmin) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <div style={{ marginBottom: '2rem' }}>
                    <h3 className="text-gold">ADMIN PANEL</h3>
                </div>

                <nav>
                    <NavLink to="/admin/dashboard" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/admin/products" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
                        Products
                    </NavLink>
                    <NavLink to="/admin/users" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
                        Users
                    </NavLink>
                    <NavLink to="/admin/orders" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
                        Orders
                    </NavLink>
                    <NavLink to="/admin/reviews" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
                        Reviews
                    </NavLink>
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                    <button onClick={logoutAdmin} className="admin-nav-item" style={{ width: '100%', textAlign: 'left' }}>
                        Logout
                    </button>
                </div>
            </aside>

            <main className="admin-content fade-in-up">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;

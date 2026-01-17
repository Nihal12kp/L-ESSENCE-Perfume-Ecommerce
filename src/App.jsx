import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import UserProfile from './pages/UserProfile';

// Admin Imports
import AdminLayout from './layouts/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductManager from './pages/admin/ProductManager';
import UserManager from './pages/admin/UserManager';
import ReviewManager from './pages/admin/ReviewManager';
import OrderManager from './pages/admin/OrderManager';

import { CartProvider } from './context/CartContext';
import { ShopProvider } from './context/ShopContext';

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <ShopProvider>
      <CartProvider>
        <div className="app">
          {!isAdminRoute && <Navbar />}
          {!isAdminRoute && <Cart />}

          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/profile" element={<UserProfile />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} /> {/* Default to dashboard */}
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="products" element={<ProductManager />} />
              <Route path="users" element={<UserManager />} />
              <Route path="reviews" element={<ReviewManager />} />
              <Route path="orders" element={<OrderManager />} />
            </Route>
          </Routes>

          {!isAdminRoute && <Footer />}
        </div>
      </CartProvider>
    </ShopProvider>
  )
}

export default App;

import { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts, initialUsers, initialReviews, initialOrders } from '../data/products';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    // Load from local storage or use initial data
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('products');
        return saved ? JSON.parse(saved) : initialProducts;
    });

    const [users, setUsers] = useState(() => {
        const saved = localStorage.getItem('users');
        return saved ? JSON.parse(saved) : initialUsers;
    });

    const [reviews, setReviews] = useState(() => {
        const saved = localStorage.getItem('reviews');
        return saved ? JSON.parse(saved) : initialReviews;
    });

    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('orders');
        return saved ? JSON.parse(saved) : initialOrders;
    });

    const [isAdmin, setIsAdmin] = useState(() => {
        return localStorage.getItem('isAdmin') === 'true';
    });

    // Sync to local storage
    useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products]);
    useEffect(() => localStorage.setItem('users', JSON.stringify(users)), [users]);
    useEffect(() => localStorage.setItem('reviews', JSON.stringify(reviews)), [reviews]);
    useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);
    useEffect(() => localStorage.setItem('isAdmin', isAdmin), [isAdmin]);

    // Product Actions
    const addProduct = (product) => {
        setProducts([...products, { ...product, id: Date.now() }]);
    };

    const updateProduct = (id, updatedData) => {
        setProducts(products.map(p => p.id === id ? { ...p, ...updatedData } : p));
    };

    const deleteProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const toggleStock = (id) => {
        setProducts(products.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p));
    }

    // User Actions
    const toggleBanUser = (id) => {
        setUsers(users.map(u => u.id === id ? { ...u, isBanned: !u.isBanned } : u));
    };

    // Review Actions
    const deleteReview = (id) => {
        setReviews(reviews.filter(r => r.id !== id));
    };

    const addReview = (review) => {
        setReviews([...reviews, { ...review, id: Date.now() }]);
    }

    // Order Actions
    const updateOrder = (id, updatedData) => {
        setOrders(orders.map(o => o.id === id ? { ...o, ...updatedData } : o));
    };

    // Customer Auth
    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem('currentUser');
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [currentUser]);

    const registerUser = (userData) => {
        if (users.find(u => u.email === userData.email)) {
            return false; // User exists
        }
        const newUser = { ...userData, id: Date.now(), isBanned: false };
        setUsers([...users, newUser]);
        setCurrentUser(newUser);
        return true;
    };

    const loginUser = (email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            if (user.isBanned) return { success: false, message: "User is banned" };
            setCurrentUser(user);
            return { success: true };
        }
        return { success: false, message: "Invalid credentials" };
    };

    const logoutUser = () => {
        setCurrentUser(null);
    };

    // Place Order
    const placeOrder = (orderData) => {
        const newOrder = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            status: 'Processing',
            ...orderData
        };
        setOrders([newOrder, ...orders]);
        return newOrder.id;
    }

    // Admin Auth
    const loginAdmin = (username, password) => {
        if (username === 'admin' && password === 'admin') {
            setIsAdmin(true);
            return true;
        }
        return false;
    };

    const logoutAdmin = () => {
        setIsAdmin(false);
    };

    return (
        <ShopContext.Provider value={{
            products,
            users,
            reviews,
            orders,
            isAdmin,
            addProduct,
            updateProduct,
            deleteProduct,
            toggleStock,
            toggleBanUser,
            deleteReview,
            addReview,
            updateOrder,
            currentUser,
            registerUser,
            loginUser,
            logoutUser,
            placeOrder,
            loginAdmin,
            logoutAdmin
        }}>
            {children}
        </ShopContext.Provider>
    );
};

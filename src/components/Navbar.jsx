import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { toggleCart, cartCount } = useCart();
    const { currentUser, logoutUser } = useShop();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSearch = () => {
        // Simple behavior: Go to home and scroll to collections
        navigate('/?search=');
        setTimeout(() => {
            const el = document.getElementById('collections');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    L'ESSENCE
                </Link>

                <ul className="nav-links">
                    <li><a href="/#collections">Collections</a></li>
                    <li><a href="/#story">Our Story</a></li>
                    <li><a href="/#journal">Journal</a></li>
                </ul>

                <div className="nav-icons">
                    <button aria-label="Search" onClick={scrollToSearch}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>

                    {currentUser ? (
                        <div className="user-menu">
                            <span style={{ fontSize: '0.8rem', marginRight: '0.5rem' }}>Hi, {currentUser.name.split(' ')[0]}</span>
                            <button onClick={logoutUser} style={{ fontSize: '0.8rem', textDecoration: 'underline' }}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" aria-label="Login">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        </Link>
                    )}
                    <button aria-label="Cart" onClick={toggleCart} className="cart-icon-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

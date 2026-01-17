import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-column">
                    <h3 className="footer-logo">L'ESSENCE</h3>
                    <p className="footer-text">
                        Crafting memories through scent.
                        Sustainable ingredients, ethically sourced,
                        artfully blended in Grasse, France.
                    </p>
                </div>

                <div className="footer-column">
                    <h4>Shop</h4>
                    <ul>
                        <li><a href="#collections">All Perfumes</a></li>
                        <li><a href="#">Best Sellers</a></li>
                        <li><a href="#">Gift Sets</a></li>
                        <li><a href="#">Discovery Kit</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="#story">Our Story</a></li>
                        <li><a href="#">Sustainability</a></li>
                        <li><a href="#">Journal</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Newsletter</h4>
                    <p className="footer-text">Subscribe for exclusive offers and scent stories.</p>
                    <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Your email address" aria-label="Email" />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} L'Essence Parfumerie. All rights reserved.</p>
                <div className="social-links">
                    <a href="#" aria-label="Instagram">IG</a>
                    <a href="#" aria-label="Facebook">FB</a>
                    <a href="#" aria-label="Twitter">TW</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

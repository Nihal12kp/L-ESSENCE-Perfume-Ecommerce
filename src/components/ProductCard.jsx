import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    return (
        <div className="product-card fade-in-up" onClick={() => navigate(`/product/${product.id}`)}>
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
                <button className="add-to-cart-btn" onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                }}>
                    Add to Cart - ${product.price}
                </button>
            </div>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
            </div>
        </div>
    );
};

export default ProductCard;

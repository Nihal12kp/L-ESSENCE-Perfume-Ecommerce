import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { products } = useShop();
    const product = products.find(p => p.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) return <div className="container" style={{ marginTop: '100px' }}>Product not found</div>;

    return (
        <div className="product-details-page container fade-in-up">
            <div className="product-details-grid">
                <div className="pd-image-container">
                    <img src={product.image} alt={product.name} className="pd-image" />
                </div>

                <div className="pd-info">
                    <span className="pd-brand">{product.brand}</span>
                    <h1 className="pd-title">{product.name}</h1>
                    <p className="pd-price">${product.price}</p>

                    <p className="pd-description">{product.description}</p>

                    <div className="pd-actions">
                        <button className="btn-primary" style={{ width: '100%' }} onClick={() => addToCart(product)}>Add to Cart</button>
                    </div>

                    <div className="pd-meta">
                        <p><strong>Category:</strong> {product.category}</p>
                        <p><strong>Size:</strong> 50ml / 1.7 fl oz</p>
                    </div>

                    <Link to="/" className="back-link">← Back to Collection</Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

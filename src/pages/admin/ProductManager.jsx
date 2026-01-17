import { useState } from 'react';
import { useShop } from '../../context/ShopContext';

const ProductManager = () => {
    const { products, deleteProduct, toggleStock, addProduct, updateProduct } = useShop();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Form State (shared for Add/Edit)
    const [formData, setFormData] = useState({
        name: '', brand: "L'Essence", price: '', category: '', image: '', description: ''
    });

    const resetForm = () => {
        setFormData({ name: '', brand: "L'Essence", price: '', category: '', image: '', description: '' });
        setEditingId(null);
        setIsAdding(false);
    };

    const startEdit = (product) => {
        setFormData({ ...product, price: product.price.toString() });
        setEditingId(product.id);
        setIsAdding(true);
        window.scrollTo(0, 0); // Scroll to form
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price) return;

        const priceNumber = Number(formData.price);

        if (editingId) {
            updateProduct(editingId, { ...formData, price: priceNumber });
        } else {
            addProduct({ ...formData, price: priceNumber, inStock: true });
        }
        resetForm();
    };

    return (
        <div>
            <div className="admin-header">
                <h2>Product Management</h2>
                <button className="btn-primary" onClick={() => {
                    if (isAdding) resetForm();
                    else setIsAdding(true);
                }}>
                    {isAdding ? 'Cancel' : 'Add New Product'}
                </button>
            </div>

            {isAdding && (
                <div className="admin-card fade-in-up">
                    <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
                    <form onSubmit={handleSave} style={{ marginTop: '1rem' }}>
                        <div className="form-group">
                            <label>Product Name</label>
                            <input className="form-control" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Price ($)</label>
                            <input className="form-control" type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <select className="form-control" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                <option value="">Select Category</option>
                                <option value="Floral">Floral</option>
                                <option value="Woody">Woody</option>
                                <option value="Fresh">Fresh</option>
                                <option value="Oriental">Oriental</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Image URL</label>
                            <input className="form-control" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea className="form-control" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                        </div>
                        <button type="submit" className="btn-primary">{editingId ? 'Update Product' : 'Save Product'}</button>
                    </form>
                </div>
            )}

            <div className="admin-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Stock Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>
                                    <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                                </td>
                                <td>{product.name}</td>
                                <td>${product.price}</td>
                                <td>
                                    <span style={{
                                        color: product.inStock ? '#4caf50' : '#ff4d4d',
                                        fontWeight: 'bold',
                                        fontSize: '0.9rem'
                                    }}>
                                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        className="action-btn"
                                        onClick={() => startEdit(product)}
                                        style={{ color: 'white', borderColor: 'var(--color-glass-border)' }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="action-btn"
                                        onClick={() => toggleStock(product.id)}
                                        style={{
                                            color: 'white',
                                            borderColor: product.inStock ? '#4caf50' : '#ff4d4d',
                                            marginLeft: '0.5rem'
                                        }}
                                    >
                                        {product.inStock ? 'Mark Out' : 'Mark In'}
                                    </button>
                                    <button
                                        className="action-btn delete"
                                        onClick={() => deleteProduct(product.id)}
                                        style={{ color: 'white', borderColor: '#ff4d4d' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductManager;

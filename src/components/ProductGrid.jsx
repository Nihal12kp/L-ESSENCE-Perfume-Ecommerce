import { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = () => {
    const { products } = useShop();
    const location = useLocation();

    // Parse query param for initial search
    const queryParams = new URLSearchParams(location.search);
    const initialSearch = queryParams.get('search') || '';

    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedGender, setSelectedGender] = useState("All");

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
            const matchesGender = selectedGender === "All" || product.gender === selectedGender;
            return matchesSearch && matchesCategory && matchesGender;
        });
    }, [products, searchTerm, selectedCategory, selectedGender]);

    return (
        <section id="collections" className="product-grid-section container">
            <div className="section-header">
                <h2 className="section-title">The Collection</h2>
                <div className="section-divider"></div>
                <p className="section-subtitle">Curated scents for every mood.</p>
            </div>

            {/* Filters UI */}
            <div className="filters-container">
                <div className="filter-group">
                    <input
                        type="text"
                        placeholder="Search perfumes..."
                        className="search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <button className={`filter-btn ${selectedGender === 'All' ? 'active' : ''}`} onClick={() => setSelectedGender('All')}>All</button>
                    <button className={`filter-btn ${selectedGender === 'Women' ? 'active' : ''}`} onClick={() => setSelectedGender('Women')}>Women</button>
                    <button className={`filter-btn ${selectedGender === 'Men' ? 'active' : ''}`} onClick={() => setSelectedGender('Men')}>Men</button>
                    <button className={`filter-btn ${selectedGender === 'Unisex' ? 'active' : ''}`} onClick={() => setSelectedGender('Unisex')}>Unisex</button>
                </div>

                <div className="filter-group">
                    <select
                        className="category-select"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Floral">Floral</option>
                        <option value="Woody">Woody</option>
                        <option value="Fresh">Fresh</option>
                        <option value="Oriental">Oriental</option>
                    </select>
                </div>
            </div>

            <div className="product-grid">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="no-results">
                        <p>No perfumes found matching your criteria.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductGrid;

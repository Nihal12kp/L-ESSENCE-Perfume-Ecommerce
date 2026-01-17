import { useShop } from '../../context/ShopContext';

const ReviewManager = () => {
    const { reviews, deleteReview, products } = useShop();

    const getProductName = (pid) => {
        const p = products.find(prod => prod.id === pid);
        return p ? p.name : 'Unknown Product';
    };

    return (
        <div>
            <div className="admin-header">
                <h2>Review Management</h2>
            </div>

            <div className="admin-card">
                {reviews.length === 0 ? <p>No reviews found.</p> : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>User</th>
                                <th>Rating</th>
                                <th>Comment</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviews.map(review => (
                                <tr key={review.id}>
                                    <td>{getProductName(review.productId)}</td>
                                    <td>{review.user}</td>
                                    <td>{'★'.repeat(review.rating)}</td>
                                    <td style={{ maxWidth: '300px' }}>{review.comment}</td>
                                    <td>
                                        <button className="action-btn delete" onClick={() => deleteReview(review.id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default ReviewManager;

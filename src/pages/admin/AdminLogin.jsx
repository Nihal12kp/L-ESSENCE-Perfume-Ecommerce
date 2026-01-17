import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import '../../layouts/Admin.css'; // Reuse some admin styles if needed or use main CSS

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { loginAdmin } = useShop();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (loginAdmin(username, password)) {
            navigate('/admin/dashboard');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="container" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <div style={{
                background: 'var(--color-bg-soft)',
                padding: '3rem',
                borderRadius: '8px',
                border: '1px solid var(--color-glass-border)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <h2 className="text-gold" style={{ textAlign: 'center', marginBottom: '2rem' }}>Admin Login</h2>

                {error && <p style={{ color: '#ff4d4d', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            className="form-control"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Login
                    </button>
                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'gray', textAlign: 'center' }}>
                        Hint: admin / admin
                    </p>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;

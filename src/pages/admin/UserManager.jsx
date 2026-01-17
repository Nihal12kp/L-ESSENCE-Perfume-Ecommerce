import { useShop } from '../../context/ShopContext';

const UserManager = () => {
    const { users, toggleBanUser } = useShop();

    return (
        <div>
            <div className="admin-header">
                <h2>User Management</h2>
            </div>

            <div className="admin-card">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>#{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span style={{
                                        color: user.isBanned ? '#ff4d4d' : '#4caf50',
                                        fontWeight: 'bold'
                                    }}>
                                        {user.isBanned ? 'BANNED' : 'Active'}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        className={`action-btn ${user.isBanned ? '' : 'delete'}`}
                                        onClick={() => toggleBanUser(user.id)}
                                    >
                                        {user.isBanned ? 'Unban User' : 'Ban User'}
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

export default UserManager;

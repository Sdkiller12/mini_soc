import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Analyst');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err: any) {
      setError('Failed to fetch users (Access Denied?)');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/users', { name, email, password, role });
      setName('');
      setEmail('');
      setPassword('');
      fetchUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create user');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure?')) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (err: any) {
        setError('Failed to delete user');
      }
    }
  };

  return (
    <div className="bg-soc-card p-6 rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">User Management</h2>
      {error && <div className="text-soc-critical mb-4">{error}</div>}

      <form onSubmit={handleCreate} className="mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required className="p-2 bg-soc-bg border border-gray-600 rounded" />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="p-2 bg-soc-bg border border-gray-600 rounded" />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="p-2 bg-soc-bg border border-gray-600 rounded" />
        <select value={role} onChange={e => setRole(e.target.value)} className="p-2 bg-soc-bg border border-gray-600 rounded">
          <option value="Analyst">Analyst</option>
          <option value="Administrator">Administrator</option>
        </select>
        <button type="submit" className="bg-soc-primary hover:bg-blue-600 text-white font-bold p-2 rounded">Create User</button>
      </form>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-800 text-sm">
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-b border-gray-700">
              <td className="p-3">{u.id}</td>
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3">{u.role}</td>
              <td className="p-3">
                <button onClick={() => handleDelete(u.id)} className="text-soc-critical hover:underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

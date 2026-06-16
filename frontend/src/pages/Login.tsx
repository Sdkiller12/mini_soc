import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/auth/login', { email, password });
      navigate('/dashboard');
    } catch (err: any) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-soc-bg">
      <div className="bg-soc-card p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-soc-text">Mini-SOC Login</h2>
        {error && <div className="text-soc-critical mb-4">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-soc-text text-sm font-bold mb-2">Email</label>
            <input
              type="email"
              className="w-full p-2 rounded bg-soc-bg text-soc-text border border-gray-600 focus:outline-none focus:border-soc-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-soc-text text-sm font-bold mb-2">Password</label>
            <input
              type="password"
              className="w-full p-2 rounded bg-soc-bg text-soc-text border border-gray-600 focus:outline-none focus:border-soc-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-soc-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

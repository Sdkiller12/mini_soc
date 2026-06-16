import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function IpWhitelist() {
  const [ips, setIps] = useState<any[]>([]);
  const [error, setError] = useState('');

  const [ipAddress, setIpAddress] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    fetchIps();
  }, []);

  const fetchIps = async () => {
    try {
      const res = await api.get('/admin/allowed-ips');
      setIps(res.data);
    } catch (err: any) {
      setError('Failed to fetch IP whitelist');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/allowed-ips', { ipAddress, name });
      setIpAddress('');
      setName('');
      fetchIps();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add IP');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Remove IP from whitelist?')) {
      try {
        await api.delete(`/admin/allowed-ips/${id}`);
        fetchIps();
      } catch (err: any) {
        setError('Failed to delete IP');
      }
    }
  };

  return (
    <div className="bg-soc-card p-6 rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">IP Whitelist Configuration</h2>
      {error && <div className="text-soc-critical mb-4">{error}</div>}

      <p className="text-sm text-gray-400 mb-4">
        Only logs from these IPs will be accepted. (If empty, all IPs are allowed for testing).
      </p>

      <form onSubmit={handleAdd} className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          placeholder="IP Address (e.g. 192.168.1.100)"
          value={ipAddress}
          onChange={e => setIpAddress(e.target.value)}
          required
          className="p-2 bg-soc-bg border border-gray-600 rounded"
        />
        <input
          placeholder="Device/Network Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          className="p-2 bg-soc-bg border border-gray-600 rounded"
        />
        <button type="submit" className="bg-soc-primary hover:bg-blue-600 text-white font-bold p-2 rounded">
          Allow IP
        </button>
      </form>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-800 text-sm">
            <th className="p-3">IP Address</th>
            <th className="p-3">Name</th>
            <th className="p-3">Added On</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {ips.map(ip => (
            <tr key={ip.id} className="border-b border-gray-700">
              <td className="p-3">{ip.ipAddress}</td>
              <td className="p-3">{ip.name}</td>
              <td className="p-3">{new Date(ip.createdAt).toLocaleDateString()}</td>
              <td className="p-3">
                <button onClick={() => handleDelete(ip.id)} className="text-soc-critical hover:underline">Remove</button>
              </td>
            </tr>
          ))}
          {ips.length === 0 && (
            <tr><td colSpan={4} className="p-4 text-center">No IPs whitelisted. Allowing all.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

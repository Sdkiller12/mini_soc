import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AuditLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await api.get('/admin/audit-logs');
      setLogs(res.data);
    } catch (err: any) {
      setError('Failed to fetch audit logs');
    }
  };

  return (
    <div className="bg-soc-card p-6 rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Audit Logs</h2>
      {error && <div className="text-soc-critical mb-4">{error}</div>}

      <div className="max-h-96 overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800 text-sm">
              <th className="p-3">Time</th>
              <th className="p-3">User</th>
              <th className="p-3">Action</th>
              <th className="p-3">Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-gray-700 text-sm">
                <td className="p-3">{new Date(log.createdAt).toLocaleString()}</td>
                <td className="p-3">{log.user ? `${log.user.name} (${log.user.email})` : 'System'}</td>
                <td className="p-3 font-bold">{log.action}</td>
                <td className="p-3">{log.details}</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center">No audit logs found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import socket from '../services/socket';
import AlertList from '../components/AlertList';
import AnalyticsCharts from '../components/AnalyticsCharts';
import AdminUsers from './admin/Users';
import IpWhitelist from './admin/IpWhitelist';
import AuditLogs from './admin/AuditLogs';

export default function Dashboard() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [userRole, setUserRole] = useState<string>('Analyst');
  const [analytics, setAnalytics] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alertsRes, analyticsRes] = await Promise.all([
          api.get('/alerts'),
          api.get('/alerts/analytics')
        ]);
        setAlerts(alertsRes.data);
        setAnalytics(analyticsRes.data);
      } catch (error: any) {
        if (error.response && error.response.status === 401) {
          navigate('/login');
        }
      }

      try {
        const meRes = await api.get('/auth/me');
        setUserRole(meRes.data.role);
      } catch (e) {
        // ignore
      }
    };
    fetchData();

    socket.connect();
    socket.on('newAlert', (alert) => {
      setAlerts((prev) => [alert, ...prev].slice(0, 50));
      // Optionally refresh analytics here, but leaving out for performance
    });

    return () => {
      socket.off('newAlert');
      socket.disconnect();
    };
  }, [navigate]);

  const handleStatusChange = (id: number, status: string) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
  };

  const handleLogout = async () => {
    await api.post('/auth/logout');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-soc-bg p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-soc-text">Mini-SOC Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        <AnalyticsCharts analytics={analytics} />
        <AlertList alerts={alerts} onStatusChange={handleStatusChange} />

        {userRole === 'Administrator' && (
          <div className="mt-8 border-t border-gray-700 pt-8">
            <h2 className="text-3xl font-bold text-soc-text mb-6">Administrator Dashboard</h2>
            <AdminUsers />
            <IpWhitelist />
            <AuditLogs />
          </div>
        )}
      </div>
    </div>
  );
}

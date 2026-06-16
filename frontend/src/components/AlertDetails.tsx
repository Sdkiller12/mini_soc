import { useState } from 'react';
import api from '../services/api';

export default function AlertDetails({ alert, onClose, onStatusChange }: { alert: any, onClose: () => void, onStatusChange: (id: number, status: string) => void }) {
  const [status, setStatus] = useState(alert.status);

  const handleStatusUpdate = async (newStatus: string) => {
    try {
      await api.patch(`/alerts/${alert.id}/status`, { status: newStatus });
      setStatus(newStatus);
      onStatusChange(alert.id, newStatus);
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-soc-card p-6 rounded shadow-lg max-w-2xl w-full">
        <h2 className="text-xl font-bold mb-4 text-soc-text">Alert Details #{alert.id}</h2>
        <div className="mb-4">
          <p><strong>Type:</strong> {alert.alertType}</p>
          <p><strong>Severity:</strong> {alert.severity}</p>
          <p><strong>Time:</strong> {new Date(alert.timestamp).toLocaleString()}</p>
          <p><strong>Source IP:</strong> {alert.sourceIp}</p>
          <p><strong>Target Device:</strong> {alert.device?.hostname} ({alert.destinationIp})</p>
        </div>
        <div className="mb-4">
          <strong>Payload:</strong>
          <pre className="bg-soc-bg p-2 rounded text-sm mt-1 overflow-auto max-h-40">
            {alert.payload}
          </pre>
        </div>
        <div className="mb-4">
          <label className="mr-2 font-bold">Status:</label>
          <select
            value={status}
            onChange={(e) => handleStatusUpdate(e.target.value)}
            className="bg-soc-bg text-soc-text border border-gray-600 rounded p-1"
          >
            <option value="Nouveau">Nouveau</option>
            <option value="En investigation">En investigation</option>
            <option value="Faux positif">Faux positif</option>
            <option value="Clôturé">Clôturé</option>
          </select>
        </div>
        <div className="text-right">
          <button
            onClick={onClose}
            className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-1 px-4 rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import AlertDetails from './AlertDetails';

export default function AlertList({ alerts, onStatusChange }: { alerts: any[], onStatusChange: (id: number, status: string) => void }) {
  const [selectedAlert, setSelectedAlert] = useState<any | null>(null);

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'Critique': return 'text-soc-critical';
      case 'Haute': return 'text-soc-high';
      case 'Moyenne': return 'text-soc-medium';
      default: return 'text-soc-low';
    }
  };

  return (
    <div className="bg-soc-card rounded shadow overflow-hidden">
      <h3 className="text-lg font-bold p-4 border-b border-gray-700">Live Alerts</h3>
      <div className="max-h-96 overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800 text-sm">
              <th className="p-3">Time</th>
              <th className="p-3">Type</th>
              <th className="p-3">Severity</th>
              <th className="p-3">Source IP</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr
                key={alert.id}
                className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer text-sm"
                onClick={() => setSelectedAlert(alert)}
              >
                <td className="p-3">{new Date(alert.timestamp).toLocaleTimeString()}</td>
                <td className="p-3">{alert.alertType}</td>
                <td className={`p-3 font-bold ${getSeverityColor(alert.severity)}`}>{alert.severity}</td>
                <td className="p-3">{alert.sourceIp}</td>
                <td className="p-3">{alert.status}</td>
              </tr>
            ))}
            {alerts.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center">No alerts found</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {selectedAlert && (
        <AlertDetails
          alert={selectedAlert}
          onClose={() => setSelectedAlert(null)}
          onStatusChange={onStatusChange}
        />
      )}
    </div>
  );
}

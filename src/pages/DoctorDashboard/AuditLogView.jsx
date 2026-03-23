import React from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { 
  ShieldCheck, 
  Search, 
  ChevronDown, 
  Download,
  Filter,
  ArrowUpDown,
  User,
  Activity,
  Zap,
  Lock
} from 'lucide-react';

const AuditLogView = () => {
  const { hospitalStats } = useTriage();
  const logs = [
    { time: 'Mar 22, 21:55:38', user: 'Dr. House', action: 'Modified Priority (P-1052)', type: 'override', color: '#f59e0b' },
    { time: 'Mar 22, 21:45:38', user: 'Dr. Wilson', action: 'Accepted AI Triage (P-1042)', type: 'ai', color: '#3b82f6' },
    { time: 'Mar 22, 21:00:38', user: 'Admin Sarah', action: 'Adjusted Anonymization Level', type: 'system', color: '#10b981' },
    { time: 'Mar 22, 20:00:38', user: 'Dr. Cuddy', action: 'Assigned P-1048 to ICU', type: 'assignment', color: '#3b82f6' },
    { time: 'Mar 22, 19:32:12', user: 'Dr. Foreman', action: 'Overrode AI Recommendation (P-1039)', type: 'override', color: '#f59e0b' },
    { time: 'Mar 22, 18:45:00', user: 'System', action: 'Automated backup completed', type: 'system', color: '#10b981' },
  ];

  return (
    <div className="audit-page">
      <div className="dashboard-title">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ShieldCheck size={28} color="#0076fe" />
          <h1>System Audit & Compliance Logs</h1>
        </div>
        <p>Full immutable record of clinical overrides, AI acceptances, and system changes</p>
      </div>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th style={{ paddingLeft: '32px' }}>TIMESTAMP</th>
              <th>AUTHORIZED USER</th>
              <th>ACTION PERFORMED</th>
              <th style={{ textAlign: 'center' }}>TYPE</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i}>
                <td style={{ paddingLeft: '32px', color: '#64748b', fontSize: '0.9rem' }}>{log.time}</td>
                <td style={{ fontWeight: 700, color: '#1e293b' }}>{log.user}</td>
                <td style={{ color: '#334155', fontWeight: 500 }}>{log.action}</td>
                <td style={{ textAlign: 'center' }}>
                   <span 
                      style={{ 
                        display: 'inline-block', 
                        padding: '4px 16px', 
                        borderRadius: '12px', 
                        fontSize: '0.7rem', 
                        fontWeight: 800, 
                        textTransform: 'lowercase',
                        background: log.color + '15',
                        color: log.color,
                        border: `1px solid ${log.color}40`
                      }}
                    >
                      {log.type}
                   </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditLogView;

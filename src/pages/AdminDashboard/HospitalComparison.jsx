import React from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const HospitalComparison = () => {
  const { hospitalStats } = useTriage();
  const { comparison } = hospitalStats;

  return (
    <div className="hospitals-page">
      <div className="dashboard-title">
        <h1>Network Facility Monitoring</h1>
        <p>Real-time performance metrics across 12 hospitals</p>
      </div>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th style={{ paddingLeft: '32px' }}>FACILITY NAME</th>
              <th>CURRENT LOAD</th>
              <th>AVG RESPONSE</th>
              <th>STATUS</th>
              <th style={{ textAlign: 'center' }}>TREND</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((h, i) => (
              <tr key={h.name}>
                <td style={{ paddingLeft: '32px', fontWeight: 700, color: '#1e293b' }}>{h.name}</td>
                <td style={{ width: '300px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div className="risk-bar" style={{ flex: 1, height: '6px' }}>
                        <div 
                          className="risk-fill" 
                          style={{ 
                            width: h.load, 
                            background: parseInt(h.load) > 90 ? '#ef4444' : parseInt(h.load) > 70 ? '#f59e0b' : '#10b981' 
                          }}
                        ></div>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, minWidth: '40px' }}>{h.load}</span>
                   </div>
                </td>
                <td style={{ color: '#64748b', fontWeight: 500 }}>{h.responseTime}</td>
                <td>
                  <span className={`priority-badge ${h.status.toLowerCase()}`} style={{ borderRadius: '20px' }}>{h.status}</span>
                </td>
                <td style={{ textAlign: 'center' }}>
                   {i === 0 ? <TrendingUp size={18} color="#ef4444" /> : i === 1 ? <TrendingDown size={18} color="#10b981" /> : <Minus size={18} color="#94a3b8" />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HospitalComparison;

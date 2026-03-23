import React from 'react';
import { Calendar, Clock, User, ChevronRight } from 'lucide-react';

const Appointments = () => {
  const appointments = [
    { time: '09:00 AM', patient: 'Sarah Mitchell', ID: 'P-1042', type: 'Cardiac Follow-up' },
    { time: '10:30 AM', patient: 'Michael Chen', ID: 'P-1045', type: 'Initial Consult' },
    { time: '01:15 PM', patient: 'James Wilson', ID: 'P-1048', type: 'Diagnostics Review' }
  ];

  return (
    <div className="appointments-page">
      <div className="dashboard-title">
        <h1>Patient Appointments</h1>
        <p>Schedule and review upcoming clinical visits</p>
      </div>

      <div className="summary-grid" style={{ gridTemplateColumns: '1fr', gap: '16px' }}>
         {appointments.map(app => (
            <div key={app.time} className="summary-card" style={{ padding: '24px 32px' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ padding: '12px', background: '#e0f2fe', color: '#0076fe', borderRadius: '12px' }}>
                     <Calendar size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.8rem', fontWeight: 700, marginBottom: '4px' }}>
                        <Clock size={14} /> {app.time}
                     </div>
                     <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e293b' }}>{app.patient}</span>
                     <span style={{ color: '#64748b', fontSize: '0.9rem', marginLeft: '12px' }}>ID: {app.ID}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                     <span className="priority-badge medium" style={{ marginBottom: '4px', textTransform: 'none' }}>{app.type}</span>
                     <button style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#0076fe', fontSize: '0.85rem', fontWeight: 700 }}>
                        View Records <ChevronRight size={14} />
                     </button>
                  </div>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default Appointments;

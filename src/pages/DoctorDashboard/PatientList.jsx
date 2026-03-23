import React from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { 
  Search, 
  ChevronDown, 
  Clock, 
  ShieldCheck, 
  Users,
  Activity,
  Heart
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import PatientPanel from '../../components/PatientPanel';

const PatientList = () => {
  const { patients, setSelectedPatientId, selectedPatient } = useTriage();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const anonymizeName = (name) => {
    if (!isAdmin) return name;
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0][0]}. ${parts[1]}`;
    }
    return name;
  };

  return (
    <div className="patients-page">
      <div className="dashboard-title">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
           <Users size={28} color="#0076fe" />
           <h1>{isAdmin ? 'Network Patient Analytics' : 'Clinician Search & History'}</h1>
        </div>
        <p>{isAdmin ? 'Anonymized aggregated patient flow across the network facilities' : 'Managed view of 124 assigned triage cases within the network'}</p>
      </div>

      <div className="table-section">
        <header className="table-header" style={{ padding: '24px 32px' }}>
           <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flex: 1 }}>
              <div className="nav-search-box" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', maxWidth: 450 }}>
                <Search size={18} color="#94a3b8" />
                <input type="text" placeholder="Search by name, ID, or clinical condition..." style={{ fontSize: '0.85rem' }} />
              </div>
           </div>
           
           <div className="table-filters" style={{ gap: '12px' }}>
              <button className="filter-select" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
                 Priority: All <ChevronDown size={14} />
              </button>
              <button className="filter-select" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
                 Status: All <ChevronDown size={14} />
              </button>
           </div>
        </header>

        <table>
          <thead>
            <tr>
              <th style={{ paddingLeft: '32px' }}>PATIENT PROFILE</th>
              <th>REAL-TIME VITALS</th>
              <th>TRIAGE LEVEL</th>
              <th>EST. WAIT</th>
              <th style={{ textAlign: 'right', paddingRight: '40px' }}>AI CONFIDENCE</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, i) => (
              <tr key={p.id} onClick={() => setSelectedPatientId(p.id)} style={{ cursor: 'pointer' }}>
                <td style={{ paddingLeft: '32px' }}>
                   <div className="patient-identity">
                     <span className="name" style={{ fontSize: '1rem' }}>{anonymizeName(p.name)}</span>
                     <span className="meta" style={{ fontWeight: 600 }}>{p.age}y • {p.condition}</span>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#10b981', mt: '4px', fontWeight: 700 }}>
                        <ShieldCheck size={12} /> HIPAA SECURED
                     </div>
                   </div>
                </td>
                <td>
                   <div style={{ display: 'flex', gap: '16px', fontSize: '0.9rem', fontWeight: 700 }}>
                    <div style={{ color: p.vitals.o2 < 93 ? '#ef4444' : '#10b981' }}>
                       <span style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'block', fontWeight: 800, textTransform: 'uppercase' }}>O2</span>
                       {p.vitals.o2}%
                    </div>
                    <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '12px', color: (p.vitals.hr > 100 || p.vitals.hr < 60) ? '#ef4444' : '#10b981' }}>
                       <span style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'block', fontWeight: 800, textTransform: 'uppercase' }}>HR</span>
                       {p.vitals.hr} <small style={{ fontWeight: 500, fontSize: '0.7rem' }}>bpm</small>
                    </div>
                    <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '12px', color: (parseInt(p.vitals.bp) > 140 || parseInt(p.vitals.bp) < 90) ? '#ef4444' : '#10b981' }}>
                       <span style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'block', fontWeight: 800, textTransform: 'uppercase' }}>BP</span>
                       {p.vitals.bp}
                    </div>
                  </div>
                </td>
                <td>
                   <span className={`priority-badge ${p.priority.toLowerCase()}`} style={{ fontWeight: 800, borderRadius: '8px' }}>{p.priority}</span>
                </td>
                <td>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#475569' }}>
                      <Clock size={16} />
                      {i === 0 ? '4m' : i === i ? '12m' : '25m'}
                   </div>
                </td>
                <td style={{ textAlign: 'right', paddingRight: '40px' }}>
                    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                       <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{p.confidence}%</span>
                       <div style={{ width: 80, height: 4, background: '#f1f5f9', borderRadius: '2px', marginTop: '4px' }}>
                          <div style={{ height: '100%', width: p.confidence + '%', background: '#0076fe', borderRadius: '2px' }}></div>
                       </div>
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PatientPanel isOpen={!!selectedPatient} onClose={() => setSelectedPatientId(null)} />
    </div>
  );
};

export default PatientList;

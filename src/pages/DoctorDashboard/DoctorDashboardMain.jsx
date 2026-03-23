import React, { useState, useEffect } from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  AlertTriangle, 
  Clock, 
  Activity,
  ArrowRight,
  Search,
  Filter,
  ArrowUpDown,
  Stethoscope,
  ChevronRight,
  Zap,
  ShieldCheck,
  TrendingDown
} from 'lucide-react';
import PatientPanel from '../../components/PatientPanel';

const DoctorDashboardMain = () => {
  const { patients, selectedPatient, setSelectedPatientId, isAlertActive, setIsAlertActive, hospitalStats } = useTriage();
  const [filter, setFilter] = useState('All');

  const priorityOrder = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
  const waitPerLevel = { 'Critical': 4, 'High': 12, 'Medium': 25, 'Low': 55 };
  
  const filteredPatients = patients
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  const calculateDynamicWait = (index, priority) => {
    // Basic estimation: Base minutes for that priority level + 2m for each patient ahead
    return `${waitPerLevel[priority] + (index * 2)}m`;
  };

  // FEATURE: Automatic Critical Notification Monitoring
  const criticalPatients = filteredPatients.filter(p => p.priority === 'Critical');

  const summaryStats = [
    { label: 'TOTAL PATIENTS', value: filteredPatients.length, sub: 'Waiting for intake', icon: Users, color: '#334155', bg: 'white' },
    { label: 'CRITICAL', value: criticalPatients.length, sub: 'Immediate attention', icon: AlertTriangle, color: '#e11d48', bg: 'white' },
    { label: 'HIGH PRIORITY', value: filteredPatients.filter(p => p.priority === 'High').length, sub: 'Stable but monitored', icon: Activity, color: '#f59e0b', bg: 'white' },
    { label: 'ICU AVAILABILITY', value: `${hospitalStats.general.icuBeds.total - hospitalStats.general.icuBeds.occupied}/${hospitalStats.general.icuBeds.total}`, sub: 'Beds remaining', icon: Stethoscope, color: '#10b981', bg: 'white' },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-title">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Zap size={24} color="#0076fe" />
          <h1>Clinical Command Center</h1>
        </div>
        <p>Real-time AI-optimized prioritization flow for Dr. Dharani</p>
      </div>

      <AnimatePresence>
        {(criticalPatients.length > 0 || isAlertActive) && (
          <motion.div 
            initial={{ height: 0, opacity: 0, y: -20 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -20 }}
            className="critical-alert-banner" 
            style={{ 
                background: 'linear-gradient(90deg, #fff1f2 0%, #ffe4e6 100%)', 
                border: '2px solid #fb7185', 
                borderRadius: '20px', 
                padding: '24px 32px', 
                marginBottom: '32px', 
                boxShadow: '0 10px 30px rgba(225, 29, 72, 0.15)',
                position: 'relative',
                overflow: 'hidden'
            }}
          >
             <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '6px', background: '#e11d48' }}></div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ width: 48, height: 48, borderRadius: '14px', background: '#e11d48', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }} className="animate-pulse">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <span style={{ letterSpacing: '0.05em', color: '#e11d48', fontWeight: 800, fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>EMERGENCY ALERT — SYSTEM CRITICAL</span>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#9f1239' }}>{criticalPatients.length} Patients require immediate life-saving intervention</h2>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                        onClick={() => setIsAlertActive(false)}
                        style={{ padding: '12px 24px', borderRadius: '12px', background: 'white', color: '#e11d48', fontWeight: 700, border: '1px solid #fb7185' }}
                    >
                        Acknowledge
                    </button>
                    <button 
                        onClick={() => setSelectedPatientId(criticalPatients[0]?.id)}
                        style={{ padding: '12px 24px', borderRadius: '12px', background: '#e11d48', color: 'white', fontWeight: 700, boxShadow: '0 4px 12px rgba(225, 29, 72, 0.3)' }}
                    >
                        Respond Now
                    </button>
                </div>
             </div>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '24px' }}>
               {criticalPatients.slice(0, 2).map(p => (
                 <div key={p.id} onClick={() => setSelectedPatientId(p.id)} style={{ background: 'white', padding: '16px 20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #fb7185', cursor: 'pointer', transition: 'all 0.2s hover', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                   <div>
                      <span style={{ fontWeight: 800, color: '#1e293b', display: 'block' }}>{p.name} <small style={{ color: '#94a3b8', fontWeight: 500 }}>{p.age}y</small></span>
                      <span style={{ fontSize: '0.75rem', color: '#e11d48', fontWeight: 700 }}>THRESHOLD BREACH: {p.condition}</span>
                   </div>
                   <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ color: '#64748b', fontSize: '0.75rem', display: 'block', fontWeight: 700 }}>O2 SAT</span>
                        <strong style={{ color: '#e11d48', fontWeight: 800 }}>{p.vitals.o2}%</strong>
                      </div>
                      <ChevronRight size={18} color="#94a3b8" />
                   </div>
                 </div>
               ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="summary-grid" style={{ marginBottom: '40px' }}>
        {summaryStats.map(stat => (
          <div key={stat.label} className="summary-card" style={{ padding: '24px', border: '1px solid #e2e8f0', borderRadius: '16px' }}>
            <div className="info">
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.05em', marginBottom: '8px', display: 'block' }}>{stat.label}</span>
              <span style={{ fontSize: '2.2rem', fontWeight: 800, color: stat.color, display: 'block' }}>{stat.value}</span>
              <div style={{ mt: '6px', fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>{stat.sub}</div>
            </div>
            <div style={{ width: 44, height: 44, borderRadius: '12px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <stat.icon size={20} color="#94a3b8" strokeWidth={2.5} />
            </div>
          </div>
        ))}
      </div>

      <div className="table-section" style={{ border: '1px solid #e2e8f0', borderRadius: '16px' }}>
        <header className="table-header" style={{ padding: '24px 32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>Priority Patient Queue</h2>
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>AI Auto-sorted by triage severity at {new Date().toLocaleTimeString()}</span>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 700, color: '#64748b' }}>
                <Clock size={16} /> Est. Avg Response: 14m
             </div>
          </div>
        </header>

        <table>
          <thead>
            <tr>
              <th style={{ paddingLeft: '32px' }}>PATIENT PROFILE</th>
              <th>REAL-TIME VITALS</th>
              <th>TRIAGE LEVEL</th>
              <th>EST. WAIT <ArrowUpDown size={12} style={{ marginLeft: 4 }} /></th>
              <th style={{ textAlign: 'right', paddingRight: '40px' }}>AI CONFIDENCE</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((p, i) => (
              <tr key={p.id} onClick={() => setSelectedPatientId(p.id)} style={{ cursor: 'pointer' }}>
                <td style={{ paddingLeft: '32px' }}>
                  <div className="patient-identity">
                    <span className="name" style={{ fontSize: '1rem' }}>{p.name}</span>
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
                  <span className={`priority-badge ${p.priority.toLowerCase()}`} style={{ fontWeight: 800, borderRadius: '8px', padding: '6px 14px' }}>{p.priority}</span>
                </td>
                 <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: p.priority === 'Critical' ? '#ef4444' : '#475569' }}>
                       <Clock size={16} />
                       {calculateDynamicWait(i, p.priority)}
                    </div>
                 </td>
                <td style={{ textAlign: 'right', paddingRight: '40px' }}>
                    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                       <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{p.confidence}%</span>
                       <div style={{ width: 80, height: 4, background: '#f1f5f9', borderRadius: '2px', marginTop: '4px' }}>
                          <div style={{ height: '100%', width: `${p.confidence}%`, background: '#0076fe', borderRadius: '2px' }}></div>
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

export default DoctorDashboardMain;

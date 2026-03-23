import React from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { 
  Building2, 
  Users, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  Activity,
  ArrowRight,
  Zap,
  LayoutGrid,
  BellRing
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const AdminOverview = () => {
  const { hospitalStats } = useTriage();
  const { general, comparison } = hospitalStats;

  const stats = [
    { label: 'Network Hospitals', value: '12', subtext: 'Active facilities', icon: Building2, color: 'icon-blue' },
    { label: 'Total Patients (Network)', value: general.totalPatients, subtext: 'Across all sectors', icon: Users, color: 'icon-green' },
    { label: 'Active Critical Cases', value: general.criticalCases, subtext: 'Priority 1 level', icon: AlertCircle, color: 'icon-red' },
    { label: 'Network Avg Wait', value: '18m', subtext: 'Target: < 20m', icon: Clock, color: 'icon-orange' },
  ];

  return (
    <div className="admin-overview">
      <div className="dashboard-title">
        <h1>Network Operations HUD</h1>
        <p>Global monitoring of healthcare triage across the district</p>
      </div>

      {/* FEATURE 9: Alert Aggregation Panel */}
      <div style={{ background: '#fff1f2', border: '1px solid #ffe4e6', borderRadius: '16px', padding: '20px', marginBottom: '32px', display: 'flex', gap: '20px', alignItems: 'center' }}>
         <div style={{ width: 44, height: 44, background: '#e11d48', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <BellRing size={22} className="animate-pulse" />
         </div>
         <div style={{ flex: 1, display: 'flex', gap: '32px' }}>
            <div>
               <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#e11d48', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Network Alerts</span>
               <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#9f1239' }}>3 Facilities reached ICU capacity alert threshold</h3>
            </div>
            <div style={{ paddingLeft: '32px', borderLeft: '1px solid #fda4af' }}>
               <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#e11d48', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Regional Load</span>
               <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#9f1239' }}>High emergency load detected in City Center (Zone 2)</h3>
            </div>
         </div>
         <button style={{ padding: '10px 20px', background: 'white', border: '1px solid #fda4af', borderRadius: '10px', color: '#e11d48', fontSize: '0.85rem', fontWeight: 700 }}>Dispatch Resources</button>
      </div>

      <div className="summary-grid">
        {stats.map(stat => (
          <div key={stat.label} className="summary-card">
            <div className="info">
              <span className="label">{stat.label}</span>
              <span className="value">{stat.value}</span>
              <span className="subtext">{stat.subtext}</span>
            </div>
            <div className={`icon-pill ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="admin-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        <div className="table-section" style={{ padding: '24px' }}>
          <div className="table-header" style={{ padding: '0 0 24px 0' }}>
            <h2>District Patient Flow</h2>
            <button style={{ color: '#0076fe', fontSize: '0.85rem', fontWeight: 600 }}>View Details</button>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Bar dataKey="load" radius={[4, 4, 0, 0]}>
                  {comparison.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.status === 'Critical' ? '#ef4444' : entry.status === 'Warning' ? '#f59e0b' : '#3b82f6'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="table-section" style={{ padding: '24px' }}>
          <div className="table-header" style={{ padding: '0 0 24px 0' }}>
            <h2>Resource Allocation Status</h2>
            <span className="priority-badge medium" style={{ textTransform: 'none' }}>Live Data</span>
          </div>
          <div className="resource-list" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
             {[
               { name: 'ICU Beds (Network)', count: `${general.icuBeds.occupied} / ${general.icuBeds.total}`, fill: '#3b82f6', p: (general.icuBeds.occupied / general.icuBeds.total * 100) },
               { name: 'Ventilators', count: `${general.ventilators.occupied} / ${general.ventilators.total}`, fill: '#ef4444', p: (general.ventilators.occupied / general.ventilators.total * 100) },
               { name: 'Frontline Staff', count: `${general.staff.onDuty} / ${general.staff.required}`, fill: '#10b981', p: (general.staff.onDuty / general.staff.required * 100) }
             ].map(res => (
               <div key={res.name}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                   <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>{res.name}</span>
                   <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>{res.count}</span>
                 </div>
                 <div className="risk-bar" style={{ width: '100%', height: '8px' }}>
                   <div className="risk-fill" style={{ width: res.p + '%', background: res.fill }}></div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;

import React from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { 
  TrendingUp, 
  Activity, 
  MapPin, 
  Zap,
  LayoutGrid,
  BarChart2,
  PieChart,
  Target,
  ShieldCheck,
  Globe,
  AlertTriangle,
  HeartPulse,
  Truck
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart as RePieChart,
  Pie,
  Cell
} from 'recharts';

const Analytics = () => {
  const { hospitalStats } = useTriage();
  const { trends } = hospitalStats;

  const COLORS = ['#0076fe', '#ef4444', '#10b981', '#f59e0b'];

  const performance = [
    { label: 'AI Prediction Accuracy', value: '98.2%', subtext: '94% Confidence Avg', icon: Target, color: 'icon-blue' },
    { label: 'Network Wait Optimization', value: '-18%', subtext: 'Target reached: 14m avg', icon: Zap, color: 'icon-green' },
    { label: 'Emergency Surge Rate', value: '42%', subtext: '+12% from last week', icon: Activity, color: 'icon-orange' },
  ];

  const regions = [
    { name: 'City Central', patients: 142, load: 'High (82%)', color: '#ef4444' },
    { name: 'South Suburban', patients: 88, load: 'Medium (45%)', color: '#f59e0b' },
    { name: 'East Maritime', patients: 120, load: 'High (78%)', color: '#ef4444' },
    { name: 'North Tech-Zone', patients: 45, load: 'Low (12%)', color: '#10b981' }
  ];

  return (
    <div className="analytics-page">
      <div className="dashboard-title">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
           <Globe size={28} color="#0076fe" />
           <h1>Predictive Triage Network Insights</h1>
        </div>
        <p>Analyzing cross-district patient flow, diagnostic trends, and AI accuracy metrics</p>
      </div>

      <div className="summary-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '32px' }}>
        {performance.map(p => (
          <div key={p.label} className="summary-card" style={{ padding: '24px', border: '1px solid #e2e8f0' }}>
            <div className="info">
              <span className="label text-muted">{p.label}</span>
              <span className="value" style={{ fontSize: '1.5rem', fontWeight: 800 }}>{p.value}</span>
              <span className="subtext">{p.subtext}</span>
            </div>
            <div className={`icon-pill ${p.color}`}>
              <p.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="admin-grid" style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '32px', marginBottom: '32px' }}>
        <div className="table-section" style={{ padding: '32px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Anonymized Condition Trends (7 Days)</h3>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>Total Cases Analyzed: 14,230</div>
           </div>
           <div style={{ height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={trends}>
                    <defs>
                      <linearGradient id="colorCardiac" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0076fe" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#0076fe" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorAccident" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="day" stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }} />
                    <Area type="monotone" dataKey="cardiac" stroke="#0076fe" fillOpacity={1} fill="url(#colorCardiac)" strokeWidth={3} name="Cardiac Cases" />
                    <Area type="monotone" dataKey="accident" stroke="#ef4444" fillOpacity={1} fill="url(#colorAccident)" strokeWidth={3} name="Road Accidents" />
                    <Area type="monotone" dataKey="respiratory" stroke="#10b981" fillOpacity={0} strokeWidth={3} name="Respiratory Issues" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
           <div style={{ display: 'flex', gap: '24px', marginTop: '16px', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 700 }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0076fe' }}></div> CARDIAC +22%</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 700 }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }}></div> ACCIDENTS +5%</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 700 }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }}></div> RESPIRATORY -10%</div>
           </div>
        </div>

        <div className="table-section" style={{ padding: '32px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <MapPin size={20} color="#64748b" />
              <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Anonymized District Heatmap</h3>
           </div>
           <div style={{ background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {regions.map(r => (
                <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid #e2e8f0' }}>
                   <div>
                      <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>{r.name}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{r.patients} patients detected</span>
                   </div>
                   <div style={{ textAlign: 'right' }}>
                      <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: r.color }}>{r.load}</span>
                      <div style={{ width: 100, height: 4, background: '#e2e8f0', borderRadius: '4px', marginTop: '4px', position: 'relative' }}>
                         <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: r.load.includes('High') ? '80%' : r.load.includes('Medium') ? '40%' : '10%', background: r.color, borderRadius: '4px' }}></div>
                      </div>
                   </div>
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff1f2', padding: '12px', borderRadius: '8px', border: '1px solid #ffe4e6' }}>
                 <AlertTriangle size={14} color="#ef4444" />
                 <span style={{ fontSize: '0.75rem', color: '#e11d48', fontWeight: 700 }}>HIGH ACTIVITY DETECTED IN CITY CENTRAL</span>
              </div>
           </div>
           <div style={{ marginTop: '32px' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#64748b', mb: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Usage Analytics</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', py: '12px', fontSize: '0.9rem' }}>
                 <span style={{ color: '#64748b' }}>AI Triage Rate</span>
                 <strong style={{ color: '#0076fe' }}>94% of admissions</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', py: '12px', fontSize: '0.9rem' }}>
                 <span style={{ color: '#64748b' }}>Doctor Override Rate</span>
                 <strong style={{ color: '#f59e0b' }}>1.2% Globally</strong>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

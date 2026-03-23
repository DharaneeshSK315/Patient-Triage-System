import React from 'react';
import { useTriage } from '../../contexts/TriageContext';
import { 
  Building2, 
  Wind, 
  Users, 
  PlusSquare, 
  Activity,
  ArrowRight,
  Database,
  Search,
  ChevronDown
} from 'lucide-react';

const ResourceView = () => {
  const { hospitalStats } = useTriage();
  const { general } = hospitalStats;

  const inventory = [
    { name: 'ICU Beds', sub: 'Critical Care Units', value: 18, total: 20, color: '#f59e0b' },
    { name: 'Ventilators', sub: 'Respiratory Life Support', value: 12, total: 15, color: '#f59e0b' },
    { name: 'Frontline Staff', sub: 'On-duty Medical Personnel', value: 85, total: 90, color: '#ef4444' },
    { name: 'Trauma Rooms', sub: 'Ready for Immediate Admission', value: 4, total: 6, color: '#10b981' },
    { name: 'MRI Scanners', sub: 'Operational Diagnostic Units', value: 2, total: 3, color: '#10b981' },
  ];

  return (
    <div className="resources-page">
      <div className="dashboard-title">
        <h1>Medical Resource Inventory</h1>
        <p>Real-time monitoring of beds, equipment, and staff allocation</p>
      </div>

      <div className="table-section" style={{ padding: '32px' }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {inventory.map(item => (
               <div key={item.name} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                     <div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b' }}>{item.name}</h3>
                        <p style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500 }}>{item.sub}</p>
                     </div>
                     <span style={{ fontSize: '1rem', fontWeight: 800, color: '#1e293b' }}>{item.value} / {item.total}</span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                     <div 
                        style={{ 
                          height: '100%', 
                          width: (item.value / item.total * 100) + '%', 
                          background: item.color,
                          borderRadius: '4px'
                        }}
                     ></div>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default ResourceView;

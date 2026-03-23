import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Activity, 
  Heart,
  Wind,
  ShieldCheck,
  AlertCircle,
  Stethoscope,
  Mic,
  History,
  Clock,
  ChevronDown,
  BrainCircuit,
  Lock
} from 'lucide-react';
import { useTriage } from '../contexts/TriageContext';
import { useAuth } from '../contexts/AuthContext';

const PatientPanel = ({ isOpen, onClose }) => {
  const { selectedPatient, updatePatientPriority } = useTriage();
  const { user } = useAuth();
  const [recording, setRecording] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [showOverride, setShowOverride] = useState(false);

  if (!selectedPatient) return null;

  const isAbnormal = (type, value) => {
    switch (type) {
      case 'hr': return value > 100 || value < 60;
      case 'o2': return value < 93;
      case 'temp': return value > 100.4 || value < 97;
      case 'bp': {
        const [sys, dia] = value.split('/').map(Number);
        return sys > 140 || sys < 90 || dia > 90 || dia < 60;
      }
      default: return false;
    }
  };

  const vitalsCards = [
    { 
      label: 'Heart Rate', 
      value: `${selectedPatient.vitals.hr} bpm`, 
      icon: Heart, 
      color: isAbnormal('hr', selectedPatient.vitals.hr) ? '#e11d48' : '#10b981', 
      bg: isAbnormal('hr', selectedPatient.vitals.hr) ? '#fff1f2' : '#f0fdf4' 
    },
    { 
      label: 'Blood Pressure', 
      value: selectedPatient.vitals.bp, 
      icon: Activity, 
      color: isAbnormal('bp', selectedPatient.vitals.bp) ? '#e11d48' : '#10b981', 
      bg: isAbnormal('bp', selectedPatient.vitals.bp) ? '#fff1f2' : '#f0fdf4' 
    },
    { 
      label: 'SpO2', 
      value: `${selectedPatient.vitals.o2}%`, 
      icon: Wind, 
      color: isAbnormal('o2', selectedPatient.vitals.o2) ? '#e11d48' : '#10b981', 
      bg: isAbnormal('o2', selectedPatient.vitals.o2) ? '#fff1f2' : '#f0fdf4' 
    },
    { 
      label: 'Temperature', 
      value: `${selectedPatient.vitals.temp}°F`, 
      icon: ThermometerSnowflake, 
      color: isAbnormal('temp', selectedPatient.vitals.temp) ? '#e11d48' : '#64748b', 
      bg: isAbnormal('temp', selectedPatient.vitals.temp) ? '#fff1f2' : '#f8fafc' 
    },
    { 
      label: 'Pain Level', 
      value: '8/10', 
      icon: AlertCircle, 
      color: '#e11d48', 
      bg: '#fff1f2' 
    },
    { 
      label: 'Breathing', 
      value: selectedPatient.vitals.o2 < 90 ? 'Severe' : selectedPatient.vitals.o2 < 94 ? 'Moderate' : 'Normal', 
      icon: Wind, 
      color: selectedPatient.vitals.o2 < 94 ? '#e11d48' : '#10b981', 
      bg: selectedPatient.vitals.o2 < 94 ? '#fff1f2' : '#f0fdf4' 
    },
  ];

  const aiReasoning = [
    selectedPatient.aiAnalysis.summary,
    ...selectedPatient.aiAnalysis.factors.map(f => `Factor: ${f}`),
    `Risk Index: ${selectedPatient.aiAnalysis.risk}`
  ];

  const handleVoiceNote = () => {
    setRecording(true);
    setTimeout(() => {
      setRecording(false);
      setVoiceNote(`Dr. Dharani: Patient ${selectedPatient.name} show signs of ${selectedPatient.condition}. Vitals: HR ${selectedPatient.vitals.hr}, O2 ${selectedPatient.vitals.o2}. Continuing observation.`);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="panel-system" style={{ zIndex: 1000, position: 'fixed', inset: 0, display: 'flex', justifyContent: 'flex-end' }}>
          <motion.div 
            className="panel-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }}
          />
          <motion.div 
            className="patient-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            style={{ 
              width: '560px', 
              background: 'white', 
              height: '100%', 
              boxShadow: '-10px 0 30px rgba(0,0,0,0.1)', 
              display: 'flex', 
              flexDirection: 'column',
              position: 'relative'
            }}
          >
            {/* Header */}
            <header style={{ padding: '32px', borderBottom: '1px solid #f1f5f9', background: '#f8fafc' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>{selectedPatient.name}</h1>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '4px' }}>
                        <span style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>{selectedPatient.age}y • {selectedPatient.gender} • {selectedPatient.id}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#10b981', fontWeight: 700 }}>
                              <Lock size={12} /> HIPAA SECURED
                           </div>
                           <div style={{ background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 800 }}>ENCRYPTED</div>
                        </div>
                    </div>
                  </div>
                  <button onClick={onClose} style={{ width: 40, height: 40, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #e2e8f0', color: '#64748b' }}><X size={20} /></button>
               </div>
            </header>

            <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
               {/* Smart Patient Summary - AI Generated */}
               <div style={{ marginBottom: '32px', padding: '24px', background: 'linear-gradient(135deg, #0076fe 0%, #0056b3 100%)', borderRadius: '20px', color: 'white', boxShadow: '0 10px 20px rgba(0, 118, 254, 0.15)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <div className="animate-spin-slow">
                        <BrainCircuit size={22} color="white" />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Smart Clinical Summary</h3>
                        <div style={{ width: 100, height: 2, background: 'rgba(255,255,255,0.2)', mt: '4px', position: 'relative', overflow: 'hidden' }}>
                           <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '40%', background: 'white' }} className="animate-slide-infinite"></div>
                        </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '1.05rem', lineHeight: '1.6', fontWeight: 500, marginBottom: '20px', opacity: 0.95 }}>
                    "{selectedPatient.aiAnalysis.summary}"
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                     <div style={{ background: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Extracted Symptoms</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{selectedPatient.symptoms.split(',').slice(0, 2).map(s => s.trim()).join(' / ')}</span>
                     </div>
                     <div style={{ background: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>AI Risk Score</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fee2e2' }}>{selectedPatient.aiAnalysis.risk} out of 10</span>
                     </div>
                  </div>
               </div>

               {/* Decision Support Banner */}
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', padding: '20px', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                     <span className={`priority-badge ${selectedPatient.priority.toLowerCase()}`}>{selectedPatient.priority}</span>
                     <div style={{ borderLeft: '1px solid #e2e8f0', height: '24px', margin: '0 4px' }}></div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Clock size={16} color="#64748b" />
                        <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Est. Wait: <strong style={{ color: '#0f172a' }}>{selectedPatient.waitTime}</strong></span>
                     </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{selectedPatient.confidence}%</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Confidence</div>
                  </div>
               </div>

               {/* Vitals Grid */}
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '40px' }}>
                  {vitalsCards.map(v => (
                    <div key={v.label} style={{ background: v.bg, border: `1px solid ${v.bg === '#fff1f2' ? '#ffe4e6' : '#e2e8f0'}`, borderRadius: '12px', padding: '20px' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: v.color, marginBottom: '8px' }}>
                         <v.icon size={14} />
                         <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{v.label}</span>
                       </div>
                       <div style={{ fontSize: '1.5rem', fontWeight: 800, color: v.color }}>{v.value}</div>
                    </div>
                  ))}
               </div>

               {/* AI Reasoning - EXPLAINABLE AI */}
               <div style={{ marginBottom: '40px', padding: '24px', background: 'rgba(0,118,254,0.03)', borderRadius: '16px', border: '1px solid rgba(0,118,254,0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <BrainCircuit size={20} color="#0076fe" />
                    <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0076fe', letterSpacing: '0.05em', textTransform: 'uppercase' }}>AI Clinical Reasoning</h3>
                  </div>
                  <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiReasoning.map((r, i) => (
                      <li key={i} style={{ fontSize: '0.95rem', color: '#334155', fontWeight: 500 }}>{r}</li>
                    ))}
                  </ul>
               </div>

               {/* Patient Symptoms - Structured Format */}
               <div style={{ marginBottom: '40px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                     <Stethoscope size={20} color="#64748b" />
                     <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Presenting Symptoms</h3>
                  </div>
                  <div style={{ background: '#fdf2f2', padding: '20px', borderRadius: '12px', border: '1px solid #fecaca', fontSize: '0.95rem', color: '#991b1b', fontWeight: 600 }}>
                     {selectedPatient.symptoms}
                  </div>
               </div>

               {/* Medical History Viewer - Expanded structured format */}
               <div style={{ marginBottom: '40px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <History size={20} color="#64748b" />
                        <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Medical History</h3>
                    </div>
                    <button style={{ color: '#0076fe', fontSize: '0.8rem', fontWeight: 700 }}>View Full Records</button>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                     <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '12px' }}>
                        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>Chronic Conditions</span>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                            {selectedPatient.history.map(h => (
                                <span key={h} style={{ background: '#e2e8f0', color: '#475569', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>{h}</span>
                            ))}
                        </div>
                     </div>
                     <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '12px' }}>
                        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>Known Allergies</span>
                        <span style={{ fontSize: '0.9rem', color: '#ef4444', fontWeight: 700, marginTop: '4px', display: 'block' }}>Penicillin, Sulfa Drugs</span>
                     </div>
                     <div>
                        <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>Past Treatments</span>
                        <span style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '4px', display: 'block' }}>Left knee arthroscopy (2022), Appendectomy (2015)</span>
                     </div>
                  </div>
               </div>

               {/* Voice Note & Document Section */}
               <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
                  {recording && <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: '100%', background: '#ef4444', animation: 'scan 1.5s linear infinite' }} />}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Mic size={20} color={recording ? '#ef4444' : '#64748b'} strokeWidth={2.5} />
                        <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Voice Documentation AI</h3>
                     </div>
                     {recording && (
                        <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end' }}>
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} style={{ width: 3, background: '#ef4444', borderRadius: 4, height: Math.random() * 16 + 4 }} className="animate-pulse" />
                            ))}
                        </div>
                     )}
                     <button 
                        onClick={handleVoiceNote}
                        style={{ padding: '8px 16px', borderRadius: '8px', background: recording ? '#fee2e2' : '#0076fe', color: recording ? '#ef4444' : 'white', fontSize: '0.8rem', fontWeight: 800, transition: 'all 0.3s ease' }}
                     >
                        {recording ? 'Processing...' : 'Start Dictation'}
                     </button>
                  </div>
                  {voiceNote ? (
                     <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '0.9rem', fontStyle: 'italic', color: '#1e293b', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                        <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                           <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#0076fe', background: '#e0f2fe', padding: '2px 6px', borderRadius: '4px' }}>AI TRANSCRIBED</span>
                           <span style={{ fontSize: '0.65rem', fontWeight: 600, color: '#94a3b8' }}>Recently updated</span>
                        </div>
                        "{voiceNote}"
                     </motion.div>
                  ) : (
                     <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontStyle: 'italic', padding: '8px' }}>Press start to begin record clinical notes via voice dictation.</div>
                  )}
               </div>

               {/* Assigned Doctor & Action */}
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ background: '#f1f5f9', padding: '20px', borderRadius: '12px' }}>
                     <h3 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', mb: '12px', display: 'block' }}>ASSIGNED DOCTOR</h3>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '12px', mt: '12px' }}>
                        <div style={{ width: 36, height: 36, background: 'white', border: '1px solid #e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Stethoscope size={18} color="#0076fe" />
                        </div>
                        <div>
                          <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>Dr. Suresh</span>
                          <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b' }}>Cardiologist</span>
                        </div>
                     </div>
                  </div>
                  <div style={{ background: '#0f172a', color: 'white', padding: '20px', borderRadius: '12px', position: 'relative' }}>
                     <h3 style={{ fontSize: '0.75rem', fontWeight: 800, opacity: 0.6, mb: '12px', display: 'block' }}>PRIORITY OVERRIDE</h3>
                     <button 
                        onClick={() => setShowOverride(!showOverride)}
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.85rem', fontWeight: 700, mt: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                     >
                        Change Status <ChevronDown size={14} style={{ transform: showOverride ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
                     </button>
                     <AnimatePresence>
                        {showOverride && (
                           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} style={{ position: 'absolute', bottom: '100%', left: 0, width: '100%', background: '#1e293b', borderRadius: '12px', padding: '8px', marginBottom: '8px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)', zIndex: 10 }}>
                              {['Critical', 'High', 'Medium', 'Low'].map(p => (
                                 <button 
                                    key={p} 
                                    onClick={() => {
                                       updatePatientPriority(selectedPatient.id, p, user?.name);
                                       setShowOverride(false);
                                    }}
                                    style={{ width: '100%', padding: '10px', borderRadius: '6px', textAlign: 'left', color: 'white', fontSize: '0.85rem', fontWeight: 600 }}
                                 >
                                    {p}
                                 </button>
                              ))}
                           </motion.div>
                        )}
                     </AnimatePresence>
                  </div>
               </div>
            </div>

            <footer style={{ padding: '24px 32px', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '16px' }}>
               <button style={{ flex: 1, padding: '16px', borderRadius: '12px', background: '#f1f5f9', color: '#0f172a', fontWeight: 700 }}>Save Draft</button>
               <button onClick={onClose} style={{ flex: 1, padding: '16px', borderRadius: '12px', background: '#10b981', color: 'white', fontWeight: 700, boxShadow: '0 4px 6px rgba(16, 185, 129, 0.2)' }}>Finalize Triage</button>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ThermometerSnowflake = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-thermometer-snowflake"><path d="M2 12h10"/><path d="M9 4v16"/><path d="m3 9 3 3-3 3"/><path d="m12 6 3 3 3-3"/><path d="m12 18 3-3 3 3"/><path d="M14 4v2"/><path d="M14 20v2"/><path d="M20 2v2"/><path d="M20 20v2"/><path d="M22 12h-2"/><path d="M11 12A3 3 0 1 0 5 12a3 3 0 0 0 6 0Z"/></svg>
);

export default PatientPanel;

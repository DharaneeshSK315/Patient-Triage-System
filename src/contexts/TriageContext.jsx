import React, { createContext, useContext, useState, useEffect } from 'react';
import { PATIENTS, HOSPITAL_DATA, generateVitalUpdate } from '../data/mockData';

const TriageContext = createContext();

export const TriageProvider = ({ children }) => {
  const [patients, setPatients] = useState(PATIENTS);
  const [hospitalStats, setHospitalStats] = useState(HOSPITAL_DATA);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [isAlertActive, setIsAlertActive] = useState(false);

  // Real-time Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setPatients(prev => prev.map(p => ({
        ...p,
        vitals: generateVitalUpdate(p.vitals)
      })));

      // Random "Critical" Alert check to simulate emergency
      if (Math.random() > 0.98 && !isAlertActive) {
        setIsAlertActive(true);
        // Add a mock new critical patient or trigger a banner
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isAlertActive]);

  const updatePatientPriority = (id, newPriority, doctorName) => {
    setPatients(prev => prev.map(p => 
      p.id === id ? { ...p, priority: newPriority } : p
    ));
    addAuditLog(doctorName || 'Dr. Dharani', `Overrode AI Priority to ${newPriority} (Patient ${id})`);
  };

  const addAuditLog = (doctor, action) => {
    const isOverride = action.toLowerCase().includes('overrode');
    const newLog = { 
      doctor, 
      action, 
      time: new Date().toLocaleString(), 
      type: isOverride ? 'override' : 'system',
      color: isOverride ? '#f59e0b' : '#3b82f6'
    };
    
    setHospitalStats(prev => ({
      ...prev,
      auditLogs: [newLog, ...prev.auditLogs]
    }));
  };

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  return (
    <TriageContext.Provider value={{
      patients,
      hospitalStats,
      selectedPatient,
      setSelectedPatientId,
      updatePatientPriority,
      addAuditLog,
      isAlertActive,
      setIsAlertActive
    }}>
      {children}
    </TriageContext.Provider>
  );
};

export const useTriage = () => useContext(TriageContext);

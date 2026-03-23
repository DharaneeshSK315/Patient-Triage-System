import React, { useState } from 'react';
import { 
  ShieldAlert, 
  EyeOff, 
  Globe, 
  Settings, 
  CreditCard, 
  Database, 
  Lock,
  ChevronRight,
  UserCheck,
  Check
} from 'lucide-react';

const PrivacySettings = ({ role = 'admin' }) => {
  const [sharing, setSharing] = useState(true);
  const [anonymization, setAnonymization] = useState(2);
  const [saveStatus, setSaveStatus] = useState(false);

  const handleSave = () => {
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2000);
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <div className="welcome-text">
          <h1>System & Privacy Control</h1>
          <p>Configure data anonymization levels and network-wide privacy rules</p>
        </div>
        <button className={`save-btn ${saveStatus ? 'saved' : ''}`} onClick={handleSave}>
           {saveStatus ? <Check size={18}/> : <Settings size={18}/>}
           {saveStatus ? 'Settings Applied' : 'Update Configuration'}
        </button>
      </div>

      <div className="settings-grid">
         <div className="settings-main glass">
            <div className="section">
               <h3><Lock size={18} color="#3b82f6" /> Global Data Integrity</h3>
               <div className="setting-item">
                  <div className="info">
                     <span className="label">Network Patient Data Sharing</span>
                     <p className="desc">Enable real-time sharing of triage data between affiliated hospitals.</p>
                  </div>
                  <div className="toggle-box">
                     <button onClick={() => setSharing(!sharing)} className={`toggle ${sharing ? 'on' : 'off'}`}>
                        <div className="switch"></div>
                     </button>
                  </div>
               </div>
            </div>

            <div className="section">
               <h3><EyeOff size={18} color="#ef4444" /> Privacy Anonymization Profile</h3>
               <div className="anonymization-selector">
                  <div className="lbl">Selected Level: <strong>Level {anonymization}</strong></div>
                  <div className="levels">
                     {[1, 2, 3, 4].map(l => (
                       <button key={l} onClick={() => setAnonymization(l)} className={`level-btn ${anonymization === l ? 'active' : ''}`}>
                          Level {l}
                       </button>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default PrivacySettings;

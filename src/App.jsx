import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TriageProvider } from './contexts/TriageContext';
import Login from './pages/Login';
import DashboardLayout from './components/Layout';
// Doctor Dashboard Components
import DoctorDashboardMain from './pages/DoctorDashboard/DoctorDashboardMain';
import PatientList from './pages/DoctorDashboard/PatientList';
import ResourceView from './pages/DoctorDashboard/ResourceView';
import AuditLogView from './pages/DoctorDashboard/AuditLogView';
import Appointments from './pages/DoctorDashboard/Appointments';
// Admin Dashboard Components
import AdminOverview from './pages/AdminDashboard/AdminOverview';
import HospitalComparison from './pages/AdminDashboard/HospitalComparison';
import Analytics from './pages/AdminDashboard/Analytics';
import PrivacySettings from './pages/AdminDashboard/PrivacySettings';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'doctor' ? '/doctor/dashboard' : '/admin/dashboard'} replace />;
  }
  return children;
};

const App = () => {
  return (
    <TriageProvider>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/doctor" element={<ProtectedRoute role="doctor"><DashboardLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<DoctorDashboardMain />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="patients" element={<PatientList />} />
            <Route path="resources" element={<ResourceView />} />
            <Route path="audit" element={<AuditLogView />} />
            <Route path="settings" element={<PrivacySettings role="doctor" />} />
          </Route>
          
          <Route path="/admin" element={<ProtectedRoute role="admin"><DashboardLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<AdminOverview />} />
            <Route path="patients" element={<PatientList />} />
            <Route path="hospitals" element={<HospitalComparison />} />
            <Route path="resources" element={<ResourceView />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="audit" element={<AuditLogView />} />
            <Route path="settings" element={<PrivacySettings role="admin" />} />
          </Route>
          
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </TriageProvider>
  );
};

export default App;

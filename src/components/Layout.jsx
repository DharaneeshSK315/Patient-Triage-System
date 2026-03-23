import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTriage } from '../contexts/TriageContext';
import { 
  LayoutGrid, 
  Users, 
  Calendar, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Search,
  Activity,
  Hospital,
  ShieldCheck,
  ChevronRight,
  Database,
  BarChart2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, toggle }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const role = user?.role || 'doctor';

  const menuItems = role === 'doctor' ? [
    { name: 'Dashboard', icon: LayoutGrid, path: '/doctor/dashboard' },
    { name: 'Appointments', icon: Calendar, path: '/doctor/appointments' },
    { name: 'My Patients', icon: Users, path: '/doctor/patients' },
    { name: 'Settings', icon: Settings, path: '/doctor/settings' },
  ] : [
    { name: 'Dashboard', icon: LayoutGrid, path: '/admin/dashboard' },
    { name: 'Patients', icon: Users, path: '/admin/patients' },
    { name: 'Overview', icon: BarChart2, path: '/admin/dashboard' },
    { name: 'Hospitals', icon: Hospital, path: '/admin/hospitals' },
    { name: 'Resources', icon: Database, path: '/admin/resources' },
    { name: 'Analytics', icon: BarChart2, path: '/admin/analytics' },
    { name: 'Audit', icon: ShieldCheck, path: '/admin/audit' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <aside className={`sidebar-container`}>
      <div className="sidebar-header">
        <Activity className="sidebar-logo" size={28} />
        <h2>TRIAGE.AI</h2>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <footer className="sidebar-footer">
        <div className="user-info-side">
          <div className="avatar-mini">DS</div>
          <div className="user-meta">
            <span className="name">Dr. Smith</span>
            <span className="role">Cardiologist</span>
          </div>
        </div>
        <button onClick={logout} className="logout-btn">
          <LogOut size={18} />
        </button>
      </footer>
    </aside>
  );
};

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { isAlertActive, setIsAlertActive } = useTriage();
  const { user } = useAuth();

  return (
    <div className="layout-root">
      <div className="layout-body">
        <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="main-viewport">
          <header className="main-navbar">
            <div className="nav-search-box">
              <Search size={18} color="#94a3b8" />
              <input type="text" placeholder="Search patient ID or name..." />
            </div>

            <div className="nav-right">
              <div className="icon-action">
                <Bell size={20} />
                <span className="dot"></span>
              </div>
              <div className="user-profile-nav">
                <div className="text">
                  <span className="name">Dr. Dharani</span>
                  <span className="role">Cardiologist • Tuesday, March 17, 2026</span>
                </div>
                <div className="avatar-mini" style={{ width: 44, height: 44, fontSize: '1rem' }}>DD</div>
              </div>
            </div>
          </header>

          <div className="content-scroll">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;

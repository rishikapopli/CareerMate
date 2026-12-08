import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import DashboardSidebar from '../dashboard/components/DashboardSidebar';
import DashboardHeader from '../dashboard/components/DashboardHeader';
import './DashboardLayout.css';
import './dashboard-theme.css';

export default function DashboardLayout() {
  const { key } = useLocation();
  const [openOn, setOpenOn] = useState(null); // the visit the phone menu was opened on
  const sidebarOpen = openOn === key;

  const toggleSidebar = () => setOpenOn(sidebarOpen ? null : key);

  return (
    <MotionConfig reducedMotion="user">
    <div className="dashboard-layout">
      <DashboardSidebar
        collapsed={false}
        onToggle={toggleSidebar}
        isOpen={sidebarOpen}
      />

      {sidebarOpen && (
        <div className="dashboard-layout__overlay" onClick={toggleSidebar} />
      )}

      <div className="dashboard-layout__main">
        <DashboardHeader
          onMenuToggle={toggleSidebar}
          menuOpen={sidebarOpen}
        />

        <main className="dashboard-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
    </MotionConfig>
  );
}

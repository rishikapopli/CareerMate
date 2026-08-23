import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import DashboardSidebar from '../dashboard/components/DashboardSidebar';
import DashboardHeader from '../dashboard/components/DashboardHeader';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((o) => !o);

  return (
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
  );
}

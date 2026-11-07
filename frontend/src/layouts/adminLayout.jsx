import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/admin/sidebar.jsx";
import AdminHeader from "../components/admin/adminHeader.jsx";

import "./adminLayout.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main">
        <AdminHeader
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
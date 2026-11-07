
import { Routes, Route } from "react-router-dom";

import Login from "../pages/admin/login.jsx";
import Dashboard from "../pages/admin/dashboard.jsx";
import AnnouncementManagement from "../pages/admin/announcementManagement.jsx";
import ActivityManagement from "../pages/admin/activityManagement.jsx";

import AdminLayout from "../layouts/adminLayout.jsx";
import ProtectedRoute from "../components/admin/protectedRoute.jsx";

function AdminRoutes() {
  return (
    <Routes>
      {/* Halaman login tidak memerlukan autentikasi */}
      <Route path="login" element={<Login />} />

      {/* Halaman berikutnya hanya bisa diakses admin */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="pengumuman" element={<AnnouncementManagement />} />
          <Route path="kegiatan" element={<ActivityManagement />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AdminRoutes;

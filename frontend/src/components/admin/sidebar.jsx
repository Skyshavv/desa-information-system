
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Megaphone,
  CalendarDays,
  Globe,
  LogOut,
  X,
  Landmark,
} from "lucide-react";

import "./sidebar.css";

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Kelola Pengumuman",
      path: "/admin/pengumuman",
      icon: Megaphone,
    },
    {
      title: "Kelola Kegiatan",
      path: "/admin/kegiatan",
      icon: CalendarDays,
    },
  ];

  // Fungsi Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Apakah kamu yakin ingin keluar dari panel admin?"
    );

    if (!confirmLogout) return;

    // Hapus token dan informasi admin
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("admin");

    // Tutup sidebar dan kembali ke halaman login
    onClose?.();
    navigate("/admin/login", { replace: true });
  };

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Landmark size={24} />
          </div>

          <div>
            <h2>Desa Ulu Galung</h2>
            <span>Admin Panel</span>
          </div>

          <button className="sidebar-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-menu">
          <p className="sidebar-label">MENU UTAMA</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <NavLink
            to="/"
            className="sidebar-link"
            onClick={onClose}
          >
            <Globe size={19} />
            <span>Lihat Website</span>
          </NavLink>

          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

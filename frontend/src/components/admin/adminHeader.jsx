
import { Menu, Bell, UserCircle } from "lucide-react";
import "./adminHeader.css";

function AdminHeader({ onMenuClick }) {
  return (
    <header className="admin-header">
      <button
        className="admin-menu-button"
        onClick={onMenuClick}
        aria-label="Buka menu"
      >
        <Menu size={22} />
      </button>

      <div className="admin-header-right">
        <button className="admin-notification">
          <Bell size={20} />
        </button>

        <div className="admin-user">
          <UserCircle size={32} />
          <div>
            <strong>Administrator</strong>
            <span>Admin Desa</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;

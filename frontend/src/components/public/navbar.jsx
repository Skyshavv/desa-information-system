import "./navbar.css";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Landmark } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }
  
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="navbar-logo">
            <Landmark size={25} />
          </div>

          <div>
            <h2>Desa Ulu Galung</h2>
            <span>Sistem Informasi Desa</span>
          </div>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "navbar-menu active" : "navbar-menu"}>
          <NavLink to="/" end onClick={closeMenu}>Beranda</NavLink>
          <NavLink to="/profil" onClick={closeMenu}>Profil Desa</NavLink>
          <NavLink to="/pengumuman" onClick={closeMenu}>Pengumuman</NavLink>
          <NavLink to="/kegiatan" onClick={closeMenu}>Kegiatan</NavLink>
          <Link to="/admin/login" className="navbar-login" onClick={closeMenu}>
            Login Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

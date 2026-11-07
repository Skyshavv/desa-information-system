import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h2>Desa Ulu Galung</h2>
          <p>
            Pusat informasi kegiatan, pengumuman, dan
            pelayanan masyarakat desa secara digital.
          </p>
        </div>

        <div>
          <h3>Kontak Desa</h3>
          <p><MapPin size={16} /> Kec. Eremerasa, Kab. Bantaeng, Prov. Sulawesi Selatan</p>
          <p><Phone size={16} /> 085654234543</p>
          <p><Mail size={16} /> DesaUluGalung@gmail.com</p>
        </div>

        <div>
          <h3>Navigasi</h3>
          <Link to="/">Beranda</Link>
          <Link to="/profil">Profil Desa</Link>
          <Link to="/pengumuman">Pengumuman</Link>
          <Link to="/kegiatan">Kegiatan</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Desa Digital. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;

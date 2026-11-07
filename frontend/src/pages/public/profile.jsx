
import {
  MapPin,
  Users,
  Building2,
  Target,
  Eye,
  History,
} from "lucide-react";

import "./profile.css";

function Profile() {
  return (
    <div className="profile-page">

      {/* PAGE HERO */}
      <section className="profile-hero">
        <div className="profile-hero-content">
          <span>PROFIL DESA ULU GALUNG</span>
          <h1>Mengenal Lebih Dekat Desa Ulu Galung</h1>
          <p>
            Mengenal identitas, sejarah, visi, misi, dan
            informasi wilayah Desa Ulu Galung, Kecamatan
            Eremerasa, Kabupaten Bantaeng.
          </p>
        </div>
      </section>

      {/* IDENTITAS DESA */}
      <section className="profile-section">
        <div className="profile-container">
          <div className="profile-introduction">

            <div className="profile-image">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
                alt="Pemandangan alam pedesaan"
              />
            </div>

            <div className="profile-description">
              <span className="profile-label">
                TENTANG KAMI
              </span>

              <h2>Desa Ulu Galung</h2>

              <p>
                Desa Ulu Galung atau dikenal juga dengan
                nama Ulugalung merupakan salah satu desa
                yang terletak di Kecamatan Eremerasa,
                Kabupaten Bantaeng, Provinsi Sulawesi Selatan.
              </p>

              <p>
                Desa Ulu Galung memiliki luas wilayah sekitar
                319 hektare dengan jumlah penduduk kurang
                lebih 3.185 jiwa. Website ini dikembangkan
                sebagai media informasi bagi masyarakat
                untuk memperoleh informasi mengenai profil,
                kegiatan, pengumuman, dan perkembangan desa.
              </p>

              <div className="profile-location">
                <MapPin size={19} />
                <span>
                  Kecamatan Eremerasa, Kabupaten Bantaeng,
                  Sulawesi Selatan 92414
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEJARAH */}
      <section className="history-section">
        <div className="profile-container history-container">

          <div className="history-icon">
            <History size={28} />
          </div>

          <div>
            <span className="profile-label">
              SEJARAH DESA
            </span>

            <h2>Sejarah Desa Ulu Galung</h2>

            <p>
              Bagian ini berisi sejarah terbentuknya Desa
              Ulu Galung, asal-usul nama desa, perkembangan
              wilayah, serta berbagai peristiwa penting
              yang menjadi bagian dari perjalanan desa.
              Informasi sejarah akan dilengkapi berdasarkan
              keterangan resmi dari pemerintah desa.
            </p>
          </div>

        </div>
      </section>

      {/* VISI MISI */}
      <section className="vision-section">
        <div className="profile-container">

          <div className="profile-section-heading">
            <span className="profile-label">
              ARAH PEMBANGUNAN
            </span>

            <h2>Visi dan Misi Desa</h2>

            <p>
              Landasan dan tujuan dalam mewujudkan
              pembangunan Desa Ulu Galung.
            </p>
          </div>

          <div className="vision-grid">

            <div className="vision-card">
              <div className="vision-icon">
                <Eye size={25} />
              </div>

              <h3>Visi Desa</h3>

              <p>
                Mewujudkan Desa Ulu Galung yang maju,
                mandiri, sejahtera, dan memiliki pelayanan
                pemerintahan yang baik.
              </p>
            </div>

            <div className="vision-card">
              <div className="vision-icon">
                <Target size={25} />
              </div>

              <h3>Misi Desa</h3>

              <ul>
                <li>
                  Meningkatkan kualitas pelayanan masyarakat.
                </li>
                <li>
                  Mendorong pembangunan infrastruktur desa.
                </li>
                <li>
                  Meningkatkan pemberdayaan masyarakat.
                </li>
                <li>
                  Mewujudkan pemerintahan yang transparan.
                </li>
                <li>
                  Mengembangkan pemanfaatan teknologi digital.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* INFORMASI UMUM */}
      <section className="village-information">
        <div className="profile-container">

          <div className="profile-section-heading">
            <span className="profile-label">
              DATA WILAYAH
            </span>

            <h2>Informasi Umum Desa Ulu Galung</h2>
          </div>

          <div className="village-info-grid">

            <div className="village-info-card">
              <Users size={27} />
              <h3>3.185</h3>
              <p>Jumlah Penduduk</p>
            </div>

            <div className="village-info-card">
              <Building2 size={27} />
              <h3>319 Ha</h3>
              <p>Luas Wilayah</p>
            </div>

            <div className="village-info-card">
              <MapPin size={27} />
              <h3>92414</h3>
              <p>Kode Pos</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Profile;

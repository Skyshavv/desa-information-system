
import { useEffect, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Users,
  MapPin,
  CalendarDays,
  Megaphone,
  Clock,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./home.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "/api"
).replace(/\/+$/, "");

function Home() {
  const [announcements, setAnnouncements] = useState([]);
  const [activities, setActivities] = useState([]);

  const [loading, setLoading] = useState(true);

  // Mengambil data pengumuman dan kegiatan dari database
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [announcementResponse, activityResponse] =
          await Promise.all([
            fetch(`${API_URL}/announcements`),
            fetch(`${API_URL}/activities`),
          ]);

        if (!announcementResponse.ok || !activityResponse.ok) {
          throw new Error("Gagal mengambil data beranda.");
        }

        const announcementResult =
          await announcementResponse.json();

        const activityResult =
          await activityResponse.json();

        if (announcementResult.success) {
          setAnnouncements(announcementResult.data || []);
        }

        if (activityResult.success) {
          setActivities(activityResult.data || []);
        }
      } catch (error) {
        console.error("Gagal mengambil data Beranda:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Format tanggal
  const formatDate = (date) => {
    if (!date) return "Tanggal belum ditentukan";

    const datePart = String(date).split("T")[0].split(" ")[0];
    const parsedDate = new Date(`${datePart}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Tanggal belum ditentukan";
    }

    return parsedDate.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-container">
            <span className="hero-label">
              <MapPin size={15} />
              WEBSITE RESMI DESA
            </span>

            <h1>
              Selamat Datang di
              <span> Desa Ulu Galung</span>
            </h1>

            <p>
              Sumber informasi resmi mengenai kegiatan,
              pengumuman, dan perkembangan desa untuk
              masyarakat yang lebih terhubung.
            </p>

            <div className="hero-actions">
              <Link to="/profil" className="hero-button primary">
                Mengenal Desa
                <ArrowRight size={18} />
              </Link>

              <Link to="/pengumuman" className="hero-button secondary">
                Lihat Pengumuman
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section">
        <div className="intro-container">
          <div className="intro-content">
            <span className="section-label">TENTANG DESA</span>

            <h2>
              Membangun Desa
              <span> Melalui Informasi Digital</span>
            </h2>

            <p>
              Desa digital merupakan media informasi berbasis
              website yang memudahkan masyarakat memperoleh
              informasi mengenai kegiatan, pengumuman, dan
              perkembangan desa secara cepat dan transparan.
            </p>

            <Link to="/profil" className="text-link">
              Selengkapnya tentang desa
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
              alt="Pemandangan pedesaan"
            />
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="statistics-section">
        <div className="statistics-container">

          <div className="statistic-item">
            <div className="statistic-icon">
              <Users size={25} />
            </div>
            <div>
              <h3>3.185</h3>
              <p>Jumlah Penduduk</p>
            </div>
          </div>

          <div className="statistic-item">
            <div className="statistic-icon">
              <MapPin size={25} />
            </div>
            <div>
              <h3>5</h3>
              <p>Dusun</p>
            </div>
          </div>

          <div className="statistic-item">
            <div className="statistic-icon">
              <Megaphone size={25} />
            </div>
            <div>
              <h3>{loading ? "..." : announcements.length}</h3>
              <p>Pengumuman</p>
            </div>
          </div>

          <div className="statistic-item">
            <div className="statistic-icon">
              <CalendarDays size={25} />
            </div>
            <div>
              <h3>{loading ? "..." : activities.length}</h3>
              <p>Kegiatan Desa</p>
            </div>
          </div>

        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="content-section">
        <div className="content-container">
          <div className="content-heading">
            <div>
              <span className="section-label">INFORMASI TERBARU</span>
              <h2>Pengumuman Desa</h2>
              <p>
                Informasi dan pemberitahuan terbaru untuk
                seluruh masyarakat desa.
              </p>
            </div>

            <Link to="/pengumuman" className="view-all-link">
              Lihat Semua
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="announcement-grid">
            {announcements.slice(0, 3).map((item) => (
              <article className="announcement-card" key={item.id}>
                <div className="announcement-card-top">
                  <span className="announcement-category">
                    {item.category}
                  </span>

                  <span
                    className={`announcement-priority ${
                      item.priority === "Penting" ? "important" : ""
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="announcement-card-bottom">
                  <span>
                    <CalendarDays size={15} />
                    {formatDate(item.announcement_date)}
                  </span>

                  <Link to={`/pengumuman/${item.id}`}>
                    Baca
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}

            {!loading && announcements.length === 0 && (
              <p>Belum ada pengumuman yang dipublikasikan.</p>
            )}
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="activities-section">
        <div className="content-container">
          <div className="content-heading">
            <div>
              <span className="section-label">AGENDA MASYARAKAT</span>
              <h2>Kegiatan Desa</h2>
              <p>
                Berbagai kegiatan dan agenda yang akan
                diselenggarakan di lingkungan desa.
              </p>
            </div>

            <Link to="/kegiatan" className="view-all-link">
              Lihat Semua
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="activities-grid">
            {activities.slice(0, 3).map((item) => (
              <article className="activity-card" key={item.id}>
                <div className="activity-icon">
                  <CalendarDays size={24} />
                </div>

                <span className="activity-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="activity-information">
                  <span>
                    <Clock size={15} />
                    {formatDate(item.start_date)}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {item.location}
                  </span>
                </div>
              </article>
            ))}

            {!loading && activities.length === 0 && (
              <p>Belum ada kegiatan desa.</p>
            )}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta">
        <div className="home-cta-container">
          <div>
            <span>BERSAMA MEMBANGUN DESA</span>
            <h2>Informasi Desa dalam Satu Akses</h2>
            <p>
              Dapatkan informasi terbaru mengenai kegiatan
              dan pengumuman desa melalui website resmi kami.
            </p>
          </div>

          <Link to="/pengumuman" className="cta-button">
            Jelajahi Informasi
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  CalendarDays,
  Megaphone,
  ArrowRight,
} from "lucide-react";

import { apiRequest } from "../../services/api.js";
import "./announcements.css";

// Format tanggal dari database menjadi format Indonesia
function formatDate(date) {
  if (!date) return "-";

  const datePart = String(date).split("T")[0];
  const [year, month, day] = datePart.split("-");

  const monthNames = [
    "Januari", "Februari", "Maret", "April",
    "Mei", "Juni", "Juli", "Agustus",
    "September", "Oktober", "November", "Desember",
  ];

  return `${day} ${monthNames[Number(month) - 1]} ${year}`;
}

// Tetap diekspor sementara untuk kompatibilitas
// dengan announcementDetail.jsx yang akan kita integrasikan berikutnya.
export const announcementData = [];

function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil data pengumuman dari backend
  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/announcements");

      setAnnouncements(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      console.error("Gagal mengambil pengumuman:", err);
      setError(err.message || "Gagal mengambil data pengumuman.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Mengambil kategori berdasarkan data dari database
  const categories = [
    "Semua",
    ...new Set(announcements.map((item) => item.category)),
  ];

  // Filter pencarian dan kategori
  const filteredAnnouncements = announcements.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "Semua" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="announcements-page">

      <section className="announcements-hero">
        <div>
          <span>INFORMASI DESA</span>
          <h1>Pengumuman Desa</h1>
          <p>
            Temukan informasi dan pemberitahuan terbaru
            mengenai kegiatan serta pelayanan desa.
          </p>
        </div>
      </section>

      <section className="announcements-content">
        <div className="announcements-container">

          <div className="announcements-heading">
            <div>
              <h2>Daftar Pengumuman</h2>
              <p>Informasi resmi untuk masyarakat desa.</p>
            </div>

            <span className="announcement-total">
              <Megaphone size={17} />
              {filteredAnnouncements.length} Pengumuman
            </span>
          </div>

          <div className="announcement-filters">
            <div className="announcement-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Cari pengumuman..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="announcements-list">

            {loading ? (
              <div className="announcement-empty">
                <p>Memuat pengumuman...</p>
              </div>
            ) : error ? (
              <div className="announcement-empty">
                <Megaphone size={35} />
                <h3>Gagal Memuat Pengumuman</h3>
                <p>{error}</p>
                <button
                  type="button"
                  onClick={fetchAnnouncements}
                  className="announcement-retry"
                >
                  Coba Lagi
                </button>
              </div>
            ) : filteredAnnouncements.length > 0 ? (
              filteredAnnouncements.map((item) => (
                <article
                  className="public-announcement-card"
                  key={item.id}
                >
                  <div className="public-announcement-icon">
                    <Megaphone size={24} />
                  </div>

                  <div className="public-announcement-info">

                    <div className="public-announcement-meta">
                      <span className="public-announcement-category">
                        {item.category}
                      </span>

                      <span
                        className={`public-announcement-priority ${
                          item.priority === "Penting" ? "important" : ""
                        }`}
                      >
                        {item.priority}
                      </span>
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="public-announcement-bottom">
                      <span>
                        <CalendarDays size={15} />
                        {formatDate(item.announcement_date)}
                      </span>

                      <Link
                        to={`/pengumuman/${item.id}`}
                        className="announcement-detail-link"
                      >
                        Selengkapnya
                        <ArrowRight size={16} />
                      </Link>
                    </div>

                  </div>
                </article>
              ))
            ) : (
              <div className="announcement-empty">
                <Megaphone size={35} />
                <h3>
                  {announcements.length === 0
                    ? "Belum Ada Pengumuman"
                    : "Pengumuman Tidak Ditemukan"}
                </h3>
                <p>
                  {announcements.length === 0
                    ? "Belum ada pengumuman yang dipublikasikan."
                    : "Coba gunakan kata kunci atau kategori lain."}
                </p>
              </div>
            )}

          </div>
        </div>
      </section>

    </div>
  );
}

export default Announcements;

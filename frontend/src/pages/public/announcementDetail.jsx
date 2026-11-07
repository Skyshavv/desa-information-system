
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  Megaphone,
  ArrowLeft,
  Tag,
  AlertCircle,
} from "lucide-react";

import { apiRequest } from "../../services/api.js";
import "./announcementDetail.css";

// Format tanggal Indonesia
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

function AnnouncementDetail() {
  const { id } = useParams();

  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil detail pengumuman berdasarkan ID
  const fetchAnnouncement = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest(`/announcements/${id}`);

      setAnnouncement(response.data);
    } catch (err) {
      console.error("Gagal mengambil detail pengumuman:", err);
      setAnnouncement(null);
      setError(err.message || "Pengumuman tidak ditemukan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncement();
  }, [id]);

  // Tampilan ketika data sedang dimuat
  if (loading) {
    return (
      <div className="announcement-detail-not-found">
        <Megaphone size={45} />
        <h2>Memuat Pengumuman...</h2>
        <p>Mohon tunggu sebentar.</p>
      </div>
    );
  }

  // Tampilan ketika pengumuman tidak ditemukan
  if (error || !announcement) {
    return (
      <div className="announcement-detail-not-found">
        <Megaphone size={45} />
        <h2>Pengumuman Tidak Ditemukan</h2>
        <p>{error || "Informasi pengumuman yang kamu cari tidak tersedia."}</p>

        <Link to="/pengumuman">
          <ArrowLeft size={17} />
          Kembali ke Pengumuman
        </Link>
      </div>
    );
  }

  return (
    <div className="announcement-detail-page">
      <section className="announcement-detail-hero">
        <div>
          <span>INFORMASI DESA</span>
          <h1>Detail Pengumuman</h1>
          <p>Informasi resmi dan pemberitahuan untuk masyarakat desa.</p>
        </div>
      </section>

      <section className="announcement-detail-content">
        <div className="announcement-detail-container">

          <Link
            to="/pengumuman"
            className="announcement-back-link"
          >
            <ArrowLeft size={17} />
            Kembali ke Daftar Pengumuman
          </Link>

          <article className="announcement-detail-card">

            <div className="announcement-detail-icon">
              <Megaphone size={30} />
            </div>

            <div className="announcement-detail-meta">
              <span>
                <Tag size={15} />
                {announcement.category}
              </span>

              <span>
                <CalendarDays size={15} />
                {formatDate(announcement.announcement_date)}
              </span>
            </div>

            <h2>{announcement.title}</h2>

            <div
              className={`announcement-detail-priority ${
                announcement.priority === "Penting" ? "important" : ""
              }`}
            >
              <AlertCircle size={16} />
              {announcement.priority}
            </div>

            <div className="announcement-detail-divider"></div>

            <div className="announcement-detail-body">
              <h3>Isi Pengumuman</h3>

              <p>{announcement.description}</p>
            </div>

            <div className="announcement-detail-notice">
              <Megaphone size={19} />
              <p>
                Informasi ini disampaikan sebagai bentuk pemberitahuan
                resmi kepada seluruh masyarakat desa.
              </p>
            </div>

          </article>

        </div>
      </section>
    </div>
  );
}

export default AnnouncementDetail;

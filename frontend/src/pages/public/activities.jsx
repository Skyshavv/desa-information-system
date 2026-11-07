import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Clock,
  Search,
} from "lucide-react";

import { apiRequest } from "../../services/api";
import "./activities.css";

const statusFromDatabase = {
  upcoming: "Akan Datang",
  ongoing: "Sedang Berlangsung",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

function formatDate(date) {
  if (!date) return "-";

  const dateString = String(date).slice(0, 10);
  const [year, month, day] = dateString.split("-");

  const monthNames = [
    "Januari", "Februari", "Maret", "April",
    "Mei", "Juni", "Juli", "Agustus",
    "September", "Oktober", "November", "Desember",
  ];

  return `${Number(day)} ${monthNames[Number(month) - 1]} ${year}`;
}

function formatTime(date) {
  if (!date) return "Belum ditentukan";

  const dateString = String(date);

  // Jika API mengirimkan tanggal sekaligus waktu
  if (dateString.length > 10) {
    const time = dateString.slice(11, 16);

    if (time !== "00:00") {
      return `${time.replace(":", ".")} WITA`;
    }
  }

  return "Belum ditentukan";
}

function Activities() {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/activities");

      setActivities(response.data || []);
    } catch (error) {
      console.error("Gagal mengambil kegiatan:", error);
      setError("Gagal mengambil data kegiatan. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "Semua",
    ...new Set(
      activities
        .map((item) => item.category)
        .filter(Boolean)
    ),
  ];

  const filteredActivities = activities.filter((item) => {
    const matchesSearch = (item.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "Semua" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="activities-page">

      <section className="activities-hero">
        <span>AGENDA MASYARAKAT</span>
        <h1>Kegiatan Desa</h1>
        <p>
          Informasi berbagai kegiatan dan agenda yang
          diselenggarakan di lingkungan desa.
        </p>
      </section>

      <section className="activities-content">
        <div className="activities-container">

          <div className="activities-heading">
            <div>
              <h2>Daftar Kegiatan</h2>
              <p>
                Temukan kegiatan yang akan dan telah dilaksanakan.
              </p>
            </div>
          </div>

          <div className="activities-filters">
            <div className="activities-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Cari kegiatan..."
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

          <div className="activities-list">

            {loading ? (
              <div className="activities-empty">
                <p>Memuat data kegiatan...</p>
              </div>
            ) : error ? (
              <div className="activities-empty">
                <CalendarDays size={35} />
                <h3>Terjadi Kesalahan</h3>
                <p>{error}</p>
              </div>
            ) : filteredActivities.length > 0 ? (
              filteredActivities.map((item) => {
                const status =
                  statusFromDatabase[item.status] || item.status;

                return (
                  <article
                    className="public-activity-card"
                    key={item.id}
                  >
                    <div className="activity-date-icon">
                      <CalendarDays size={25} />
                    </div>

                    <div className="public-activity-info">
                      <div className="public-activity-meta">
                        <span>{item.category}</span>

                        <span
                          className={`activity-status ${
                            item.status === "completed"
                              ? "finished"
                              : "upcoming"
                          }`}
                        >
                          {status}
                        </span>
                      </div>

                      <h3>{item.title}</h3>
                      <p>{item.description}</p>

                      <div className="public-activity-details">
                        <span>
                          <CalendarDays size={15} />
                          {formatDate(item.start_date)}
                        </span>

                        <span>
                          <Clock size={15} />
                          {formatTime(item.start_date)}
                        </span>

                        <span>
                          <MapPin size={15} />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="activities-empty">
                <CalendarDays size={35} />
                <h3>Kegiatan Tidak Ditemukan</h3>
                <p>
                  Coba gunakan kata kunci atau kategori lain.
                </p>
              </div>
            )}

          </div>

        </div>
      </section>
    </div>
  );
}

export default Activities;
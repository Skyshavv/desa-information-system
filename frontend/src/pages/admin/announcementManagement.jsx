import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api.js";

import {
  Plus,
  Search,
  Megaphone,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Save,
  AlertCircle,
  Send,
  FileText,
} from "lucide-react";

import "./announcementManagement.css";

function AnnouncementManagement() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("Semua");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "Informasi",
    priority: "Normal",
    date: new Date().toISOString().slice(0, 10),
    content: "",
    status: "Draft",
  });

  // Mengambil data pengumuman dari backend
  const fetchAnnouncements = async () => {
    try {
      const result = await apiRequest("/admin/announcements");
      const rows = Array.isArray(result.data) ? result.data : [];

      const formattedData = rows.map((item) => {
        const rawDate = item.announcement_date || item.created_at;

        const date = rawDate
          ? rawDate instanceof Date
            ? rawDate.toISOString().slice(0, 10)
            : String(rawDate).slice(0, 10)
          : "";

        return {
          id: item.id,
          title: item.title,
          category: item.category,
          priority: item.priority,
          date,
          content: item.description,
          status:
            item.status === "published"
              ? "Dipublikasikan"
              : "Draft",
        };
      });

      setAnnouncements(formattedData);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Memanggil data ketika halaman pertama kali dibuka
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Filter dan pencarian pengumuman
  const filteredAnnouncements = announcements.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPriority =
      filterPriority === "Semua" ||
      item.priority === filterPriority;

    return matchesSearch && matchesPriority;
  });

  // Membuka modal tambah pengumuman
  const openAddModal = () => {
    setEditingId(null);

    setFormData({
      title: "",
      category: "Informasi",
      priority: "Normal",
      date: new Date().toISOString().slice(0, 10),
      content: "",
      status: "Draft",
    });

    setShowModal(true);
  };

  // Membuka modal edit pengumuman
  const openEditModal = (item) => {
    setEditingId(item.id);

    setFormData({
      title: item.title,
      category: item.category,
      priority: item.priority,
      date: item.date,
      content: item.content,
      status: item.status,
    });

    setShowModal(true);
  };

  // Mengubah nilai formulir
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Menambah atau memperbarui pengumuman melalui API
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      category: formData.category,
      description: formData.content,
      priority: formData.priority,
      date: formData.date,
      status:
        formData.status === "Dipublikasikan"
          ? "published"
          : "draft",
    };

    try {
      if (editingId !== null) {
        await apiRequest(
          `/admin/announcements/${editingId}`,
          {
            method: "PUT",
            body: JSON.stringify(payload),
          }
        );

        alert("Pengumuman berhasil diperbarui.");
      } else {
        await apiRequest("/admin/announcements", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        alert("Pengumuman berhasil ditambahkan.");
      }

      setShowModal(false);
      await fetchAnnouncements();
    } catch (error) {
      alert(error.message);
    }
  };

  // Menghapus pengumuman melalui API
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus pengumuman ini?"
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/admin/announcements/${id}`, {
        method: "DELETE",
      });

      alert("Pengumuman berhasil dihapus.");
      await fetchAnnouncements();
    } catch (error) {
      alert(error.message);
    }
  };

  // Format tanggal ke bahasa Indonesia
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "id-ID",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  // Class badge prioritas
  const getPriorityClass = (priority) => {
    if (priority === "Penting") return "important";
    return "normal";
  };

  return (
    <div className="announcement-management">

      {/* PAGE HEADING */}
      <div className="management-heading">
        <div>
          <span className="management-label">
            MANAJEMEN INFORMASI
          </span>

          <h1>Pengumuman Desa</h1>

          <p>
            Kelola dan publikasikan informasi resmi untuk masyarakat desa.
          </p>
        </div>

        <button
          className="add-announcement-button"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Tambah Pengumuman
        </button>
      </div>

      {/* STATISTICS */}
      <div className="announcement-statistics">

        <div className="announcement-stat-card">
          <div className="announcement-stat-icon">
            <Megaphone size={22} />
          </div>

          <div>
            <span>Total Pengumuman</span>
            <h3>{announcements.length}</h3>
          </div>
        </div>

        <div className="announcement-stat-card">
          <div className="announcement-stat-icon published">
            <Send size={22} />
          </div>

          <div>
            <span>Dipublikasikan</span>
            <h3>
              {
                announcements.filter(
                  (item) => item.status === "Dipublikasikan"
                ).length
              }
            </h3>
          </div>
        </div>

        <div className="announcement-stat-card">
          <div className="announcement-stat-icon draft">
            <FileText size={22} />
          </div>

          <div>
            <span>Draft</span>
            <h3>
              {
                announcements.filter(
                  (item) => item.status === "Draft"
                ).length
              }
            </h3>
          </div>
        </div>

      </div>

      {/* TABLE SECTION */}
      <section className="announcement-table-section">

        <div className="announcement-table-heading">
          <div>
            <h2>Daftar Pengumuman</h2>
            <p>
              Informasi yang telah dibuat oleh administrator.
            </p>
          </div>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="announcement-toolbar">

          <div className="announcement-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Cari judul pengumuman..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="Semua">Semua Prioritas</option>
            <option value="Normal">Normal</option>
            <option value="Penting">Penting</option>
          </select>

        </div>

        {/* ANNOUNCEMENT LIST */}
        <div className="announcement-list">

          {loading ? (
            <div className="announcement-no-data">
              <p>Memuat data pengumuman...</p>
            </div>
          ) : filteredAnnouncements.length > 0 ? (

            filteredAnnouncements.map((item) => (

              <article
                className="announcement-item"
                key={item.id}
              >

                <div className="announcement-item-icon">
                  <Megaphone size={22} />
                </div>

                <div className="announcement-item-content">

                  <div className="announcement-item-badges">

                    <span
                      className={`priority-badge ${getPriorityClass(
                        item.priority
                      )}`}
                    >
                      {item.priority}
                    </span>

                    <span className="category-badge">
                      {item.category}
                    </span>

                    <span
                      className={`status-badge ${
                        item.status === "Dipublikasikan"
                          ? "published"
                          : "draft"
                      }`}
                    >
                      {item.status}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.content}</p>

                  <span className="announcement-date">
                    <CalendarDays size={14} />
                    {formatDate(item.date)}
                  </span>

                </div>

                {/* ACTION BUTTONS */}
                <div className="announcement-item-actions">

                  <button
                    className="edit-announcement"
                    onClick={() => openEditModal(item)}
                    aria-label="Edit pengumuman"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="delete-announcement"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Hapus pengumuman"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </article>

            ))

          ) : (

            <div className="announcement-no-data">
              <Megaphone size={35} />

              <h3>Pengumuman Tidak Ditemukan</h3>

              <p>
                Coba gunakan kata kunci atau filter lainnya.
              </p>
            </div>

          )}

        </div>

      </section>

      {/* ADD / EDIT MODAL */}
      {showModal && (

        <div
          className="announcement-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >

          <div
            className="announcement-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="announcement-modal-title"
          >

            {/* MODAL HEADER */}
            <div className="announcement-modal-header">

              <div>
                <h2 id="announcement-modal-title">
                  {editingId !== null
                    ? "Edit Pengumuman"
                    : "Tambah Pengumuman"}
                </h2>

                <p>
                  Lengkapi informasi pengumuman desa.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Tutup formulir"
              >
                <X size={21} />
              </button>

            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit}>

              {/* TITLE */}
              <div className="announcement-form-group">

                <label htmlFor="title">
                  Judul Pengumuman
                </label>

                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="Masukkan judul pengumuman"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* CATEGORY AND PRIORITY */}
              <div className="announcement-form-row">

                <div className="announcement-form-group">

                  <label htmlFor="category">
                    Kategori
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option>Informasi</option>
                    <option>Pelayanan</option>
                    <option>Kegiatan</option>
                    <option>Kesehatan</option>
                    <option>Keamanan</option>
                  </select>

                </div>

                <div className="announcement-form-group">

                  <label htmlFor="priority">
                    Prioritas
                  </label>

                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option>Normal</option>
                    <option>Penting</option>
                  </select>

                </div>

              </div>

              {/* DATE AND STATUS */}
              <div className="announcement-form-row">

                <div className="announcement-form-group">

                  <label htmlFor="date">
                    Tanggal Pengumuman
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="announcement-form-group">

                  <label htmlFor="status">
                    Status
                  </label>

                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option>Draft</option>
                    <option>Dipublikasikan</option>
                  </select>

                </div>

              </div>

              {/* CONTENT */}
              <div className="announcement-form-group">

                <label htmlFor="content">
                  Isi Pengumuman
                </label>

                <textarea
                  id="content"
                  name="content"
                  rows="5"
                  placeholder="Tuliskan isi pengumuman secara lengkap..."
                  value={formData.content}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* TELEGRAM NOTICE */}
              {formData.priority !== "Normal" &&
                formData.status === "Dipublikasikan" && (

                  <div className="telegram-notice">

                    <AlertCircle size={18} />

                    <p>
                      Pengumuman ini ditandai sebagai{" "}
                      {formData.priority.toLowerCase()}.
                      Integrasi notifikasi Telegram akan
                      diterapkan pada tahap backend.
                    </p>

                  </div>

                )}

              {/* FORM ACTIONS */}
              <div className="announcement-form-actions">

                <button
                  type="button"
                  className="cancel-announcement"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="save-announcement"
                >
                  <Save size={17} />

                  {editingId !== null
                    ? "Simpan Perubahan"
                    : "Simpan Pengumuman"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AnnouncementManagement;
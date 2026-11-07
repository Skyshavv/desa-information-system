
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import { apiRequest } from "../../services/api.js";
import "./activityManagement.css";

// Konversi status database menjadi status frontend
const statusFromDatabase = {
  upcoming: "Akan Datang",
  ongoing: "Sedang Berlangsung",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

// Konversi status frontend menjadi status yang dikenali backend
const statusToDatabase = {
  "Akan Datang": "Akan Datang",
  "Sedang Berlangsung": "Sedang Berlangsung",
  "Selesai": "Selesai",
  "Dibatalkan": "Dibatalkan",
};

function formatDate(date) {
  if (!date) return "";
  return String(date).slice(0, 10);
}

function ActivityManagement() {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const emptyForm = {
    title: "",
    category: "Lingkungan",
    date: "",
    location: "",
    description: "",
    status: "Akan Datang",
  };

  const [form, setForm] = useState(emptyForm);

  // Mengambil kegiatan dari database
  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/admin/activities");

      const formattedActivities = (response.data || []).map((item) => ({
        ...item,
        date: formatDate(item.start_date),
        status:
          statusFromDatabase[item.status] || item.status,
      }));

      setActivities(formattedActivities);
    } catch (err) {
      console.error("Gagal mengambil kegiatan:", err);
      setError(err.message || "Gagal mengambil data kegiatan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // Filter pencarian
  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(search.toLowerCase())
  );

  // Membuka modal tambah
  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // Membuka modal edit
  const openEditModal = (activity) => {
    setEditingId(activity.id);

    setForm({
      title: activity.title,
      category: activity.category,
      date: activity.date,
      location: activity.location,
      description: activity.description,
      status: activity.status,
    });

    setShowModal(true);
  };

  // Menyimpan kegiatan baru atau perubahan kegiatan
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        title: form.title,
        category: form.category,
        description: form.description,
        location: form.location,
        date: form.date,
        status: statusToDatabase[form.status] || form.status,
      };

      if (editingId) {
        await apiRequest(`/admin/activities/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await apiRequest("/admin/activities", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      setShowModal(false);
      setForm(emptyForm);
      setEditingId(null);

      await fetchActivities();

    } catch (err) {
      console.error("Gagal menyimpan kegiatan:", err);
      setError(err.message || "Gagal menyimpan kegiatan.");
    } finally {
      setSaving(false);
    }
  };

  // Menghapus kegiatan
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus kegiatan ini?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await apiRequest(`/admin/activities/${id}`, {
        method: "DELETE",
      });

      await fetchActivities();

    } catch (err) {
      console.error("Gagal menghapus kegiatan:", err);
      setError(err.message || "Gagal menghapus kegiatan.");
    }
  };

  return (
    <div className="activity-management">
      <div className="activity-page-heading">
        <div>
          <h1>Kelola Kegiatan</h1>
          <p>Kelola informasi kegiatan dan agenda desa.</p>
        </div>

        <button
          className="activity-add-button"
          onClick={openAddModal}
        >
          <Plus size={19} />
          Tambah Kegiatan
        </button>
      </div>

      {/* Ringkasan kegiatan */}
      <div className="activity-summary">
        <div>
          <span>Total Kegiatan</span>
          <h2>{activities.length}</h2>
        </div>

        <div>
          <span>Akan Datang</span>
          <h2>
            {activities.filter(
              (item) => item.status === "Akan Datang"
            ).length}
          </h2>
        </div>

        <div>
          <span>Selesai</span>
          <h2>
            {activities.filter(
              (item) => item.status === "Selesai"
            ).length}
          </h2>
        </div>
      </div>

      {/* Tabel kegiatan */}
      <div className="activity-table-card">
        <div className="activity-table-heading">
          <div>
            <h3>Daftar Kegiatan Desa</h3>
            <p>Informasi seluruh kegiatan yang telah dicatat.</p>
          </div>

          <div className="activity-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Cari kegiatan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="announcement-empty">
            <p>{error}</p>
            <button
              type="button"
              onClick={fetchActivities}
              className="announcement-retry"
            >
              Coba Lagi
            </button>
          </div>
        )}

        <div className="activity-table-wrapper">
          <table className="activity-table">
            <thead>
              <tr>
                <th>Nama Kegiatan</th>
                <th>Kategori</th>
                <th>Tanggal</th>
                <th>Lokasi</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="activity-empty">
                    Memuat data kegiatan...
                  </td>
                </tr>
              ) : filteredActivities.length > 0 ? (
                filteredActivities.map((activity) => (
                  <tr key={activity.id}>
                    <td>
                      <strong>{activity.title}</strong>
                    </td>

                    <td>{activity.category}</td>

                    <td>{activity.date}</td>

                    <td>{activity.location}</td>

                    <td>
                      <span
                        className={`activity-status ${
                          activity.status === "Selesai"
                            ? "completed"
                            : "upcoming"
                        }`}
                      >
                        {activity.status}
                      </span>
                    </td>

                    <td>
                      <div className="activity-actions">
                        <button
                          className="edit-action"
                          title="Edit"
                          onClick={() => openEditModal(activity)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="delete-action"
                          title="Hapus"
                          onClick={() => handleDelete(activity.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="activity-empty">
                    Kegiatan tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal tambah dan edit */}
      {showModal && (
        <div
          className="activity-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="activity-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="activity-modal-heading">
              <div>
                <h2>
                  {editingId ? "Edit Kegiatan" : "Tambah Kegiatan"}
                </h2>
                <p>Lengkapi informasi kegiatan desa.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="activity-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Nama Kegiatan</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Masukkan nama kegiatan"
                required
              />

              <label>Kategori</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              >
                <option>Lingkungan</option>
                <option>Kesehatan</option>
                <option>Pemerintahan</option>
                <option>Sosial</option>
                <option>Pendidikan</option>
                <option>Keagamaan</option>
              </select>

              <label>Tanggal Kegiatan</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
                required
              />

              <label>Lokasi</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) =>
                  setForm({ ...form, location: e.target.value })
                }
                placeholder="Masukkan lokasi kegiatan"
                required
              />

              <label>Deskripsi</label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Jelaskan kegiatan desa..."
                rows="3"
                required
              />

              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option>Akan Datang</option>
                <option>Selesai</option>
              </select>

              <div className="activity-modal-actions">
                <button
                  type="button"
                  className="activity-cancel-button"
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="activity-save-button"
                  disabled={saving}
                >
                  {saving
                    ? "Menyimpan..."
                    : editingId
                    ? "Simpan Perubahan"
                    : "Simpan Kegiatan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ActivityManagement;

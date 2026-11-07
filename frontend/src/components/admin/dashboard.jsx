
import {
  Megaphone,
  CalendarDays,
  CheckCircle,
  FileEdit,
  ArrowUpRight,
} from "lucide-react";

import "./dashboard.css";

const statistics = [
  {
    title: "Total Pengumuman",
    value: "12",
    description: "Seluruh pengumuman",
    icon: Megaphone,
    color: "blue",
  },
  {
    title: "Total Kegiatan",
    value: "8",
    description: "Kegiatan desa",
    icon: CalendarDays,
    color: "purple",
  },
  {
    title: "Dipublikasikan",
    value: "9",
    description: "Pengumuman aktif",
    icon: CheckCircle,
    color: "green",
  },
  {
    title: "Draft",
    value: "3",
    description: "Belum dipublikasikan",
    icon: FileEdit,
    color: "orange",
  },
];

const recentAnnouncements = [
  {
    title: "Jadwal Posyandu Bulan November",
    category: "Kesehatan",
    date: "05 November 2026",
    status: "Dipublikasikan",
  },
  {
    title: "Pemberitahuan Kerja Bakti Desa",
    category: "Lingkungan",
    date: "03 November 2026",
    status: "Dipublikasikan",
  },
  {
    title: "Informasi Bantuan Sosial",
    category: "Sosial",
    date: "01 November 2026",
    status: "Draft",
  },
];

function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Selamat datang di Panel Administrator Desa.</p>
        </div>

        <span className="dashboard-date">
          05 November 2026
        </span>
      </div>

      <div className="dashboard-statistics">
        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={index}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <div className="stat-information">
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <span>{item.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Pengumuman Terbaru</h2>
            <p>Daftar pengumuman yang terakhir dikelola.</p>
          </div>

          <a href="/admin/pengumuman">
            Lihat Semua <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="announcement-table-wrapper">
          <table className="announcement-table">
            <thead>
              <tr>
                <th>Judul Pengumuman</th>
                <th>Kategori</th>
                <th>Tanggal</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentAnnouncements.map((item, index) => (
                <tr key={index}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        item.status === "Draft"
                          ? "draft"
                          : "published"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;

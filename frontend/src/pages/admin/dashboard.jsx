
import { useEffect, useState } from "react";

import {
  Users,
  Megaphone,
  CalendarDays,
  Eye,
  ArrowUpRight,
} from "lucide-react";

import "./dashboard.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "/api"
).replace(/\/+$/, "");

function Dashboard() {
  const [statistics, setStatistics] = useState({
    announcements: 0,
    activities: 0,
    visitors: 0,
    admins: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/admin/statistics`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Gagal mengambil statistik."
          );
        }

        setStatistics({
          announcements: Number(result.data.totalAnnouncements || 0),
          activities: Number(result.data.totalActivities || 0),
          visitors: Number(result.data.totalVisitors || 0),
          admins: Number(result.data.totalAdmins || 0),
        });
      } catch (error) {
        console.error(
          "Gagal mengambil statistik dashboard:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  const statisticCards = [
    {
      title: "Total Pengumuman",
      value: statistics.announcements,
      icon: Megaphone,
      color: "#2563eb",
    },
    {
      title: "Total Kegiatan",
      value: statistics.activities,
      icon: CalendarDays,
      color: "#16a34a",
    },
    {
      title: "Total Pengunjung",
      value: statistics.visitors.toLocaleString("id-ID"),
      icon: Eye,
      color: "#d97706",
    },
    {
      title: "Total Admin",
      value: statistics.admins,
      icon: Users,
      color: "#9333ea",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Selamat datang di panel administrasi Desa Ulu Galung.
          </p>
        </div>
      </div>

      <div className="dashboard-statistics">
        {statisticCards.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={index}>
              <div
                className="stat-icon"
                style={{
                  backgroundColor: `${item.color}18`,
                  color: item.color,
                }}
              >
                <Icon size={25} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{loading ? "..." : item.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Aktivitas Terbaru</h3>
              <p>Informasi aktivitas pengelolaan website.</p>
            </div>
            <ArrowUpRight size={20} />
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-dot blue"></span>
              <div>
                <strong>Pengumuman baru</strong>
                <p>Admin menambahkan pengumuman desa.</p>
              </div>
              <small>Hari ini</small>
            </div>

            <div className="activity-item">
              <span className="activity-dot green"></span>
              <div>
                <strong>Kegiatan baru</strong>
                <p>Admin menambahkan informasi kegiatan.</p>
              </div>
              <small>Kemarin</small>
            </div>

            <div className="activity-item">
              <span className="activity-dot orange"></span>
              <div>
                <strong>Pembaruan profil</strong>
                <p>Informasi profil desa diperbarui.</p>
              </div>
              <small>2 hari lalu</small>
            </div>
          </div>
        </div>

        <div className="dashboard-panel quick-panel">
          <h3>Informasi Sistem</h3>
          <p>
            Panel administrasi Desa Ulu Galung digunakan untuk
            mengelola informasi desa.
          </p>

          <div className="system-status">
            <span className="status-indicator"></span>
            Sistem frontend aktif
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

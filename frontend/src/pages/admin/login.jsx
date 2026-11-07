
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Landmark } from "lucide-react";

import { loginAdmin } from "../../services/api.js";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email dan password wajib diisi!");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await loginAdmin(email, password);

      // Simpan token dan informasi admin
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("admin", JSON.stringify(data.admin));

      // Arahkan ke dashboard
      navigate("/admin/dashboard");
    } catch (error) {
      setError(error.message || "Login gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <Landmark size={30} />
        </div>

        <div className="login-heading">
          <h1>Selamat Datang!</h1>
          <p>
            Silakan masuk untuk mengakses
            panel administrasi Desa Digital.
          </p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Email Admin</label>
          <input
            type="text"
            placeholder="Masukkan email atau username admin"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Memproses..." : "Masuk ke Dashboard"}
          </button>

          <button
            type="button"
            className="login-back-button"
            onClick={() => navigate("/")}
          >
            Kembali ke Beranda
          </button>
        </form>

        <div className="login-footer">
          Sistem Informasi Kegiatan dan Pengumuman Desa
        </div>

      </div>
    </div>
  );
}

export default Login;


import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const verifyAdmin = async () => {
      const token = sessionStorage.getItem("token");

      // Jika token tidak tersedia, arahkan ke login
      if (!token) {
        setIsAuthenticated(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:3001/api/auth/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Token tidak valid.");
        }

        setIsAuthenticated(true);
      } catch (error) {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("admin");
        setIsAuthenticated(false);
      }
    };

    verifyAdmin();
  }, []);

  // Menampilkan loading selama validasi token
  if (isAuthenticated === null) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        Memeriksa autentikasi...
      </div>
    );
  }

  // Jika belum login, kembali ke halaman login
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;

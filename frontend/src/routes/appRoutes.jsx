import { Routes, Route } from "react-router-dom";
import PublicRoutes from "./publicRoutes.jsx";
import AdminRoutes from "./adminRoutes.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="/*" element={<PublicRoutes />} />
    </Routes>
  );
}

export default AppRoutes;
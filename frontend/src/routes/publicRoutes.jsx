import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/publicLayout.jsx";

import Home from "../pages/public/home.jsx";
import Profile from "../pages/public/profile.jsx";
import Announcements from "../pages/public/announcements.jsx";
import Activities from "../pages/public/activities.jsx";
import AnnouncementDetail from "../pages/public/announcementDetail.jsx";

function PublicRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profile />} />
        <Route path="/pengumuman" element={<Announcements />} />
        <Route path="/kegiatan" element={<Activities />} />
        <Route path="/pengumuman/:id" element={<AnnouncementDetail />} />
      </Route>
    </Routes>
  );
}

export default PublicRoutes;
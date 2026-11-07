
import { useEffect } from "react";
import { trackVisitor } from "../services/visitorTracker";
import { Outlet } from "react-router-dom";
import Navbar from "../components/public/navbar.jsx";
import Footer from "../components/public/footer.jsx";

function PublicLayout() {
  useEffect(() => {
    trackVisitor();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default PublicLayout;

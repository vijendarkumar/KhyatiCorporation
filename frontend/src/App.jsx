import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import Login from "./admin/pages/Login";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Deshboard";
import AboutForm from "./admin/pages/AboutForm";
import ServiceForm from "./admin/pages/ServiceForm";
import Servicelist from "./admin/pages/Servicelist";
import GalleryForm from "./admin/pages/GalleryForm";
import SliderForm from "./admin/pages/SliderForm";
import SettingForm from "./admin/pages/SettingForm";
import Gallery from "./pages/Gallery";


function AppWrapper() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {/* WEBSITE NAVBAR */}
      {!isAdmin && <Navbar />}

      <div className={!isAdmin ? "pt-20" : ""}>
        <Routes>
          {/* WEBSITE ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Gallery" element={<Gallery />} />

          {/* ADMIN LOGIN */}
          <Route path="/admin" element={<Login />} />

          {/* ADMIN PANEL */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="about" element={<AboutForm />} />
            <Route path="service" element={<ServiceForm />} />
            <Route path="service/list" element={<Servicelist />} />
            <Route path="gallary" element={<GalleryForm />} />
            <Route path="slider" element={<SliderForm />} />
            <Route path="setting" element={<SettingForm />} />
          </Route>
        </Routes>
      </div>

      {/* WEBSITE FOOTER */}
      {!isAdmin && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;

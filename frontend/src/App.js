import "./App.css";
import { BrowserRouter, Routes, Route, ScrollRestoration } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Berita from "./pages/Berita";
import BeritaDetail from "./pages/BeritaDetail";
import Profil from "./pages/Profil";
import Layanan from "./pages/Layanan";
import Statistik from "./pages/Statistik";
import Unduhan from "./pages/Unduhan";
import PPID from "./pages/PPID";
import FAQ from "./pages/FAQ";
import Kontak from "./pages/Kontak";
import { Toaster } from "./components/ui/toaster";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <div className="App min-h-screen bg-white text-slate-900">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/berita" element={<Berita />} />
          <Route path="/berita/:slug" element={<BeritaDetail />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/statistik" element={<Statistik />} />
          <Route path="/unduhan" element={<Unduhan />} />
          <Route path="/ppid" element={<PPID />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/kontak" element={<Kontak />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;

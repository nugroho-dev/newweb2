import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronRight, Globe } from "lucide-react";
import { agency } from "../data/mock";

const links = [
  { to: "/", label: "Beranda" },
  { to: "/profil", label: "Profil" },
  { to: "/layanan", label: "Layanan" },
  { to: "/berita", label: "Berita" },
  { to: "/statistik", label: "Statistik" },
  { to: "/unduhan", label: "Unduhan" },
  { to: "/ppid", label: "PPID" },
  { to: "/faq", label: "F.A.Q" },
  { to: "/kontak", label: "Kontak" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [loc.pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="hidden md:block bg-teal-800 text-teal-50 text-[12px]">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a href={`tel:${agency.phone}`} className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"><Phone className="h-3.5 w-3.5"/> {agency.phone}</a>
            <a href={`mailto:${agency.email}`} className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"><Mail className="h-3.5 w-3.5"/> {agency.email}</a>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><Globe className="h-3.5 w-3.5"/> magelangkota.go.id</span>
            <span className="opacity-80">Senin - Jumat, 07.30 - 15.30 WIB</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm" : "bg-white border-b border-slate-100"}`}>
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-500 grid place-items-center text-white font-black shadow-md shadow-teal-600/25 group-hover:scale-105 transition-transform">
                <span className="text-[15px] tracking-tighter">DP</span>
              </div>
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-amber-400 ring-2 ring-white"></span>
            </div>
            <div className="leading-tight">
              <div className="font-black text-slate-900 text-[15px] tracking-tight">DPMPTSP</div>
              <div className="text-[11px] text-slate-500 font-medium tracking-wider uppercase">Kota Magelang</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-[14px] font-medium transition-colors ${isActive ? "text-teal-700 bg-teal-50" : "text-slate-700 hover:text-teal-700 hover:bg-slate-50"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <Link to="/layanan" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors shadow-sm">
              Ajukan Izin <ChevronRight className="h-4 w-4"/>
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100" aria-label="Toggle menu">
            {open ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <div className="px-4 py-3 space-y-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-md text-[15px] font-medium ${isActive ? "text-teal-700 bg-teal-50" : "text-slate-700 hover:bg-slate-50"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to="/layanan" className="block text-center mt-2 px-4 py-2.5 rounded-md bg-teal-700 text-white font-semibold">Ajukan Izin</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

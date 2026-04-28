import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Twitter, ArrowUpRight } from "lucide-react";
import { agency } from "../data/mock";

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300 overflow-hidden">
      <div className="absolute -top-40 -right-20 w-[500px] h-[500px] rounded-full bg-teal-700/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-400 grid place-items-center text-white font-black">DP</div>
              <div>
                <div className="text-white font-black text-lg">DPMPTSP</div>
                <div className="text-xs text-teal-300 font-semibold tracking-widest">KOTA MAGELANG</div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">{agency.fullName}. Berkomitmen memberikan pelayanan publik yang akuntabel, profesional, dan berintegritas.</p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { id: "fb", Icon: Facebook },
                { id: "ig", Icon: Instagram },
                { id: "yt", Icon: Youtube },
                { id: "tw", Icon: Twitter }
              ].map(({ id, Icon }) => (
                <a key={id} href="#" className="h-9 w-9 grid place-items-center rounded-full bg-white/5 hover:bg-teal-600 border border-white/10 text-slate-300 hover:text-white transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-2.5 text-sm">
              {[["/","Beranda"],["/profil","Profil"],["/layanan","Layanan"],["/berita","Berita"],["/statistik","Statistik"]].map(([to,l])=>(
                <li key={to}><Link to={to} className="text-slate-400 hover:text-teal-300 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Lainnya</h4>
            <ul className="space-y-2.5 text-sm">
              {[["/unduhan","Unduhan"],["/ppid","PPID"],["/faq","F.A.Q"],["/kontak","Kontak"]].map(([to,l])=>(
                <li key={to}><Link to={to} className="text-slate-400 hover:text-teal-300 transition-colors">{l}</Link></li>
              ))}
              <li><a href="https://oss.go.id" className="text-slate-400 hover:text-teal-300 inline-flex items-center gap-1">OSS.go.id <ArrowUpRight className="h-3 w-3"/></a></li>
              <li><a href="https://sicantik.go.id" className="text-slate-400 hover:text-teal-300 inline-flex items-center gap-1">SiCANTIK <ArrowUpRight className="h-3 w-3"/></a></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Kontak Kami</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-3"><MapPin className="h-4 w-4 text-teal-400 mt-0.5 flex-shrink-0"/><span className="text-slate-400">{agency.address}</span></li>
              <li className="flex gap-3"><Phone className="h-4 w-4 text-teal-400 mt-0.5 flex-shrink-0"/><a href={`tel:${agency.phone}`} className="text-slate-400 hover:text-white">{agency.phone}</a></li>
              <li className="flex gap-3"><Mail className="h-4 w-4 text-teal-400 mt-0.5 flex-shrink-0"/><a href={`mailto:${agency.email}`} className="text-slate-400 hover:text-white break-all">{agency.email}</a></li>
              <li className="flex gap-3"><Clock className="h-4 w-4 text-teal-400 mt-0.5 flex-shrink-0"/><span className="text-slate-400">{agency.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} {agency.name}. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-5 text-xs text-slate-500">
            <span>ISO 9001:2015</span>
            <span>·</span>
            <span>ISO 37001:2016</span>
            <span>·</span>
            <span>Zona Integritas WBK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

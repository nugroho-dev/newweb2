import { Link } from "react-router-dom";
import { Bell, ArrowUpRight } from "lucide-react";
import { announcements } from "../../data/mock";

export default function Announcements() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold tracking-wider">
              <Bell className="h-3.5 w-3.5"/> PEMBERITAHUAN
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Pengumuman Terbaru</h2>
            <p className="mt-2 text-slate-500 max-w-xl">Informasi resmi, jadwal pelayanan, dan kebijakan baru dari DPMPTSP Kota Magelang.</p>
          </div>
          <Link to="/berita" className="u-link text-teal-700 font-semibold text-sm">Lihat Semua <ArrowUpRight className="h-4 w-4"/></Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {announcements.map((a, i) => (
            <Link
              key={a.id}
              to={`/berita/${a.slug}`}
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:border-teal-400 lift shadow-sm hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-widest text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">{a.date}</span>
                <span className="text-slate-300 group-hover:text-teal-600 transition-colors">
                  <ArrowUpRight className="h-5 w-5"/>
                </span>
              </div>
              <h3 className="mt-4 font-bold text-slate-900 leading-snug line-clamp-3 group-hover:text-teal-700 transition-colors">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed line-clamp-3">{a.excerpt}</p>
              <div className="mt-5 pt-5 border-t border-slate-200 text-xs font-bold text-slate-400 tracking-wider">#{String(i+1).padStart(2,"0")}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { Calendar, User, ArrowUpRight, Newspaper } from "lucide-react";
import { news } from "../../data/mock";

export default function LatestNews() {
  const [featured, ...rest] = news;
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold tracking-wider">
              <Newspaper className="h-3.5 w-3.5"/> BERITA TERBARU
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Informasi & Kegiatan</h2>
            <p className="mt-2 text-slate-500 max-w-xl">Kabar terbaru seputar kegiatan, inovasi, dan pelayanan publik DPMPTSP Kota Magelang.</p>
          </div>
          <Link to="/berita" className="u-link text-teal-700 font-semibold text-sm">Semua Berita <ArrowUpRight className="h-4 w-4"/></Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Featured */}
          <Link to={`/berita/${featured.slug}`} className="lg:col-span-7 group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-teal-400 lift">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"/>
              <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-bold tracking-wider">{featured.category}</span>
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
                <div className="flex items-center gap-4 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5"/> {featured.date}</span>
                  <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5"/> {featured.author}</span>
                </div>
                <h3 className="mt-3 text-xl sm:text-2xl lg:text-3xl font-black leading-tight">{featured.title}</h3>
                <p className="mt-2 text-sm text-white/80 line-clamp-2 max-w-2xl">{featured.excerpt}</p>
              </div>
            </div>
          </Link>

          {/* List */}
          <div className="lg:col-span-5 grid gap-4">
            {rest.slice(0,3).map((p) => (
              <Link key={p.id} to={`/berita/${p.slug}`} className="group flex gap-4 p-3 rounded-xl border border-slate-200 hover:border-teal-400 lift bg-white">
                <div className="w-32 sm:w-40 aspect-[4/3] rounded-lg overflow-hidden flex-shrink-0">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                </div>
                <div className="flex-1 min-w-0 py-1">
                  <span className="text-[10px] font-bold tracking-widest text-teal-700 uppercase">{p.category}</span>
                  <h4 className="mt-1 font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">{p.title}</h4>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3"/> {p.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

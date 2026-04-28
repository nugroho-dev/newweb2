import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, Tag, ArrowRight, Filter } from "lucide-react";
import { services } from "../../data/mock";

const categories = ["Semua", "Kesehatan", "Usaha", "Pendidikan", "Umum"];

export default function ServicesSection() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const inCat = cat === "Semua" || s.category === cat;
      const inQ = s.name.toLowerCase().includes(q.toLowerCase());
      return inCat && inQ;
    });
  }, [q, cat]);

  return (
    <section id="layanan" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider">
              <Tag className="h-3.5 w-3.5"/> JENIS LAYANAN
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Temukan Layanan Perizinan</h2>
            <p className="mt-2 text-slate-500 max-w-xl">Lebih dari 130 jenis layanan perizinan — semua gratis, transparan, dan dapat diajukan secara online.</p>
          </div>
          <Link to="/layanan" className="u-link text-teal-700 font-semibold text-sm">Semua Layanan <ArrowRight className="h-4 w-4"/></Link>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Cari jenis layanan..." className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"/>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-slate-400"/>
            {categories.map((c)=>(
              <button key={c} onClick={()=>setCat(c)} className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${cat===c?"bg-teal-700 text-white border-teal-700":"bg-white text-slate-600 border-slate-200 hover:border-teal-400 hover:text-teal-700"}`}>{c}</button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.slice(0,8).map((s)=>(
            <div key={s.id} className="group bg-white rounded-xl p-5 border border-slate-200 hover:border-teal-400 lift hover:shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <span className="text-[10px] font-bold tracking-widest text-teal-700 uppercase">{s.category}</span>
                  <h4 className="mt-1 font-bold text-slate-900 leading-snug group-hover:text-teal-700 transition-colors">{s.name}</h4>
                  <div className="mt-3 flex items-center flex-wrap gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5"/> {s.time}</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Biaya: <b className="text-emerald-600">{s.fee}</b></span>
                  </div>
                </div>
                <Link to="/layanan" className="h-10 w-10 rounded-full grid place-items-center bg-slate-100 text-slate-500 group-hover:bg-teal-700 group-hover:text-white transition-colors">
                  <ArrowRight className="h-4 w-4"/>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">Tidak ada layanan yang cocok.</div>
        )}
      </div>
    </section>
  );
}

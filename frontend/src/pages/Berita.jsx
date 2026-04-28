import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, Search, ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { news, announcements } from "../data/mock";

const categories = ["Semua", "Perizinan", "Penanaman Modal", "Pengumuman", "Umum"];
const allPosts = [
  ...news,
  ...announcements.map(a => ({ id: a.id, category: "Pengumuman", title: a.title, author: "Humas DPMPTSP", date: a.date, excerpt: a.excerpt, image: "https://images.unsplash.com/photo-1580795479172-6c29db0fd7c4", slug: a.slug }))
];

export default function Berita() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");

  const filtered = useMemo(() => {
    return allPosts.filter((p) => {
      const inCat = cat === "Semua" || p.category === cat;
      const inQ = p.title.toLowerCase().includes(q.toLowerCase());
      return inCat && inQ;
    });
  }, [q, cat]);

  return (
    <>
      <PageHeader eyebrow="BERITA & PENGUMUMAN" title="Kabar Terbaru dari DPMPTSP" desc="Ikuti informasi kegiatan, inovasi pelayanan, dan pengumuman resmi dari DPMPTSP Kota Magelang."/>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
              <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Cari berita..." className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"/>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((c)=>(
                <button key={c} onClick={()=>setCat(c)} className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${cat===c?"bg-teal-700 text-white border-teal-700":"bg-white text-slate-600 border-slate-200 hover:border-teal-400"}`}>{c}</button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Link key={p.id} to={`/berita/${p.slug}`} className="group rounded-2xl overflow-hidden border border-slate-200 hover:border-teal-400 lift bg-white">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-teal-700 text-xs font-bold">{p.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed line-clamp-2">{p.excerpt}</p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5"/> {p.date}</span>
                    <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5"/> {p.author}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && <div className="text-center py-16 text-slate-500">Tidak ada hasil ditemukan.</div>}
        </div>
      </section>
    </>
  );
}

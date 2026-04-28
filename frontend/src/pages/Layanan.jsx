import { useMemo, useState } from "react";
import { Search, Clock, Filter, ArrowRight, ExternalLink, FileText } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { services } from "../data/mock";

const categories = ["Semua", "Kesehatan", "Usaha", "Pendidikan", "Umum"];

export default function Layanan() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");

  const filtered = useMemo(() => services.filter((s) => {
    const inCat = cat === "Semua" || s.category === cat;
    const inQ = s.name.toLowerCase().includes(q.toLowerCase());
    return inCat && inQ;
  }), [q, cat]);

  return (
    <>
      <PageHeader eyebrow="LAYANAN PERIZINAN" title="Jenis Layanan DPMPTSP" desc="Lebih dari 130 layanan perizinan terintegrasi melalui sistem SiCANTIK Cloud dan OSS. Semua layanan tidak dipungut biaya."/>

      {/* Platforms */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-5">
          {[
            {id: "sicantik", name: "SiCANTIK Cloud", desc: "Aplikasi Cerdas Layanan Perizinan Terpadu", url: "https://sicantik.go.id", color: "from-teal-600 to-emerald-500"},
            {id: "oss", name: "OSS Indonesia", desc: "Online Single Submission", url: "https://oss.go.id", color: "from-amber-500 to-orange-500"},
            {id: "mpp", name: "MPP Kota Magelang", desc: "Mal Pelayanan Publik", url: "#", color: "from-slate-700 to-slate-900"}
          ].map((p) => (
            <a key={p.id} href={p.url} target="_blank" rel="noreferrer" className={`group p-6 rounded-2xl bg-gradient-to-br ${p.color} text-white relative overflow-hidden lift`}>
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10"/>
              <div className="relative">
                <div className="text-xs font-bold tracking-widest text-white/80">PLATFORM</div>
                <div className="mt-2 text-xl font-black">{p.name}</div>
                <p className="mt-1 text-sm text-white/80">{p.desc}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Buka Platform <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 transition-transform"/></div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
              <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Cari jenis layanan..." className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"/>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="h-4 w-4 text-slate-400"/>
              {categories.map((c)=>(
                <button key={c} onClick={()=>setCat(c)} className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${cat===c?"bg-teal-700 text-white border-teal-700":"bg-white text-slate-600 border-slate-200 hover:border-teal-400"}`}>{c}</button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-100 text-left text-[11px] font-bold tracking-widest text-slate-600">
                  <th className="px-6 py-4">LAYANAN</th>
                  <th className="px-6 py-4">WAKTU</th>
                  <th className="px-6 py-4">BIAYA</th>
                  <th className="px-6 py-4 text-right">AKSI</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-teal-50 text-teal-700 grid place-items-center flex-shrink-0"><FileText className="h-4 w-4"/></div>
                        <div>
                          <div className="font-semibold text-slate-900">{s.name}</div>
                          <div className="text-[11px] text-teal-700 uppercase font-bold tracking-wider mt-0.5">{s.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-slate-400"/> {s.time}</span>
                    </td>
                    <td className="px-6 py-4"><span className="inline-flex items-center gap-1.5 text-emerald-600 font-bold"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> {s.fee}</span></td>
                    <td className="px-6 py-4 text-right">
                      <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors">Persyaratan <ArrowRight className="h-3.5 w-3.5"/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="text-center py-14 text-slate-500">Tidak ada hasil.</div>}
          </div>
        </div>
      </section>
    </>
  );
}

import { useMemo, useState } from "react";
import { Download, FileText, FileSpreadsheet, Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { downloads } from "../data/mock";

export default function Unduhan() {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => downloads.filter((d) => d.name.toLowerCase().includes(q.toLowerCase())),
    [q]
  );

  return (
    <>
      <PageHeader eyebrow="PUSAT UNDUHAN" title="Dokumen & Formulir" desc="Akses formulir, SOP, peraturan, dan dokumen resmi DPMPTSP Kota Magelang."/>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Cari dokumen..." className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"/>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((d) => {
              const Icon = d.type === "PDF" ? FileText : FileSpreadsheet;
              const color = d.type === "PDF" ? "text-rose-600 bg-rose-50" : "text-emerald-600 bg-emerald-50";
              return (
                <div key={d.id} className="group flex items-center gap-5 p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 lift">
                  <div className={`h-14 w-14 rounded-2xl grid place-items-center ${color} flex-shrink-0`}>
                    <Icon className="h-6 w-6"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors">{d.name}</div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                      <span className="font-bold text-slate-700">{d.type}</span>
                      <span>•</span>
                      <span>{d.size}</span>
                      <span>•</span>
                      <span>{new Date(d.date).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</span>
                    </div>
                  </div>
                  <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold transition-colors">
                    <Download className="h-4 w-4"/> Unduh
                  </button>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && <div className="text-center py-16 text-slate-500">Tidak ada dokumen ditemukan.</div>}
        </div>
      </section>
    </>
  );
}

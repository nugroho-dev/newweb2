import { useMemo } from "react";
import * as Icons from "lucide-react";
import PageHeader from "../components/PageHeader";
import { stats } from "../data/mock";

const bars = [
  { label: "Jan", value: 212 },
  { label: "Feb", value: 248 },
  { label: "Mar", value: 286 },
  { label: "Apr", value: 325 },
  { label: "Mei", value: 294 },
  { label: "Jun", value: 341 },
  { label: "Jul", value: 367 },
  { label: "Agu", value: 302 },
  { label: "Sep", value: 288 },
  { label: "Okt", value: 319 },
  { label: "Nov", value: 298 },
  { label: "Des", value: 367 }
];

const categoryStats = [
  { label: "Kesehatan", value: 35, color: "bg-teal-600" },
  { label: "Usaha", value: 28, color: "bg-amber-500" },
  { label: "Pendidikan", value: 18, color: "bg-emerald-500" },
  { label: "Umum", value: 12, color: "bg-slate-500" },
  { label: "Lainnya", value: 7, color: "bg-rose-500" }
];

export default function Statistik() {
  const maxBar = useMemo(() => Math.max(...bars.map((b) => b.value)), []);
  const totalIzin = useMemo(
    () => bars.reduce((a, b) => a + b.value, 0).toLocaleString("id-ID"),
    []
  );
  return (
    <>
      <PageHeader eyebrow="STATISTIK LAYANAN" title="Data Kinerja & Transparansi" desc="Angka-angka pelayanan DPMPTSP Kota Magelang yang transparan dan terbuka untuk publik."/>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => {
              const Icon = Icons[s.icon] || Icons.BarChart3;
              return (
                <div key={s.id} className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200">
                  <div className="h-11 w-11 rounded-xl bg-teal-700 text-white grid place-items-center"><Icon className="h-5 w-5"/></div>
                  <div className="mt-5 text-3xl font-black text-slate-900">{s.value.toLocaleString("id-ID")}{s.suffix}</div>
                  <div className="mt-1 text-sm text-slate-500">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-6">
          {/* Bar chart */}
          <div className="lg:col-span-2 p-8 rounded-2xl bg-white border border-slate-200">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="text-xs font-bold tracking-widest text-teal-700">IZIN TERBIT 2025</div>
                <h3 className="mt-1 text-2xl font-black text-slate-900">Penerbitan Izin per Bulan</h3>
              </div>
              <div className="text-sm text-slate-500">Total: <b className="text-slate-900">{totalIzin}</b></div>
            </div>
            <div className="grid grid-cols-12 gap-2 h-64 items-end">
              {bars.map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-bold text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">{b.value}</div>
                  <div className="w-full rounded-t-md bg-gradient-to-t from-teal-600 to-emerald-400 hover:from-teal-700 hover:to-amber-400 transition-all" style={{height: `${(b.value/maxBar)*100}%`}}/>
                  <div className="text-[11px] font-semibold text-slate-500">{b.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Category breakdown */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200">
            <div className="text-xs font-bold tracking-widest text-teal-700">KATEGORI LAYANAN</div>
            <h3 className="mt-1 text-2xl font-black text-slate-900">Distribusi Izin</h3>
            <div className="mt-6 space-y-4">
              {categoryStats.map((c) => (
                <div key={c.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-semibold text-slate-700">{c.label}</span>
                    <span className="text-slate-500">{c.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className={`h-full ${c.color} rounded-full transition-all duration-700`} style={{width: `${c.value}%`}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-teal-700 to-emerald-700 text-white overflow-hidden relative">
            <div className="absolute -top-20 -right-10 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl"/>
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-xs font-bold tracking-widest text-amber-300">INDEKS KEPUASAN MASYARAKAT</div>
                <h3 className="mt-2 text-4xl lg:text-5xl font-black">94.2% Puas</h3>
                <p className="mt-3 text-teal-50/90">Berdasarkan Survei Kepuasan Masyarakat (SKM) tahun 2025 terhadap lebih dari 3.200 responden pengguna layanan.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[["Sangat Puas","68%"],["Puas","26%"],["Cukup","5%"],["Kurang","1%"]].map(([l,v]) => (
                  <div key={l} className="p-4 rounded-xl bg-white/10 backdrop-blur border border-white/20">
                    <div className="text-3xl font-black">{v}</div>
                    <div className="text-xs text-white/80 mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

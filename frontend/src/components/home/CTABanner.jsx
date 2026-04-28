import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 p-10 sm:p-14">
          <div className="absolute -top-20 -right-10 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl"/>
          <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full bg-teal-400/20 blur-3xl"/>
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wider text-amber-300">
                <Sparkles className="h-3.5 w-3.5"/> SIAP MELAYANI
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Ajukan Perizinan Anda<br/><span className="text-amber-300">Lebih Cepat & Mudah</span>
              </h2>
              <p className="mt-4 text-slate-300 max-w-2xl">Seluruh layanan perizinan dapat diajukan secara online melalui SiCANTIK dan OSS, tanpa biaya, dengan standar mutu tersertifikasi.</p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link to="/layanan" className="group inline-flex items-center justify-between gap-2 px-6 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm transition-colors">
                Ajukan Izin Sekarang
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
              </Link>
              <a href="https://sicantik.go.id" target="_blank" rel="noreferrer" className="group inline-flex items-center justify-between gap-2 px-6 py-4 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-colors backdrop-blur">
                Buka SiCANTIK
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

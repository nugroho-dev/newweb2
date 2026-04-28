import { useEffect, useRef, useState } from "react";
import * as Icons from "lucide-react";
import { stats } from "../../data/mock";

function Counter({ value, suffix="" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1500;
        const tick = (t) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(value * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  const display = Number.isInteger(value) ? Math.round(n).toLocaleString("id-ID") : n.toFixed(1);
  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Statistics() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-teal-700 to-emerald-700">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(rgba(255,255,255,.3) 1px, transparent 1px)",backgroundSize:"32px 32px"}}/>
      <div className="absolute -top-40 -right-20 w-[500px] h-[500px] rounded-full bg-teal-300/20 blur-3xl"/>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wider">KINERJA KAMI</div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight leading-tight">Dipercaya oleh Ribuan Pelaku Usaha & Warga</h2>
            <p className="mt-3 text-teal-50/90 leading-relaxed">Angka-angka ini mencerminkan komitmen kami terhadap pelayanan yang cepat, akuntabel, dan memuaskan. Setiap permohonan ditangani dengan standar kualitas ISO.</p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => {
                const Icon = Icons[s.icon] || Icons.BarChart3;
                return (
                  <div key={s.id} className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 hover:bg-white/15 transition-colors">
                    <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-white/5"/>
                    <div className="h-11 w-11 rounded-xl bg-amber-400 text-slate-900 grid place-items-center"><Icon className="h-5 w-5"/></div>
                    <div className="mt-5 text-4xl lg:text-5xl font-black text-white tracking-tight">
                      <Counter value={s.value} suffix={s.suffix}/>
                    </div>
                    <div className="mt-1 text-sm text-white/80">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

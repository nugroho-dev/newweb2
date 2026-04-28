import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowUpRight, ShieldCheck, Award, Sparkles } from "lucide-react";
import { heroSlides } from "../../data/mock";

const HERO_BADGES = [
  { id: "iso-9001", icon: Award, color: "text-amber-300", title: "ISO 9001:2015", subtitle: "Sistem Mutu" },
  { id: "iso-37001", icon: ShieldCheck, color: "text-teal-300", title: "ISO 37001:2016", subtitle: "Anti Penyuapan" },
  { id: "wbk", icon: ShieldCheck, color: "text-emerald-300", title: "Zona Integritas", subtitle: "Wilayah Bebas Korupsi" }
];

const APIK_VALUES = [
  { id: "a", letter: "A", label: "Akuntabel" },
  { id: "p", letter: "P", label: "Profesional" },
  { id: "i", letter: "I", label: "Integritas" },
  { id: "k", letter: "K", label: "Kolaboratif" }
];

function HeroBadges() {
  return (
    <div className="mt-10 flex flex-wrap gap-5 text-white/80">
      {HERO_BADGES.map((b) => (
        <div key={b.id} className="flex items-center gap-2 text-xs">
          <div className="h-9 w-9 rounded-full bg-white/10 border border-white/20 grid place-items-center">
            <b.icon className={`h-4 w-4 ${b.color}`} />
          </div>
          <div>
            <div className="font-semibold text-white">{b.title}</div>
            <div className="text-white/60">{b.subtitle}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const n = heroSlides.length;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % n), 6500);
    return () => clearInterval(t);
  }, [n]);

  const go = (d) => setIdx((i) => (i + d + n) % n);
  const slide = heroSlides[idx];

  return (
    <section className="relative overflow-hidden">
      {/* Background images stack */}
      <div className="absolute inset-0">
        {heroSlides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === idx ? "opacity-100" : "opacity-0"}`}
          >
            <img src={s.image} alt="" className={`h-full w-full object-cover ${i === idx ? "kenburns" : ""}`} />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* Decorative dots */}
      <div className="absolute inset-0 opacity-30 pointer-events-none" style={{backgroundImage:"radial-gradient(rgba(255,255,255,.2) 1px, transparent 1px)",backgroundSize:"28px 28px"}}/>

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-28 lg:pt-28 lg:pb-40">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-teal-200 text-xs font-semibold tracking-wider fade-up">
              <Sparkles className="h-3.5 w-3.5" />
              {slide.eyebrow}
            </div>
            <h1 key={`t-${idx}`} className="mt-5 text-[40px] sm:text-5xl lg:text-7xl font-black leading-[1.05] text-white tracking-tight fade-up">
              {slide.title}
            </h1>
            <p key={`d-${idx}`} className="mt-6 max-w-2xl text-[15px] lg:text-lg text-slate-200/90 leading-relaxed fade-up">
              {slide.desc}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 fade-up">
              <Link to="/layanan" className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm shadow-lg shadow-amber-500/20 transition-colors">
                {slide.cta.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link to="/profil" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/30 hover:bg-white/10 text-white font-semibold text-sm backdrop-blur transition-colors">
                Tentang Kami
              </Link>
            </div>

            {/* Badges */}
            <HeroBadges />
            
          </div>

          {/* Side info card */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-2xl">
              <div className="text-[11px] font-bold tracking-widest text-amber-300">MOTTO KAMI</div>
              <div className="mt-2 text-2xl font-black text-white leading-tight">APIK<br/><span className="text-teal-200">Melayani</span></div>
              <ul className="mt-5 space-y-2 text-sm text-white/85">
                {APIK_VALUES.map((v) => (
                  <li key={v.id} className="flex items-center gap-3">
                    <span className="h-7 w-7 grid place-items-center rounded-md bg-teal-500/20 text-teal-200 font-black">{v.letter}</span>
                    <span>{v.label}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-white/70">
                <span>Slide {idx + 1} / {n}</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => go(-1)} className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center border border-white/20 transition" aria-label="Prev"><ChevronLeft className="h-4 w-4"/></button>
                  <button onClick={() => go(1)} className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center border border-white/20 transition" aria-label="Next"><ChevronRight className="h-4 w-4"/></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="mt-10 flex items-center gap-2">
          {heroSlides.map((s, i) => (
            <button key={s.id} onClick={() => setIdx(i)} aria-label={`Go slide ${i+1}`}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-amber-400" : "w-5 bg-white/30 hover:bg-white/50"}`} />
          ))}
        </div>
      </div>

      {/* Wave */}
      <svg viewBox="0 0 1440 80" className="relative block w-full text-white" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,32L80,42.7C160,53,320,75,480,74.7C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,80L0,80Z" fill="currentColor"/>
      </svg>
    </section>
  );
}

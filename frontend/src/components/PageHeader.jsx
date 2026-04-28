export default function PageHeader({ eyebrow, title, desc, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(rgba(255,255,255,.3) 1px, transparent 1px)",backgroundSize:"32px 32px"}}/>
      <div className="absolute -top-40 -right-20 w-[500px] h-[500px] rounded-full bg-teal-400/20 blur-3xl"/>
      <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-amber-400/10 blur-3xl"/>
      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-24">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-amber-300">{eyebrow}</div>
        )}
        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">{title}</h1>
        {desc && <p className="mt-4 max-w-3xl text-slate-200/90 text-lg leading-relaxed">{desc}</p>}
        {children}
      </div>
    </section>
  );
}

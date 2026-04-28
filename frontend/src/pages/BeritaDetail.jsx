import { Link, useParams } from "react-router-dom";
import { Calendar, User, Tag, ArrowLeft, Share2, Facebook, Twitter } from "lucide-react";
import { news, announcements } from "../data/mock";

export default function BeritaDetail() {
  const { slug } = useParams();
  const all = [
    ...news,
    ...announcements.map(a => ({ id: a.id, category: "Pengumuman", title: a.title, author: "Humas DPMPTSP", date: a.date, excerpt: a.excerpt, image: "https://images.unsplash.com/photo-1580795479172-6c29db0fd7c4", slug: a.slug }))
  ];
  const post = all.find(p => p.slug === slug) || all[0];
  const related = all.filter(p => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative bg-slate-950 text-white">
        <div className="absolute inset-0">
          <img src={post.image} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-slate-900/70" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-14 lg:pt-20 lg:pb-16">
          <Link to="/berita" className="inline-flex items-center gap-2 text-sm text-teal-200 hover:text-amber-300 mb-5">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Berita
          </Link>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-bold tracking-wider">{post.category}</span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight max-w-3xl">{post.title}</h1>
          <div className="mt-5 flex items-center flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4" /> {post.author}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {post.date}</span>
            <span className="inline-flex items-center gap-1.5"><Tag className="h-4 w-4" /> {post.category}</span>
          </div>
        </div>
      </section>

      {/* Featured image card */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
            <img src={post.image} alt={post.title} className="w-full aspect-[16/9] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-5">
            <p className="text-lg text-slate-700 leading-relaxed">{post.excerpt}</p>
            <p className="text-slate-600 leading-relaxed">Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Kota Magelang terus berupaya memberikan pelayanan terbaik kepada masyarakat. Melalui berbagai inisiatif strategis, kami berkomitmen untuk menciptakan iklim investasi yang kondusif dan pelayanan perizinan yang efisien, transparan, dan akuntabel.</p>
            <p className="text-slate-600 leading-relaxed">Kegiatan ini sejalan dengan visi kami menjadi institusi pelayanan publik yang akuntabel, profesional, berintegritas, kolaboratif, dan melayani. Seluruh proses dilaksanakan dengan standar mutu ISO 9001:2015 dan ISO 37001:2016 untuk memastikan kualitas pelayanan yang terbaik.</p>
            <p className="text-slate-600 leading-relaxed">Masyarakat Kota Magelang dapat memanfaatkan berbagai layanan perizinan secara online melalui platform SiCANTIK Cloud dan Online Single Submission (OSS). Layanan ini dirancang untuk memberikan kemudahan akses kapan saja dan di mana saja tanpa dipungut biaya.</p>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 font-semibold">Bagikan:</span>
              <button className="h-9 w-9 rounded-full bg-slate-100 hover:bg-teal-700 hover:text-white grid place-items-center text-slate-600 transition-colors"><Facebook className="h-4 w-4"/></button>
              <button className="h-9 w-9 rounded-full bg-slate-100 hover:bg-teal-700 hover:text-white grid place-items-center text-slate-600 transition-colors"><Twitter className="h-4 w-4"/></button>
              <button className="h-9 w-9 rounded-full bg-slate-100 hover:bg-teal-700 hover:text-white grid place-items-center text-slate-600 transition-colors"><Share2 className="h-4 w-4"/></button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-black text-slate-900 mb-8">Berita Terkait</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.id} to={`/berita/${p.slug}`} className="group rounded-2xl overflow-hidden border border-slate-200 hover:border-teal-400 lift bg-white">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-bold tracking-widest text-teal-700 uppercase">{p.category}</span>
                  <h3 className="mt-1 font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-teal-700 transition-colors">{p.title}</h3>
                  <div className="mt-3 text-xs text-slate-500 inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5"/> {p.date}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

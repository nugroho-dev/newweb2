import { Target, Eye, Award, ShieldCheck, Users, Building2, Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { agency, structure } from "../data/mock";

const values = [
  { icon: ShieldCheck, title: "Akuntabel", desc: "Setiap tindakan dapat dipertanggungjawabkan secara transparan." },
  { icon: Award, title: "Profesional", desc: "Layanan berstandar mutu internasional ISO." },
  { icon: Sparkles, title: "Integritas", desc: "Bebas dari korupsi, kolusi, dan nepotisme." },
  { icon: Users, title: "Kolaboratif", desc: "Sinergi lintas sektor untuk hasil terbaik." },
  { icon: Building2, title: "Melayani", desc: "Mengutamakan kebutuhan masyarakat & pelaku usaha." }
];

export default function Profil() {
  return (
    <>
      <PageHeader eyebrow="TENTANG KAMI" title="Profil DPMPTSP Kota Magelang" desc={agency.fullName}/>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider">TENTANG</div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Membangun Bersama, Melayani Sepenuh Hati</h2>
              <p className="mt-5 text-slate-600 leading-relaxed">Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Kota Magelang adalah perangkat daerah yang bertugas membantu Wali Kota dalam melaksanakan urusan pemerintahan bidang penanaman modal dan pelayanan perizinan berusaha. Kami hadir sebagai gerbang kemudahan berusaha dan iklim investasi yang kondusif di Kota Magelang.</p>
              <p className="mt-4 text-slate-600 leading-relaxed">Dengan sertifikasi ISO 9001:2015 (Sistem Manajemen Mutu) dan ISO 37001:2016 (Sistem Manajemen Anti Penyuapan), kami berkomitmen menjalankan tata kelola pelayanan publik yang bersih, bertanggung jawab, dan berkualitas internasional.</p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200"><div className="text-3xl font-black text-teal-700">132+</div><div className="text-xs text-slate-500 mt-1 font-semibold">Jenis Layanan</div></div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200"><div className="text-3xl font-black text-teal-700">94%</div><div className="text-xs text-slate-500 mt-1 font-semibold">Kepuasan Publik</div></div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200"><div className="text-3xl font-black text-teal-700">WBK</div><div className="text-xs text-slate-500 mt-1 font-semibold">Zona Integritas</div></div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-teal-200 to-emerald-100 blur-2xl opacity-60"/>
                <img src="https://images.unsplash.com/photo-1673168551682-1d7a21c0cfdd" alt="Kantor DPMPTSP" className="relative rounded-2xl w-full aspect-[4/5] object-cover shadow-xl"/>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-xl bg-amber-400 grid place-items-center text-slate-900"><Award className="h-5 w-5"/></div>
                    <div>
                      <div className="text-xs text-slate-500 font-semibold">BERSERTIFIKAT</div>
                      <div className="text-slate-900 font-bold text-sm">ISO 9001:2015</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-6">
          <div className="p-8 lg:p-10 rounded-3xl bg-white border border-slate-200 relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-teal-100 blur-2xl"/>
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl bg-teal-700 text-white grid place-items-center"><Eye className="h-6 w-6"/></div>
              <h3 className="mt-5 text-2xl font-black text-slate-900">Visi</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">“Magelang Kota Perdagangan dan Jasa yang Harmonis, Humanis, Nyaman, dan Berkelanjutan.”</p>
            </div>
          </div>
          <div className="p-8 lg:p-10 rounded-3xl bg-white border border-slate-200 relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-amber-100 blur-2xl"/>
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl bg-amber-500 text-white grid place-items-center"><Target className="h-6 w-6"/></div>
              <h3 className="mt-5 text-2xl font-black text-slate-900">Misi</h3>
              <ol className="mt-3 space-y-2 text-slate-600 list-decimal pl-5 leading-relaxed">
                <li>Menciptakan masyarakat yang bermartabat.</li>
                <li>Meningkatkan infrastruktur yang inovatif dan berwawasan lingkungan.</li>
                <li>Menciptakan keharmonisan antar umat beragama.</li>
                <li>Meningkatkan sumber daya manusia yang berkualitas.</li>
                <li>Meningkatkan perekonomian dan pariwisata yang berdaya saing.</li>
                <li>Mewujudkan tata kelola pemerintahan yang baik.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider">NILAI APIK</div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Nilai-Nilai Kami</h2>
            <p className="mt-2 text-slate-500 max-w-2xl mx-auto">Lima nilai inti yang menjadi pedoman dalam setiap pelayanan kami.</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {values.map((v) => (
              <div key={v.title} className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:border-teal-400 lift text-center">
                <div className="h-12 w-12 mx-auto rounded-xl bg-teal-50 text-teal-700 grid place-items-center"><v.icon className="h-5 w-5"/></div>
                <div className="mt-4 font-bold text-slate-900">{v.title}</div>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structure */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider">STRUKTUR ORGANISASI</div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Pimpinan & Pejabat Struktural</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {structure.map((p) => (
              <div key={p.name} className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 lift">
                <div className="text-xs font-bold tracking-widest text-teal-700">{p.name.toUpperCase()}</div>
                <div className="mt-2 text-lg font-bold text-slate-900">{p.person}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

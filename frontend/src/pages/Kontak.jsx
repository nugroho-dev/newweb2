import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { agency } from "../data/mock";

export default function Kontak() {
  const [form, setForm] = useState({ nama: "", email: "", subjek: "", pesan: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.nama || !form.email || !form.pesan) return;
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ nama: "", email: "", subjek: "", pesan: "" }); }, 3000);
  };

  const contacts = [
    { icon: MapPin, label: "Alamat", value: agency.address, color: "from-teal-500 to-emerald-500" },
    { icon: Phone, label: "Telepon", value: agency.phone, color: "from-amber-500 to-orange-500" },
    { icon: Mail, label: "Email", value: agency.email, color: "from-rose-500 to-pink-500" },
    { icon: Clock, label: "Jam Pelayanan", value: agency.hours, color: "from-slate-600 to-slate-800" }
  ];

  return (
    <>
      <PageHeader eyebrow="HUBUNGI KAMI" title="Kontak DPMPTSP" desc="Kami siap membantu Anda. Silakan hubungi atau kunjungi kantor kami."/>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contacts.map((c) => (
              <div key={c.label} className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 lift">
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${c.color} text-white grid place-items-center`}><c.icon className="h-5 w-5"/></div>
                <div className="mt-4 text-xs font-bold tracking-widest text-slate-500 uppercase">{c.label}</div>
                <div className="mt-1 font-bold text-slate-900 text-sm leading-snug">{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <div className="lg:col-span-3 p-8 rounded-2xl bg-white border border-slate-200">
            <h3 className="text-2xl font-black text-slate-900">Kirim Pesan</h3>
            <p className="mt-2 text-slate-500">Sampaikan pertanyaan, saran, atau pengaduan Anda kepada kami.</p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700">Nama Lengkap *</label>
                  <input value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} className="mt-1.5 w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none text-sm" placeholder="Nama Anda"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Email *</label>
                  <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="mt-1.5 w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none text-sm" placeholder="email@contoh.com"/>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Subjek</label>
                <input value={form.subjek} onChange={e=>setForm({...form,subjek:e.target.value})} className="mt-1.5 w-full h-11 px-4 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none text-sm" placeholder="Subjek pesan"/>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Pesan *</label>
                <textarea value={form.pesan} onChange={e=>setForm({...form,pesan:e.target.value})} rows={6} className="mt-1.5 w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none text-sm resize-none" placeholder="Tulis pesan Anda..."/>
              </div>
              <button type="submit" disabled={sent} className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm transition-colors disabled:opacity-70">
                {sent ? (<><CheckCircle2 className="h-4 w-4"/> Pesan Terkirim</>) : (<><Send className="h-4 w-4"/> Kirim Pesan</>)}
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <iframe
              title="Peta DPMPTSP Kota Magelang"
              className="w-full h-[300px] lg:h-full min-h-[400px]"
              src="https://www.openstreetmap.org/export/embed.html?bbox=110.2050%2C-7.4680%2C110.2350%2C-7.4450&amp;layer=mapnik&amp;marker=-7.4565%2C110.2200"
            />
          </div>
        </div>
      </section>
    </>
  );
}

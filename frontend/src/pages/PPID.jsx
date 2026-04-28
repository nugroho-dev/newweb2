import * as Icons from "lucide-react";
import { FileSearch, Send, BookOpen } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { ppidData } from "../data/mock";

export default function PPID() {
  return (
    <>
      <PageHeader eyebrow="PPID" title="Pejabat Pengelola Informasi dan Dokumentasi" desc={ppidData.desc}/>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ppidData.categories.map((c) => {
              const Icon = Icons[c.icon] || Icons.Info;
              return (
                <div key={c.id} className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:border-teal-400 lift">
                  <div className="h-12 w-12 rounded-xl bg-teal-50 text-teal-700 grid place-items-center"><Icon className="h-5 w-5"/></div>
                  <h3 className="mt-5 font-bold text-slate-900">{c.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-white border border-slate-200">
            <div className="h-12 w-12 rounded-xl bg-amber-100 text-amber-700 grid place-items-center"><FileSearch className="h-5 w-5"/></div>
            <h3 className="mt-5 text-2xl font-black text-slate-900">Permohonan Informasi</h3>
            <p className="mt-2 text-slate-600 leading-relaxed">Ajukan permohonan informasi publik secara resmi. Isi formulir, tunggu verifikasi petugas PPID dalam 10 hari kerja.</p>
            <ol className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3"><span className="h-6 w-6 rounded-full bg-teal-700 text-white grid place-items-center text-xs font-bold flex-shrink-0">1</span> Mengisi formulir permohonan dengan identitas lengkap.</li>
              <li className="flex gap-3"><span className="h-6 w-6 rounded-full bg-teal-700 text-white grid place-items-center text-xs font-bold flex-shrink-0">2</span> Melampirkan KTP atau kartu identitas resmi.</li>
              <li className="flex gap-3"><span className="h-6 w-6 rounded-full bg-teal-700 text-white grid place-items-center text-xs font-bold flex-shrink-0">3</span> Menerima bukti pendaftaran permohonan.</li>
              <li className="flex gap-3"><span className="h-6 w-6 rounded-full bg-teal-700 text-white grid place-items-center text-xs font-bold flex-shrink-0">4</span> Memperoleh jawaban dalam maksimal 10 hari kerja.</li>
            </ol>
            <button className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm"><Send className="h-4 w-4"/> Ajukan Permohonan</button>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200">
            <div className="h-12 w-12 rounded-xl bg-teal-100 text-teal-700 grid place-items-center"><BookOpen className="h-5 w-5"/></div>
            <h3 className="mt-5 text-2xl font-black text-slate-900">Dasar Hukum</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="p-3 rounded-lg bg-slate-50 border border-slate-100"><b className="text-slate-900">UU No. 14 Tahun 2008</b> — Keterbukaan Informasi Publik.</li>
              <li className="p-3 rounded-lg bg-slate-50 border border-slate-100"><b className="text-slate-900">Perki No. 1 Tahun 2021</b> — Standar Layanan Informasi Publik.</li>
              <li className="p-3 rounded-lg bg-slate-50 border border-slate-100"><b className="text-slate-900">Permen Kominfo No. 10 Tahun 2010</b> — Pedoman PPID.</li>
              <li className="p-3 rounded-lg bg-slate-50 border border-slate-100"><b className="text-slate-900">Perda Kota Magelang</b> — Penyelenggaraan Pelayanan Publik.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

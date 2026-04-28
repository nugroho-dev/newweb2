import { useState } from "react";
import { ChevronDown, HelpCircle, MessageSquareQuote } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { faqs } from "../data/mock";

const tabs = [
  { key: "sicantik", label: "SiCANTIK Cloud", desc: "Sistem perizinan terpadu" },
  { key: "oss", label: "OSS Indonesia", desc: "Online Single Submission" },
  { key: "mpp", label: "Mal Pelayanan Publik", desc: "Layanan satu atap" }
];

export default function FAQ() {
  const [tab, setTab] = useState("sicantik");
  const [open, setOpen] = useState(0);
  const list = faqs[tab];

  return (
    <>
      <PageHeader eyebrow="FAQ" title="Pertanyaan yang Sering Diajukan" desc="Temukan jawaban cepat seputar layanan perizinan, SiCANTIK, OSS, dan Mal Pelayanan Publik."/>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          {/* Tabs */}
          <div className="grid md:grid-cols-3 gap-3 mb-10">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => { setTab(t.key); setOpen(0); }} className={`text-left p-5 rounded-2xl border transition-all ${tab===t.key ? "bg-teal-700 text-white border-teal-700 shadow-lg shadow-teal-200" : "bg-white text-slate-900 border-slate-200 hover:border-teal-400"}`}>
                <div className={`h-9 w-9 rounded-lg grid place-items-center ${tab===t.key ? "bg-white/20 text-white" : "bg-teal-50 text-teal-700"}`}><HelpCircle className="h-4 w-4"/></div>
                <div className="mt-3 font-bold">{t.label}</div>
                <div className={`text-xs mt-0.5 ${tab===t.key ? "text-teal-50" : "text-slate-500"}`}>{t.desc}</div>
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {list.map((f, i) => (
              <div key={f.q} className={`rounded-2xl border transition-all ${open===i ? "bg-white border-teal-400 shadow-lg shadow-teal-100/60" : "bg-white border-slate-200 hover:border-teal-300"}`}>
                <button onClick={() => setOpen(open===i ? -1 : i)} className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left">
                  <span className="font-bold text-slate-900 text-[15px]">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-400 flex-shrink-0 transition-transform ${open===i ? "rotate-180 text-teal-700" : ""}`}/>
                </button>
                <div className={`grid transition-all duration-300 ${open===i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 text-center">
            <div className="h-12 w-12 mx-auto rounded-xl bg-amber-100 text-amber-700 grid place-items-center"><MessageSquareQuote className="h-5 w-5"/></div>
            <h3 className="mt-4 text-xl font-black text-slate-900">Masih ada pertanyaan?</h3>
            <p className="mt-2 text-slate-500 max-w-xl mx-auto">Tim kami siap membantu Anda. Hubungi kami melalui kontak resmi atau kunjungi kantor DPMPTSP Kota Magelang.</p>
            <a href="/kontak" className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm transition-colors">Hubungi Kami</a>
          </div>
        </div>
      </section>
    </>
  );
}

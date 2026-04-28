import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "../../data/mock";

const tabs = [
  { key: "sicantik", label: "SiCANTIK" },
  { key: "oss", label: "OSS" },
  { key: "mpp", label: "MPP" }
];

export default function FAQSection() {
  const [tab, setTab] = useState("sicantik");
  const [open, setOpen] = useState(0);
  const list = faqs[tab];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider">
            <HelpCircle className="h-3.5 w-3.5"/> FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Pertanyaan yang Sering Diajukan</h2>
          <p className="mt-2 text-slate-500 max-w-2xl mx-auto">Jawaban untuk pertanyaan umum seputar SiCANTIK, OSS, dan Mal Pelayanan Publik.</p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => { setTab(t.key); setOpen(0); }} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${tab===t.key ? "bg-teal-700 text-white shadow-md shadow-teal-300" : "bg-white text-slate-700 border border-slate-200 hover:border-teal-400"}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {list.map((f, i) => (
            <div key={f.q} className={`rounded-2xl border transition-all ${open===i ? "bg-white border-teal-400 shadow-lg shadow-teal-100/60" : "bg-white border-slate-200 hover:border-teal-300"}`}>
              <button onClick={() => setOpen(open===i ? -1 : i)} className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left">
                <span className="font-bold text-slate-900">{f.q}</span>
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
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { quickActions } from "../../data/mock";

export default function QuickActions() {
  return (
    <section className="relative -mt-20 z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((q) => {
            const Icon = Icons[q.icon] || Icons.Square;
            return (
              <Link
                key={q.id}
                to={q.to}
                className="group relative bg-white rounded-2xl p-6 border border-slate-200 hover:border-teal-300 lift shadow-sm hover:shadow-xl hover:shadow-teal-100/60"
              >
                <div className="absolute top-6 right-6 h-8 w-8 rounded-full border border-slate-200 grid place-items-center text-slate-400 group-hover:bg-teal-600 group-hover:border-teal-600 group-hover:text-white transition-colors">
                  <Icons.ArrowUpRight className="h-4 w-4"/>
                </div>
                <div className="h-12 w-12 rounded-xl bg-teal-50 text-teal-700 grid place-items-center group-hover:bg-teal-700 group-hover:text-white transition-colors">
                  <Icon className="h-6 w-6"/>
                </div>
                <h3 className="mt-5 text-[17px] font-bold text-slate-900 tracking-tight">{q.title}</h3>
                <p className="mt-1 text-sm text-slate-500 leading-relaxed">{q.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

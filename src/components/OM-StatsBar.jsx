import { Sun, Zap, MapPin, Activity, Settings, Wrench } from "lucide-react";

const stats = [
  { icon: Sun,      value: "432.9 MW",      label: "AC Operational Capacity",                color: "text-emerald-500" },
  { icon: Zap,      value: "553.5 MW",      label: "DC Operational Capacity",                color: "text-[#329ACD]"  },
  { icon: MapPin,   value: "24",            label: "Operational Sites",                      color: "text-emerald-500" },
  { icon: Activity, value: "4 × 110/33 kV", label: "PSS",                                   color: "text-[#329ACD]"  },
  { icon: Settings, value: "450 MW",        label: "Equipment Testing & Health Assessment",  color: "text-emerald-500" },
];

const omMetrics = [
  {
    value: "497.95 MW",
    sub: "(572.634 MWp)",
    label: "Total O&M",
    badge: "Captive O&M (In-house O&M)",
    color: "emerald",
  },
  {
    value: "16 MW",
    sub: "(20.7 MWp)",
    label: "O&M Takeover",
    badge: "Outsourced O&M · Third Party O&M",
    color: "sky",
  },
];

export default function OMStatsBar() {
  return (
    <div className="relative z-20 -mt-8 max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-4">

      {/* Primary stats bar */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 px-6 py-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="flex flex-col items-start gap-2 px-6 py-3 lg:py-0 first:pl-0 last:pr-0"
              >
                <Icon className={`w-6 h-6 ${s.color}`} strokeWidth={1.6} />
                <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-500 leading-snug">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* O&M metric cards */}
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        {omMetrics.map((m, i) => (
          <div
            key={i}
            className={`flex items-center justify-between gap-4 rounded-2xl border px-6 py-4 shadow-sm ${
              m.color === "emerald"
                ? "bg-emerald-50 border-emerald-100"
                : "bg-sky-50 border-sky-100"
            }`}
          >
            <div>
              <div className="flex items-baseline gap-2">
                <p className={`text-2xl font-black ${
                  m.color === "emerald" ? "text-emerald-600" : "text-[#329ACD]"
                }`}>{m.value}</p>
                <p className="text-sm font-semibold text-slate-400">{m.sub}</p>
              </div>
              <p className="text-sm font-bold text-[#173b42] mt-0.5">{m.label}</p>
            </div>
            <span className={`shrink-0 text-[11px] font-semibold px-3 py-1.5 rounded-full border ${
              m.color === "emerald"
                ? "bg-white border-emerald-200 text-emerald-700"
                : "bg-white border-sky-200 text-sky-700"
            }`}>
              {m.badge}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

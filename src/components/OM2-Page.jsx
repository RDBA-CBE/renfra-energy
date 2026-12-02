import {
  Activity,
  BarChart3,
  Building2,
  CheckCircle2,
  Droplets,
  Factory,
  Gauge,
  Leaf,
  ShieldCheck,
  Sun,
  Wrench,
} from "lucide-react";

const services = [
  { icon: Sun, title: "Plant Operations" },
  { icon: Wrench, title: "Preventive & Corrective Maintenance" },
  { icon: Droplets, title: "Module Cleaning & Asset Care" },
  { icon: Gauge, title: "Performance Optimization" },
  { icon: ShieldCheck, title: "Health, Safety & Compliance" },
  { icon: BarChart3, title: "Reporting & Analytics" },
];

const reasons = [
  "Experienced O&M teams across utility-scale and rooftop projects",
  "Advanced monitoring tools and a predictive maintenance approach",
  "Faster response times and reduced plant downtime",
  "A focus on performance improvement and asset longevity",
  "Transparent reporting and an owner-centric service model",
];

const valuePoints = [
  {
    icon: Activity,
    title: "Higher energy yield",
    description: "Improve plant performance ratio and energy generation.",
  },
  {
    icon: ShieldCheck,
    title: "Reduced operational risk",
    description: "Reduce maintenance costs and avoid preventable downtime.",
  },
  {
    icon: Gauge,
    title: "Long-term asset value",
    description: "Extend asset life and support stable cash flows.",
  },
  {
    icon: Leaf,
    title: "Measurable impact",
    description: "Track CO₂ emission reductions and ESG outcomes.",
  },
];

const sectors = [
  { icon: Sun, title: "Utility-scale solar power plants" },
  { icon: Building2, title: "Commercial & Industrial (C&I) rooftops" },
  { icon: Factory, title: "Captive and group captive solar projects" },
  { icon: Activity, title: "IPPs, developers, and asset owners" },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#3AB257]">
        <span className="h-0.5 w-6 rounded-full bg-[#3AB257]" />
        {eyebrow}
      </div>
      <h2 className="text-2xl font-bold leading-tight text-[#293E52] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function OM2Page() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef9f2] via-white to-[#f0f9ff] py-14 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#3AB257]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-[85rem] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8 2xl:max-w-[90rem]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c6edd3] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#173b42]">
              <Sun className="h-4 w-4 text-[#3AB257]" />
              Solar energy services
            </div>
            <h2 className="max-w-3xl text-3xl font-bold leading-tight text-[#293E52] sm:text-4xl lg:text-5xl">
              Solar Operation &amp; Maintenance (O&amp;M)
            </h2>
            <p className="mt-5 max-w-2xl text-lg font-semibold leading-snug text-[#329ACD] sm:text-xl">
              Maximizing Performance. Ensuring Reliability. Protecting Returns.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600">
              At <strong className="text-[#293E52]">Renfra Energy</strong>, our
              Solar Operation &amp; Maintenance (O&amp;M) services are designed
              to ensure <strong className="text-[#293E52]">maximum energy generation, plant reliability, and long-term asset value</strong>{" "}
              throughout the lifecycle of your solar power plant. With a
              proactive, data-driven approach, we help plant owners achieve{" "}
              <strong className="text-[#293E52]">optimal performance, reduced downtime, and predictable returns</strong>.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Renfra Energy undertakes third-party Solar O&amp;M operations and
              transitions them into self-managed O&amp;M services, enhancing
              asset performance, operational efficiency, reliability, and
              long-term sustainability.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#3AB257] to-[#329ACD] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#329ACD]/20 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Talk to our O&amp;M team
            </a>
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-3xl bg-[#193F3D] shadow-2xl shadow-[#193F3D]/15 sm:min-h-[360px]">
            <img
              src="/images/project-bg.png"
              alt="Solar energy assets supported by Renfra Energy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#193F3D]/85 via-[#193F3D]/45 to-[#329ACD]/25" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-[#8de3a1]">
                Renfra Energy O&amp;M
              </span>
              <p className="max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                Powering Performance. Sustaining Clean Energy.
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
                Proactive care for efficient, compliant, and future-ready solar
                plants.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="End-to-end support"
            title="Our Solar O&M Services"
            description="A proactive, data-driven service model focused on plant availability, equipment health, and reliable energy generation."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title }, index) => (
              <div
                key={title}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#3AB257]/40 hover:shadow-lg sm:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef9f2] text-[#3AB257] transition group-hover:bg-[#3AB257] group-hover:text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#329ACD]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1 text-base font-bold leading-snug text-[#293E52]">
                    {title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf8] py-16 sm:py-20">
        <div className="mx-auto grid max-w-[85rem] gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16 lg:px-8 2xl:max-w-[90rem]">
          <div>
            <SectionHeading
              eyebrow="The Renfra advantage"
              title="Why Choose Renfra Energy for Solar O&M?"
              description="We combine experienced teams, responsive service, and clear performance insights to help protect your solar investment."
            />
          </div>
          <div className="space-y-3">
            {reasons.map((reason) => (
              <div
                key={reason}
                className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3AB257]" />
                <p className="text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="Outcomes that matter"
            title="Value We Deliver"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valuePoints.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#eef9f2] text-[#3AB257]">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="text-base font-bold text-[#293E52]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf8] py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="Solar asset expertise"
            title="Sectors We Serve"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map(({ icon: Icon, title }) => (
              <div
                key={title}
                className="flex min-h-36 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f9ff] text-[#329ACD]">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="text-sm font-bold leading-snug text-[#293E52] sm:text-base">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#193F3D] to-[#205c62] px-6 py-10 text-center shadow-xl sm:px-12 sm:py-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8de3a1]">
              Powering Performance. Sustaining Clean Energy.
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl">
              Keep your solar plant efficient, compliant, and future-ready.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              With Renfra Energy’s Solar O&amp;M expertise, your plant keeps
              delivering clean power and dependable returns year after year.
            </p>
            <a
              href="/contact"
              className="mt-7 inline-flex rounded-full bg-white px-7 py-3 text-sm font-bold text-[#193F3D] transition hover:-translate-y-0.5 hover:bg-[#eef9f2]"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

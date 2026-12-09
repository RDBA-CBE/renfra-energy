"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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

const omMetrics = [
  {
    takeover: false,
    label: "Total O&M",
    value: 497.95,
    decimals: 2,
    capacity: 572.634,
    capacityDecimals: 3,
    serviceModel: "Captive O&M (In-house O&M)",
    theme: {
      surface: "bg-emerald-50",
      border: "border-emerald-200/80",
      accent: "text-emerald-800",
      metric: "text-emerald-800",
      tag: "border-emerald-300 bg-emerald-100/80 text-emerald-800",
      orbit: "border-emerald-500/70",
      dot: "bg-emerald-500 shadow-[0_0_10px_3px_rgba(58,178,87,0.6)]",
    },
  },
  {
    takeover: true,
    label: "O&M Takeover",
    value: 16,
    decimals: 0,
    capacity: 20.7,
    capacityDecimals: 1,
    serviceModel: "Outsourced O&M · Third Party O&M",
    theme: {
      surface: "bg-sky-50",
      border: "border-sky-200/80",
      accent: "text-sky-800",
      metric: "text-sky-800",
      tag: "border-sky-300 bg-sky-100/80 text-sky-800",
      orbit: "border-sky-500/70",
      dot: "bg-sky-500 shadow-[0_0_10px_3px_rgba(50,154,205,0.6)]",
    },
  },
];

function OandMMetricIcon({ takeover, shouldReduceMotion }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ─────────────────────────────
        GREEN GEAR
        Fixed position
        Rotates only around itself
    ───────────────────────────── */}
      <g transform="translate(21 44)">
        <motion.g
          animate={{ rotate: 360 }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <g transform="scale(0.7)">
            {/* Gear teeth */}
            <path
              d="
            M-3 -18
            L3 -18
            L4 -14
            L8 -13
            L11 -16
            L16 -11
            L13 -8
            L15 -4
            L19 -3
            L19 3
            L15 4
            L13 8
            L16 11
            L11 16
            L8 13
            L4 15
            L3 19
            L-3 19
            L-4 15
            L-8 13
            L-11 16
            L-16 11
            L-13 8
            L-15 4
            L-19 3
            L-19 -3
            L-15 -4
            L-13 -8
            L-16 -11
            L-11 -16
            L-8 -13
            L-4 -14
            Z
          "
              fill="#3AB257"
            />

            {/* Gear body */}
            <circle cx="0" cy="0" r="11" fill="#3AB257" />

            {/* Gear hole */}
            <circle cx="0" cy="0" r="4" fill="white" />
          </g>
        </motion.g>
      </g>

      {/* ─────────────────────────────
        BLUE WRENCH
        Static
    ───────────────────────────── */}
     <g transform="translate(7 5)">

      <g transform="scale(0.9)">
        {/* Wrench body */}
        <path
          d="
          M11 9
          C7 13 7 20 11 24
          C15 28 21 28 25 24

          L49 48

          C51 50 54 50 56 48
          C58 46 58 43 56 41

          L32 17

          C35 12 34 7 30 4
          C26 1 20 2 16 5

          L22 11
          L17 16
          Z
        "
          fill="#1a4fa0"
        />

        {/* Wrench opening */}
        <path
          d="
          M16 5
          L22 11
          L17 16
          L11 10
          C12 8 14 6 16 5
          Z
        "
          fill="white"
        />

        {/* Green handle highlight */}
        <path
          d="M27 22 L49 44"
          stroke="#3AB257"
          strokeWidth="3"
          strokeLinecap="round"
        />

        </g>
      </g>

      {/* ─────────────────────────────
        GREEN SCREWDRIVER
        Static
    ───────────────────────────── */}
      <g transform="translate(5 2)">

      <g transform="scale(0.95)">
        {/* Handle */}
        <rect x="39" y="6" width="13" height="19" rx="5" fill="#1a4fa0" />

        {/* Green center */}
        <rect x="42" y="9" width="7" height="13" rx="3" fill="#3AB257" />

        {/* Shaft */}
        <path
          d="M45.5 25 V49"
          stroke="#1a4fa0"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Tip */}
        <path d="M43 49 L48 49 L45.5 57 Z" fill="#1a4fa0" />
        </g>
      </g>
    </svg>
  );
}

function OandMMetricArtwork({ takeover, theme }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white/70 sm:h-28 sm:w-28">
      <motion.div
        className={`absolute inset-0 rounded-full border-2 border-dashed ${theme.orbit}`}
        animate={shouldReduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0"
        animate={shouldReduceMotion ? {} : { rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <span className={`absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${theme.dot}`} />
      </motion.div>
      <div className="relative z-10 h-14 w-14 sm:h-16 sm:w-16">
        <OandMMetricIcon takeover={takeover} shouldReduceMotion={shouldReduceMotion} />
      </div>
    </div>
  );
}

function AnimatedCounter({ value, decimals }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    let animationFrame;
    let hasStarted = false;
    let observer;

    const startAnimation = () => {
      if (hasStarted) return;
      hasStarted = true;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(value);
        return;
      }

      const duration = 2000;
      let startTime;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Number((value * easedProgress).toFixed(decimals)));

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate);
        }
      };

      animationFrame = window.requestAnimationFrame(animate);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) startAnimation();
      }, { threshold: 0.35 });
      if (counterRef.current) observer.observe(counterRef.current);
    } else {
      startAnimation();
    }

    return () => {
      observer?.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [value, decimals]);

  return (
    <span ref={counterRef}>
      {count.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
}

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
          <div className="mb-16 grid gap-5 lg:grid-cols-2">
            {omMetrics.map(({ takeover, label, value, decimals, capacity, capacityDecimals, serviceModel, theme }) => (
              <article
                key={label}
                className={`group relative overflow-hidden rounded-3xl border ${theme.border} ${theme.surface} p-5 shadow-[0_8px_30px_-18px_rgba(41,62,82,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(41,62,82,0.32)] sm:p-8`}
              >
                <div className="relative z-10 flex min-h-44 items-center justify-between gap-3 sm:min-h-48 sm:gap-5">
                  <div className="min-w-0 flex-1">
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accent}`}>
                        {label}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:mt-6 sm:gap-x-3">
                      <p className={`text-3xl font-extrabold leading-none tracking-tight sm:text-4xl lg:text-5xl ${theme.metric}`}>
                        <AnimatedCounter value={value} decimals={decimals} />
                      </p>
                      <span className={`text-3xl font-bold sm:text-4xl lg:text-5xl ${theme.metric}`}>
                        MW
                      </span>
                    </div>
                    <p className="mt-2 text-lg font-bold text-gray-800">
                      (<AnimatedCounter value={capacity} decimals={capacityDecimals} /> MWp)
                    </p>

                    <span className={`mt-4 inline-flex max-w-full rounded-xl border px-3 py-1.5 text-[14px] font-semibold leading-snug ${theme.tag} sm:mt-5 sm:text-sm`}>
                      {serviceModel}
                    </span>
                  </div>

                  <OandMMetricArtwork takeover={takeover} theme={theme} />
                </div>
              </article>
            ))}
          </div>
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

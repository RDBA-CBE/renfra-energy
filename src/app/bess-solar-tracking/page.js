import Image from "next/image";
import InnerBannersol from "@/components/Inner-bannersol";

const imagePath = (filename) =>
  `/images/bress-solar/${encodeURIComponent(filename).replace(/%2F/g, "/")}`;

const solutions = [
  {
    id: "tracking",
    eyebrow: "Solar tracking system integrated with BESS",
    title: "Solar Tracking + BESS",
    image: "Solar Tracking System Integrated with BESS.jpg",
    description:
      "ReNfra offers solar tracking solutions integrated with Battery Energy Storage Systems to improve solar energy utilization. Tracking technology enables photovoltaic modules to follow the sun's movement, helping maximize generation throughout the day. Surplus energy can be stored and utilized based on demand and operational requirements.",
    features: [
      "Solar tracking technology for improved energy generation",
      "Battery storage for surplus solar energy",
      "Flexible energy discharge based on demand",
      "Improved renewable energy utilization",
      "Intelligent energy management and monitoring",
    ],
    capacityLabel: "Project capacity",
    capacity: "3 MWp",
  },
  {
    id: "fixed-tilt",
    eyebrow: "Fixed-tilt solar system integrated with BESS",
    title: "Fixed-Tilt Solar + BESS",
    image: "Fixed-Tilt Solar System Integrated with BESS.jpg",
    description:
      "ReNfra provides fixed-tilt solar power solutions integrated with Battery Energy Storage Systems, combining conventional solar infrastructure with advanced energy storage. Solar energy generated during peak periods can be stored and strategically used when solar generation is lower or energy demand is higher.",
    features: [
      "Fixed-tilt solar PV installation",
      "Integrated Battery Energy Storage System",
      "Efficient solar energy storage and utilization",
      "Support for peak demand management",
      "Flexible and scalable renewable energy supply",
    ],
    capacityLabel: "Ongoing projects",
    capacity: "5 MW",
  },
  {
    id: "pipeline",
    eyebrow: "Upcoming utility-scale solar projects with BESS",
    title: "Utility-Scale Solar + BESS",
    image: "Upcoming Utility-Scale Solar Projects with BESS.jpg",
    description:
      "As part of our renewable energy expansion strategy, ReNfra is developing a pipeline of large-scale solar projects integrated with Battery Energy Storage Systems. These projects are intended to strengthen renewable integration through scalable storage, advanced energy management, and efficient power utilization.",
    features: [
      "Utility-scale solar PV and BESS integration",
      "Large-capacity battery storage infrastructure",
      "Energy scheduling and load management",
      "Renewable energy optimization",
      "Grid integration and power management",
    ],
    capacityLabel: "Development pipeline",
    capacity: "50 MW",
  },
];

const benefits = [
  ["Energy storage", "Stores surplus solar generation for later use"],
  ["Peak load management", "Supports energy requirements during peak demand"],
  ["Energy optimization", "Improves utilization of generated renewable energy"],
  ["Grid support", "Supports grid integration and energy management"],
  ["Power flexibility", "Enables more flexible energy scheduling"],
  ["Renewable integration", "Helps accommodate variable solar generation"],
];

const portfolio = [
  {
    capacity: "3 MWp",
    title: "Solar Tracking + BESS",
    status: "Project capacity",
    image: "3MW.jpg",
  },
  {
    capacity: "5 MW",
    title: "Fixed-Tilt + BESS",
    status: "Ongoing",
    image: "5 MW.jpg",
  },
  {
    capacity: "50 MW",
    title: "Solar + BESS",
    status: "Pipeline",
    image: "58 MW.jpg",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
        <span className="h-0.5 w-8 bg-emerald-600" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight text-[#1A2C3B] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

export default function BessSolarTrackingPage() {
  return (
    <main className="bg-white text-[#1A2C3B]">
      <InnerBannersol
        title="BESS Solar Tracking"
        bgImage={imagePath("RENEWABLE-ENERGY-SOLUTIONS.jpg")}
      />

      <section className="mx-auto grid max-w-[85rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-20 2xl:max-w-[90rem]">
        <SectionHeading
          eyebrow="Overview"
          title="Power generation and storage, working together"
        />
        <div className="space-y-4 text-base leading-8 text-slate-600">
          <p>
            At <strong className="text-[#1A2C3B]">ReNfra Energy India Limited</strong>,
            we are advancing renewable energy solutions through the integration
            of solar photovoltaic (PV) systems with Battery Energy Storage
            Systems (BESS).
          </p>
          <p>
            Our integrated approach combines solar power generation with
            advanced energy storage technology, enabling efficient energy
            management, improved power utilization, and greater flexibility in
            renewable energy delivery.
          </p>
          <p>
            By incorporating both solar tracking systems and fixed-tilt solar
            configurations with BESS, we aim to address the evolving energy
            requirements of industries, commercial establishments, and
            utility-scale power projects.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f8f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="Our integrated solar & BESS solutions"
            title="Designed around how energy is generated and used"
            description="Solar generation paired with storage can help improve renewable energy utilization and provide greater flexibility in when power is used."
          />
          <div className="mt-10 space-y-8">
            {solutions.map((solution, index) => (
              <article
                key={solution.id}
                id={solution.id}
                className={`grid overflow-hidden rounded-3xl bg-white shadow-sm lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[280px] overflow-hidden lg:min-h-[400px]">
                  <Image
                    src={imagePath(solution.image)}
                    alt={solution.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                    {solution.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    {solution.title}
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600">
                    {solution.description}
                  </p>
                  <h4 className="mt-6 font-bold">Key features</h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {solution.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-2 text-sm leading-6 text-slate-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex items-end justify-between border-t border-slate-100 pt-5">
                    <span className="text-sm text-slate-500">
                      {solution.capacityLabel}
                    </span>
                    <strong className="text-2xl font-extrabold text-emerald-700">
                      {solution.capacity}
                    </strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="portfolio"
        className="mx-auto max-w-[85rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:max-w-[90rem]"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our project portfolio"
            title="Solar + BESS project portfolio"
            description="A combined portfolio across project, ongoing, and pipeline stages."
          />
          <div className="rounded-2xl bg-[#153849] px-7 py-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
              Total portfolio capacity
            </p>
            <p className="mt-1 text-4xl font-extrabold">58 MW</p>
          </div>
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {portfolio.map((item) => (
            <article
              key={item.capacity}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
            >
              <div className="relative h-52">
                <Image
                  src={imagePath(item.image)}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-3xl font-extrabold text-emerald-700">
                  {item.capacity}
                </p>
                <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.status}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-500">
          The 58 MW figure is combined solar project capacity across project,
          ongoing, and pipeline stages. It is not BESS battery discharge
          capacity.
        </p>
      </section>

      <section className="bg-[#f4f8f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="Benefits of solar + BESS"
            title="More flexibility from every unit of clean energy"
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([feature, advantage], index) => (
              <div
                key={feature}
                className="rounded-2xl border border-slate-100 bg-white p-6"
              >
                <span className="text-sm font-bold text-emerald-700">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-extrabold">{feature}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {advantage}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[85rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-20 2xl:max-w-[90rem]">
        <div>
          <SectionHeading
            eyebrow="ReNfra's commitment"
            title="Building an intelligent, integrated energy ecosystem"
          />
          <div className="mt-5 space-y-4 leading-7 text-slate-600">
            <p>
              At ReNfra Energy India Limited, we believe the future of renewable
              energy lies not only in generating clean electricity but also in
              storing, managing, and utilizing it intelligently.
            </p>
            <p>
              Through the integration of solar tracking technology, fixed-tilt
              solar systems, and Battery Energy Storage Systems, we are
              strengthening our capabilities in delivering next-generation
              renewable energy infrastructure.
            </p>
            <p>
              Our objective is to contribute towards a more flexible, efficient,
              and sustainable energy ecosystem through innovative solar and
              energy storage solutions.
            </p>
          </div>
        </div>
        <div className="relative h-[320px] overflow-hidden rounded-3xl lg:h-[420px]">
          <Image
            src={imagePath("tracking-2.jpg")}
            alt="Solar PV infrastructure supporting integrated energy storage"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

    </main>
  );
}

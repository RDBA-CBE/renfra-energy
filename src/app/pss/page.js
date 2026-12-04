import Image from "next/image";
import InnerBannersol from "@/components/Inner-bannersol";

const imagePath = (filename) => `/images/pss/${filename}`;

const capabilities = [
  {
    title: "110/33kV Substations",
    description: "Development and commissioning of high-voltage substations for renewable energy evacuation.",
  },
  {
    title: "110kV Transmission Lines",
    description: "Engineering and execution of transmission corridors connecting project substations to grid infrastructure.",
  },
  {
    title: "33kV Evacuation Networks",
    description: "Development of dedicated 33kV line infrastructure for solar and wind power connectivity.",
  },
  {
    title: "Power Transformer Installation",
    description: "Installation and integration of power transformers, including augmentation of existing grid substations.",
  },
];

const projects = [
  {
    title: "Kombukaranatham PSS",
    image: "kombukaranatham-pss.png",
    capacity: "50 MW",
    source: "Solar power",
    commissionDate: "13 June 2025",
    transmission: "1.069 km",
    connection: "110/33kV ReNfra PSS connected to the TANGEDCO 110/33-11kV Kombukaranatham Substation.",
    lines: [
      ["DCOH Panther", "8 km"],
      ["SCOH Panther", "0.5 km"],
      ["SCOH Dog", "3 km"],
    ],
  },
  {
    title: "Srimoolakarai PSS",
    image: "srimoolakarai-pss.png",
    capacity: "50 MW",
    source: "Solar power",
    commissionDate: "2 May 2026",
    transmission: "0.121 km",
    connection: "110/33kV ReNfra PSS connected to the TANGEDCO 110/33-11kV Srimoolakarai Substation.",
    lines: [
      ["DCOH Panther", "6.923 km"],
      ["SCOH Panther", "0.5 km"],
      ["SCOH Dog", "2 km"],
      ["DCOH Dog", "0.2 km"],
    ],
  },
  {
    title: "Vijayapuri PSS",
    image: "vijayapuri-pss.png",
    capacity: "50 MW",
    source: "Solar power",
    commissionDate: "2 December 2026",
    transmission: "1.262 km",
    connection: "110/33kV ReNfra PSS connected to the TANGEDCO 110/33-11kV Vijayapuri Substation.",
    lines: [
      ["DCOH Panther", "8.5 km"],
      ["SCOH Panther", "2 km"],
      ["SCOH Dog", "4 km"],
    ],
  },
];

const executionAreas = [
  ["Monsoon and weather conditions", "Sequencing site activities and managing resources around seasonal rainfall and changing weather."],
  ["Accelerated project execution", "Coordinating parallel work fronts and closely tracking milestones to meet demanding project schedules."],
  ["Transmission-line coordination", "Managing line-related activities, including route execution, conductor work and connectivity coordination, subject to project scope."],
  ["Material and resource mobilisation", "Coordinating equipment, materials, transport and skilled manpower to support continuity of construction."],
  ["Testing, inspection and grid integration", "Planning testing and commissioning activities and coordinating with relevant grid stakeholders."],
  ["Safety and quality", "Maintaining focus on safe work practices, workmanship and applicable technical requirements throughout execution."],
];

const process = [
  ["Planning and feasibility", "Site assessment, project requirements review and grid-connectivity planning."],
  ["Engineering and design", "Electrical engineering, transmission-line routing and substation design coordination."],
  ["Procurement and construction", "Material mobilisation, civil works, equipment installation and transmission-line execution."],
  ["Testing and commissioning", "Inspection coordination, electrical testing, protection checks and grid-connectivity activities."],
  ["Operation and maintenance support", "Technical support and maintenance services, where included in the agreed project scope."],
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

export default function PSSPage() {
  return (
    <main className="bg-white text-[#1A2C3B]">
      <InnerBannersol
        title="PSS"
        bgImage={imagePath("substation-transmission.jpg")}
      />

      <section className="mx-auto grid max-w-[85rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-20 2xl:max-w-[90rem]">
        <SectionHeading
          eyebrow="RENFRA ENERGY | POWER INFRASTRUCTURE"
          title="Engineering reliable power evacuation infrastructure"
        />
        <div className="space-y-4 text-base leading-8 text-slate-600">
          <h3 className="text-2xl font-extrabold leading-tight text-[#1A2C3B]">
            Powering Renewable Energy with Reliable Grid Connectivity
          </h3>
          <p>
            ReNfra Energy delivers power substation and transmission infrastructure solutions that support the reliable evacuation of renewable energy from solar and wind power projects to the grid. Our capabilities cover substation development, high-voltage transmission lines, power transformer installation, switchyard infrastructure and grid connectivity.
          </p>
          <p>
            From project planning and engineering to procurement, construction, testing and commissioning, we work to develop safe, efficient and scalable power evacuation systems tailored to project needs. Our experience across 110kV substations, 33kV networks, transmission-line infrastructure and transformer augmentation supports renewable energy projects through critical grid-connection stages.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f8f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="Our Infrastructure Capabilities"
            title="Reliable infrastructure for power evacuation"
            description="Engineering and execution capabilities from substation development through line connectivity and commissioning."
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-sm font-bold text-emerald-700">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[85rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:max-w-[90rem]">
        <SectionHeading
          eyebrow="Our Signature Projects"
          title="Substation and transmission projects delivered at scale"
          description="Kombukaranatham, Srimoolakarai and Vijayapuri are signature projects in ReNfra’s power infrastructure portfolio. These projects demonstrate our ability to mobilise teams, coordinate multiple work fronts and deliver critical substation and associated transmission infrastructure within an accelerated three-month execution period, as stated in the project brief."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <div className="relative h-52">
                <Image
                  src={imagePath(project.image)}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-extrabold">{project.title}</h3>
                <p className="mt-2 text-sm font-bold text-emerald-700">{project.capacity} | {project.source}</p>
                <p className="mt-1 text-sm text-slate-500">Commissioning date: {project.commissionDate}</p>
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  <strong className="text-[#1A2C3B]">110kV transmission-line length:</strong> {project.transmission}.
                  <br />{project.connection}
                </p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold">33kV line details</p>
                  <dl className="mt-3 space-y-2">
                    {project.lines.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 text-sm">
                        <dt className="text-slate-500">{label}</dt>
                        <dd className="font-bold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#153849] text-white">
        <div className="mx-auto grid max-w-[85rem] gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1fr_0.9fr] md:items-center lg:px-8 lg:py-16 2xl:max-w-[90rem]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#86d6a1]">Our Wider Power Infrastructure Portfolio</p>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">324.5 MW of combined awarded capacity</h2>
          </div>
          <p className="text-sm leading-7 text-white/80">
            In addition to the three signature projects, ReNfra’s portfolio includes renewable-energy substations and transformer augmentation works at Peruvalapur, Kunjalam and Malaikovilur. The six projects represent a combined TNEB-awarded capacity of 324.5 MW. This is the sum of the awarded loads shown above and should not be interpreted as the total connected or commissioned capacity. Connected-load information was not supplied for four projects.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f8f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 2xl:max-w-[90rem]">
          <SectionHeading
            eyebrow="Engineering Excellence Under Challenging Conditions"
            title="Disciplined execution across demanding site conditions"
            description="Power infrastructure construction demands careful planning, disciplined site management and the ability to respond to changing field conditions. During the execution of our signature projects, our teams worked through seasonal rainfall and other weather-related constraints while coordinating civil, electrical and transmission-line activities."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {executionAreas.map(([feature, advantage], index) => (
              <div key={feature} className="rounded-2xl border border-slate-100 bg-white p-6">
                <span className="text-sm font-bold text-emerald-700">0{index + 1}</span>
                <h3 className="mt-3 font-extrabold">{feature}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[85rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-20 2xl:max-w-[90rem]">
        <div>
          <SectionHeading
            eyebrow="Our End-to-End Execution Approach"
            title="Coordinated delivery from planning to support"
          />
          <ol className="mt-7 space-y-4">
            {process.map(([title, description], index) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-sm font-extrabold text-emerald-700">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative h-[320px] overflow-hidden rounded-3xl lg:h-[420px]">
          <Image
            src={imagePath("renewable-grid.jpg")}
            alt="Renewable power infrastructure connected to the grid"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[85rem] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20 2xl:max-w-[90rem]">
        <div className="overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#153849,#1d5a68)] px-6 py-12 text-center text-white sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#86d6a1]">Power Substation &amp; Transmission Infrastructure</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl">
            Building the Infrastructure That Powers Renewable Growth
          </h2>
          <p className="mx-auto mt-5 max-w-4xl text-sm leading-7 text-white/80 sm:text-base">
            At ReNfra Energy, we recognise that renewable energy generation depends on dependable infrastructure to connect power projects to the grid. By bringing renewable-energy development together with substation and power-evacuation capabilities, we aim to support a more coordinated project-delivery model—from generation infrastructure to grid connectivity.
          </p>
        </div>
      </section>
    </main>
  );
}

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Factory,
  HardHat,
  Home,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES_INSPECTION_IMAGE_PATH } from '../data/defaultData';
import type { PageRoute, SiteConfig } from '../types';
import { RevealBlock, RevealImageFrame } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ServicesViewProps {
  siteConfig: SiteConfig;
  onNavigate: (page: PageRoute) => void;
  onInquireSector: (sector: string) => void;
}

const SERVICE_DISCIPLINES = [
  {
    code: '01',
    sector: 'Commercial Building',
    title: '01. Commercial Towers & Corporate Offices',
    icon: Building2,
    deliverables: [
      'Deep pile & raft foundation engineering',
      'Reinforced concrete & post-tensioned slabs',
      'Unitized curtain-wall & acoustic glazing',
      'Full MEP, BMS & fire suppression systems',
    ],
    summary:
      'Grade-A office complexes, retail plazas, banking halls, and mixed-use commercial centers built for structural longevity and operational efficiency.',
  },
  {
    code: '02',
    sector: 'Residential Building',
    title: '02. Custom Residential Duplexes & Villas',
    icon: Home,
    deliverables: [
      'Classical & modern two-story duplex construction',
      'Reinforced beam/column frames & damp-proofing',
      'Hardwood hipped roofs & stone-coated tiling',
      'Turnkey interior masonry, plastering & finishing',
    ],
    summary:
      'Private family residences, executive bungalows, and multi-unit luxury apartment buildings crafted with precision formwork and clean architectural finishes.',
  },
  {
    code: '03',
    sector: 'Residential Estate',
    title: '03. Master-Planned Gated Estates',
    icon: ShieldCheck,
    deliverables: [
      'Estate road networks & interlocking paving',
      'Underground stormwater drainage & culverts',
      'Perimeter security walls & gatehouse structures',
      'Water treatment & solar micro-grid civils',
    ],
    summary:
      'Multi-hectare residential developments combining repetitive housing quality control with complete civil utility infrastructure.',
  },
  {
    code: '04',
    sector: 'Civil Infrastructure',
    title: '04. Bridges, Roads & Heavy Civil Works',
    icon: Compass,
    deliverables: [
      'Prestressed concrete viaducts & flyovers',
      'Arterial highways & rigid concrete pavements',
      'Retaining walls & flood-resilient embankment grading',
      'Geotechnical borehole & dewatering operations',
    ],
    summary:
      'High-load transport corridors, drainage structures, and municipal civil works executed under strict Nigerian and Eurocode structural tolerances.',
  },
  {
    code: '05',
    sector: 'Industrial & Logistics',
    title: '05. Industrial Warehouses & Steel Portal Halls',
    icon: Factory,
    deliverables: [
      'Wide-span red-oxide I-beam steel fabrication',
      'Heavy-axle reinforced concrete industrial floor slabs',
      'Insulated roof cladding & crane runway beams',
      'Loading bays, fuel bunds & freight aprons',
    ],
    summary:
      'Clear-span manufacturing plants, cold-chain facilities, and port logistics terminals engineered for rapid erection and heavy equipment loads.',
  },
  {
    code: '06',
    sector: 'Institutional / Renovation',
    title: '06. Institutional Campuses & Structural Retrofits',
    icon: Landmark,
    deliverables: [
      'Schools, specialist hospitals & civic auditoriums',
      'Structural integrity audits & core testing',
      'Column jacketing, roof replacement & facade upgrades',
      'Turnkey compliance & facility commissioning',
    ],
    summary:
      'Purpose-built public and private institutional facilities alongside engineering-led rehabilitation of aging structures.',
  },
];

const DELIVERY_PROCESS = [
  {
    step: 'Stage 01',
    title: 'Site Inspection, Soil Test & BOQ',
    detail:
      'We evaluate plot topography, coordinate borehole soil tests, review architectural/structural drawings, and issue a line-by-line Naira (₦) Bill of Quantities.',
  },
  {
    step: 'Stage 02',
    title: 'Structural Engineering & Approvals',
    detail:
      'COREN-certified structural engineers finalize bar-bending schedules, foundation designs, and technical packs for LASBCA / state building permit clearance.',
  },
  {
    step: 'Stage 03',
    title: 'Disciplined Site Execution & QA Lab',
    detail:
      'Daily supervisor sign-offs cover concrete slump tests, 7/28-day compressive cube crushing, rebar mill certs, and photographic/video progress milestones.',
  },
  {
    step: 'Stage 04',
    title: 'Commissioning & Handover Warranty',
    detail:
      'Following pressure, electrical megger, and snagging inspections, we deliver as-built drawings, operations manuals, and post-handover maintenance support.',
  },
];

export default function ServicesView({
  siteConfig,
  onNavigate,
  onInquireSector,
}: ServicesViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Services Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82]">
            Engineering &amp; Contracting Services
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E] leading-tight text-balance">
            End-to-End Civil Engineering &amp; Building Construction
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            From borehole foundation investigations and structural steel erection to luxury residential estates and Grade-A corporate towers, {siteConfig.companyName} delivers turnkey construction across Nigeria with verifiable material traceability.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] text-[#08295E] text-sm font-bold btn-reactive cursor-pointer"
            >
              Request BOQ &amp; Site Inspection
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#08295E] hover:bg-[#0F172A] hover:text-[#F5B400] text-white text-sm font-semibold btn-reactive cursor-pointer"
            >
              View Site Photos &amp; Videos
            </button>
          </div>
        </div>

        <RevealImageFrame className="lg:col-span-6 rounded-2xl border border-slate-200 min-h-[300px] bg-[#061E46] group">
          <SafeImage
            src={SERVICES_INSPECTION_IMAGE_PATH}
            alt="Engineers and construction crew inspecting reinforced concrete slab and deck formwork on site"
            className="w-full h-full object-cover ambient-ken-burns transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </RevealImageFrame>
      </section>

      {/* 6 Construction Disciplines Grid */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
              Core Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
              Six Specialized Construction Divisions
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Select any service division to open a pre-configured project brief with our estimation engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICE_DISCIPLINES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <RevealBlock key={service.code} delay={Math.min(idx * 0.05, 0.25)} className="h-full">
                <article className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-5 card-reactive h-full">
                  <div className="space-y-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#08295E] text-[#F5B400] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#08295E] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                    <ul className="space-y-2 pt-2 border-t border-slate-100">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquireSector(service.sector)}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-[#0F172A] text-[#08295E] hover:text-[#F5B400] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Request Estimate for {service.sector}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* 4-Stage Engineering Process */}
      <section className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Project Delivery Methodology
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
            How Every Build Moves From Concept to Handover
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DELIVERY_PROCESS.map((stage) => (
            <div
              key={stage.step}
              className="rounded-xl border border-slate-200 p-5 space-y-2.5 bg-slate-50/70"
            >
              <p className="text-xs font-mono font-semibold text-[#0C3B82]">{stage.step}</p>
              <h3 className="font-display text-base font-bold text-[#08295E]">{stage.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{stage.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quality & Safety Governance Banner */}
      <section
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--lx', `${e.clientX - rect.left}px`);
          e.currentTarget.style.setProperty('--ly', `${e.clientY - rect.top}px`);
        }}
        className="bg-[#08295E] text-white rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center dark-card-reactive"
      >
        <div className="lg:col-span-8 space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5B400]">
            <ClipboardCheck className="w-4 h-4" />
            ISO 9001 Quality Assurance &amp; COREN Accountability
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Need a Bill of Quantities or Structural Feasibility Review?
          </h2>
          <p className="text-sm text-slate-200 max-w-2xl leading-relaxed">
            Our Principal Quantity Surveyor and Civil Engineering directors prepare transparent contract budgets in Naira (₦) tailored to your drawings and site soil profile.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3 relative z-10">
          <button
            type="button"
            onClick={() => onNavigate('faq')}
            className="px-5 py-3 rounded-xl border border-white/25 text-white hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#F5B400] text-sm font-semibold btn-reactive cursor-pointer"
          >
            Read Project FAQs
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] text-[#08295E] text-sm font-bold btn-reactive cursor-pointer"
          >
            <HardHat className="w-4 h-4" />
            Start Brief
          </button>
        </div>
      </section>
    </div>
  );
}

import { Award, Building2, Compass, HardHat, Mail, Phone, ShieldCheck } from 'lucide-react';
import { HERO_ENGINEER_BANNER_PATH, HERO_IMAGE_PATH } from '../data/defaultData';
import type { PageRoute, SiteConfig, TeamMember, TestimonialItem } from '../types';
import { AnimatedMetricValue, RevealBlock, RevealImageFrame } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface AboutViewProps {
  siteConfig: SiteConfig;
  teamMembers: TeamMember[];
  testimonials: TestimonialItem[];
  onNavigate: (page: PageRoute) => void;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Engr\.|QS|Dr\.|Arc\.)\s+/i, '')
    .trim()
    .split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function AboutView({
  siteConfig,
  teamMembers,
  testimonials,
  onNavigate,
}: AboutViewProps) {
  const ceo =
    teamMembers.find((m) => m.tier === 'ceo') ?? teamMembers[0] ?? null;
  const staff = teamMembers.filter((m) => !ceo || m.id !== ceo.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header + About Us Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82]">
            About Us · {siteConfig.rcNumber}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#08295E] leading-tight text-balance">
            <span className="block">SOLID AND STRONG&apos;S</span>
            <span className="block text-base sm:text-xl font-semibold tracking-wide text-[#0C3B82] mt-1">
              Construction Company Limited
            </span>
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {siteConfig.aboutSummary}
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-white rounded-xl border border-slate-200 p-4 card-reactive">
              <p className="font-display text-2xl font-extrabold text-[#08295E] tabular-nums">
                <AnimatedMetricValue value={siteConfig.yearsExperience} suffix="+ Years" />
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Field &amp; Structural Delivery</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4 card-reactive">
              <p className="font-display text-2xl font-extrabold text-[#0C3B82] tabular-nums">
                <AnimatedMetricValue value={siteConfig.projectsDelivered} suffix="+ Builds" />
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Commercial &amp; Civil Assets</p>
            </div>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="px-5 py-3 rounded-lg bg-[#08295E] hover:bg-[#0F172A] hover:text-[#F5B400] text-white text-sm font-semibold btn-reactive cursor-pointer"
            >
              Our Engineering Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-[#0F172A] hover:border-[#0F172A] hover:text-[#F5B400] text-[#08295E] text-sm font-semibold btn-reactive cursor-pointer"
            >
              Photo &amp; Video Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#0F172A] text-[#08295E] text-sm font-bold btn-reactive cursor-pointer"
            >
              Discuss a New Build
            </button>
          </div>
        </div>

        <RevealImageFrame className="lg:col-span-6 rounded-2xl border border-slate-200 min-h-[300px] bg-[#061E46] group">
          <SafeImage
            src={HERO_IMAGE_PATH}
            alt={siteConfig.companyName}
            className="w-full h-full object-cover ambient-ken-burns transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </RevealImageFrame>
      </section>

      {/* Company Heritage & Milestones */}
      <section className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Our Story Since 2008
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
            18+ Years of Verified Structural Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              year: '2008',
              heading: 'Company Incorporation',
              text: 'Established by Engr. Chukwuemeka Nwosu to bring transparent BOQ pricing and strict geotechnical discipline to Lagos commercial and residential builds.',
            },
            {
              year: '2014',
              heading: 'Heavy Civil & Steel Division',
              text: 'Expanded operations to Rivers and Delta States with dedicated crane rigging crews, wide-span steel fabrication, and highway drainage works.',
            },
            {
              year: '2020',
              heading: 'ISO 9001 & Concrete QA Lab',
              text: 'Instituted internal slump, 7/28-day concrete cube compressive testing, and digital rebar mill traceability across every active corridor.',
            },
            {
              year: '2026',
              heading: 'Multi-Region Landmark Delivery',
              text: `Surpassed ${siteConfig.projectsDelivered}+ delivered commercial towers, gated estates, and civil infrastructure contracts with a ${siteConfig.safetyCompliance} HSE record.`,
            },
          ].map((milestone) => (
            <div
              key={milestone.year}
              className="rounded-xl border border-slate-200 p-5 bg-slate-50/70 space-y-2"
            >
              <p className="font-display text-xl font-extrabold text-[#0C3B82] tabular-nums">
                {milestone.year}
              </p>
              <h3 className="font-display text-base font-bold text-[#08295E]">
                {milestone.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{milestone.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Leadership & Staff Directory */}
      {teamMembers.length > 0 && (
        <section className="space-y-10" id="leadership">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
              Leadership &amp; Technical Staff
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
              Executive Direction &amp; Engineering Team
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Every project is led by COREN-registered civil engineers, builders, quantity surveyors, and safety auditors accountable from foundation works through handover.
            </p>
          </div>

          {/* CEO Spotlight */}
          {ceo && (
            <RevealBlock>
              <article className="group bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch card-reactive">
                <RevealImageFrame className="lg:col-span-5 bg-[#061E46] min-h-[280px] lg:min-h-[340px]">
                  <SafeImage
                    src={ceo.imageUrl || HERO_ENGINEER_BANNER_PATH}
                    alt={`${ceo.fullName} — ${ceo.role}`}
                    fallbackTitle={ceo.fullName}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                      (ceo.imageUrl || HERO_ENGINEER_BANNER_PATH).includes('hero_engineer_landmark')
                        ? 'object-[78%_15%]'
                        : 'object-top'
                    }`}
                  />
                </RevealImageFrame>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0C3B82]">
                    {ceo.department} · {ceo.yearsExperience} Years Experience
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
                    {ceo.fullName}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-slate-700">{ceo.role}</p>
                  {ceo.qualifications && (
                    <p className="text-xs font-mono text-slate-500">{ceo.qualifications}</p>
                  )}
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{ceo.bio}</p>

                {(ceo.phone || ceo.email) && (
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-5 text-sm">
                    {ceo.phone && (
                      <a
                        href={`tel:${ceo.phone.replace(/[^\d+]/g, '')}`}
                        className="inline-flex items-center gap-2 font-semibold text-[#08295E] hover:text-[#0C3B82] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#0C3B82]" />
                        {ceo.phone}
                      </a>
                    )}
                    {ceo.email && (
                      <a
                        href={`mailto:${ceo.email}`}
                        className="inline-flex items-center gap-2 font-medium text-slate-600 hover:text-[#0C3B82] transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#0C3B82]" />
                        {ceo.email}
                      </a>
                    )}
                  </div>
                )}
              </div>
              </article>
            </RevealBlock>
          )}

          {/* Other Management & Engineering Staff */}
          {staff.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {staff.map((member) => (
                <article
                  key={member.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4 card-reactive"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3.5">
                      {member.imageUrl ? (
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                          <SafeImage
                            src={member.imageUrl}
                            alt={member.fullName}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-12 h-12 rounded-xl bg-[#08295E] text-[#F5B400] font-display font-bold text-sm flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          {getInitials(member.fullName)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-[#08295E] leading-snug">
                          {member.fullName}
                        </h3>
                        <p className="text-xs font-semibold text-[#0C3B82] mt-0.5">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500">
                      <span>{member.department}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="tabular-nums">{member.yearsExperience} yrs experience</span>
                    </div>

                    {member.qualifications && (
                      <p className="text-xs font-mono text-slate-600">{member.qualifications}</p>
                    )}

                    <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  </div>

                  {(member.email || member.phone) && (
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="hover:text-[#0C3B82] font-medium truncate transition-colors"
                        >
                          {member.email}
                        </a>
                      )}
                      {member.phone && (
                        <a
                          href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}
                          className="hover:text-[#0C3B82] tabular-nums transition-colors"
                        >
                          {member.phone}
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-7">
        <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-3 card-reactive">
          <div className="w-11 h-11 rounded-xl bg-[#08295E] text-[#F5B400] flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#08295E]">Our Mission</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {siteConfig.mission}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-3 card-reactive">
          <div className="w-11 h-11 rounded-xl bg-[#0C3B82] text-[#F5B400] flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-[#08295E]">Our Vision</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {siteConfig.vision}
          </p>
        </div>
      </section>

      {/* Core Engineering Disciplines */}
      <section className="space-y-8">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Capabilities &amp; Standards
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
            Core Construction Disciplines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Building2,
              title: '01. Commercial & Corporate Structures',
              desc: 'High-rise office towers, institutional headquarters, reinforced concrete frames, post-tensioned slabs, and unitized glazing facades.',
            },
            {
              icon: HardHat,
              title: '02. Civil & Heavy Infrastructure',
              desc: 'Elevated viaducts, arterial highways, stormwater box culverts, deep bored piling, and heavy industrial concrete aprons.',
            },
            {
              icon: ShieldCheck,
              title: '03. Residential Estates & HSE QA',
              desc: 'Master-planned housing estates with underground utilities, materials lab compressive testing, and ISO-aligned safety governance.',
            },
          ].map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 card-reactive"
              >
                <Icon className="w-6 h-6 text-[#0C3B82]" />
                <h3 className="font-display text-lg font-bold text-[#08295E]">{cap.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Headquarters & Credentials Bar */}
      <section
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--lx', `${e.clientX - rect.left}px`);
          e.currentTarget.style.setProperty('--ly', `${e.clientY - rect.top}px`);
        }}
        className="bg-[#08295E] text-white rounded-2xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6 dark-card-reactive"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#F5B400]">Corporate Headquarters</p>
          <p className="text-sm text-slate-100">{siteConfig.hqAddress}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#F5B400]">Registration &amp; Compliance</p>
          <p className="text-sm text-slate-100">
            {siteConfig.rcNumber} · Safety: {siteConfig.safetyCompliance}
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#F5B400]">Direct Desk</p>
          <p className="text-sm text-slate-100 tabular-nums">
            <a
              href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
              className="hover:text-[#F5B400] transition-colors"
            >
              {siteConfig.phone}
            </a>{' '}
            ·{' '}
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-[#F5B400] transition-colors"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#08295E]">Client References</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4 card-reactive"
              >
                <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="pt-4 border-t border-slate-100">
                  <p className="text-sm font-bold text-[#08295E]">{t.clientName}</p>
                  <p className="text-xs text-slate-500">{t.roleOrCompany}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Factory,
  HardHat,
  Home,
  Landmark,
  Layers,
  MapPin,
  PhoneCall,
  PlusCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  COMMERCIAL_IMAGE_PATH,
  HERO_ENGINEER_BANNER_PATH,
  PORTFOLIO_COMMERCIAL_SCAFFOLD,
  PORTFOLIO_DUPLEX_GATED,
  RESIDENTIAL_IMAGE_PATH,
} from '../data/defaultData';
import type {
  GalleryItem,
  PageRoute,
  PostItem,
  ProjectItem,
  SiteConfig,
  TeamMember,
  TestimonialItem,
} from '../types';
import { GalleryShowcaseSection } from './GalleryView';
import {
  AnimatedMetricValue,
  AnimatedProgressBar,
  ARCHITECTURAL_EASE,
  RevealBlock,
  RevealImageFrame,
} from './MotionPrimitives';
import { SafeImage } from './SafeImage';
import { SiteMapSection } from './SiteMapSection';

interface HomeViewProps {
  siteConfig: SiteConfig;
  projects: ProjectItem[];
  posts: PostItem[];
  testimonials: TestimonialItem[];
  teamMembers: TeamMember[];
  galleryItems: GalleryItem[];
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onLocateOnMap: (project: ProjectItem) => void;
  onSearchProjects: (query: string, status: 'all' | 'concluded' | 'ongoing') => void;
  onInquireSector: (sector: string) => void;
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

export function HomeView({
  siteConfig,
  projects,
  posts,
  testimonials,
  teamMembers,
  galleryItems,
  onNavigate,
  onSelectProject,
  onLocateOnMap,
  onSearchProjects,
  onInquireSector,
}: HomeViewProps) {
  const [heroTab, setHeroTab] = useState<'all' | 'concluded' | 'ongoing' | 'map'>('all');
  const [searchInput, setSearchInput] = useState('');
  const [showcaseFilter, setShowcaseFilter] = useState<'all' | 'concluded' | 'ongoing'>('all');

  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const heroParallaxX = useSpring(rawParallaxX, { stiffness: 75, damping: 22 });
  const heroParallaxY = useSpring(rawParallaxY, { stiffness: 75, damping: 22 });

  const handleDarkSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--lx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--ly', `${e.clientY - rect.top}px`);
  };

  const handleHeroPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    handleDarkSpotlightMove(e);
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawParallaxX.set(-nx * 16);
    rawParallaxY.set(-ny * 10);
  };

  const handleHeroPointerLeave = () => {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroTab === 'map') {
      onNavigate('map');
      return;
    }
    onSearchProjects(searchInput, heroTab);
  };

  const concludedCount = projects.filter((p) => p.status === 'concluded').length;
  const ongoingCount = projects.filter((p) => p.status === 'ongoing').length;

  const filteredProjects = projects
    .filter((p) => (showcaseFilter === 'all' ? true : p.status === showcaseFilter))
    .slice(0, 6);

  const ceo = teamMembers.find((m) => m.tier === 'ceo') ?? teamMembers[0] ?? null;
  const staffPreview = teamMembers.filter((m) => !ceo || m.id !== ceo.id).slice(0, 4);

  const sectorTiles = [
    {
      name: 'Commercial Building',
      desc: 'Corporate offices, retail plazas, and mixed-use towers.',
      icon: Building2,
    },
    {
      name: 'Residential Building',
      desc: 'Private duplexes, bungalows, and luxury multi-unit flats.',
      icon: Home,
    },
    {
      name: 'Residential Estate',
      desc: 'Gated housing communities with full civil road & utility networks.',
      icon: ShieldCheck,
    },
    {
      name: 'Civil Infrastructure',
      desc: 'Bridges, highways, concrete drainage, and heavy foundations.',
      icon: Compass,
    },
    {
      name: 'Industrial & Logistics',
      desc: 'Wide-span steel warehouses, workshops, and industrial aprons.',
      icon: Factory,
    },
    {
      name: 'Institutional / Renovation',
      desc: 'Schools, medical clinics, civic halls, and structural retrofits.',
      icon: Landmark,
    },
    {
      name: 'Others',
      desc: 'Specify your custom project scope directly with our engineering desk.',
      icon: PlusCircle,
    },
  ];

  return (
    <div>
      {/* Hero Section (Deep Navy Architectural Backdrop + Framed Senior Engineer Portrait) */}
      <section
        onMouseMove={handleHeroPointerMove}
        onMouseLeave={handleHeroPointerLeave}
        className="relative bg-[#061E46] overflow-hidden dark-card-reactive"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <SafeImage
            src={COMMERCIAL_IMAGE_PATH}
            alt=""
            className="w-full h-full object-cover opacity-15 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04142E] via-[#061E46]/95 to-[#08295E]/88" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 lg:pt-10 pb-0">
          <div className="grid grid-cols-12 gap-x-3 gap-y-4 sm:gap-x-5 md:gap-x-8 lg:gap-x-10 md:items-end">
            {/* Hero Title: Top-left on both mobile and desktop */}
            <motion.div
              initial={{ opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="col-span-7 md:col-span-7 self-center md:self-end max-w-xl space-y-2 sm:space-y-4"
            >
              <p className="text-[11px] sm:text-sm font-semibold tracking-wide text-[#F5B400] leading-snug">
                {siteConfig.heroKicker}
              </p>
              <h1 className="font-display text-[21px] sm:text-4xl lg:text-[50px] font-bold text-white leading-[1.08] tracking-tight text-balance">
                {siteConfig.heroHeadline}{' '}
                <span className="text-[#F5B400]">{siteConfig.heroAccent}</span>
              </h1>
            </motion.div>

            {/* Senior Engineer Portrait: Upper-right on mobile, full right column anchored at sub-hero on md+ */}
            <motion.div
              initial={{ opacity: 0.9, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: ARCHITECTURAL_EASE }}
              style={{ x: heroParallaxX, y: heroParallaxY }}
              className="col-span-5 md:col-span-5 md:row-span-2 flex justify-end self-center md:self-end will-change-transform relative z-30"
            >
              <div className="relative w-full max-w-[170px] sm:max-w-[230px] md:max-w-[330px] lg:max-w-[375px] aspect-[4/5] rounded-xl md:rounded-t-2xl md:rounded-b-none overflow-hidden shadow-[0_24px_50px_-14px_rgba(2,6,23,0.75)] ring-2 ring-white/25 bg-[#08295E] img-architectural-frame">
                <SafeImage
                  src={HERO_ENGINEER_BANNER_PATH}
                  alt="Senior Civil Engineer of Solid and Strong's Construction Company Limited in NSE safety helmet and high-visibility vest"
                  priority
                  className="w-full h-full object-cover object-[50%_12%] hero-ken-burns"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-16 sm:h-24 md:h-28 bg-gradient-to-t from-[#061E46]/90 via-[#061E46]/40 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3.5 md:p-4 z-10 pointer-events-none">
                  <p className="font-display text-[10px] sm:text-xs md:text-sm font-semibold text-white leading-tight">
                    COREN &amp; NSE Engineering Governance
                  </p>
                  <p className="hidden sm:block text-[11px] md:text-xs text-[#F5B400] mt-0.5">
                    Certified Structural Delivery Since 2008
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Subheadline, CTAs & Credentials: Full-width below top row on mobile, bottom-left on md+ */}
            <motion.div
              initial={{ opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: ARCHITECTURAL_EASE }}
              className="col-span-12 md:col-span-7 max-w-xl space-y-4 pb-6 md:pb-12"
            >
              <p className="text-sm sm:text-base lg:text-[17px] text-white/95 leading-relaxed max-w-lg drop-shadow-xs">
                {siteConfig.heroSubheadline}
              </p>
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#F5B400] text-[#08295E] text-sm font-bold shadow-lg btn-reactive cursor-pointer whitespace-nowrap"
                >
                  Explore Projects
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('map')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#08295E]/90 hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#F5B400] text-white text-sm font-semibold border border-white/25 btn-reactive cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#F5B400]" />
                  View All Site Locations
                </button>
              </div>
              <p className="pt-1 text-xs text-slate-200 font-medium tracking-wide leading-relaxed">
                {siteConfig.rcNumber} <span className="mx-1.5 text-slate-400">·</span>{' '}
                {siteConfig.yearsExperience}+ Years Civil Delivery{' '}
                <span className="mx-1.5 text-slate-400">·</span> {siteConfig.safetyCompliance} Safety
                Record
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-Hero Search & Quick Filter Band (Anchored directly at bottom of Hero & Portrait) */}
      <div className="bg-[#DCE6F3] border-b border-slate-300/80 pt-5 md:pt-7 pb-10 sm:pb-12">
        <motion.section
          initial={{ opacity: 0.94, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: ARCHITECTURAL_EASE }}
          className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-white rounded-2xl border border-[#08295E]/25 border-t-4 border-t-[#F5B400] shadow-[0_28px_60px_-10px_rgba(6,30,70,0.36)] ring-1 ring-white/70 p-4 sm:p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 border-b border-slate-200 pb-3.5 mb-3.5">
              {[
                { id: 'all' as const, label: 'All Projects', icon: Layers },
                { id: 'concluded' as const, label: 'Concluded', icon: CheckCircle2 },
                { id: 'ongoing' as const, label: 'Ongoing', icon: Clock },
                { id: 'map' as const, label: 'Site Map', icon: MapPin },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = heroTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id === 'map') {
                        onNavigate('map');
                      } else {
                        setHeroTab(tab.id);
                      }
                    }}
                    className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#08295E] text-[#F5B400] shadow-sm'
                        : 'bg-slate-100/90 text-[#08295E] hover:text-[#F5B400] hover:bg-[#0F172A]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#F5B400]' : 'text-current'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleHeroSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#08295E]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search by project name, city, or sector..."
                  aria-label="Search projects"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-300 hover:border-[#08295E] text-sm font-medium text-[#08295E] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0C3B82] focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#08295E] hover:bg-[#0F172A] hover:text-[#F5B400] text-white text-sm font-bold shadow-md btn-reactive whitespace-nowrap shrink-0 cursor-pointer"
              >
                Find Projects
              </button>
            </form>
          </div>
        </motion.section>
      </div>

      {/* About Us Centered Section & 3-Column Feature Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-14">
        <RevealBlock className="max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
            {siteConfig.aboutTitle}
          </h2>
          <div className="flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-0.5 w-16 bg-[#F5B400]" />
            <span className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0C3B82]">
              <Building2 className="w-4 h-4" />
            </span>
            <span className="h-0.5 w-16 bg-[#F5B400]" />
          </div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {siteConfig.aboutSummary}
          </p>
        </RevealBlock>

        {/* 3-Column Showcase Cards with Overlapping Circular Blue Icon Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12">
          <RevealBlock delay={0.04} className="h-full">
            <article className="group bg-white rounded-2xl border border-slate-200/90 card-reactive overflow-hidden flex flex-col h-full">
              <RevealImageFrame className="aspect-[4/3] w-full bg-slate-100">
                <SafeImage
                  src={COMMERCIAL_IMAGE_PATH}
                  alt="Concluded Commercial and Institutional Landmarks"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
              </RevealImageFrame>
              <div className="px-6 pb-6 flex-1 flex flex-col">
                <div className="relative z-10 -mt-7 mb-4 w-14 h-14 rounded-full bg-[#0C3B82] text-white flex items-center justify-center ring-4 ring-white transition-transform duration-200 group-hover:scale-110">
                  <CheckCircle2 className="w-6 h-6 text-[#F5B400]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#08295E]">Concluded Landmarks</h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2 flex-1">
                  Explore {concludedCount} completed towers, residential estates, and corporate campuses delivered to structural specifications.
                </p>
                <button
                  type="button"
                  onClick={() => onSearchProjects('', 'concluded')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0C3B82] hover:text-[#08295E] transition-colors cursor-pointer"
                >
                  View Concluded
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          </RevealBlock>

          <RevealBlock delay={0.1} className="h-full">
            <article className="group bg-white rounded-2xl border border-slate-200/90 card-reactive overflow-hidden flex flex-col h-full">
              <RevealImageFrame delay={0.06} className="aspect-[4/3] w-full bg-slate-100">
                <SafeImage
                  src={PORTFOLIO_COMMERCIAL_SCAFFOLD}
                  alt="Ongoing Multi-Story Concrete Superstructure and Active Construction Sites"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
              </RevealImageFrame>
              <div className="px-6 pb-6 flex-1 flex flex-col">
                <div className="relative z-10 -mt-7 mb-4 w-14 h-14 rounded-full bg-[#0C3B82] text-white flex items-center justify-center ring-4 ring-white transition-transform duration-200 group-hover:scale-110">
                  <Compass className="w-6 h-6 text-[#F5B400]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#08295E]">
                  Ongoing Active Sites
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2 flex-1">
                  Track {ongoingCount} active steel portal halls, residential duplexes, and civil works currently under construction across our site map.
                </p>
                <button
                  type="button"
                  onClick={() => onSearchProjects('', 'ongoing')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0C3B82] hover:text-[#08295E] transition-colors cursor-pointer"
                >
                  Track Ongoing Sites
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          </RevealBlock>

          <RevealBlock delay={0.16} className="h-full">
            <article className="group bg-white rounded-2xl border border-slate-200/90 card-reactive overflow-hidden flex flex-col h-full">
              <RevealImageFrame delay={0.12} className="aspect-[4/3] w-full bg-slate-100">
                <SafeImage
                  src={PORTFOLIO_DUPLEX_GATED}
                  alt="Certified Engineering and Completed Residence Handover"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
              </RevealImageFrame>
              <div className="px-6 pb-6 flex-1 flex flex-col">
                <div className="relative z-10 -mt-7 mb-4 w-14 h-14 rounded-full bg-[#0C3B82] text-white flex items-center justify-center ring-4 ring-white transition-transform duration-200 group-hover:scale-110">
                  <ShieldCheck className="w-6 h-6 text-[#F5B400]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#08295E]">
                  Certified Engineering
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2 flex-1">
                  Backed by {siteConfig.yearsExperience}+ years of civil expertise, {siteConfig.projectsDelivered}+ delivered builds, and a {siteConfig.safetyCompliance} safety record.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0C3B82] hover:text-[#08295E] transition-colors cursor-pointer"
                >
                  About Our Company
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          </RevealBlock>
        </div>
      </section>

      {/* Credibility Metrics Strip */}
      <section className="bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200/80 text-center">
          <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#08295E] tabular-nums">
              <AnimatedMetricValue value={siteConfig.yearsExperience} suffix="+" />
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">Years of Engineering Practice</p>
          </div>
          <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#08295E] tabular-nums">
              <AnimatedMetricValue value={siteConfig.projectsDelivered} suffix="+" />
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">Projects Delivered On Spec</p>
          </div>
          <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#0C3B82] tabular-nums">
              <AnimatedMetricValue value={ongoingCount} />
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">Active Construction Sites</p>
          </div>
          <div className="lg:px-6 transition-transform duration-200 hover:-translate-y-0.5">
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-700 tabular-nums">
              {siteConfig.safetyCompliance}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">Verified Site Safety Record</p>
          </div>
        </div>
      </section>

      {/* Interactive Construction Sectors Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
              Construction Sectors
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
              Choose Your Build Sector
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Hover or click any sector—including Residential Building or Others—to request a tailored consultation and quote.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectorTiles.map((sector) => {
            const Icon = sector.icon;
            return (
              <button
                key={sector.name}
                type="button"
                onClick={() => onInquireSector(sector.name)}
                className="group text-left bg-white hover:bg-[#0F172A] rounded-2xl border border-slate-200 p-5 card-reactive flex flex-col justify-between space-y-4 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#08295E] group-hover:bg-[#F5B400] group-hover:text-[#0F172A] flex items-center justify-center transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#08295E] group-hover:text-white transition-colors">
                      {sector.name}
                    </h3>
                    <p className="text-xs text-slate-600 group-hover:text-slate-300 mt-1 leading-relaxed transition-colors">
                      {sector.desc}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C3B82] group-hover:text-[#F5B400] transition-colors">
                  {sector.name === 'Others' ? 'Choose Custom Type' : 'Start Project Brief'}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Company Profile — CEO & Leadership Team */}
      {ceo && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
                Company Profile &amp; Governance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
                Executive Leadership &amp; Staff
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0C3B82] hover:text-[#08295E] cursor-pointer whitespace-nowrap"
            >
              Full Company Profile ({teamMembers.length})
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* CEO Card */}
            <article className="group lg:col-span-6 bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch card-reactive">
              <RevealImageFrame className="sm:col-span-5 bg-[#061E46] min-h-[240px]">
                <SafeImage
                  src={ceo.imageUrl || HERO_ENGINEER_BANNER_PATH}
                  alt={`${ceo.fullName} — ${ceo.role}`}
                  fallbackTitle={ceo.fullName}
                  className="w-full h-full object-cover object-[50%_14%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </RevealImageFrame>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0C3B82]">
                    {ceo.department} · {ceo.yearsExperience} yrs
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#08295E]">{ceo.fullName}</h3>
                  <p className="text-xs font-semibold text-slate-700">{ceo.role}</p>
                  {ceo.qualifications && (
                    <p className="text-xs font-mono text-slate-500">{ceo.qualifications}</p>
                  )}
                  <p className="text-sm text-slate-600 leading-relaxed pt-1 line-clamp-4">
                    {ceo.bio}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  {ceo.phone && (
                    <a
                      href={`tel:${ceo.phone.replace(/[^\d+]/g, '')}`}
                      className="font-semibold text-[#08295E] hover:text-[#0C3B82] tabular-nums"
                    >
                      {ceo.phone}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="font-bold text-[#0C3B82] hover:text-[#08295E] cursor-pointer"
                  >
                    Read Bio →
                  </button>
                </div>
              </div>
            </article>

            {/* Key Staff Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {staffPreview.map((member) => (
                <article
                  key={member.id}
                  onClick={() => onNavigate('about')}
                  className="group bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-3 card-reactive cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    {member.imageUrl ? (
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        <SafeImage
                          src={member.imageUrl}
                          alt={member.fullName}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        className="w-10 h-10 rounded-lg bg-[#08295E] text-[#F5B400] font-display font-bold text-xs flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {getInitials(member.fullName)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#08295E] leading-snug truncate">
                        {member.fullName}
                      </h3>
                      <p className="text-xs font-semibold text-[#0C3B82] line-clamp-1">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{member.bio}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium truncate">
                      {member.department} ·{' '}
                      <span className="tabular-nums">{member.yearsExperience} yrs</span>
                    </span>
                    {member.phone && (
                      <a
                        href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-semibold text-[#08295E] hover:text-[#0C3B82] tabular-nums shrink-0"
                      >
                        {member.phone}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Portfolio Grid (Concluded & Ongoing) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
              Project Portfolio
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
              Concluded &amp; Ongoing Works
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto self-start md:self-auto">
            {[
              { id: 'all' as const, label: 'All Works' },
              { id: 'concluded' as const, label: 'Concluded' },
              { id: 'ongoing' as const, label: 'Ongoing' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setShowcaseFilter(tab.id)}
                className={`flex-1 sm:flex-initial text-center px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  showcaseFilter === tab.id
                    ? 'bg-[#08295E] text-white'
                    : 'text-slate-600 hover:bg-[#0F172A] hover:text-[#F5B400]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => {
            const isConcluded = project.status === 'concluded';
            return (
              <RevealBlock key={project.id} delay={Math.min(idx * 0.05, 0.25)} className="h-full">
                <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden card-reactive flex flex-col h-full">
                  <RevealImageFrame
                    delay={Math.min(idx * 0.04, 0.2)}
                    className="aspect-[4/3] w-full bg-slate-100"
                  >
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.title}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                  </RevealImageFrame>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span
                        className={`font-semibold ${
                          isConcluded ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {isConcluded ? 'Concluded' : 'Ongoing'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold text-[#08295E]">
                        {project.budgetLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#08295E] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0C3B82] shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </p>
                    <p className="text-sm text-slate-600 mt-3 line-clamp-2 flex-1">
                      {project.summary}
                    </p>

                    {!isConcluded && (
                      <div className="mt-4">
                        <AnimatedProgressBar percent={project.progressPercent} />
                      </div>
                    )}

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-sm font-bold text-[#0C3B82] hover:text-[#08295E] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Inspect Project
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onLocateOnMap(project)}
                      className="text-xs font-semibold text-slate-600 hover:text-[#08295E] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
                      Map Pin
                    </button>
                  </div>
                </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        <div className="mt-10 text-center flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-[#0F172A] hover:border-[#0F172A] hover:text-[#F5B400] text-sm font-bold text-[#08295E] btn-reactive cursor-pointer"
          >
            Browse All Projects ({projects.length})
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#08295E] hover:bg-[#0F172A] hover:text-[#F5B400] text-sm font-bold text-white btn-reactive cursor-pointer"
          >
            Explore Engineering Services
          </button>
        </div>
      </section>

      {/* Photo & Video Project Gallery Section */}
      <div className="border-t border-slate-200/80 bg-white/70">
        <GalleryShowcaseSection
          items={galleryItems}
          onNavigate={onNavigate}
          onInquireCategory={onInquireSector}
        />
      </div>

      {/* Interactive Site Map Preview Section */}
      <section className="bg-slate-100/80 border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
                Site Network
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
                Interactive Map of All Project Sites
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0C3B82] hover:text-[#08295E] cursor-pointer"
            >
              Open Fullscreen Site Explorer
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <SiteMapSection
            siteConfig={siteConfig}
            projects={projects}
            compact
            onSelectProject={onSelectProject}
          />
        </div>
      </section>

      {/* Testimonials & Latest Updates */}
      {(testimonials.length > 0 || posts.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {testimonials.length > 0 && (
            <div>
              <div className="mb-8">
                <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
                  Client Proof
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
                  Trusted by Developers &amp; Institutions
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.slice(0, 3).map((item) => (
                  <blockquote
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4 card-reactive"
                  >
                    <p className="text-sm text-slate-700 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="pt-4 border-t border-slate-100">
                      <p className="text-sm font-bold text-[#08295E]">{item.clientName}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.roleOrCompany}</p>
                      {item.projectTitle && (
                        <p className="text-xs font-medium text-[#0C3B82] mt-1">
                          {item.projectTitle}
                        </p>
                      )}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {posts.length > 0 && (
            <div>
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
                    Field Updates
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
                    Latest Site Updates &amp; News
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('updates')}
                  className="text-sm font-bold text-[#0C3B82] hover:text-[#08295E] inline-flex items-center gap-1 cursor-pointer"
                >
                  All Updates
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.slice(0, 3).map((post, idx) => (
                  <RevealBlock key={post.id} delay={idx * 0.06} className="h-full">
                    <article
                      onClick={() => onNavigate('updates')}
                      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden card-reactive cursor-pointer flex flex-col h-full"
                    >
                      <RevealImageFrame className="aspect-[16/10] w-full bg-slate-100">
                        <SafeImage
                          src={post.imageUrl}
                          alt={post.title}
                          fallbackTitle={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                        />
                      </RevealImageFrame>
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <span className="font-semibold text-[#0C3B82]">{post.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.publishedDate}</span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#08295E] leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1">
                          {post.excerpt}
                        </p>
                      </div>
                    </article>
                  </RevealBlock>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Split Navy CTA Banner with Curved Architectural Edge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div
          onMouseMove={handleDarkSpotlightMove}
          className="relative rounded-3xl bg-[#08295E] overflow-hidden shadow-[0_24px_60px_-15px_rgba(8,41,94,0.35)] grid grid-cols-1 lg:grid-cols-12 items-stretch dark-card-reactive"
        >
          <div className="relative z-10 lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-[#F5B400]/20 border border-[#F5B400]/60 text-[#F5B400] flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-[#F5B400]">
                Direct Project Consultation
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight text-balance">
              Let&apos;s Build Your{' '}
              <span className="text-[#F5B400]">Landmark Project</span> Together!
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-md">
              Share your architectural drawings, site coordinates, or tender scope and connect directly with our engineering desk on WhatsApp ({siteConfig.whatsappNumber}).
            </p>
            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#F5B400] text-[#08295E] text-sm font-bold btn-reactive cursor-pointer"
              >
                Get in Touch via WhatsApp
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#061E46]/80 hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#F5B400] text-white text-sm font-semibold border border-white/20 btn-reactive cursor-pointer"
              >
                <HardHat className="w-4 h-4 text-[#F5B400]" />
                Our Standards
              </button>
            </div>
          </div>

          <RevealImageFrame className="lg:col-span-6 relative min-h-[220px] sm:min-h-[280px] lg:min-h-full">
            <SafeImage
              src={RESIDENTIAL_IMAGE_PATH}
              alt="Completed architectural estate by Solid and Strong's Construction"
              className="w-full h-full object-cover ambient-ken-burns"
            />
            <svg
              viewBox="0 0 120 400"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 -left-px z-10 h-full w-28 text-[#08295E] pointer-events-none"
            >
              <path d="M0,0 L70,0 C125,130 125,270 70,400 L0,400 Z" fill="currentColor" />
            </svg>
            <div
              className="lg:hidden absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#08295E] to-transparent"
              aria-hidden="true"
            />
          </RevealImageFrame>
        </div>
      </section>
    </div>
  );
}

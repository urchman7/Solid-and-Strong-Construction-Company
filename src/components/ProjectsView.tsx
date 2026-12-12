import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, Search } from 'lucide-react';
import type { ProjectItem } from '../types';
import { AnimatedProgressBar, RevealBlock, RevealImageFrame } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ProjectsViewProps {
  projects: ProjectItem[];
  initialSearch?: string;
  initialStatus?: 'all' | 'concluded' | 'ongoing';
  onSelectProject: (project: ProjectItem) => void;
  onLocateOnMap: (project: ProjectItem) => void;
}

export function ProjectsView({
  projects,
  initialSearch = '',
  initialStatus = 'all',
  onSelectProject,
  onLocateOnMap,
}: ProjectsViewProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'concluded' | 'ongoing'>(initialStatus);
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);

  const sectors = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.sector))).sort();
    return ['all', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (sectorFilter !== 'all' && p.sector !== sectorFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.sector.toLowerCase().includes(q) ||
        p.clientName.toLowerCase().includes(q)
      );
    });
  }, [projects, statusFilter, sectorFilter, searchQuery]);

  const concludedCount = projects.filter((p) => p.status === 'concluded').length;
  const ongoingCount = projects.filter((p) => p.status === 'ongoing').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Engineering Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
            Concluded &amp; Ongoing Projects
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Inspect completed corporate, residential, and civic deliveries alongside active civil construction sites currently progressing toward handover.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div>
            <p className="font-display text-2xl font-extrabold text-emerald-700 tabular-nums">
              {concludedCount}
            </p>
            <p className="text-xs text-slate-500">Concluded</p>
          </div>
          <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
          <div>
            <p className="font-display text-2xl font-extrabold text-amber-600 tabular-nums">
              {ongoingCount}
            </p>
            <p className="text-xs text-slate-500">Ongoing Sites</p>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto self-start lg:self-auto">
          {[
            { id: 'all' as const, label: `All (${projects.length})` },
            { id: 'concluded' as const, label: `Concluded (${concludedCount})` },
            { id: 'ongoing' as const, label: `Ongoing (${ongoingCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`flex-1 sm:flex-initial text-center px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-[#08295E] text-white'
                  : 'text-slate-600 hover:bg-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 flex-1 lg:max-w-xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, city, or client..."
              aria-label="Filter projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
            />
          </div>
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            aria-label="Filter by construction sector"
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
          >
            {sectors.map((sec) => (
              <option key={sec} value={sec}>
                {sec === 'all' ? 'All Sectors' : sec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#08295E]">
            No matching construction projects
          </p>
          <p className="text-sm text-slate-600">
            Adjust your status tab or search term to view our concluded and ongoing builds.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setSectorFilter('all');
              setSearchQuery('');
            }}
            className="mt-2 px-4 py-2 rounded-lg bg-[#08295E] text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, idx) => {
            const isConcluded = project.status === 'concluded';
            return (
              <RevealBlock key={project.id} delay={Math.min(idx * 0.04, 0.24)} className="h-full">
                <article className="group bg-white rounded-2xl border border-slate-200 overflow-hidden card-reactive flex flex-col h-full">
                  <RevealImageFrame
                    delay={Math.min(idx * 0.03, 0.2)}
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
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isConcluded ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {isConcluded ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {isConcluded ? 'Concluded' : 'Ongoing'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.budgetLabel}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#08295E]">
                    {project.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0C3B82] shrink-0" />
                    <span>{project.location}</span>
                  </p>
                  <p className="text-sm text-slate-600 mt-3 line-clamp-3 flex-1">
                    {project.summary}
                  </p>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">{project.timeline}</span>
                      <span className="tabular-nums text-[#08295E]">
                        {project.progressPercent}%
                      </span>
                    </div>
                    <AnimatedProgressBar
                      percent={project.progressPercent}
                      barClassName={isConcluded ? 'bg-emerald-600' : 'bg-[#F5B400]'}
                    />
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-sm font-bold text-[#0C3B82] hover:text-[#08295E] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Project Specs
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onLocateOnMap(project)}
                      className="text-xs font-semibold text-slate-600 hover:text-[#08295E] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#F5B400]" />
                      Locate on Map
                    </button>
                  </div>
                </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      )}
    </div>
  );
}

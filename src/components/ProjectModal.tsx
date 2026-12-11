import { AnimatePresence, motion } from 'motion/react';
import { Building2, Calendar, CheckCircle2, Clock, MapPin, MessageCircle, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { AnimatedProgressBar, ARCHITECTURAL_EASE } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onLocateOnMap: (project: ProjectItem) => void;
  onInquireProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  onClose,
  onLocateOnMap,
  onInquireProject,
}: ProjectModalProps) {
  const isConcluded = project?.status === 'concluded';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <SafeImage
                src={project.imageUrl}
                alt={project.title}
                fallbackTitle={project.title}
                priority
                className="w-full h-full object-cover ambient-ken-burns"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-950/70 text-white hover:bg-[#0F172A] hover:text-[#F5B400] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  isConcluded ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {isConcluded ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
                {isConcluded ? 'Concluded Project' : 'Ongoing Site'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.sector}</span>
              <span aria-hidden="true">·</span>
              <span>{project.timeline}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]"
            >
              {project.title}
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-[#0C3B82] shrink-0" />
              <span>{project.location}</span>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                {project.lat.toFixed(4)}, {project.lng.toFixed(4)}
              </span>
            </div>
          </div>

          {/* Key Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200">
            <div>
              <p className="text-xs text-slate-500">Client</p>
              <p className="text-sm font-semibold text-slate-900 mt-0.5 truncate">
                {project.clientName}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Contract Value</p>
              <p className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                {project.budgetLabel}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Completion</p>
              <p className="text-sm font-semibold text-[#08295E] tabular-nums mt-0.5">
                {project.progressPercent}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Timeline</p>
              <p className="text-sm font-semibold text-slate-900 mt-0.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{project.timeline}</span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#08295E] mb-1.5">Project Overview</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
            </div>
            {project.scope && (
              <div>
                <h3 className="text-sm font-bold text-[#08295E] mb-1.5 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#0C3B82]" />
                  Engineering Scope &amp; Deliverables
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{project.scope}</p>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600">Site Progress Status</span>
              <span className="tabular-nums text-[#08295E]">{project.progressPercent}% Complete</span>
            </div>
            <AnimatedProgressBar
              percent={project.progressPercent}
              trackClassName="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
              barClassName={isConcluded ? 'bg-emerald-600' : 'bg-[#F5B400]'}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => onLocateOnMap(project)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#08295E] hover:bg-[#0F172A] hover:text-[#F5B400] text-white text-sm font-semibold btn-reactive cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#F5B400]" />
              Locate Site on Interactive Map
            </button>
            <button
              type="button"
              onClick={() => onInquireProject(project)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#0F172A] text-[#08295E] text-sm font-bold btn-reactive cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Request Similar Quote via WhatsApp
            </button>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

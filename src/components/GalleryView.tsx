import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  COMMERCIAL_IMAGE_PATH,
  GALLERY_DRONE_AERIAL_IMAGE_PATH,
  PORTFOLIO_EXCAVATOR_EARTHWORKS,
  PORTFOLIO_SLAB_POUR,
  RESIDENTIAL_IMAGE_PATH,
} from '../data/defaultData';
import type { GalleryCategory, GalleryItem, PageRoute } from '../types';
import { ARCHITECTURAL_EASE, RevealBlock, RevealImageFrame } from './MotionPrimitives';
import { preloadImages, SafeImage } from './SafeImage';

interface GallerySectionProps {
  items: GalleryItem[];
  onNavigate?: (page: PageRoute) => void;
  onInquireCategory?: (category: string) => void;
}

const DEFAULT_REEL_FRAMES = [
  GALLERY_DRONE_AERIAL_IMAGE_PATH,
  PORTFOLIO_SLAB_POUR,
  PORTFOLIO_EXCAVATOR_EARTHWORKS,
  COMMERCIAL_IMAGE_PATH,
  RESIDENTIAL_IMAGE_PATH,
];

function getEmbedVideoUrl(raw: string): string | null {
  const url = raw.trim();
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host.includes('youtube.com')) {
      const vid = parsed.searchParams.get('v');
      if (vid) return `https://www.youtube.com/embed/${vid}?autoplay=1&rel=0`;
      if (parsed.pathname.startsWith('/embed/')) return `${url}${url.includes('?') ? '&' : '?'}autoplay=1`;
    }
    if (host.includes('youtu.be')) {
      const vid = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (vid) return `https://www.youtube.com/embed/${vid}?autoplay=1&rel=0`;
    }
    if (host.includes('vimeo.com')) {
      const vid = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (vid) return `https://player.vimeo.com/video/${vid}?autoplay=1`;
    }
  } catch {
    return null;
  }
  return null;
}

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

function SiteReelPlayer({ item }: { item: GalleryItem }) {
  const frames = useMemo(() => {
    const list =
      item.storyFrames && item.storyFrames.length > 0
        ? item.storyFrames
        : [item.thumbnailUrl || GALLERY_DRONE_AERIAL_IMAGE_PATH, ...DEFAULT_REEL_FRAMES];
    return Array.from(new Set(list.filter(Boolean)));
  }, [item]);

  const [playing, setPlaying] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setFrameIndex(0);
    setProgress(0);
    setPlaying(true);
    preloadImages(frames);
  }, [item.id, frames]);

  useEffect(() => {
    if (!playing || frames.length <= 1) return;
    const stepMs = 80;
    const frameDurationMs = 3600;
    const increment = (stepMs / frameDurationMs) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setFrameIndex((idx) => (idx + 1) % frames.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [playing, frames.length]);

  return (
    <div className="relative w-full h-full bg-[#061E46] select-none overflow-hidden">
      <div className="w-full h-full relative overflow-hidden">
        {frames.map((src, idx) => {
          const isActive = idx === frameIndex;
          return (
            <div
              key={`${item.id}-${src}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out will-change-[opacity,transform] ${
                isActive
                  ? 'opacity-100 scale-100 z-[1]'
                  : 'opacity-0 scale-[1.04] pointer-events-none z-0'
              }`}
            >
              <SafeImage
                src={src}
                alt={`${item.title} — frame ${idx + 1}`}
                fallbackTitle={item.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none z-10"
          aria-hidden="true"
        />
      </div>

      {/* Top Reel Metadata Overlay */}
      <div className="absolute top-4 left-4 right-16 flex flex-wrap items-center gap-2 text-xs text-slate-200 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 font-bold text-[#F5B400]">
          <Film className="w-3.5 h-3.5" />
          Site Walkthrough Reel
        </span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          Scene {frameIndex + 1} / {frames.length}
        </span>
        {item.durationLabel && (
          <>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.durationLabel}</span>
          </>
        )}
      </div>

      {/* Bottom Interactive Controls */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-3">
        {/* Progress Segments */}
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${frames.length}, minmax(0, 1fr))` }}>
          {frames.map((_, idx) => {
            const fillWidth =
              idx < frameIndex ? '100%' : idx === frameIndex ? `${progress}%` : '0%';
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Jump to reel scene ${idx + 1}`}
                onClick={() => {
                  setFrameIndex(idx);
                  setProgress(0);
                }}
                className="h-1.5 rounded-full bg-white/25 overflow-hidden cursor-pointer hover:bg-white/40 transition-colors"
              >
                <div
                  className="h-full bg-[#F5B400] transition-[width] duration-75"
                  style={{ width: fillWidth }}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] text-[#08295E] text-xs font-bold transition-colors cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pause Reel' : 'Play Reel'}
            </button>
            <button
              type="button"
              onClick={() => {
                setFrameIndex(0);
                setProgress(0);
                setPlaying(true);
              }}
              aria-label="Restart reel"
              className="p-2 rounded-lg bg-slate-950/70 hover:bg-[#0F172A] text-white hover:text-[#F5B400] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="hidden sm:block text-xs text-slate-200 truncate max-w-md">
            {item.location} · {item.captureDate}
          </p>
        </div>
      </div>
    </div>
  );
}

interface GalleryLightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
  onInquireCategory?: (category: string) => void;
}

export function GalleryLightbox({
  item,
  items,
  onClose,
  onSelect,
  onInquireCategory,
}: GalleryLightboxProps) {
  const currentIndex = item ? items.findIndex((i) => i.id === item.id) : -1;

  const handleStep = useCallback(
    (delta: number) => {
      if (currentIndex === -1 || items.length === 0) return;
      const nextIndex = (currentIndex + delta + items.length) % items.length;
      onSelect(items[nextIndex]);
    },
    [currentIndex, items, onSelect]
  );

  useEffect(() => {
    if (!item) return;
    const neighbors: GalleryItem[] = [item];
    if (currentIndex !== -1 && items.length > 1) {
      neighbors.push(items[(currentIndex + 1) % items.length]);
      neighbors.push(items[(currentIndex - 1 + items.length) % items.length]);
    }
    preloadImages(
      neighbors.flatMap((entry) => [
        entry.thumbnailUrl,
        entry.mediaType === 'photo' ? entry.mediaUrl : undefined,
        ...(entry.storyFrames ?? []),
      ])
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleStep(1);
      if (e.key === 'ArrowLeft') handleStep(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, items, currentIndex, onClose, handleStep]);

  const embedUrl = item?.mediaType === 'video' ? getEmbedVideoUrl(item.mediaUrl) : null;
  const directVideo = Boolean(item && item.mediaType === 'video' && isDirectVideoFile(item.mediaUrl));

  const sectorMapping: Record<string, string> = {
    Commercial: 'Commercial Building',
    Residential: 'Residential Building',
    'Civil & Steel': 'Civil Infrastructure',
    'Site Progress': 'Commercial Building',
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="gallery-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Media Viewport */}
            <div className="relative aspect-[16/9] w-full bg-[#061E46] overflow-hidden">
              {item.mediaType === 'video' ? (
                embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : directVideo ? (
                  <video
                    src={item.mediaUrl}
                    poster={item.thumbnailUrl}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <SiteReelPlayer item={item} />
                )
              ) : (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                  className="w-full h-full"
                >
                  <SafeImage
                    src={item.mediaUrl || item.thumbnailUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    priority
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-[#0F172A] text-white hover:text-[#F5B400] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous gallery item"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-[#0F172A] text-white hover:text-[#F5B400] items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next gallery item"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-[#0F172A] text-white hover:text-[#F5B400] items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Details & Actions */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="font-bold text-[#0C3B82] inline-flex items-center gap-1">
              {item.mediaType === 'video' ? (
                <Film className="w-3.5 h-3.5" />
              ) : (
                <Camera className="w-3.5 h-3.5" />
              )}
              {item.mediaType === 'video' ? 'Site Video' : 'Project Photo'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-700">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#0C3B82]" />
              {item.location}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {item.captureDate}
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#08295E]">
            {item.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.summary}</p>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#0F172A] transition-colors cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#0F172A] transition-colors cursor-pointer"
                  >
                    Next
                  </button>
                </>
              )}
            </div>

            {onInquireCategory && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquireCategory(sectorMapping[item.category] ?? 'Commercial Building');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] text-[#08295E] text-xs sm:text-sm font-bold btn-reactive cursor-pointer"
              >
                Request Quote for Similar Build
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
          </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Compact Embedded Homepage Photo & Video Gallery Section */
export function GalleryShowcaseSection({
  items,
  onNavigate,
  onInquireCategory,
}: GallerySectionProps) {
  const [mediaFilter, setMediaFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems = useMemo(() => {
    const filtered = items.filter((i) =>
      mediaFilter === 'all' ? true : i.mediaType === mediaFilter
    );
    return filtered.slice(0, 6);
  }, [items, mediaFilter]);

  const photoCount = items.filter((i) => i.mediaType === 'photo').length;
  const videoCount = items.filter((i) => i.mediaType === 'video').length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Visual Field Documentation
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#08295E]">
            Photo &amp; Video Project Gallery
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-xl">
            Inspect active construction site walkthrough reels, aerial drone captures, structural steel erection, and completed building facades.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto">
            {[
              { id: 'all' as const, label: `All (${items.length})` },
              { id: 'photo' as const, label: `Photos (${photoCount})` },
              { id: 'video' as const, label: `Site Videos (${videoCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMediaFilter(tab.id)}
                className={`flex-1 sm:flex-initial text-center px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  mediaFilter === tab.id
                    ? 'bg-[#08295E] text-white'
                    : 'text-slate-600 hover:bg-[#0F172A] hover:text-[#F5B400]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item, idx) => {
          const isLead = idx === 0 && mediaFilter === 'all';
          return (
            <RevealBlock
              key={item.id}
              delay={Math.min(idx * 0.05, 0.25)}
              className={isLead ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <article
                onClick={() => setSelectedItem(item)}
                onMouseEnter={() =>
                  preloadImages([
                    item.thumbnailUrl,
                    item.mediaType === 'photo' ? item.mediaUrl : undefined,
                    ...(item.storyFrames ?? []),
                  ])
                }
                onFocus={() =>
                  preloadImages([
                    item.thumbnailUrl,
                    item.mediaType === 'photo' ? item.mediaUrl : undefined,
                    ...(item.storyFrames ?? []),
                  ])
                }
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden card-reactive cursor-pointer flex flex-col h-full"
              >
                <RevealImageFrame
                  delay={Math.min(idx * 0.04, 0.2)}
                  className={`relative w-full bg-[#061E46] ${
                    isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={item.thumbnailUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    aria-hidden="true"
                  />

                  {item.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                      <span className="w-14 h-14 rounded-full bg-[#F5B400] text-[#08295E] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white space-y-1.5 z-10">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
                      <span className="font-bold text-[#F5B400] inline-flex items-center gap-1">
                        {item.mediaType === 'video' ? (
                          <Film className="w-3.5 h-3.5" />
                        ) : (
                          <Camera className="w-3.5 h-3.5" />
                        )}
                        {item.mediaType === 'video'
                          ? item.durationLabel || 'Site Video'
                          : 'Field Photo'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </RevealImageFrame>
              </article>
            </RevealBlock>
          );
        })}
      </div>

      {onNavigate && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-[#0F172A] hover:border-[#0F172A] hover:text-[#F5B400] text-sm font-bold text-[#08295E] btn-reactive cursor-pointer"
          >
            Explore Full Photo &amp; Video Gallery ({items.length})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <GalleryLightbox
        item={selectedItem}
        items={visibleItems}
        onClose={() => setSelectedItem(null)}
        onSelect={setSelectedItem}
        onInquireCategory={onInquireCategory}
      />
    </section>
  );
}

/* Full Dedicated Gallery Page (/gallery) */
export default function GalleryView({ items, onInquireCategory }: GallerySectionProps) {
  const [mediaFilter, setMediaFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories: ('All' | GalleryCategory)[] = [
    'All',
    'Commercial',
    'Residential',
    'Civil & Steel',
    'Site Progress',
  ];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (mediaFilter !== 'all' && item.mediaType !== mediaFilter) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      return true;
    });
  }, [items, mediaFilter, categoryFilter]);

  const photoCount = items.filter((i) => i.mediaType === 'photo').length;
  const videoCount = items.filter((i) => i.mediaType === 'video').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-slate-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
            Project Media Archive
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
            Photo &amp; Video Construction Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Browse field photographs, structural blueprint inspections, aerial site progress captures, and engineering walkthrough reels from our ongoing and completed sites across Nigeria.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm shrink-0">
          <div>
            <p className="font-display text-2xl font-extrabold text-[#08295E] tabular-nums">
              {photoCount}
            </p>
            <p className="text-xs text-slate-500">Site Photos</p>
          </div>
          <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
          <div>
            <p className="font-display text-2xl font-extrabold text-[#0C3B82] tabular-nums">
              {videoCount}
            </p>
            <p className="text-xs text-slate-500">Site Video Reels</p>
          </div>
        </div>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto self-start lg:self-auto">
          {[
            { id: 'all' as const, label: `All Media (${items.length})` },
            { id: 'photo' as const, label: `Photos (${photoCount})` },
            { id: 'video' as const, label: `Videos (${videoCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMediaFilter(tab.id)}
              className={`flex-1 sm:flex-initial text-center px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                mediaFilter === tab.id
                  ? 'bg-[#08295E] text-white'
                  : 'text-slate-600 hover:bg-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#08295E] text-white border-[#08295E]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-[#0F172A] hover:border-[#0F172A] hover:text-[#F5B400]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#08295E]">
            No gallery items match these filters
          </p>
          <button
            type="button"
            onClick={() => {
              setMediaFilter('all');
              setCategoryFilter('All');
            }}
            className="px-4 py-2 rounded-lg bg-[#08295E] text-white text-sm font-semibold cursor-pointer"
          >
            Show All Media
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item, idx) => {
            const isHeroTile = idx === 0 && filteredItems.length >= 3;
            return (
              <RevealBlock
                key={item.id}
                delay={Math.min(idx * 0.04, 0.24)}
                className={isHeroTile ? 'md:col-span-2' : ''}
              >
                <article
                  onClick={() => setSelectedItem(item)}
                  onMouseEnter={() =>
                    preloadImages([
                      item.thumbnailUrl,
                      item.mediaType === 'photo' ? item.mediaUrl : undefined,
                      ...(item.storyFrames ?? []),
                    ])
                  }
                  onFocus={() =>
                    preloadImages([
                      item.thumbnailUrl,
                      item.mediaType === 'photo' ? item.mediaUrl : undefined,
                      ...(item.storyFrames ?? []),
                    ])
                  }
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden card-reactive cursor-pointer flex flex-col h-full"
                >
                  <RevealImageFrame
                    delay={Math.min(idx * 0.03, 0.2)}
                    className={`relative w-full bg-[#061E46] ${
                      isHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={item.thumbnailUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      aria-hidden="true"
                    />
                    {item.mediaType === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                        <span className="w-14 h-14 rounded-full bg-[#F5B400] text-[#08295E] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play className="w-6 h-6 ml-0.5 fill-current" />
                        </span>
                      </div>
                    )}
                  </RevealImageFrame>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-bold text-[#0C3B82] inline-flex items-center gap-1">
                        {item.mediaType === 'video' ? (
                          <Film className="w-3.5 h-3.5" />
                        ) : (
                          <Camera className="w-3.5 h-3.5" />
                        )}
                        {item.mediaType === 'video'
                          ? item.durationLabel || 'Site Video'
                          : 'Photo'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.captureDate}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#08295E] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 line-clamp-2">{item.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#0C3B82] shrink-0" />
                      {item.location}
                    </span>
                    <span className="font-bold text-[#0C3B82] shrink-0 group-hover:text-[#08295E]">
                      {item.mediaType === 'video' ? 'Watch Reel →' : 'Inspect Photo →'}
                    </span>
                  </div>
                </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      )}

      <GalleryLightbox
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onSelect={setSelectedItem}
        onInquireCategory={onInquireCategory}
      />
    </div>
  );
}
